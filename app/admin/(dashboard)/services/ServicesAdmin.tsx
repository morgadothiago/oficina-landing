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
import type { ServiceRow } from "@/lib/db/schema";
import { createServiceAction, deleteServiceAction, reorderServicesAction, updateServiceAction } from "./actions";

const iconOptions = ["wrench", "gauge", "battery", "car", "settings", "shield"] as const;

function ServiceRowItem({ service, onDelete }: { service: ServiceRow; onDelete: (id: number) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: service.id });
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
          action={(formData) => startTransition(() => updateServiceAction(service.id, formData))}
          className="flex flex-1 flex-col gap-2"
        >
          <div className="flex gap-2">
            <select
              name="icon"
              defaultValue={service.icon}
              className="rounded-lg border border-border bg-background px-2 py-1.5 text-sm text-ink outline-none focus:border-primary"
            >
              {iconOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <input
              name="title"
              defaultValue={service.title}
              className="flex-1 rounded-lg border border-border bg-background px-2 py-1.5 text-sm text-ink outline-none focus:border-primary"
            />
          </div>
          <textarea
            name="description"
            defaultValue={service.description}
            rows={2}
            className="rounded-lg border border-border bg-background px-2 py-1.5 text-sm text-ink outline-none focus:border-primary"
          />
          <div className="flex justify-end gap-2">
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
          onClick={() => onDelete(service.id)}
          className="mt-2 text-muted hover:text-red-600"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}

export default function ServicesAdmin({ services }: { services: ServiceRow[] }) {
  const [items, setItems] = useState(services);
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
      startTransition(() => reorderServicesAction(next.map((i) => i.id)));
      return next;
    });
  }

  function handleDelete(id: number) {
    setItems((prev) => prev.filter((i) => i.id !== id));
    startTransition(() => deleteServiceAction(id));
  }

  return (
    <div className="space-y-6">
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-2">
            {items.map((service) => (
              <ServiceRowItem key={service.id} service={service} onDelete={handleDelete} />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <form
        action={async (formData) => {
          await createServiceAction(formData);
          router.refresh();
        }}
        className="space-y-2 rounded-lg border border-dashed border-border p-3"
      >
        <div className="flex gap-2">
          <select
            name="icon"
            defaultValue="wrench"
            className="rounded-lg border border-border bg-background px-2 py-1.5 text-sm text-ink outline-none focus:border-primary"
          >
            {iconOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <input
            name="title"
            placeholder="Título"
            required
            className="flex-1 rounded-lg border border-border bg-background px-2 py-1.5 text-sm text-ink outline-none focus:border-primary"
          />
        </div>
        <textarea
          name="description"
          placeholder="Descrição"
          required
          rows={2}
          className="w-full rounded-lg border border-border bg-background px-2 py-1.5 text-sm text-ink outline-none focus:border-primary"
        />
        <button
          type="submit"
          className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary-dark"
        >
          Adicionar serviço
        </button>
      </form>
    </div>
  );
}
