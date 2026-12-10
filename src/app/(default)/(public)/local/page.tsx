import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/layout/Container";
import CategoryServiceList, {
  type CategoryServiceItem,
} from "@/components/home/CategoryServiceList";
import CtaSection from "@/components/sections/CtaSection";
import LocalPackages from "@/components/pricing/LocalPackages";
import { availabilityMailto } from "@/lib/inquiry-email";
import { publicPageMetadata } from "@/lib/seo";

// ============================================================
// /local — Local Real Estate Media (Alicante & Costa Blanca)
//
// Detailed local-services destination. The image-led /pricing hub and
// second-row navigation land on the pricing cards below; availability
// and booking use the existing contact mailbox.
// ============================================================

export const metadata: Metadata = publicPageMetadata({
  title: "Local Real Estate Media — Alicante & Costa Blanca",
  description:
    "On-location real estate photography, video tours, 360 tours, drone media, and full listing packages across Alicante and Costa Blanca.",
  canonicalPath: "/local",
  spanishPath: "/es/local",
});

const ITEMS: CategoryServiceItem[] = [
  {
    id: "coverage-real-estate-photography",
    variant: "local-photography",
    name: "Real Estate Photography",
    ctaHref: availabilityMailto("Real Estate Photography", "en"),
    ctaLabel: "Request availability by email",
    description:
      "Professional HDR interiors and exteriors for apartments, villas, and rentals. Edited and listing-ready.",
  },
  {
    id: "coverage-360-virtual-tours",
    variant: "local-360-tour",
    name: "360 Virtual Tours",
    ctaHref: availabilityMailto("360 Virtual Tours", "en"),
    ctaLabel: "Request availability by email",
    description:
      "Walkthrough tours that let buyers explore the property remotely, hosted on the platform of your choice.",
  },
  {
    id: "coverage-property-video-tours",
    variant: "local-video",
    name: "Property Video Tours",
    ctaHref: availabilityMailto("Property Video Tours", "en"),
    ctaLabel: "Request availability by email",
    description:
      "Clean walkthrough videos optimised for listings, social media, and agency feeds.",
  },
  {
    id: "coverage-drone-aerial-media",
    variant: "local-drone",
    name: "Drone / Aerial Media",
    ctaHref: availabilityMailto("Drone / Aerial Media", "en"),
    ctaLabel: "Request availability by email",
    description:
      "Aerial photography and short videos via a licensed specialist where regulations permit.",
  },
  {
    id: "coverage-full-listing-packages",
    variant: "local-package",
    name: "Full Listing Media Packages",
    ctaHref: availabilityMailto("Full Listing Media Packages", "en"),
    ctaLabel: "Request availability by email",
    description:
      "Photography + video + tour bundled into a single shoot so the property is documented end-to-end in one visit.",
  },
];

export default function LocalServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary py-14 lg:py-20">
        <Container>
          <div className="max-w-3xl">
            <p className="text-secondary text-xs font-semibold tracking-[0.2em] uppercase mb-4">
              Local Real Estate Media
            </p>
            <h1 className="text-4xl lg:text-6xl font-bold text-white leading-[1.05] tracking-tight">
              On-location media in Alicante &amp; Costa Blanca.
            </h1>
            <p className="mt-5 text-base lg:text-lg text-white/75 leading-relaxed">
              Photography, video, 360 tours, and drone work for properties
              listed across the Costa Blanca region. We come to the
               property and capture the agreed media in a single visit.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-secondary text-primary-dark font-semibold rounded-lg hover:bg-secondary-light transition-colors text-sm"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center px-7 py-3.5 border border-white/40 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors text-sm"
              >
                See All Services
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <LocalPackages locale="en" />

      <CategoryServiceList
        eyebrow="Service Coverage"
        heading="What we shoot on location"
        intro="Explore the on-location services available for listings across Alicante and Costa Blanca."
        items={ITEMS}
      />

      <CtaSection
        title="Booking a property in Alicante or Costa Blanca?"
        subtitle="Send us the address and the deliverables you need — we'll come back with a fixed quote and the next available slot."
        primaryLabel="Request a Quote"
        primaryHref="/contact"
        secondaryLabel="Browse Remote Services"
        secondaryHref="/"
      />
    </>
  );
}
