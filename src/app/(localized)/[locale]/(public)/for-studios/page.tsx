import StudioPage from "@/components/studios/StudioPage";
import { spanishMetadata } from "../seo";

export const metadata = spanishMetadata({
  title: "Posproducción inmobiliaria para fotógrafos y estudios",
  description:
    "Edición de fotos y vídeo, virtual staging y planos para estudios de fotografía inmobiliaria. Consulta un ejemplo y pide presupuesto para una prueba de pago.",
  path: "/es/for-studios",
  englishPath: "/for-studios",
});

export default function SpanishForStudiosPage() {
  return <StudioPage locale="es" />;
}
