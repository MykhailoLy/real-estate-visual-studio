export const inquiryEmail = "hello@picchuspot.com";

export function inquiryMailto(subject: string, lines: string[]) {
  return `mailto:${inquiryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\r\n"))}`;
}

export function availabilityMailto(service: string, locale: "en" | "es") {
  return locale === "es"
    ? inquiryMailto(`Consulta de disponibilidad · ${service}`, [
        `Me gustaría consultar una fecha para: ${service}.`, "", "Municipio:", "Fecha aproximada:",
      ])
    : inquiryMailto(`Availability request · ${service}`, [
        `I'd like to check availability for: ${service}.`, "", "Municipality:", "Approximate date:",
      ]);
}
