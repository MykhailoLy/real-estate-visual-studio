"use client";

import { useState } from "react";
import TrackedOutboundLink from "@/components/analytics/TrackedOutboundLink";
import { inquiryEmail, inquiryMailto } from "@/lib/inquiry-email";

export default function ProjectQuote({
  service,
  unit,
}: {
  service: string;
  unit: "images" | "floors";
}) {
  const [quantity, setQuantity] = useState("");
  const [deadline, setDeadline] = useState("");
  const href = inquiryMailto(`Project quote · ${service}`, [
    `I'd like a quote for ${service}.`,
    "",
    `Number of ${unit}: ${quantity}`,
    `Requested deadline: ${deadline}`,
  ]);

  return (
    <details id="project-quote" className="mt-4 max-w-xl scroll-mt-40 rounded-xl border border-border bg-surface">
      <summary className="cursor-pointer rounded-xl px-5 py-3 text-sm font-semibold text-primary focus-visible:outline-2">
        Get a project quote
      </summary>
      <div className="space-y-4 border-t border-border px-5 py-4">
        <p className="text-sm text-muted">
          Request a {service} quote from {inquiryEmail}. Add your project details here or in the email draft.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-semibold text-primary">
            Number of {unit}
            <input type="number" min="1" step="1" value={quantity}
              onChange={(e) => setQuantity(e.target.validity.valid ? e.target.value : "")}
              className="mt-1 block min-h-11 w-full rounded-lg border border-border bg-white px-3" />
          </label>
          <label className="text-sm font-semibold text-primary">
            Requested deadline
            <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)}
              className="mt-1 block min-h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3" />
          </label>
        </div>
        <TrackedOutboundLink href={href} analyticsLocation="project_quote"
          className="inline-flex min-h-11 items-center rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-primary-light">
          Open email draft
        </TrackedOutboundLink>
      </div>
    </details>
  );
}
