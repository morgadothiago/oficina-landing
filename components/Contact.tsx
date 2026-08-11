"use client";

import { useState, type FormEvent } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig, waLink } from "@/lib/config";

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const text = [
      `Olá! Meu nome é ${name || "—"}.`,
      phone ? `Meu telefone: ${phone}.` : null,
      message ? `Mensagem: ${message}` : null,
    ]
      .filter(Boolean)
      .join(" ");
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contato" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold text-ink sm:text-4xl">Fale com a gente</h2>
          <p className="mt-3 text-muted">
            Manda os dados que a gente responde rápido pelo WhatsApp.
          </p>

          <ul className="mt-8 space-y-4 text-sm text-ink">
            <li className="flex items-center gap-3">
              <MapPin size={18} className="shrink-0 text-primary" />
              {siteConfig.address}
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="shrink-0 text-primary" />
              <a href={`tel:+${siteConfig.phoneDigits}`} className="hover:underline">
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="shrink-0 text-primary" />
              <a href={`mailto:${siteConfig.email}`} className="hover:underline">
                {siteConfig.email}
              </a>
            </li>
          </ul>

          <div className="mt-6 flex items-start gap-3 text-sm text-ink">
            <Clock size={18} className="mt-0.5 shrink-0 text-primary" />
            <ul className="space-y-1">
              {siteConfig.hours.map((h) => (
                <li key={h.days} className="text-muted">
                  <span className="text-ink">{h.days}:</span> {h.time}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
        >
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="text-sm font-medium text-ink">
                Nome
              </label>
              <input
                id="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-ink outline-none focus:border-primary"
                placeholder="Seu nome"
              />
            </div>
            <div>
              <label htmlFor="phone" className="text-sm font-medium text-ink">
                Telefone
              </label>
              <input
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-ink outline-none focus:border-primary"
                placeholder="(00) 00000-0000"
              />
            </div>
            <div>
              <label htmlFor="message" className="text-sm font-medium text-ink">
                Mensagem
              </label>
              <textarea
                id="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-ink outline-none focus:border-primary"
                placeholder="Conta o que seu carro precisa"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
            >
              Enviar pelo WhatsApp
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
