"use server";

import { z } from "zod";
import { desc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { getDb } from "@/lib/db";
import { stats } from "@/lib/db/schema";

const schema = z.object({
  value: z.string().min(1),
  label: z.string().min(1),
});

export async function createStatAction(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error("Não autorizado.");

  const parsed = schema.parse(Object.fromEntries(formData.entries()));
  const db = getDb();
  const [top] = await db.select({ order: stats.order }).from(stats).orderBy(desc(stats.order)).limit(1);
  await db.insert(stats).values({ ...parsed, order: (top?.order ?? -1) + 1 });
  revalidatePath("/");
  revalidatePath("/admin/stats");
}

export async function updateStatAction(id: number, formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error("Não autorizado.");

  const parsed = schema.parse(Object.fromEntries(formData.entries()));
  await getDb().update(stats).set(parsed).where(eq(stats.id, id));
  revalidatePath("/");
  revalidatePath("/admin/stats");
}

export async function deleteStatAction(id: number) {
  const session = await auth();
  if (!session?.user) throw new Error("Não autorizado.");

  await getDb().delete(stats).where(eq(stats.id, id));
  revalidatePath("/");
  revalidatePath("/admin/stats");
}

export async function reorderStatsAction(orderedIds: number[]) {
  const session = await auth();
  if (!session?.user) throw new Error("Não autorizado.");

  const db = getDb();
  await Promise.all(orderedIds.map((id, index) => db.update(stats).set({ order: index }).where(eq(stats.id, id))));
  revalidatePath("/");
  revalidatePath("/admin/stats");
}
