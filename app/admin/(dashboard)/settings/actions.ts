"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { getDb } from "@/lib/db";
import { siteSettings } from "@/lib/db/schema";

const schema = z.object({
  name: z.string().min(1, "nome obrigatório"),
  tagline: z.string().min(1, "tagline obrigatória"),
  phoneDisplay: z.string().min(1, "telefone obrigatório"),
  phoneDigits: z.string().min(1, "telefone (dígitos) obrigatório"),
  whatsappDigits: z.string().min(1, "whatsapp obrigatório"),
  email: z.string().email("e-mail inválido"),
  address: z.string().min(1, "endereço obrigatório"),
  mapsEmbedSrc: z.string().url("URL do mapa inválida"),
  hoursDay1: z.string().min(1),
  hoursTime1: z.string().min(1),
  hoursDay2: z.string().min(1),
  hoursTime2: z.string().min(1),
  hoursDay3: z.string().min(1),
  hoursTime3: z.string().min(1),
  instagramUrl: z.string().url().optional().or(z.literal("")),
  facebookUrl: z.string().url().optional().or(z.literal("")),
});

export async function updateSettingsAction(_prev: string | undefined, formData: FormData) {
  const session = await auth();
  if (!session?.user) return "Não autorizado.";

  const parsed = schema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return "Dados inválidos: " + parsed.error.issues.map((i) => i.message).join(", ");
  }
  const d = parsed.data;

  await getDb()
    .insert(siteSettings)
    .values({
      id: 1,
      name: d.name,
      tagline: d.tagline,
      phoneDisplay: d.phoneDisplay,
      phoneDigits: d.phoneDigits,
      whatsappDigits: d.whatsappDigits,
      email: d.email,
      address: d.address,
      mapsEmbedSrc: d.mapsEmbedSrc,
      hours: [
        { days: d.hoursDay1, time: d.hoursTime1 },
        { days: d.hoursDay2, time: d.hoursTime2 },
        { days: d.hoursDay3, time: d.hoursTime3 },
      ],
      instagramUrl: d.instagramUrl || null,
      facebookUrl: d.facebookUrl || null,
    })
    .onConflictDoUpdate({
      target: siteSettings.id,
      set: {
        name: d.name,
        tagline: d.tagline,
        phoneDisplay: d.phoneDisplay,
        phoneDigits: d.phoneDigits,
        whatsappDigits: d.whatsappDigits,
        email: d.email,
        address: d.address,
        mapsEmbedSrc: d.mapsEmbedSrc,
        hours: [
          { days: d.hoursDay1, time: d.hoursTime1 },
          { days: d.hoursDay2, time: d.hoursTime2 },
          { days: d.hoursDay3, time: d.hoursTime3 },
        ],
        instagramUrl: d.instagramUrl || null,
        facebookUrl: d.facebookUrl || null,
        updatedAt: new Date(),
      },
    });

  revalidatePath("/");
  return "Salvo com sucesso!";
}
