import Link from "next/link";
import Container from "@/components/layout/Container";
import LocalPackages from "@/components/pricing/LocalPackages";
import { spanishMetadata } from "../seo";

export const metadata = spanishMetadata({
  title: "Fotografía inmobiliaria y tours 360° en Alicante y la Costa Blanca",
  description: "Consulta los paquetes de fotografía inmobiliaria y tours virtuales 360° en Alicante y la Costa Blanca y pide disponibilidad para tu inmueble.",
  path: "/es/local",
  englishPath: "/local",
});

export default function SpanishLocalPage() {
  return (
    <>
      <section className="bg-primary py-14 lg:py-20">
        <Container>
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white lg:text-6xl">
              Fotografía inmobiliaria y tours 360° en Alicante y la Costa Blanca
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/75 lg:text-lg">
              Fotografías de interiores y exteriores y recorridos virtuales para tu anuncio.
              Elige el paquete que encaje con tu inmueble.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#real-estate-photography" className="rounded-lg bg-secondary px-6 py-3 text-sm font-semibold text-primary-dark hover:bg-secondary-light">
                Ver paquetes de fotografía
              </Link>
              <Link href="#360-virtual-tours" className="rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10">
                Ver tours 360°
              </Link>
            </div>
          </div>
        </Container>
      </section>
      <LocalPackages locale="es" />
    </>
  );
}
