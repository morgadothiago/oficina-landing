import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { getSiteSettings } from "@/lib/data/settings";
import ContactForm from "./ContactForm";

export default async function Contact() {
  const settings = await getSiteSettings();

  return (
    <section id="contato" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold text-ink sm:text-4xl">Fale com a gente</h2>
          <p className="mt-3 text-muted">
            Manda os dados que a gente responde rápido pelo WhatsApp.
          </p>

          <ul className="mt-8 space-y-4 text-sm text-ink">
            <li className="flex items-center gap-3">
              <MapPin size={18} className="shrink-0 text-primary" />
              {settings.address}
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="shrink-0 text-primary" />
              <a href={`tel:+${settings.phoneDigits}`} className="hover:underline">
                {settings.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="shrink-0 text-primary" />
              <a href={`mailto:${settings.email}`} className="hover:underline">
                {settings.email}
              </a>
            </li>
          </ul>

          <div className="mt-6 flex items-start gap-3 text-sm text-ink">
            <Clock size={18} className="mt-0.5 shrink-0 text-primary" />
            <ul className="space-y-1">
              {settings.hours.map((h) => (
                <li key={h.days} className="text-muted">
                  <span className="text-ink">{h.days}:</span> {h.time}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ContactForm whatsappDigits={settings.whatsappDigits} />
      </div>
    </section>
  );
}
