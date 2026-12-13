"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import TrackedOutboundLink from "@/components/analytics/TrackedOutboundLink";

const email = "hello@picchuspot.com";
const copy = {
  en: {
    question: "What do you need for this property?",
    options: [
      "Photo editing and final checks",
      "Virtual staging",
      "Floor plans from sketches or scans",
      "Video editing and Reels",
      "360° tours from your panoramas",
    ],
    hint: "Choose any that apply. Add quantities and your deadline in the email. No files or account needed.",
    action: "Open email draft",
    manual: "Or copy the request for",
    subject: "Studio trial · One property",
    intro: "I'd like a quote for a paid trial on one property.",
    services: "Services",
    details: ["Number of photos or other files", "Deadline and time zone", "Style and export preferences", "Typical shoots per month (optional)"],
  },
  es: {
    question: "¿Qué necesitas para este inmueble?",
    options: [
      "Edición de fotos y revisión final",
      "Virtual staging",
      "Planos a partir de croquis o escaneos",
      "Montaje de vídeo y Reels",
      "Tours 360° con tus panorámicas",
    ],
    hint: "Elige las opciones que quieras. Añade las cantidades y la fecha de entrega en el correo. No hace falta registrarse ni adjuntar archivos.",
    action: "Abrir borrador de correo",
    manual: "O copia la solicitud para",
    subject: "Prueba para estudios · Un inmueble",
    intro: "Me gustaría pedir presupuesto para una prueba de pago con un inmueble.",
    services: "Servicios",
    details: ["Cantidad de fotos u otros archivos", "Fecha de entrega y zona horaria", "Estilo y formatos de entrega", "Sesiones al mes (opcional)"],
  },
};

export default function StudioQuote({ locale }: { locale: "en" | "es" }) {
  const text = copy[locale];
  const [selected, setSelected] = useState<string[]>([]);
  const body = [
    text.intro,
    "",
    `${text.services}: ${selected.join(", ")}`,
    ...text.details.map((label) => `${label}: `),
  ].join("\r\n");

  return (
    <div>
      <fieldset aria-describedby="studio-quote-hint">
        <legend className="text-xl font-semibold">{text.question}</legend>
        <p id="studio-quote-hint" className="mt-2 text-sm leading-6 text-white/80">
          {text.hint}
        </p>
        <div className="my-4 divide-y divide-white/20 border-y border-white/20">
          {text.options.map((option) => (
            <label key={option} className="flex min-h-12 cursor-pointer items-center gap-3 py-2">
              <input
                type="checkbox"
                checked={selected.includes(option)}
                onChange={(event) => {
                  const checked = event.currentTarget.checked;
                  setSelected((items) => checked
                    ? [...items, option]
                    : items.filter((item) => item !== option));
                }}
                className="size-5 shrink-0 cursor-pointer accent-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>
      <TrackedOutboundLink
        href={`mailto:${email}?subject=${encodeURIComponent(text.subject)}&body=${encodeURIComponent(body)}`}
        analyticsLocation="studio_trial"
        className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-secondary px-5 py-3 font-semibold text-primary transition-colors hover:bg-secondary-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        <Mail className="size-5" aria-hidden />
        {text.action}
      </TrackedOutboundLink>
      <details className="mt-3 text-sm leading-6">
        <summary className="min-h-11 cursor-pointer py-2 text-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          {text.manual} <span className="font-semibold text-white">{email}</span>
        </summary>
        <p className="select-all rounded-lg bg-white/10 p-4 whitespace-pre-line">{body}</p>
      </details>
    </div>
  );
}
