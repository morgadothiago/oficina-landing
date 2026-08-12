import { AtSign, Camera, Wrench } from "lucide-react";
import { getSiteSettings } from "@/lib/data/settings";

export default async function Footer() {
  const settings = await getSiteSettings();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2 text-sm font-semibold text-ink">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
            <Wrench size={16} />
          </span>
          {settings.name}
        </div>

        <div className="flex items-center gap-4">
          {settings.instagramUrl && (
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-muted transition hover:text-primary"
            >
              <Camera size={18} />
            </a>
          )}
          {settings.facebookUrl && (
            <a
              href={settings.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-muted transition hover:text-primary"
            >
              <AtSign size={18} />
            </a>
          )}
        </div>

        <p className="text-xs text-muted">
          © {new Date().getFullYear()} {settings.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
