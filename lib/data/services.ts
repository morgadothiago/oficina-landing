import { getDb } from "@/lib/db";
import { services } from "@/lib/db/schema";
import { asc } from "drizzle-orm";
import { services as staticServices } from "@/lib/config";

export async function getServices() {
  const rows = await getDb().select().from(services).orderBy(asc(services.order));
  if (rows.length === 0) {
    return staticServices.map((s, i) => ({
      id: -1 - i,
      icon: s.icon,
      title: s.title,
      description: s.description,
      order: i,
      createdAt: new Date(),
      updatedAt: new Date(),
    }));
  }
  return rows;
}
