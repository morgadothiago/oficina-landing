import { getSiteSettings } from "@/lib/data/settings";
import { waLink } from "@/lib/utils";
import HeaderClient from "./HeaderClient";

export default async function Header() {
  const settings = await getSiteSettings();
  const waHref = waLink(settings.whatsappDigits, "Olá! Quero agendar um horário na oficina.");

  return <HeaderClient name={settings.name} waHref={waHref} />;
}
