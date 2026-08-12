"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { getDb } from "@/lib/db";
import { galleryImages } from "@/lib/db/schema";

export async function reorderGalleryAction(orderedIds: number[]) {
  const session = await auth();
  if (!session?.user) throw new Error("Não autorizado.");

  const db = getDb();
  await Promise.all(
    orderedIds.map((id, index) => db.update(galleryImages).set({ order: index }).where(eq(galleryImages.id, id))),
  );
  revalidatePath("/");
  revalidatePath("/admin/gallery");
}
