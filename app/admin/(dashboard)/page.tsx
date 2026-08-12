import { getServices } from "@/lib/data/services";
import { getTestimonials } from "@/lib/data/testimonials";
import { getGalleryImages } from "@/lib/data/gallery";
import { getStats } from "@/lib/data/stats";

export default async function AdminDashboard() {
  const [services, testimonials, gallery, stats] = await Promise.all([
    getServices(),
    getTestimonials(),
    getGalleryImages(),
    getStats(),
  ]);

  const cards = [
    { label: "Serviços", value: services.length },
    { label: "Depoimentos", value: testimonials.length },
    { label: "Fotos na galeria", value: gallery.length },
    { label: "Stats", value: stats.length },
  ];

  return (
    <div>
      <h1 className="text-xl font-bold text-ink">Dashboard</h1>
      <p className="mt-1 text-sm text-muted">Resumo do conteúdo publicado na landing.</p>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-xl border border-border p-4 text-center">
            <div className="text-2xl font-bold text-primary-dark">{c.value}</div>
            <div className="mt-1 text-xs text-muted">{c.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
