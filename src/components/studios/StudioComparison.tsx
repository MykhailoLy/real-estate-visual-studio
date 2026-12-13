"use client";

import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";
import { useRef, useState } from "react";

const copy = {
  en: {
    before: "Before",
    after: "After",
    beforeAlt: "Living room with a dark sofa and a washed-out view through the windows",
    afterAlt: "The same room with lighter shadows and buildings visible outside",
    control: "Compare the original and edited photo",
    caption: "Interior edit · Shadows and window detail",
  },
  es: {
    before: "Antes",
    after: "Después",
    beforeAlt: "Salón con un sofá oscuro y vistas sobreexpuestas",
    afterAlt: "El mismo salón con sombras más suaves y los edificios visibles por la ventana",
    control: "Comparar la foto original y la editada",
    caption: "Edición de interiores · Sombras y vistas por la ventana",
  },
};

const sizes = "(max-width: 767px) calc(100vw - 2rem), (max-width: 1499px) 50vw, 710px";

export default function StudioComparison({ locale }: { locale: "en" | "es" }) {
  const text = copy[locale];
  const [split, setSplit] = useState(42);
  const splitOnPress = useRef(split);

  return (
    <figure>
      <div className="relative isolate overflow-hidden rounded-2xl bg-primary focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-primary">
        <Image
          src="/images/blog/photo-editing-window-view-after.webp"
          alt={text.afterAlt}
          width={1920}
          height={1279}
          sizes={sizes}
          loading="eager"
          className="h-auto w-full"
        />
        <Image
          src="/images/blog/photo-editing-window-view-before.webp"
          alt={text.beforeAlt}
          fill
          sizes={sizes}
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        />
        <div aria-hidden className="absolute inset-x-3 top-3 flex justify-between text-xs font-semibold text-white">
          {split > 27 && <span className="rounded-md bg-primary/90 px-3 py-1.5">{text.before}</span>}
          {split < 73 && <span className="ml-auto rounded-md bg-primary/90 px-3 py-1.5">{text.after}</span>}
        </div>
        <div
          aria-hidden
          className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-sm"
          style={{ left: `${split}%` }}
        />
        <span
          aria-hidden
          className="absolute top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-primary shadow-md"
          style={{ left: `clamp(22px, ${split}%, 100% - 22px)` }}
        >
          <ChevronsLeftRight className="size-6" />
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={split}
          // A range can jump on touch-down before the browser takes over scrolling.
          onPointerDown={(event) => {
            if (event.isPrimary) splitOnPress.current = split;
          }}
          onPointerCancel={(event) => {
            if (event.isPrimary) setSplit(splitOnPress.current);
          }}
          onChange={(event) => setSplit(event.currentTarget.valueAsNumber)}
          aria-label={text.control}
          aria-valuetext={`${text.before} ${split}%, ${text.after} ${100 - split}%`}
          className="absolute inset-0 m-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>
      <figcaption className="mt-3 text-sm text-muted">{text.caption}</figcaption>
    </figure>
  );
}
