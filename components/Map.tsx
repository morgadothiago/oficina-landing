import { siteConfig } from "@/lib/config";

export default function Map() {
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 md:pb-24">
        <div className="overflow-hidden rounded-2xl border border-border">
          <iframe
            title="Localização da oficina"
            src={siteConfig.mapsEmbedSrc}
            width="100%"
            height="360"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block"
          />
        </div>
      </div>
    </section>
  );
}
