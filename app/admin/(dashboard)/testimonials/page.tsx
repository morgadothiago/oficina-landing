import { asc } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { testimonials } from "@/lib/db/schema";
import TestimonialsAdmin from "./TestimonialsAdmin";

export default async function TestimonialsPage() {
  const rows = await getDb().select().from(testimonials).orderBy(asc(testimonials.order));

  return (
    <div>
      <h1 className="text-xl font-bold text-ink">Depoimentos</h1>
      <p className="mt-1 text-sm text-muted">Avaliações de clientes exibidas na landing.</p>
      <div className="mt-6">
        <TestimonialsAdmin key={rows.map((r) => r.id).join(",")} testimonials={rows} />
      </div>
    </div>
  );
}
