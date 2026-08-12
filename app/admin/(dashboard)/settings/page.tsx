import { getSiteSettings } from "@/lib/data/settings";
import SettingsForm from "./SettingsForm";

export default async function SettingsPage() {
  const settings = await getSiteSettings();

  return (
    <div>
      <h1 className="text-xl font-bold text-ink">Dados de contato</h1>
      <p className="mt-1 text-sm text-muted">
        Nome, telefone, WhatsApp, endereço, horário e redes sociais exibidos na landing.
      </p>
      <div className="mt-6">
        <SettingsForm settings={settings} />
      </div>
    </div>
  );
}
