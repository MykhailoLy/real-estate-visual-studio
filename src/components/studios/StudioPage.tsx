import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import Container from "@/components/layout/Container";
import StudioComparison from "./StudioComparison";
import StudioQuote from "./StudioQuote";

const copy = {
  en: {
    audience: "For photographers & media teams",
    title: "Real estate post‑production for studios",
    lead: "Send one shoot or your weekly batch. We match your reference photos, check the full set and return files ready to deliver under your brand.",
    action: "Get a quote",
    sampleLink: "Sample delivery",
    example: "Sample assignment",
    heading: "One property, 25 photos and a reel",
    brief: "A photographer needs a bright, natural edit, a smaller set for the listing site and a vertical video for the agent.",
    gallery: "Browse the gallery",
    steps: [
      {
        title: "What you send",
        description: "The original exposures for 25 views, walkthrough clips, a reference gallery and your file naming rules.",
      },
      {
        title: "What we check",
        description: "We compare wall color and brightness from room to room, check window edges and verticals, then review the video cut and file count.",
      },
      {
        title: "What you receive",
        description: "25 full-size JPGs, 25 web copies in the same order and a 30-second vertical MP4. You review the set and handle client delivery.",
      },
    ],
    trial: "Paid trial",
    quote: "Start with one property",
    terms: "We agree on the scope, price, deadline and revisions before work starts. If you like the result, the approved set becomes the reference for your next shoots.",
    rates: "See individual service prices",
  },
  es: {
    audience: "Para fotógrafos y estudios",
    title: "Posproducción de fotografía inmobiliaria",
    lead: "Delega una sesión o la edición de cada semana. Seguimos el estilo de tus fotos de referencia y revisamos cada archivo para que lo entregues con tu marca.",
    action: "Pedir presupuesto",
    sampleLink: "Ver ejemplo",
    example: "Ejemplo de encargo",
    heading: "Un inmueble, 25 fotos y un reel",
    brief: "Un fotógrafo necesita una edición luminosa y natural, copias para el portal inmobiliario y un vídeo vertical para el agente.",
    gallery: "Ver la galería",
    steps: [
      {
        title: "Qué nos envías",
        description: "Las tomas originales de 25 encuadres, clips del recorrido, una galería de referencia y tus indicaciones para nombrar los archivos.",
      },
      {
        title: "Qué revisamos",
        description: "Comparamos el color de las paredes y la luz entre estancias. Revisamos los bordes de las ventanas, las verticales, el montaje y el número de archivos.",
      },
      {
        title: "Qué recibes",
        description: "25 JPG a máxima resolución, 25 copias para web en el mismo orden y un MP4 vertical de 30 segundos. Tú revisas el conjunto y lo entregas al cliente.",
      },
    ],
    trial: "Prueba de pago",
    quote: "Empieza con un inmueble",
    terms: "Antes de empezar acordamos el trabajo, el precio, la fecha de entrega y las revisiones. Si te encaja el resultado, usaremos esa sesión como referencia para las siguientes.",
    rates: "Consultar precios por servicio",
  },
};

export default function StudioPage({ locale }: { locale: "en" | "es" }) {
  const text = copy[locale];
  const prefix = locale === "es" ? "/es" : "";

  return (
    <>
      <section className="bg-ivory">
        <Container className="grid items-center gap-6 py-6 md:grid-cols-[0.94fr_1.06fr] md:gap-8 md:py-12 lg:gap-14 xl:py-16">
          <div>
            <p className="text-public-kicker font-bold text-secondary-dark uppercase">
              {text.audience}
            </p>
            <h1 className="mt-3 text-[2rem] leading-[1.08] font-bold tracking-tight text-balance text-primary sm:text-4xl lg:text-5xl xl:text-6xl">
              {text.title}
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted lg:text-public-lead">
              {text.lead}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 lg:gap-x-6">
              <a
                href="#studio-quote"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-white transition-colors hover:bg-primary-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                {text.action}
                <ArrowDown className="size-4" aria-hidden />
              </a>
              <a
                href="#sample-delivery"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline decoration-border-strong underline-offset-4 hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                {text.sampleLink}
              </a>
            </div>
          </div>
          <StudioComparison locale={locale} />
        </Container>
      </section>

      <section id="sample-delivery" className="scroll-mt-28 bg-white text-primary">
        <Container className="grid gap-6 py-10 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:py-16 xl:gap-24">
          <div>
            <p className="text-public-kicker font-bold text-secondary-dark uppercase">{text.example}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance lg:text-4xl">
              {text.heading}
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted">{text.brief}</p>
            <Link
              href={`${prefix}/gallery`}
              className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              {text.gallery}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <ol className="divide-y divide-border border-y border-border">
            {text.steps.map((step, index) => (
              <li key={step.title} className="flex items-baseline gap-4 py-5 sm:gap-7">
                <span aria-hidden className="font-semibold text-secondary-dark tabular-nums">0{index + 1}</span>
                <div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1 leading-relaxed text-muted lg:pr-48">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="studio-quote" className="scroll-mt-28 border-b border-white/20 bg-primary text-white">
        <Container className="grid gap-6 py-10 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:py-16 xl:gap-24">
          <div>
            <p className="text-public-kicker font-bold text-secondary-light uppercase">{text.trial}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance lg:text-4xl">
              {text.quote}
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-white/85">{text.terms}</p>
            <Link
              href={`${prefix}/pricing`}
              className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-secondary-light hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              {text.rates}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <StudioQuote locale={locale} />
        </Container>
      </section>
    </>
  );
}
