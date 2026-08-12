"use client";

import { useState, type FormEvent } from "react";
import { waLink } from "@/lib/utils";

export default function ContactForm({ whatsappDigits }: { whatsappDigits: string }) {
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
    window.open(waLink(whatsappDigits, text), "_blank", "noopener,noreferrer");
  }

  return (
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
  );
}
