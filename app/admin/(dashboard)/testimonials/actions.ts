"use server";

import { z } from "zod";
import { desc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { getDb } from "@/lib/db";
import { testimonials } from "@/lib/db/schema";

const schema = z.object({
  name: z.string().min(1),
  car: z.string().min(1),
  quote: z.string().min(1),
  rating: z.coerce.number().int().min(1).max(5),
});

export async function createTestimonialAction(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error("Não autorizado.");

  const parsed = schema.parse(Object.fromEntries(formData.entries()));
  const db = getDb();
  const [top] = await db
    .select({ order: testimonials.order })
    .from(testimonials)
    .orderBy(desc(testimonials.order))
    .limit(1);
  await db.insert(testimonials).values({ ...parsed, order: (top?.order ?? -1) + 1 });
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
}

export async function updateTestimonialAction(id: number, formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error("Não autorizado.");

  const parsed = schema.parse(Object.fromEntries(formData.entries()));
  await getDb()
    .update(testimonials)
    .set({ ...parsed, updatedAt: new Date() })
    .where(eq(testimonials.id, id));
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
}

export async function deleteTestimonialAction(id: number) {
  const session = await auth();
  if (!session?.user) throw new Error("Não autorizado.");

  await getDb().delete(testimonials).where(eq(testimonials.id, id));
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
}

export async function reorderTestimonialsAction(orderedIds: number[]) {
  const session = await auth();
  if (!session?.user) throw new Error("Não autorizado.");

  const db = getDb();
  await Promise.all(
    orderedIds.map((id, index) => db.update(testimonials).set({ order: index }).where(eq(testimonials.id, id))),
  );
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
}
