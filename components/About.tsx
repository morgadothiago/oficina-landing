import { getStats } from "@/lib/data/stats";

export default async function About() {
  const stats = await getStats();

  return (
    <section id="sobre" className="bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-3xl font-bold text-ink sm:text-4xl">Sobre a oficina</h2>
            <p className="mt-4 text-muted">
              Somos uma equipe de mecânicos certificados atendendo a região há
              mais de 15 anos. Trabalhamos com peças de procedência garantida,
              orçamento sempre transparente e prazo combinado na entrega —
              sem enrolação.
            </p>
            <p className="mt-4 text-muted">
              Atendemos carros de todas as marcas e modelos, com estrutura
              equipada pra diagnóstico eletrônico e mecânica pesada.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.id}
                className="rounded-2xl border border-border bg-background p-6 text-center"
              >
                <div className="text-2xl font-extrabold text-primary-dark sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-muted sm:text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
