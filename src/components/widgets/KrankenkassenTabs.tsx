"use client";

import { useState } from "react";
import { HeartPulse, CheckCircle2 } from "lucide-react";

const KASSEN = [
  {
    id: "tk",
    name: "TK (Techniker)",
    portal: "Meine TK Portal & TK-App",
    spec: "JPG / PNG, Hochformat (mind. 300 × 400 px), max. 5 MB",
    steps: [
      "Mit Ihren Zugangsdaten in „Meine TK“ oder der TK-App anmelden.",
      "Menüpunkt „Gesundheitskarte“ → „Foto hochladen / aktualisieren“ öffnen.",
      "Die heruntergeladene JPG-Datei (413 × 531 px) von de.foto unverändert auswählen und absenden.",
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
    <div className="rounded-2xl border border-line bg-surface p-5 sm:p-7">
      <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-cobalt uppercase">
        <HeartPulse className="size-4" aria-hidden="true" />
        Kassen-Upload-Guide (Online-Portal & App)
      </div>
      <h2 className="mt-1 text-xl font-extrabold text-ink sm:text-2xl">
        So laden Sie Ihr Foto bei Ihrer Krankenkasse hoch
      </h2>

      <div role="tablist" aria-label="Krankenkasse wählen" className="mt-4 flex flex-wrap gap-2">
        {KASSEN.map((k) => (
          <button
            key={k.id}
            type="button"
            role="tab"
            aria-selected={activeId === k.id}
            onClick={() => setActiveId(k.id)}
            className={`rounded-xl border px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
              activeId === k.id
                ? "border-cobalt bg-cobalt text-white"
                : "border-line bg-canvas text-ink hover:border-cobalt/50"
            }`}
          >
            {k.name}
          </button>
        ))}
      </div>

      <div className="mt-5 rounded-xl border border-line bg-canvas p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
          <p className="font-bold text-ink">{kasse.portal}</p>
          <span className="font-mono text-xs font-medium text-cobalt">{kasse.spec}</span>
        </div>
        <ol className="mt-3.5 space-y-2.5 text-sm text-ink">
          {kasse.steps.map((s, i) => (
            <li key={s} className="flex items-start gap-2.5">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-ok-soft font-mono text-xs font-bold text-ok">
                {i + 1}
              </span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 flex items-center gap-1.5 text-xs font-medium text-ok">
          <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
          Unser Export (413 × 531 px JPEG) erfüllt alle technischen Grenzen der genannten Kassen.
        </p>
      </div>
    </div>
  );
}
