import { getDb } from "@/lib/db";
import { stats } from "@/lib/db/schema";
import { asc } from "drizzle-orm";
import { stats as staticStats } from "@/lib/config";

export async function getStats() {
  const rows = await getDb().select().from(stats).orderBy(asc(stats.order));
  if (rows.length === 0) {
    return staticStats.map((s, i) => ({ id: -1 - i, value: s.value, label: s.label, order: i }));
  }
  return rows;
}
