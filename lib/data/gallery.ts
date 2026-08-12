import { getDb } from "@/lib/db";
import { galleryImages } from "@/lib/db/schema";
import { asc } from "drizzle-orm";

export async function getGalleryImages() {
  return getDb().select().from(galleryImages).orderBy(asc(galleryImages.order));
}
