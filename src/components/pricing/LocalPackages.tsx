import { ArrowRight, Camera, LayoutGrid, Plane, Video, View } from "lucide-react";
import Container from "@/components/layout/Container";
import TrackedOutboundLink from "@/components/analytics/TrackedOutboundLink";
import { availabilityMailto, inquiryEmail } from "@/lib/inquiry-email";
import {
  getLocalPricingPresentation,
  type LocalPricingLocale,
  type LocalPricingServiceId,
} from "@/lib/pricing/local-catalog";

const LOCAL_PRICING_CARDS: readonly {
  id: string;
  serviceId: LocalPricingServiceId;
  icon: typeof Camera;
}[] = [
  {
    id: "real-estate-photography",
    serviceId: "photography",
    icon: Camera,
  },
  {
    id: "360-virtual-tours",
    serviceId: "360-tours",
    icon: View,
  },
  {
    id: "property-video-tours",
    serviceId: "video-tours",
    icon: Video,
  },
  {
    id: "drone-aerial-media",
    serviceId: "drone-photography",
    icon: Plane,
  },
  {
    id: "2d-floor-plan",
    serviceId: "floor-plan-2d",
    icon: LayoutGrid,
  },
];

export default function LocalPackages({ locale }: { locale: LocalPricingLocale }) {
  const es = locale === "es";
  return (
    <section id="full-listing-packages" className="scroll-mt-32 border-b border-stone-200 bg-stone-50 py-16 lg:py-24">
      <Container>
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-dark">
            {es ? "Tarifas locales" : "Local pricing"}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary lg:text-5xl">
            {es ? "Paquetes en Alicante y la Costa Blanca" : "Alicante & Costa Blanca packages"}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted lg:text-lg">
            {es
              ? "Elige un servicio y consulta una fecha por correo. Indica el municipio y la fecha aproximada. Te responderemos a la dirección desde la que escribas."
              : "Choose a service and email us your municipality and approximate date. We’ll reply to your email to confirm availability."}
            {" "}<span className="break-words">{inquiryEmail}</span>
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {LOCAL_PRICING_CARDS.map((card) => {
            const pricing = getLocalPricingPresentation(card.serviceId, locale);
            const Icon = card.icon;

            return (
              <article
                key={card.serviceId}
                id={card.id}
                className="scroll-mt-32 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm lg:p-7"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xl font-bold leading-tight text-primary">
                      {pricing.serviceLabel}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-secondary-dark">
                      {pricing.overviewPriceLabel}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 divide-y divide-stone-100 border-t border-stone-100">
                  {pricing.rows.map((row) => (
                    <li key={row.id} className="py-3.5 first:pt-4">
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                        <div className="text-sm text-foreground">
                          {row.packageLabel && (
                            <span className="font-bold text-primary">
                              {row.packageLabel}
                              {row.detailLabel ? " — " : ""}
                            </span>
                          )}
                          {row.detailLabel}
                        </div>
                        <span className="shrink-0 text-sm font-bold text-primary">
                          {row.priceLabel}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>

                <TrackedOutboundLink
                  href={availabilityMailto(pricing.serviceLabel, locale)}
                  analyticsLocation="local_pricing"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-light"
                >
                  {es ? "Consultar fecha por correo" : "Request availability by email"}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </TrackedOutboundLink>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
