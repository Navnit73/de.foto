"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { EXAMPLE_PHOTOS } from "@/lib/example-photos";

export default function BeforeAfterDiagram() {
  const [split, setSplit] = useState(50);

  return (
    <div className="rounded-3xl bg-gray-50 p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-amber-700 uppercase">
            <SlidersHorizontal className="size-3.5" aria-hidden="true" />
            Echtes Vorher / Nachher
          </span>
          <h3 className="mt-0.5 text-lg font-bold text-black">
            Vom Wohnzimmerfoto zur 35×45-mm-Norm
          </h3>
        </div>
        <span className="rounded-full bg-gray-100 px-3 py-1 font-mono text-[11px] font-semibold text-gray-800">
          Regler ziehen ↔
        </span>
      </div>

      <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden bg-gray-50 select-none">
        {/* Rechte Seite: Nachher */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute rounded-xl bg-white"
          style={EXAMPLE_PHOTOS.biometrisch.cardInset}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={EXAMPLE_PHOTOS.biometrisch.src}
          alt={EXAMPLE_PHOTOS.biometrisch.alt}
          className="relative z-0 block size-full object-contain mix-blend-multiply"
          draggable={false}
        />

        {/* Linke Seite: Originalfoto vor Hintergrundentfernung */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/user-before-selfie.jpg"
            alt="Original-Smartphone-Foto zu Hause (Vorher)"
            className="size-full object-cover object-center"
            draggable={false}
          />
        </div>

        {/* Trennlinie */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-amber-500"
          style={{ left: `${split}%` }}
        >
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400 px-2.5 py-1 font-mono text-[11px] font-bold text-black">
            ↔
          </span>
        </div>

        <input
          type="range"
          min={10}
          max={90}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label="Vorher-Nachher-Vergleich verschieben"
          className="absolute inset-0 z-10 size-full cursor-ew-resize opacity-0"
        />
      </div>

      <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-gray-600">
        <span>← Original zu Hause</span>
        <span className="font-bold text-amber-700">Freigestellt &amp; vermessen →</span>
      </div>
    </div>
  );
}
