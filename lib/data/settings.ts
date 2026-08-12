import { getDb } from "@/lib/db";
import { siteSettings } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { siteConfig } from "@/lib/config";

export async function getSiteSettings() {
  const [row] = await getDb().select().from(siteSettings).where(eq(siteSettings.id, 1)).limit(1);

  if (!row) {
    // Fallback pros valores estáticos se o seed ainda não rodou —
    // não quebra a home antes da migração pro banco.
    return {
      id: 1,
      name: siteConfig.name,
      tagline: siteConfig.tagline,
      phoneDisplay: siteConfig.phoneDisplay,
      phoneDigits: siteConfig.phoneDigits,
      whatsappDigits: siteConfig.whatsappDigits,
      email: siteConfig.email,
      address: siteConfig.address,
      mapsEmbedSrc: siteConfig.mapsEmbedSrc,
      hours: siteConfig.hours,
      instagramUrl: siteConfig.social.instagram,
      facebookUrl: siteConfig.social.facebook,
      updatedAt: new Date(),
    };
  }

  return row;
}
