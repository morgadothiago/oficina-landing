import { getGalleryImages } from "@/lib/data/gallery";
import GalleryAdmin from "./GalleryAdmin";

export default async function GalleryPage() {
  const images = await getGalleryImages();

  return (
    <div>
      <h1 className="text-xl font-bold text-ink">Galeria</h1>
      <p className="mt-1 text-sm text-muted">Fotos da oficina exibidas na landing. Arraste pra reordenar.</p>
      <div className="mt-6">
        <GalleryAdmin key={images.map((i) => i.id).join(",")} images={images} />
      </div>
    </div>
  );
}
