"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";

export default function BeforeAfterDiagram() {
  const [split, setSplit] = useState(50);

  return (
    <div className="rounded-3xl border border-line bg-surface p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-cta uppercase">
            <SlidersHorizontal className="size-3.5" aria-hidden="true" />
            Echtes Vorher / Nachher
          </span>
          <h3 className="mt-0.5 text-lg font-extrabold text-ink">
            Vom Wohnzimmer-Foto zur 35 × 45 mm Norm
          </h3>
        </div>
        <span className="rounded-full bg-lavender px-3 py-1 font-mono text-[11px] font-bold text-ink">
          Regler ziehen ↔
        </span>
      </div>

      <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-2xl border border-line bg-canvas select-none">
        {/* Rechte Seite: Real user portrait (Nachher) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/user-portrait-1.jpg"
          alt="Kalibriertes biometrisches Passfoto (Nachher)"
          className="absolute inset-0 size-full object-cover object-top"
          draggable={false}
        />

        {/* Dezente Biometrie-Hilfslinien über Nachher */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-x-0 top-[10%] border-t border-dashed border-cta/80" />
          <div className="absolute inset-x-0 top-[44%] border-t border-dashed border-ink/60" />
          <div className="absolute inset-x-0 top-[80%] border-t border-dashed border-cta/80" />
          <span className="absolute right-2.5 bottom-2.5 rounded-full bg-cta px-2.5 py-1 font-mono text-[10px] font-bold text-cta-ink shadow">
            NACHHER · 35×45 mm
          </span>
        </div>

        {/* Linke Seite: Real user selfie before background removal */}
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
          <span className="absolute top-2.5 left-2.5 rounded-full bg-ink/85 px-2.5 py-1 font-mono text-[10px] font-bold text-white">
            VORHER · Rohfoto
          </span>
        </div>

        {/* Trennlinie */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-cta shadow"
          style={{ left: `${split}%` }}
        >
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-cta px-2.5 py-1 font-mono text-[11px] font-bold text-cta-ink shadow-md">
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

      <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-slate">
        <span>← Original zu Hause</span>
        <span className="font-bold text-cta">Freigestellt &amp; vermessen →</span>
      </div>
    </div>
  );
}
