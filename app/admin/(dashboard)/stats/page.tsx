import { asc } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { stats } from "@/lib/db/schema";
import StatsAdmin from "./StatsAdmin";

export default async function StatsPage() {
  const rows = await getDb().select().from(stats).orderBy(asc(stats.order));

  return (
    <div>
      <h1 className="text-xl font-bold text-ink">Stats (seção &quot;Sobre&quot;)</h1>
      <p className="mt-1 text-sm text-muted">
        Os números em destaque (ex: &quot;15+ anos de experiência&quot;). Arraste pra reordenar.
      </p>
      <div className="mt-6">
        <StatsAdmin key={rows.map((r) => r.id).join(",")} stats={rows} />
      </div>
    </div>
  );
}
