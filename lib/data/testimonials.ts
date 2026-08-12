import { getDb } from "@/lib/db";
import { testimonials } from "@/lib/db/schema";
import { asc } from "drizzle-orm";
import { testimonials as staticTestimonials } from "@/lib/config";

export async function getTestimonials() {
  const rows = await getDb().select().from(testimonials).orderBy(asc(testimonials.order));
  if (rows.length === 0) {
    return staticTestimonials.map((t, i) => ({
      id: -1 - i,
      name: t.name,
      car: t.car,
      quote: t.quote,
      rating: t.rating,
      order: i,
      createdAt: new Date(),
      updatedAt: new Date(),
    }));
  }
  return rows;
}
