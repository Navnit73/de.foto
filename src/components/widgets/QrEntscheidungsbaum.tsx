"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, QrCode } from "lucide-react";
import { SITE_NAME } from "@/lib/site";

const SCENARIOS = [
  {
    id: "de-ausweis",
    label: "Deutscher Personalausweis / Reisepass / eAT",
    needsQr: true,
    headline: "Zertifizierter BSI-TR-03170-QR-Code (Data-Matrix-Code) erforderlich",
    text: "Seit dem 1. Mai 2025 nehmen deutsche Bürger- und Ausländerämter für Personalausweis, Reisepass und elektronischen Aufenthaltstitel keine selbst erstellten Papierbilder oder normalen Handyfotos mehr an. Nutzen Sie entweder das Terminal direkt im Amt oder einen zertifizierten Drogeriemarkt bzw. Fotografen mit Cloud-Code.",
    ctaHref: "/fuehrerschein-foto",
    ctaLabel: "Stattdessen Führerschein- oder Visum-Foto erstellen",
  },
  {
    id: "de-fuehrerschein",
    label: "Führerschein / Int. Führerschein / Krankenkasse (DE)",
    needsQr: false,
    headline: `Kein QR-Code nötig – sofort online mit ${SITE_NAME} erstellbar`,
    text: "Für den deutschen Führerschein (auch Pflichtumtausch 2026–2033), den internationalen Führerschein, den Schwerbehindertenausweis und alle gesetzlichen Krankenkassen (eGK) gilt keine BSI-Cloud-Pflicht. Sie laden Ihr Foto hier hoch und erhalten die fertige Datei samt 10×15-cm-Druckbogen sofort.",
    ctaHref: "/fuehrerschein-foto",
    ctaLabel: "Jetzt Führerschein-Foto erstellen",
  },
  {
    id: "visa",
    label: "Visum oder Einreise (UK ETA, USA, Indien, China …)",
    needsQr: false,
    headline: "Kein BSI-QR-Code nötig — exakte digitale Portaldatei erforderlich",
    text: "Ausländische Botschaften und elektronische Einreisegenehmigungen (UK ETA, USA DS-160, Indien e-Visum, China COVA, Russland e-Visum, Saudi-Arabien, NZeTA) arbeiten mit eigenen Pixel- und KB-Grenzen statt des deutschen QR-Codes.",
    ctaHref: "/visum-foto",
    ctaLabel: "Passendes Visum-Land wählen",
  },
  {
    id: "at-ch",
    label: "Österreich (Pass/ID) oder Schweiz (Führerausweis/SwissPass)",
    needsQr: false,
    headline: `Kein deutscher QR-Code – direkt mit ${SITE_NAME} erstellbar`,
    text: "Österreich erlaubt selbst erstellte gedruckte Passfotos für Reisepass, Personalausweis und Führerschein ausdrücklich (PassG-DV). In der Schweiz erstellen Sie Fotos für Führerausweis und SBB SwissPass ebenfalls problemlos online (nur Schweizer Pass & biometrische Chip-ID werden im Passbüro erfasst).",
    ctaHref: "/oesterreich/passfoto",
    ctaLabel: "Zu Österreich & Schweiz",
  },
];

export default function QrEntscheidungsbaum() {
  const [selected, setSelected] = useState(SCENARIOS[0].id);
  const current = SCENARIOS.find((s) => s.id === selected) || SCENARIOS[0];

  return (
    <div className="rounded-2xl bg-white p-5 ring-1 ring-gray-200 sm:p-7">
      <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-amber-700 uppercase">
        <QrCode className="size-4" aria-hidden="true" />
        Interaktive Entscheidungshilfe (BSI TR-03170)
      </div>
      <h2 className="mt-1 text-xl font-bold text-black sm:text-2xl">
        Brauchen Sie für Ihr Dokument einen QR-Code?
      </h2>

      <div role="group" aria-label="Dokumenttyp auswählen" className="mt-4 grid gap-2 sm:grid-cols-2">
        {SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            aria-pressed={selected === sc.id}
            onClick={() => setSelected(sc.id)}
            className={`min-h-11 rounded-xl border px-3.5 py-3 text-left text-xs font-semibold transition-colors sm:text-sm ${
              selected === sc.id
                ? "border-amber-400 bg-amber-400 text-black"
                : "border-gray-200 bg-gray-50 text-black hover:border-amber-400"
            }`}
          >
            {sc.label}
          </button>
        ))}
      </div>

      <div
        aria-live="polite"
        className={`mt-5 rounded-xl border p-4 sm:p-5 ${
          current.needsQr
            ? "border-amber-300 bg-amber-50/80"
            : "border-emerald-200 bg-emerald-50/70"
        }`}
      >
        <div className="flex items-start gap-3">
          {current.needsQr ? (
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-700" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-700" aria-hidden="true" />
          )}
          <div>
            <p className="font-bold text-black">{current.headline}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-gray-700">{current.text}</p>
            <Link
              href={current.ctaHref}
              className="mt-3 inline-flex min-h-10 items-center gap-1.5 text-sm font-bold text-amber-800 underline-offset-4 hover:underline"
            >
              {current.ctaLabel} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
