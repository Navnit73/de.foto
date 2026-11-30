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
    subtitle: "Rechtslage inkl. BSI TR-03170 Reform (seit 1. Mai 2025)",
    rows: [
      {
        document: "Führerschein & Pflichtumtausch (2026–2033)",
        status: "ok",
        badge: "100 % zulässig",
        detail: "Gedrucktes biometrisches 35×45 mm Foto wird bei der Fahrerlaubnisbehörde akzeptiert.",
        href: "/fuehrerschein-foto",
        cta: "Führerschein-Foto erstellen",
      },
      {
        document: "Internationaler Führerschein",
        status: "ok",
        badge: "100 % zulässig",
        detail: "Physisches 35×45 mm Passbild auf Fotopapier (sofort druckbar bei dm/Rossmann).",
        href: "/internationaler-fuehrerschein-foto",
        cta: "Foto erstellen",
      },
      {
        document: "Gesundheitskarte (TK, AOK, Barmer, DAK)",
        status: "ok",
        badge: "100 % Online-Upload",
        detail: "Digitale JPG-Datei direkt im Online-Portal oder der Kassen-App hochladen.",
        href: "/gesundheitskarte-foto",
        cta: "eGK-Foto erstellen",
      },
      {
        document: "Internationale Visa & UK ETA (USA, Indien, China …)",
        status: "ok",
        badge: "100 % zulässig",
        detail: "Digitale Dateien mit exakter Pixel- & KB-Grenze für Botschaften & e-Visum-Portale.",
        href: "/visum-foto",
        cta: "Visum-Land wählen",
      },
      {
        document: "Schwerbehindertenausweis & Bewerbung",
        status: "ok",
        badge: "100 % zulässig",
        detail: "Online-Upload oder gedruckter Abzug ohne Studio-Anfahrt.",
        href: "/schwerbehindertenausweis-foto",
        cta: "Ausweis-Foto erstellen",
      },
      {
        document: "Deutscher Personalausweis & Reisepass (Bürgeramt)",
        status: "restricted",
        badge: "Nur BSI TR-03170 QR-Code",
        detail:
          "Seit 01.05.2025 dürfen Bürgerämter keine selbst mitgebrachten Papierfotos/Selfies mehr annehmen (nur Terminal im Amt oder zertifiziertes Studio/Drogerie).",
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
        badge: "100 % zulässig",
        detail: "Selbst erstellte 35×45 mm Passbilder auf glattem Fotopapier (hellgrauer Hintergrund) sind bei Magistrat/BH voll anerkannt.",
        href: "/oesterreich/passfoto",
        cta: "Österreich-Passfoto erstellen",
      },
      {
        document: "Führerschein (Österreich)",
        status: "ok",
        badge: "100 % zulässig",
        detail: "Gleiche biometrische 35×45 mm Norm — druckbar auf 10×15 cm bei dm AT oder BIPA.",
        href: "/oesterreich/passfoto",
        cta: "Foto erstellen",
      },
      {
        document: "Visa & UK ETA (Österreicher)",
        status: "ok",
        badge: "100 % zulässig",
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
        cta: "Details für AT ansehen",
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
        badge: "100 % zulässig",
        detail: "Klassisches 35×45 mm Passfoto für Gesuche beim kantonalen Strassenverkehrsamt.",
        href: "/schweiz/fuehrerausweis-foto",
        cta: "Führerausweis-Foto erstellen",
      },
      {
        document: "SBB SwissPass (Halbtax & GA)",
        status: "ok",
        badge: "100 % Online-Upload",
        detail: "Digitales Hochformat ≥ 400×512 px für sbb.ch und ÖV-Verbünde.",
        href: "/schweiz/swisspass-foto",
        cta: "SwissPass-Foto erstellen",
      },
      {
        document: "Klassische Gemeinde-ID (ohne Chip)",
        status: "ok",
        badge: "Zulässig (je Gemeinde)",
        detail: "35×45 mm Fotomustertafel für traditionelle Identitätskarten ohne Chip.",
        href: "/schweiz/fuehrerausweis-foto",
        cta: "ID-Foto erstellen",
      },
      {
        document: "Schweizer Pass & neue biometrische ID (ab Nov. 2026)",
        status: "restricted",
        badge: "Erfassung im Passbüro",
        detail: "Pass und biometrische Chip-ID sowie Ausländerausweis werden direkt beim Termin im kantonalen Passbüro aufgenommen.",
        href: "/schweiz/fuehrerausweis-foto",
        cta: "Schweizer Regeln lesen",
      },
    ],
  },
};

export default function BehoerdenAmpel() {
  const [country, setCountry] = useState<CountryKey>("DE");
  const active = MATRIX[country];

  return (
    <div className="rounded-2xl border border-line bg-surface p-5 sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-cobalt uppercase">
            <Info className="size-3.5" aria-hidden="true" />
            Ehrliche Behörden-Ampel (Stand 2026)
          </span>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Wo Sie Ihr Online-Foto heute direkt nutzen können
          </h2>
          <p className="mt-1 text-sm text-slate">{active.subtitle}</p>
        </div>

        <div role="tablist" aria-label="Land wählen" className="inline-flex rounded-xl border border-gray-200 bg-gray-100 p-1">
          {(["DE", "AT", "CH"] as const).map((code) => (
            <button
              key={code}
              type="button"
              role="tab"
              aria-selected={country === code}
              onClick={() => setCountry(code)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                country === code
                  ? "bg-amber-400 text-black"
                  : "text-gray-600 hover:text-black"
              }`}
            >
              {MATRIX[code].label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {active.rows.map((row) => {
          const ok = row.status === "ok";
          return (
            <div
              key={row.document}
              className={`flex flex-col justify-between rounded-xl border p-4 ${
                ok ? "border-line bg-canvas" : "border-amber-200 bg-warn-soft/60"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-sm font-bold text-ink sm:text-base">{row.document}</h3>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${
                      ok ? "bg-ok-soft text-ok" : "bg-amber-100 text-warn"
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
                <p className="mt-1.5 text-xs leading-relaxed text-slate sm:text-sm">{row.detail}</p>
              </div>
              <div className="mt-3 pt-2">
                <Link
                  href={row.href}
                  className="inline-flex items-center gap-1 text-xs font-bold text-cobalt hover:underline"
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
