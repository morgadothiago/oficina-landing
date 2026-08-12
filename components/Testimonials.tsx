import { Star } from "lucide-react";
import { getTestimonials } from "@/lib/data/testimonials";

export default async function Testimonials() {
  const testimonials = await getTestimonials();

  return (
    <section id="depoimentos" className="bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold text-ink sm:text-4xl">O que dizem os clientes</h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.id} className="rounded-2xl border border-border bg-background p-6">
              <div className="flex gap-1 text-primary">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < t.rating ? "currentColor" : "none"}
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <p className="mt-4 text-sm text-ink">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-4 text-sm font-semibold text-ink">{t.name}</div>
              <div className="text-xs text-muted">{t.car}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
