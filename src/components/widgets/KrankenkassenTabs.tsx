"use client";

import { useState } from "react";
import { HeartPulse, CheckCircle2 } from "lucide-react";
import { SITE_NAME } from "@/lib/site";

const KASSEN = [
  {
    id: "tk",
    name: "TK (Techniker)",
    portal: "Meine TK Portal & TK-App",
    spec: "JPG / PNG, Hochformat (mind. 300 × 400 px), max. 5 MB",
    steps: [
      "Mit Ihren Zugangsdaten in „Meine TK“ oder der TK-App anmelden.",
      "Menüpunkt „Gesundheitskarte“ → „Foto hochladen / aktualisieren“ öffnen.",
      `Die heruntergeladene JPG-Datei (413 × 531 px) von ${SITE_NAME} unverändert auswählen und absenden.`,
    ],
  },
  {
    id: "aok",
    name: "AOK",
    portal: "Meine AOK Serviceportal (je Bundesland)",
    spec: "JPG / JPEG, Seitenverhältnis 35 × 45 mm (Hochformat), max. 5 MB",
    steps: [
      "In Ihrem regionalen „Meine AOK“-Konto einloggen oder Upload-Code aus dem Anschreiben nutzen.",
      "Bereich „Elektronische Gesundheitskarte (eGK)“ auswählen.",
      "Unsere vorformatierte Datei hochladen — die Gesichtserkennung der AOK prüft den Ausschnitt automatisch.",
    ],
  },
  {
    id: "barmer",
    name: "BARMER",
    portal: "BARMER App & Direkt-Upload-Link",
    spec: "JPG / PNG, farbig, heller ruhiger Hintergrund, max. 5 MB",
    steps: [
      "BARMER-App starten oder den individuellen Upload-Link aus dem BARMER-Brief öffnen.",
      "Passfoto-Datei auswählen (kein weiteres Zuschneiden nötig).",
      "Lieferadresse bestätigen — die neue Karte kommt per Post nach Hause.",
    ],
  },
  {
    id: "dak",
    name: "DAK-Gesundheit",
    portal: "DAK App & Kundenportal",
    spec: "JPG / JPEG, Hochformat 35 × 45 mm, frontal, max. 5 MB",
    steps: [
      "DAK-App öffnen und unter „Service“ den Punkt „Gesundheitskarte“ wählen.",
      "Fertige JPG-Datei direkt aus der Smartphone-Galerie oder vom PC hochladen.",
      "Bestätigung abwarten — in der Regel dauert der Versand 7–10 Werktage.",
    ],
  },
];

export default function KrankenkassenTabs() {
  const [activeId, setActiveId] = useState("tk");
  const kasse = KASSEN.find((k) => k.id === activeId) || KASSEN[0];

  return (
    <div className="rounded-2xl bg-white p-5 ring-1 ring-gray-200 sm:p-7">
      <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-amber-700 uppercase">
        <HeartPulse className="size-4" aria-hidden="true" />
        Kassen-Upload-Guide (Online-Portal &amp; App)
      </div>
      <h2 className="mt-1 text-xl font-bold text-black sm:text-2xl">
        So laden Sie Ihr Foto bei Ihrer Krankenkasse hoch
      </h2>

      <div role="tablist" aria-label="Krankenkasse wählen" className="mt-4 flex flex-wrap gap-2">
        {KASSEN.map((k, idx) => (
          <button
            key={k.id}
            id={`kasse-tab-${k.id}`}
            type="button"
            role="tab"
            aria-selected={activeId === k.id}
            aria-controls="kasse-tabpanel"
            tabIndex={activeId === k.id ? 0 : -1}
            onClick={() => setActiveId(k.id)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                const next = KASSEN[(idx + 1) % KASSEN.length].id;
                setActiveId(next);
                document.getElementById(`kasse-tab-${next}`)?.focus();
              } else if (e.key === "ArrowLeft") {
                const prev = KASSEN[(idx - 1 + KASSEN.length) % KASSEN.length].id;
                setActiveId(prev);
                document.getElementById(`kasse-tab-${prev}`)?.focus();
              }
            }}
            className={`min-h-11 rounded-xl border px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
              activeId === k.id
                ? "border-amber-400 bg-amber-400 text-black"
                : "border-gray-200 bg-gray-50 text-black hover:border-amber-400"
            }`}
          >
            {k.name}
          </button>
        ))}
      </div>

      <div
        id="kasse-tabpanel"
        role="tabpanel"
        aria-labelledby={`kasse-tab-${kasse.id}`}
        className="mt-5 rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 pb-3">
          <p className="font-bold text-black">{kasse.portal}</p>
          <span className="font-mono text-xs font-medium text-amber-700">{kasse.spec}</span>
        </div>
        <ol className="mt-3.5 space-y-2.5 text-sm text-black">
          {kasse.steps.map((s, i) => (
            <li key={s} className="flex items-start gap-2.5">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-mono text-xs font-bold text-emerald-900">
                {i + 1}
              </span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 flex items-center gap-1.5 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
          Unser Export (413 × 531 px JPEG) erfüllt alle technischen Grenzen der genannten Kassen.
        </p>
      </div>
    </div>
  );
}
