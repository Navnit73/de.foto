"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, Info } from "lucide-react";

type CountryKey = "DE" | "AT" | "CH";

interface MatrixRow {
  document: string;
  status: "ok" | "restricted";
  badge: string;
  detail: string;
  href: string;
  cta: string;
}

const MATRIX: Record<CountryKey, { label: string; subtitle: string; rows: MatrixRow[] }> = {
  DE: {
    label: "Deutschland",
    subtitle: "Rechtslage inkl. BSI-TR-03170-Reform (seit 1. Mai 2025)",
    rows: [
      {
        document: "Führerschein & Pflichtumtausch (2026–2033)",
        status: "ok",
        badge: "Zulässig",
        detail: "Gedrucktes biometrisches 35×45-mm-Foto wird bei der Fahrerlaubnisbehörde weiterhin akzeptiert.",
        href: "/fuehrerschein-foto",
        cta: "Führerschein-Foto erstellen",
      },
      {
        document: "Internationaler Führerschein",
        status: "ok",
        badge: "Zulässig",
        detail: "Physisches 35×45-mm-Passbild auf Fotopapier (sofort druckbar bei dm/Rossmann).",
        href: "/internationaler-fuehrerschein-foto",
        cta: "Foto erstellen",
      },
      {
        document: "Gesundheitskarte (TK, AOK, Barmer, DAK)",
        status: "ok",
        badge: "Direkt-Upload",
        detail: "Digitale JPG-Datei direkt im Online-Portal oder in der Kassen-App hochladen.",
        href: "/gesundheitskarte-foto",
        cta: "eGK-Foto erstellen",
      },
      {
        document: "Internationale Visa & UK ETA (USA, Indien, China …)",
        status: "ok",
        badge: "Online zulässig",
        detail: "Digitale Dateien mit exakter Pixel- und KB-Grenze für Botschaften und e-Visum-Portale.",
        href: "/visum-foto",
        cta: "Visum-Land wählen",
      },
      {
        document: "Schwerbehindertenausweis & Bewerbung",
        status: "ok",
        badge: "Zulässig",
        detail: "Online-Upload oder gedruckter Abzug ohne Anfahrt zum Fotostudio.",
        href: "/schwerbehindertenausweis-foto",
        cta: "Ausweis-Foto erstellen",
      },
      {
        document: "Deutscher Personalausweis & Reisepass (Bürgeramt)",
        status: "restricted",
        badge: "Nur BSI-TR-03170-QR-Code",
        detail:
          "Seit dem 01.05.2025 dürfen Bürgerämter keine selbst mitgebrachten Papierfotos oder Selfies mehr annehmen (nur Terminal im Amt oder zertifiziertes Studio bzw. Drogerie).",
        href: "/ratgeber/passfoto-qr-code",
        cta: "Rechtslage & Ausnahmen lesen",
      },
    ],
  },
  AT: {
    label: "Österreich",
    subtitle: "Passgesetz-Durchführungsverordnung (PassG-DV)",
    rows: [
      {
        document: "Österreichischer Reisepass & Personalausweis",
        status: "ok",
        badge: "Zulässig",
        detail: "Selbst erstellte 35×45-mm-Passbilder auf glattem Fotopapier (hellgrauer Hintergrund) sind bei Magistrat und Bezirkshauptmannschaft anerkannt.",
        href: "/oesterreich/passfoto",
        cta: "Österreich-Passfoto erstellen",
      },
      {
        document: "Führerschein (Österreich)",
        status: "ok",
        badge: "Zulässig",
        detail: "Gleiche biometrische 35×45-mm-Norm – druckbar auf 10 × 15 cm bei dm AT oder BIPA.",
        href: "/oesterreich/passfoto",
        cta: "Foto erstellen",
      },
      {
        document: "Visa & UK ETA (Österreicher)",
        status: "ok",
        badge: "Online zulässig",
        detail: "Digitale Dateien für UK ETA, USA, Indien, China, Australien und Neuseeland.",
        href: "/visum-foto",
        cta: "Visum-Format wählen",
      },
      {
        document: "e-card (Sozialversicherung)",
        status: "restricted",
        badge: "Registrierungsstelle",
        detail: "Für die e-card erfolgt die Fotoerfassung vor Ort bei einer Registrierungsstelle bzw. aus dem Passregister.",
        href: "/oesterreich/passfoto",
        cta: "Details für Österreich ansehen",
      },
    ],
  },
  CH: {
    label: "Schweiz",
    subtitle: "Vorgaben gemäss fedpol, Strassenverkehrsamt & SBB",
    rows: [
      {
        document: "Schweizer Führerausweis (Kreditkartenformat)",
        status: "ok",
        badge: "Zulässig",
        detail: "Klassisches 35×45-mm-Passfoto für Gesuche beim kantonalen Strassenverkehrsamt.",
        href: "/schweiz/fuehrerausweis-foto",
        cta: "Führerausweis-Foto erstellen",
      },
      {
        document: "SBB SwissPass (Halbtax & GA)",
        status: "ok",
        badge: "Direkt-Upload",
        detail: "Digitales Hochformat ≥ 400 × 512 px für sbb.ch und ÖV-Verbünde.",
        href: "/schweiz/swisspass-foto",
        cta: "SwissPass-Foto erstellen",
      },
      {
        document: "Klassische Gemeinde-ID (ohne Chip)",
        status: "ok",
        badge: "Zulässig (je Gemeinde)",
        detail: "Gemäss fedpol-Fotomustertafel (35 × 45 mm) für traditionelle Identitätskarten ohne Chip.",
        href: "/schweiz/fuehrerausweis-foto",
        cta: "ID-Foto erstellen",
      },
      {
        document: "Schweizer Pass & biometrische Chip-ID",
        status: "restricted",
        badge: "Erfassung im Passbüro",
        detail: "Pass, biometrische Chip-ID (ab November 2026) und Ausländerausweis werden direkt beim Termin im kantonalen Passbüro aufgenommen.",
        href: "/schweiz/fuehrerausweis-foto",
        cta: "Schweizer Regeln lesen",
      },
    ],
  },
};

export default function BehoerdenAmpel() {
  const [country, setCountry] = useState<CountryKey>("DE");
  const active = MATRIX[country];
  const codes: readonly CountryKey[] = ["DE", "AT", "CH"];

  return (
    <div className="rounded-2xl bg-white p-5 ring-1 ring-gray-200 sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-gray-200 pb-5 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-amber-700 uppercase">
            <Info className="size-3.5" aria-hidden="true" />
            Behörden-Ampel (Stand 2026)
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-black sm:text-3xl">
            Wo Sie Ihr Online-Foto heute direkt nutzen können
          </h2>
          <p className="mt-1 text-sm text-gray-600">{active.subtitle}</p>
        </div>

        <div
          role="tablist"
          aria-label="Land wählen"
          className="inline-flex w-full flex-wrap rounded-xl border border-gray-200 bg-gray-100 p-1 sm:w-auto"
        >
          {codes.map((code, idx) => (
            <button
              key={code}
              id={`ampel-tab-${code}`}
              type="button"
              role="tab"
              aria-selected={country === code}
              aria-controls="ampel-tabpanel"
              tabIndex={country === code ? 0 : -1}
              onClick={() => setCountry(code)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") {
                  const next = codes[(idx + 1) % codes.length];
                  setCountry(next);
                  document.getElementById(`ampel-tab-${next}`)?.focus();
                } else if (e.key === "ArrowLeft") {
                  const prev = codes[(idx - 1 + codes.length) % codes.length];
                  setCountry(prev);
                  document.getElementById(`ampel-tab-${prev}`)?.focus();
                }
              }}
              className={`min-h-11 flex-1 rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:flex-initial sm:text-sm ${
                country === code
                  ? "bg-amber-400 text-black"
                  : "text-gray-700 hover:text-black"
              }`}
            >
              {MATRIX[code].label}
            </button>
          ))}
        </div>
      </div>

      <div
        id="ampel-tabpanel"
        role="tabpanel"
        aria-labelledby={`ampel-tab-${country}`}
        className="mt-5 grid gap-3 md:grid-cols-2"
      >
        {active.rows.map((row) => {
          const ok = row.status === "ok";
          return (
            <div
              key={row.document}
              className={`flex flex-col justify-between rounded-xl border p-4 ${
                ok ? "border-gray-200 bg-gray-50" : "border-amber-300 bg-amber-50/70"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-sm font-bold text-black sm:text-base">{row.document}</h3>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${
                      ok ? "bg-emerald-100 text-emerald-900" : "bg-amber-200 text-amber-950"
                    }`}
                  >
                    {ok ? (
                      <CheckCircle2 className="size-3" aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="size-3" aria-hidden="true" />
                    )}
                    {row.badge}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-gray-600 sm:text-sm">{row.detail}</p>
              </div>
              <div className="mt-3 pt-1">
                <Link
                  href={row.href}
                  className="inline-flex min-h-10 items-center gap-1 text-xs font-bold text-amber-700 underline-offset-4 hover:underline"
                >
                  {row.cta} <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
