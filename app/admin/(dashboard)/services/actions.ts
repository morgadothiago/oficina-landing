"use server";

import { z } from "zod";
import { desc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { getDb } from "@/lib/db";
import { services } from "@/lib/db/schema";

const iconEnum = z.enum(["wrench", "gauge", "battery", "car", "settings", "shield"]);

const schema = z.object({
  icon: iconEnum,
  title: z.string().min(1),
  description: z.string().min(1),
});

export async function createServiceAction(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error("Não autorizado.");

  const parsed = schema.parse(Object.fromEntries(formData.entries()));
  const db = getDb();
  const [top] = await db.select({ order: services.order }).from(services).orderBy(desc(services.order)).limit(1);
  await db.insert(services).values({ ...parsed, order: (top?.order ?? -1) + 1 });
  revalidatePath("/");
  revalidatePath("/admin/services");
}

export async function updateServiceAction(id: number, formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error("Não autorizado.");

  const parsed = schema.parse(Object.fromEntries(formData.entries()));
  await getDb().update(services).set({ ...parsed, updatedAt: new Date() }).where(eq(services.id, id));
  revalidatePath("/");
  revalidatePath("/admin/services");
}

export async function deleteServiceAction(id: number) {
  const session = await auth();
  if (!session?.user) throw new Error("Não autorizado.");

  await getDb().delete(services).where(eq(services.id, id));
  revalidatePath("/");
  revalidatePath("/admin/services");
}

export async function reorderServicesAction(orderedIds: number[]) {
  const session = await auth();
  if (!session?.user) throw new Error("Não autorizado.");

  const db = getDb();
  await Promise.all(
    orderedIds.map((id, index) => db.update(services).set({ order: index }).where(eq(services.id, id))),
  );
  revalidatePath("/");
  revalidatePath("/admin/services");
}
