import { Phone, ShieldCheck } from "lucide-react";
import { getSiteSettings } from "@/lib/data/settings";
import { waLink } from "@/lib/utils";

export default async function Hero() {
  const settings = await getSiteSettings();

  return (
    <section id="top" className="relative overflow-hidden bg-surface">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary-dark">
            <ShieldCheck size={14} />
            Orçamento sem compromisso
          </span>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            {settings.tagline}
          </h1>

          <p className="mt-4 max-w-md text-base text-muted sm:text-lg">
            Manutenção, revisão e reparo automotivo com equipe especializada,
            peças de qualidade e prazo que a gente cumpre.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={waLink(settings.whatsappDigits, "Olá! Quero agendar um horário na oficina.")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-dark"
            >
              Agendar pelo WhatsApp
            </a>
            <a
              href={`tel:+${settings.phoneDigits}`}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-ink transition hover:bg-surface-alt"
            >
              <Phone size={16} />
              {settings.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-surface-alt">
          {/* Placeholder — troque por foto real da oficina (ou use a galeria) */}
          <div className="flex h-full w-full items-center justify-center text-sm text-muted">
            Foto da oficina aqui
          </div>
        </div>
      </div>
    </section>
  );
}
