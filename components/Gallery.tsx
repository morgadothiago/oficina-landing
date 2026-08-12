import { getGalleryImages } from "@/lib/data/gallery";

export default async function Gallery() {
  const images = await getGalleryImages();

  return (
    <section id="galeria" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      <div className="max-w-xl">
        <h2 className="text-3xl font-bold text-ink sm:text-4xl">Nosso trabalho</h2>
        <p className="mt-3 text-muted">
          Alguns registros da oficina e dos serviços realizados.
        </p>
      </div>

      {images.length === 0 ? (
        <div className="mt-10 rounded-xl border border-dashed border-border p-10 text-center text-sm text-muted">
          Nenhuma foto publicada ainda.
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {images.map((img) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={img.id}
              src={img.url}
              alt={img.alt ?? ""}
              className="aspect-square w-full rounded-xl border border-border object-cover"
            />
          ))}
        </div>
      )}
    </section>
  );
}
