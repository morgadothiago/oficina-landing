import { galleryPlaceholders } from "@/lib/config";

export default function Gallery() {
  return (
    <section id="galeria" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      <div className="max-w-xl">
        <h2 className="text-3xl font-bold text-ink sm:text-4xl">Nosso trabalho</h2>
        <p className="mt-3 text-muted">
          Alguns registros da oficina e dos serviços realizados.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {galleryPlaceholders.map((n) => (
          <div
            key={n}
            className="flex aspect-square items-center justify-center rounded-xl border border-border bg-surface-alt text-sm text-muted"
          >
            Foto {n}
          </div>
        ))}
      </div>
    </section>
  );
}
