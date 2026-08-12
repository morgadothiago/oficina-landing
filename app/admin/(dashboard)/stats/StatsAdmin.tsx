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
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash2 } from "lucide-react";
import type { Stat } from "@/lib/db/schema";
import { createStatAction, deleteStatAction, reorderStatsAction, updateStatAction } from "./actions";

function StatRow({ stat, onDelete }: { stat: Stat; onDelete: (id: number) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: stat.id });
  const [pending, startTransition] = useTransition();

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className="flex items-center gap-3 rounded-lg border border-border p-3"
    >
      <button
        type="button"
        aria-label="Arrastar pra reordenar"
        className="cursor-grab text-muted"
        {...attributes}
        {...listeners}
      >
        <GripVertical size={18} />
      </button>

      <form
        action={(formData) => startTransition(() => updateStatAction(stat.id, formData))}
        className="flex flex-1 items-center gap-2"
      >
        <input
          name="value"
          defaultValue={stat.value}
          className="w-28 rounded-lg border border-border bg-background px-2 py-1.5 text-sm text-ink outline-none focus:border-primary"
        />
        <input
          name="label"
          defaultValue={stat.label}
          className="flex-1 rounded-lg border border-border bg-background px-2 py-1.5 text-sm text-ink outline-none focus:border-primary"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-ink hover:bg-surface-alt disabled:opacity-60"
        >
          Salvar
        </button>
      </form>

      <button
        type="button"
        aria-label="Excluir"
        onClick={() => onDelete(stat.id)}
        className="text-muted hover:text-red-600"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}

export default function StatsAdmin({ stats }: { stats: Stat[] }) {
  const [items, setItems] = useState(stats);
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
      startTransition(() => reorderStatsAction(next.map((i) => i.id)));
      return next;
    });
  }

  function handleDelete(id: number) {
    setItems((prev) => prev.filter((i) => i.id !== id));
    startTransition(() => deleteStatAction(id));
  }

  return (
    <div className="space-y-6">
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-2">
            {items.map((stat) => (
              <StatRow key={stat.id} stat={stat} onDelete={handleDelete} />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <form
        action={async (formData) => {
          await createStatAction(formData);
          router.refresh();
        }}
        className="flex items-center gap-2 rounded-lg border border-dashed border-border p-3"
      >
        <input
          name="value"
          placeholder="Ex: 15+"
          required
          className="w-28 rounded-lg border border-border bg-background px-2 py-1.5 text-sm text-ink outline-none focus:border-primary"
        />
        <input
          name="label"
          placeholder="Ex: anos de experiência"
          required
          className="flex-1 rounded-lg border border-border bg-background px-2 py-1.5 text-sm text-ink outline-none focus:border-primary"
        />
        <button
          type="submit"
          className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary-dark"
        >
          Adicionar
        </button>
      </form>
    </div>
  );
}
