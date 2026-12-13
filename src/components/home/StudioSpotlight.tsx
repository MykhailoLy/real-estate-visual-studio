import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const copy = {
  en: {
    audience: "For photographers & studios",
    heading: "Remote post-production",
    description: "We edit each shoot in your style. You deliver it under your brand.",
    action: "See the studio workflow",
    href: "/for-studios",
  },
  es: {
    audience: "Para fotógrafos y estudios",
    heading: "Posproducción a distancia",
    description: "Editamos cada sesión a tu estilo. Tú entregas los archivos con tu marca.",
    action: "Ver cómo trabajamos",
    href: "/es/for-studios",
  },
};

export default function StudioSpotlight({ locale }: { locale: "en" | "es" }) {
  const text = copy[locale];

  return (
    <aside
      aria-labelledby="studio-heading"
      className="relative isolate mt-3 overflow-hidden rounded-2xl bg-primary text-white md:col-start-2 md:row-span-3 md:row-start-1 md:mt-0"
    >
      <Image
        src="/images/blog/virtual-staging-bedroom-after.jpg"
        alt=""
        fill
        loading="eager"
        sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1499px) 46vw, 678px"
        className="-z-20 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary via-primary/85 via-60% to-primary/60 xl:to-primary/10" />
      <div className="flex h-full flex-col items-start justify-center p-4 sm:p-7 xl:p-8">
        <p className="text-xs font-bold tracking-widest text-secondary-light uppercase">
          {text.audience}
        </p>
        <h2 id="studio-heading" className="mt-1 text-xl font-bold tracking-tight sm:mt-2 sm:text-2xl xl:text-3xl">
          {text.heading}
        </h2>
        <p className="mt-1 max-w-[34ch] text-sm text-white sm:mt-2 sm:text-base sm:leading-relaxed">
          {text.description}
        </p>
        <Link
          href={text.href}
          className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg bg-secondary px-4 py-2 text-sm font-bold text-primary transition-colors hover:bg-secondary-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:mt-4"
        >
          {text.action}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </aside>
  );
}
