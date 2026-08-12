"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, useSortable, arrayMove } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash2 } from "lucide-react";
import type { TestimonialRow } from "@/lib/db/schema";
import {
  createTestimonialAction,
  deleteTestimonialAction,
  reorderTestimonialsAction,
  updateTestimonialAction,
} from "./actions";

function TestimonialRowItem({
  t,
  onDelete,
}: {
  t: TestimonialRow;
  onDelete: (id: number) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: t.id });
  const [pending, startTransition] = useTransition();

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className="rounded-lg border border-border p-3"
    >
      <div className="flex items-start gap-3">
        <button
          type="button"
          aria-label="Arrastar pra reordenar"
          className="mt-2 cursor-grab text-muted"
          {...attributes}
          {...listeners}
        >
          <GripVertical size={18} />
        </button>

        <form
          action={(formData) => startTransition(() => updateTestimonialAction(t.id, formData))}
          className="flex flex-1 flex-col gap-2"
        >
          <div className="flex gap-2">
            <input
              name="name"
              defaultValue={t.name}
              placeholder="Nome"
              className="flex-1 rounded-lg border border-border bg-background px-2 py-1.5 text-sm text-ink outline-none focus:border-primary"
            />
            <input
              name="car"
              defaultValue={t.car}
              placeholder="Carro"
              className="flex-1 rounded-lg border border-border bg-background px-2 py-1.5 text-sm text-ink outline-none focus:border-primary"
            />
            <select
              name="rating"
              defaultValue={t.rating}
              className="rounded-lg border border-border bg-background px-2 py-1.5 text-sm text-ink outline-none focus:border-primary"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {n}★
                </option>
              ))}
            </select>
          </div>
          <textarea
            name="quote"
            defaultValue={t.quote}
            rows={2}
            className="rounded-lg border border-border bg-background px-2 py-1.5 text-sm text-ink outline-none focus:border-primary"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={pending}
              className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-ink hover:bg-surface-alt disabled:opacity-60"
            >
              Salvar
            </button>
          </div>
        </form>

        <button
          type="button"
          aria-label="Excluir"
          onClick={() => onDelete(t.id)}
          className="mt-2 text-muted hover:text-red-600"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}

export default function TestimonialsAdmin({ testimonials }: { testimonials: TestimonialRow[] }) {
  const [items, setItems] = useState(testimonials);
  const [, startTransition] = useTransition();
  const router = useRouter();

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }));

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setItems((prev) => {
      const oldIndex = prev.findIndex((i) => i.id === active.id);
      const newIndex = prev.findIndex((i) => i.id === over.id);
      const next = arrayMove(prev, oldIndex, newIndex);
      startTransition(() => reorderTestimonialsAction(next.map((i) => i.id)));
      return next;
    });
  }

  function handleDelete(id: number) {
    setItems((prev) => prev.filter((i) => i.id !== id));
    startTransition(() => deleteTestimonialAction(id));
  }

  return (
    <div className="space-y-6">
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-2">
            {items.map((t) => (
              <TestimonialRowItem key={t.id} t={t} onDelete={handleDelete} />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <form
        action={async (formData) => {
          await createTestimonialAction(formData);
          router.refresh();
        }}
        className="space-y-2 rounded-lg border border-dashed border-border p-3"
      >
        <div className="flex gap-2">
          <input
            name="name"
            placeholder="Nome"
            required
            className="flex-1 rounded-lg border border-border bg-background px-2 py-1.5 text-sm text-ink outline-none focus:border-primary"
          />
          <input
            name="car"
            placeholder="Carro"
            required
            className="flex-1 rounded-lg border border-border bg-background px-2 py-1.5 text-sm text-ink outline-none focus:border-primary"
          />
          <select
            name="rating"
            defaultValue={5}
            className="rounded-lg border border-border bg-background px-2 py-1.5 text-sm text-ink outline-none focus:border-primary"
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n}★
              </option>
            ))}
          </select>
        </div>
        <textarea
          name="quote"
          placeholder="Depoimento"
          required
          rows={2}
          className="w-full rounded-lg border border-border bg-background px-2 py-1.5 text-sm text-ink outline-none focus:border-primary"
        />
        <button
          type="submit"
          className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary-dark"
        >
          Adicionar depoimento
        </button>
      </form>
    </div>
  );
}
