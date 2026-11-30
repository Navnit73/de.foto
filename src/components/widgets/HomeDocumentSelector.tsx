"use client";

import { useState } from "react";
import PhotoStudioUploader from "@/components/PhotoStudioUploader";

const QUICK_PRESETS = [
  { id: "fuehrerschein-de", label: "Führerschein (DE)" },
  { id: "visum-uk-eta", label: "UK ETA" },
  { id: "visum-usa", label: "USA Visum" },
  { id: "gesundheitskarte-de", label: "Krankenkasse eGK" },
  { id: "oesterreich-pass", label: "Österreich Pass" },
  { id: "schweiz-fuehrerausweis", label: "Schweiz Ausweis" },
];

export default function HomeDocumentSelector() {
  const [docId, setDocId] = useState("fuehrerschein-de");

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5" aria-label="Schnellwahl beliebter Formate">
        {QUICK_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setDocId(p.id)}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
              docId === p.id
                ? "border-amber-400 bg-amber-400 text-black"
                : "border-gray-200 bg-white text-gray-700 hover:border-amber-400 hover:text-black"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
      <PhotoStudioUploader key={docId} initialDocumentId={docId} />
    </div>
  );
}
