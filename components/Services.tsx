import { Battery, Car, Gauge, Settings, Shield, Wrench, type LucideIcon } from "lucide-react";
import { getServices } from "@/lib/data/services";

const icons: Record<string, LucideIcon> = {
  wrench: Wrench,
  gauge: Gauge,
  battery: Battery,
  car: Car,
  settings: Settings,
  shield: Shield,
};

export default async function Services() {
  const services = await getServices();

  return (
    <section id="servicos" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      <div className="max-w-xl">
        <h2 className="text-3xl font-bold text-ink sm:text-4xl">Nossos serviços</h2>
        <p className="mt-3 text-muted">
          Do check-up de rotina ao reparo mais complexo — tudo com diagnóstico
          transparente antes de qualquer serviço.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = icons[service.icon] ?? Wrench;
          return (
            <div
              key={service.id}
              className="rounded-2xl border border-border bg-background p-6 transition hover:border-primary/40 hover:shadow-sm"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary-dark">
                <Icon size={20} />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink">{service.title}</h3>
              <p className="mt-2 text-sm text-muted">{service.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
