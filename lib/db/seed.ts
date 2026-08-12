import bcrypt from "bcryptjs";
import { getDb } from "./index";
import { galleryImages, services, siteSettings, stats, testimonials, users } from "./schema";
import {
  services as staticServices,
  siteConfig,
  stats as staticStats,
  testimonials as staticTestimonials,
} from "../config";

async function main() {
  const db = getDb();

  console.log("Seeding site_settings...");
  await db
    .insert(siteSettings)
    .values({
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
    })
    .onConflictDoNothing({ target: siteSettings.id });

  console.log("Seeding stats...");
  for (const [index, s] of staticStats.entries()) {
    await db.insert(stats).values({ value: s.value, label: s.label, order: index });
  }

  console.log("Seeding services...");
  for (const [index, s] of staticServices.entries()) {
    await db.insert(services).values({
      icon: s.icon,
      title: s.title,
      description: s.description,
      order: index,
    });
  }

  console.log("Seeding testimonials...");
  for (const [index, t] of staticTestimonials.entries()) {
    await db.insert(testimonials).values({
      name: t.name,
      car: t.car,
      quote: t.quote,
      rating: t.rating,
      order: index,
    });
  }

  console.log("Gallery fica vazia (sem fotos reais ainda) — nenhuma seed.");
  void galleryImages;

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminEmail || !adminPassword) {
    throw new Error("ADMIN_EMAIL/ADMIN_PASSWORD ausentes em .env.local");
  }

  console.log("Criando usuário admin...");
  const passwordHash = await bcrypt.hash(adminPassword, 10);
  await db
    .insert(users)
    .values({ email: adminEmail, passwordHash, name: "Admin" })
    .onConflictDoUpdate({ target: users.email, set: { passwordHash } });

  console.log("Seed concluído.");
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
