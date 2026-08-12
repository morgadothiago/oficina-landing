"use client";

import { useActionState } from "react";
import type { SiteSettings } from "@/lib/db/schema";
import { updateSettingsAction } from "./actions";

function Field({
  label,
  name,
  defaultValue,
  type = "text",
}: {
  label: string;
  name: string;
  defaultValue: string;
  type?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        defaultValue={defaultValue}
        className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-ink outline-none focus:border-primary"
      />
    </div>
  );
}

export default function SettingsForm({ settings }: { settings: SiteSettings }) {
  const [message, formAction, pending] = useActionState(updateSettingsAction, undefined);
  const hours = settings.hours ?? [];

  return (
    <form action={formAction} className="max-w-2xl space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nome da oficina" name="name" defaultValue={settings.name} />
        <Field label="Tagline" name="tagline" defaultValue={settings.tagline} />
        <Field label="Telefone (exibição)" name="phoneDisplay" defaultValue={settings.phoneDisplay} />
        <Field label="Telefone (só dígitos, com DDI)" name="phoneDigits" defaultValue={settings.phoneDigits} />
        <Field label="WhatsApp (só dígitos, com DDI)" name="whatsappDigits" defaultValue={settings.whatsappDigits} />
        <Field label="E-mail" name="email" type="email" defaultValue={settings.email} />
      </div>

      <Field label="Endereço" name="address" defaultValue={settings.address} />
      <Field label="URL embed do Google Maps" name="mapsEmbedSrc" defaultValue={settings.mapsEmbedSrc} />

      <div>
        <p className="text-sm font-medium text-ink">Horário de funcionamento</p>
        <div className="mt-2 space-y-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="grid grid-cols-2 gap-2">
              <input
                name={`hoursDay${i + 1}`}
                defaultValue={hours[i]?.days ?? ""}
                placeholder="Ex: Segunda a Sexta"
                className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-ink outline-none focus:border-primary"
              />
              <input
                name={`hoursTime${i + 1}`}
                defaultValue={hours[i]?.time ?? ""}
                placeholder="Ex: 08:00 – 18:00"
                className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-ink outline-none focus:border-primary"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Instagram (URL)" name="instagramUrl" defaultValue={settings.instagramUrl ?? ""} />
        <Field label="Facebook (URL)" name="facebookUrl" defaultValue={settings.facebookUrl ?? ""} />
      </div>

      {message && <p className="text-sm text-primary-dark">{message}</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:opacity-60"
      >
        {pending ? "Salvando..." : "Salvar"}
      </button>
    </form>
  );
}
