import StudioPage from "@/components/studios/StudioPage";
import { publicPageMetadata } from "@/lib/seo";

export const metadata = publicPageMetadata({
  title: "Real Estate Post-Production for Photographers & Studios",
  description:
    "Outsource real estate photo editing, virtual staging, floor plans and video edits. See a sample delivery and request a quote for a paid trial on one property.",
  canonicalPath: "/for-studios",
  spanishPath: "/es/for-studios",
});

export default function ForStudiosPage() {
  return <StudioPage locale="en" />;
}
