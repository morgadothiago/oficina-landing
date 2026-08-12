import { asc } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { services } from "@/lib/db/schema";
import ServicesAdmin from "./ServicesAdmin";

export default async function ServicesPage() {
  const rows = await getDb().select().from(services).orderBy(asc(services.order));

  return (
    <div>
      <h1 className="text-xl font-bold text-ink">Serviços</h1>
      <p className="mt-1 text-sm text-muted">Cards exibidos na seção &quot;Nossos serviços&quot;.</p>
      <div className="mt-6">
        <ServicesAdmin key={rows.map((r) => r.id).join(",")} services={rows} />
      </div>
    </div>
  );
}
