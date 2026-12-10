import ProjectQuote from "@/components/pricing/ProjectQuote";
import type { Metadata } from "next";
import { Paintbrush, Wrench, Trees, Layers } from "lucide-react";
import ServicePage from "@/components/pricing/ServicePage";
import { CatalogPriceText } from "@/components/pricing/currency-client";
import { localizedAlternates } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { serviceSchema, breadcrumbSchema } from "@/lib/structured-data";
import { absoluteUrl } from "@/lib/seo";
import {
  RENOVATION_EXTERNAL_OPTIONS,
  RENOVATION_INTERNAL_OPTIONS,
} from "@/data/order-options";

export const metadata: Metadata = {
  title: "Virtual Renovation",
  description:
    "Show renovation potential with realistic visual updates for finishes, fixtures, layouts, materials, and property presentation. Option-based pricing.",
  alternates: localizedAlternates({
    canonicalPath: "/pricing/virtual-renovation",
    englishPath: "/pricing/virtual-renovation",
    spanishPath: "/es/pricing/virtual-renovation",
  }),
};

const INTERNAL = RENOVATION_INTERNAL_OPTIONS;
const EXTERNAL = RENOVATION_EXTERNAL_OPTIONS;

export default function VirtualRenovationPricingPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Virtual Renovation",
            description:
              "Show renovation potential with realistic visual updates for finishes, fixtures, layouts, materials, and property presentation. Option-based pricing.",
            url: absoluteUrl("/pricing/virtual-renovation"),
          }),
          breadcrumbSchema([
            { name: "Home", item: absoluteUrl("/") },
            { name: "Pricing", item: absoluteUrl("/pricing") },
            {
              name: "Virtual Renovation",
              item: absoluteUrl("/pricing/virtual-renovation"),
            },
          ]),
        ]}
      />
      <ServicePage
      serviceSlug="virtual-renovation"
      portfolioViewerVariant="photo"
      placeholderVariant="virtual-renovation"
      eyebrow="Virtual Renovation"
      title="Virtual Renovation Pricing"
      description="Show renovation potential with realistic visual updates for finishes, fixtures, layouts, materials, and property presentation."
      priceLine="Option-based pricing"
      orderHref="/dashboard/orders/new/virtual-renovation"
      orderLabel="Order Virtual Renovation"
      quoteAction={<ProjectQuote service="Virtual Renovation" unit="images" />}
      whenToUseTitle="When to use Virtual Renovation"
      whenToUseDescription="Virtual renovation helps buyers and sellers see the potential of a property without construction — turning dated or empty spaces into confident listing visuals."
      useCases={[
        {
          icon: Paintbrush,
          title: "Outdated interiors",
          description: "Update tired finishes, flooring, and fixtures to show modern styling without physical work.",
        },
        {
          icon: Wrench,
          title: "Renovation concepts",
          description: "Show kitchen, bathroom, or structural renovation concepts to attract renovation buyers.",
        },
        {
          icon: Trees,
          title: "Buyer visualization",
          description: "Help buyers imagine how the property could look with their preferred materials and style.",
        },
        {
          icon: Layers,
          title: "Pre-sale improvement ideas",
          description: "Demonstrate renovation ROI to sellers before they commit to physical changes.",
        },
      ]}
      whatItIsTitle="Visual renovation concepts for listing presentation"
      whatItIsBody="We create realistic renovation visuals that help buyers understand how a space could look with updated finishes, materials, fixtures, or design direction."
      whatItIsBullets={[
        "Internal and external renovation options available",
        "Flooring, walls, kitchens, bathrooms, fixtures, and more",
        "Pools, landscaping, and exterior upgrades",
        "Stack multiple options on one image",
        "Unlimited revisions for 30 days from first delivery",
        "High-resolution JPG delivery in 24–48h",
      ]}
      beforeYouOrderDescription="Send the original photo with clear instructions about what to change, keep, and reference materials if you have them."
      uploadItems={[
        {
          label: "Original photo",
          required: true,
          hint: "JPG or PNG, well-lit, straight angle if possible",
        },
        {
          label: "Renovation instructions",
          required: true,
          hint: "Describe the transformation you want for each image",
        },
        {
          label: "Elements to keep",
          hint: "Anything that must stay exactly as it is",
        },
        {
          label: "Elements to replace or remove",
          hint: "Specific items, walls, fixtures, or finishes to change",
        },
        {
          label: "Preferred materials or style",
          hint: "Wood, marble, modern, Hamptons, etc.",
        },
        {
          label: "Reference image or link",
          hint: "Strongly recommended for kitchen and bathroom fit-outs",
        },
      ]}
      uploadFootnote="Required fields are marked *. Detailed per-image instructions always produce the best results."
      pricingTitle="Virtual Renovation pricing"
      pricingDescription="Select only the options you need. Pricing is per option, per image — stack as many as required."
      pricingCards={INTERNAL.slice(0, 6).map((row) => ({
        label: row.label,
        price: <CatalogPriceText priceKey={row.priceKey} />,
        unit: "per image",
        note: row.description,
      }))}
      pricingFootnote={
        <details className="rounded-xl border border-border bg-surface px-5 py-4">
          <summary className="cursor-pointer font-semibold text-primary">
            More interior options and exterior prices
          </summary>
          {[
            { title: "More interior options", options: INTERNAL.slice(6) },
            { title: "Exterior options", options: EXTERNAL },
          ].map(({ title, options }) => (
            <div key={title} className="mt-5">
              <h3 className="font-bold text-primary">{title}</h3>
              <dl className="mt-2 divide-y divide-border">
                {options.map((row) => (
                  <div key={row.id} className="flex justify-between gap-4 py-2">
                    <dt>{row.label}</dt>
                    <dd className="shrink-0"><CatalogPriceText priceKey={row.priceKey} suffix=" / image" /></dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </details>
      }
      faqTitle="Virtual Renovation questions"
      faqItems={[
        {
          question: "How does option-based pricing work?",
          answer: "Each renovation option has a fixed price per image. Your total is the sum of the options you select for each image. Add more images and more options as needed.",
        },
        {
          question: "Can I combine multiple options on one image?",
          answer: "Yes. Most renovation orders combine several options — for example, Replace Flooring + Replace Walls + Add or Complete Kitchen Fit Out in one image.",
        },
        {
          question: "Do I need a reference image for the style?",
          answer: "For kitchens and bathrooms especially, a reference image or link helps our editors match the finish direction closely. For simpler changes like flooring colour, a description is enough.",
        },
        {
          question: "Are external options separate from internal options?",
          answer: "Yes. Internal options cover rooms and interiors. External options cover pools, landscaping, driveways, roofs, and exterior walls. Both can be combined on exterior images.",
        },
        {
          question: "Can you add a pool to an exterior image?",
          answer: "Yes. Pool-only, pool with surrounds, and pool cover removal are all available as external renovation options.",
        },
        {
          question: "What should I send in my brief?",
          answer: "The original photo, a list of options, what to keep, what to change, preferred materials, and any reference images. Detailed briefs per image always produce the best results.",
        },
        {
          question: "How long does it take?",
          answer: "Standard delivery is 24–48 hours from when we receive your photos and instructions. Complex full-room renovations may take slightly longer — we'll confirm at order.",
        },
        {
          question: "Are revisions included?",
          answer: "Yes. Unlimited revisions are included for 30 calendar days from first delivery, provided the changes stay within the original brief, overall style, and design direction.",
        },
      ]}
      ctaTitle="Ready to renovate digitally?"
      ctaSubtitle="Upload your photos, describe the renovation, and receive market-ready images in 24–48 hours."
    />
    </>
  );
}
