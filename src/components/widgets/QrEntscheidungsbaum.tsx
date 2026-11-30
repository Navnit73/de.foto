"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, QrCode } from "lucide-react";

const SCENARIOS = [
  {
    id: "de-ausweis",
    label: "Deutscher Personalausweis / Reisepass / eAT",
    needsQr: true,
    headline: "Zertifizierter BSI-TR-03170 QR-Code (Data-Matrix-Code) erforderlich",
    text: "Seit dem 1. Mai 2025 nehmen deutsche Bürger- und Ausländerämter für Personalausweis, Reisepass und elektronischen Aufenthaltstitel keine selbstgemachten Papierbilder oder normalen Handyfotos mehr an. Nutzen Sie entweder das Terminal direkt im Amt oder einen zertifizierten Drogeriemarkt/Fotografen mit Cloud-Code.",
    ctaHref: "/fuehrerschein-foto",
    ctaLabel: "Stattdessen Führerschein- oder Visum-Foto erstellen",
  },
  {
    id: "de-fuehrerschein",
    label: "Führerschein / Int. Führerschein / Krankenkasse (DE)",
    needsQr: false,
    headline: "Kein QR-Code nötig — sofort online mit de.foto erstellbar",
    text: "Für den deutschen Führerschein (auch Pflichtumtausch 2026–2033), den internationalen Führerschein, den Schwerbehindertenausweis und alle gesetzlichen Krankenkassen (eGK) gilt keine BSI-Cloud-Pflicht. Sie laden Ihr Foto hier hoch und erhalten die fertige Datei + 10×15 cm Druckbogen sofort.",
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
    headline: "Kein deutscher QR-Code — direkt mit de.foto erstellbar",
    text: "Österreich erlaubt selbstgemachte gedruckte Passfotos für Reisepass, Personalausweis und Führerschein ausdrücklich (PassG-DV). In der Schweiz erstellen Sie Fotos für Führerausweis und SBB SwissPass ebenfalls problemlos online (nur Schweizer Pass & biometrische Chip-ID entstehen im Passbüro).",
    ctaHref: "/oesterreich/passfoto",
    ctaLabel: "Zu Österreich & Schweiz",
  },
];

export default function QrEntscheidungsbaum() {
  const [selected, setSelected] = useState(SCENARIOS[0].id);
  const current = SCENARIOS.find((s) => s.id === selected) || SCENARIOS[0];

  return (
    <div className="rounded-2xl border border-line bg-surface p-5 sm:p-7">
      <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-cobalt uppercase">
        <QrCode className="size-4" aria-hidden="true" />
        Interaktive Entscheidungshilfe (BSI TR-03170)
      </div>
      <h2 className="mt-1 text-xl font-extrabold text-ink sm:text-2xl">
        Brauchen Sie für Ihr Dokument einen QR-Code?
      </h2>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => setSelected(sc.id)}
            className={`rounded-xl border px-3.5 py-3 text-left text-xs font-semibold transition-colors sm:text-sm ${
              selected === sc.id
                ? "border-cobalt bg-cobalt text-white"
                : "border-line bg-canvas text-ink hover:border-cobalt/50"
            }`}
          >
            {sc.label}
          </button>
        ))}
      </div>

      <div
        className={`mt-5 rounded-xl border p-4 sm:p-5 ${
          current.needsQr
            ? "border-amber-200 bg-warn-soft/70"
            : "border-emerald-200 bg-ok-soft/70"
        }`}
      >
        <div className="flex items-start gap-3">
          {current.needsQr ? (
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-warn" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-ok" aria-hidden="true" />
          )}
          <div>
            <p className="font-bold text-ink">{current.headline}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate">{current.text}</p>
            <Link
              href={current.ctaHref}
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-cobalt hover:underline"
            >
              {current.ctaLabel} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
