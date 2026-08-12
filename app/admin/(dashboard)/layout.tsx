import { redirect } from "next/navigation";
import Link from "next/link";
import { auth, signOut } from "@/auth";

const navLinks = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/settings", label: "Dados de contato" },
  { href: "/admin/stats", label: "Stats" },
  { href: "/admin/services", label: "Serviços" },
  { href: "/admin/testimonials", label: "Depoimentos" },
  { href: "/admin/gallery", label: "Galeria" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  // Dupla proteção: junto do proxy.ts, que já bloqueia /admin/* sem sessão.
  // pathname aqui não está disponível fora de request context, então
  // simplesmente checamos sessão — quem cair em /admin/login sem sessão
  // segue normalmente (a própria página de login não passa por este guard
  // de redirect, pois login não tem sessão por definição).
  if (!session?.user) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-surface">
      <div className="mx-auto flex max-w-6xl gap-8 px-4 py-8 sm:px-6">
        <aside className="w-56 shrink-0">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-surface-alt"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/admin/login" });
            }}
            className="mt-6"
          >
            <button
              type="submit"
              className="w-full rounded-lg border border-border px-3 py-2 text-left text-sm font-medium text-muted hover:bg-surface-alt"
            >
              Sair
            </button>
          </form>
        </aside>

        <main className="flex-1 rounded-2xl border border-border bg-background p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
