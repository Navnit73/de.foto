"use client";

import { useState } from "react";
import { CalendarClock, CheckCircle2, AlertTriangle } from "lucide-react";

type CardType = "papier" | "karte";

export default function UmtauschfristRechner() {
  const [cardType, setCardType] = useState<CardType>("karte");
  const [issueYear, setIssueYear] = useState<string>("2002-2004");
  const [birthGroup, setBirthGroup] = useState<string>("1971+");

  let deadline = "19. Januar 2027";
  let status: "akut" | "abgelaufen" | "zukunft" = "akut";
  let note =
    "Scheckkartenführerscheine mit Ausstellungsjahr 2002 bis 2004 (Feld 4a) müssen bis zum 19. Januar 2027 umgetauscht werden.";

  if (cardType === "papier") {
    if (birthGroup === "vor-1953") {
      deadline = "19. Januar 2033";
      status = "zukunft";
      note = "Für vor 1953 Geborene gilt unabhängig vom Dokumententyp die späte Frist bis 2033.";
    } else {
      deadline = "Frist bereits abgelaufen (sofort umtauschen)";
      status = "abgelaufen";
      note =
        "Alle Fristen für graue oder rosa Papierführerscheine der Jahrgänge 1953–1971+ sind bereits verstrichen. Stellen Sie den Umtauschantrag umgehend.";
    }
  } else {
    if (issueYear === "vor-1953") {
      deadline = "19. Januar 2033";
      status = "zukunft";
      note = "Geburtsjahrgang vor 1953: Umtauschpflicht erst bis zum 19. Januar 2033.";
    } else if (issueYear === "1999-2001") {
      deadline = "19. Januar 2026 (abgelaufen — bitte zeitnah umtauschen)";
      status = "abgelaufen";
      note =
        "Die Frist für Ausstellungsjahre 1999–2001 lief am 19.01.2026 ab. Bei Kontrollen droht ein Verwarnungsgeld von 10 €.";
    } else if (issueYear === "2002-2004") {
      deadline = "19. Januar 2027";
      status = "akut";
      note =
        "Aktuelle Hauptfrist: Kartenführerscheine mit Datum 2002–2004 in Feld 4a jetzt mit biometrischem Foto umtauschen.";
    } else if (issueYear === "2005-2007") {
      deadline = "19. Januar 2028";
      status = "zukunft";
      note = "Ausstellungsjahre 2005–2007 müssen bis spätestens 19. Januar 2028 umgetauscht sein.";
    } else if (issueYear === "2008") {
      deadline = "19. Januar 2029";
      status = "zukunft";
      note = "Ausstellungsjahr 2008 ist bis 19. Januar 2029 fällig.";
    } else if (issueYear === "2009") {
      deadline = "19. Januar 2030";
      status = "zukunft";
      note = "Ausstellungsjahr 2009 ist bis 19. Januar 2030 fällig.";
    } else if (issueYear === "2010") {
      deadline = "19. Januar 2031";
      status = "zukunft";
      note = "Ausstellungsjahr 2010 ist bis 19. Januar 2031 fällig.";
    } else if (issueYear === "2011") {
      deadline = "19. Januar 2032";
      status = "zukunft";
      note = "Ausstellungsjahr 2011 ist bis 19. Januar 2032 fällig.";
    } else {
      deadline = "19. Januar 2033";
      status = "zukunft";
      note = "Führerscheine mit Ausstellungsdatum von 2012 bis zum 18.01.2013 müssen bis zum 19. Januar 2033 umgetauscht werden.";
    }
  }

  return (
    <div className="rounded-2xl bg-white p-5 ring-1 ring-gray-200 sm:p-7">
      <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-amber-700 uppercase">
        <CalendarClock className="size-4" aria-hidden="true" />
        Interaktiver Umtauschfrist-Rechner (DE)
      </div>
      <h2 className="mt-1 text-xl font-bold text-black sm:text-2xl">
        Wann müssen Sie Ihren Führerschein umtauschen?
      </h2>
      <p className="mt-1 text-sm text-gray-600">
        Prüfen Sie Ihre gesetzliche Frist — für jeden Umtausch benötigen Sie ein aktuelles biometrisches 35×45 mm Foto.
      </p>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div>
          <span className="mb-1.5 block text-xs font-bold text-gray-600 uppercase">
            1. Aktueller Führerschein
          </span>
          <div role="group" aria-label="Aktuellen Führerschein wählen" className="grid grid-cols-2 gap-2">
            <button
              type="button"
              aria-pressed={cardType === "karte"}
              onClick={() => setCardType("karte")}
              className={`min-h-11 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-colors sm:text-sm ${
                cardType === "karte"
                  ? "border-amber-400 bg-amber-400 text-black"
                  : "border-gray-200 bg-gray-50 text-black hover:border-amber-400"
              }`}
            >
              Scheckkarte (ab 1999)
            </button>
            <button
              type="button"
              aria-pressed={cardType === "papier"}
              onClick={() => setCardType("papier")}
              className={`min-h-11 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-colors sm:text-sm ${
                cardType === "papier"
                  ? "border-amber-400 bg-amber-400 text-black"
                  : "border-gray-200 bg-gray-50 text-black hover:border-amber-400"
              }`}
            >
              Papier (grau / rosa)
            </button>
          </div>
        </div>

        <div>
          {cardType === "karte" ? (
            <>
              <label htmlFor="fs-issue-year" className="mb-1.5 block text-xs font-bold text-gray-600 uppercase">
                2. Ausstellungsjahr (Feld 4a auf Vorderseite)
              </label>
              <select
                id="fs-issue-year"
                value={issueYear}
                onChange={(e) => setIssueYear(e.target.value)}
                className="no-focus-outline min-h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm font-semibold text-black focus:border-amber-500 focus:ring-2 focus:ring-amber-400/35"
              >
                <option value="1999-2001">1999 – 2001</option>
                <option value="2002-2004">2002 – 2004 (Aktuelle Frist)</option>
                <option value="2005-2007">2005 – 2007</option>
                <option value="2008">2008</option>
                <option value="2009">2009</option>
                <option value="2010">2010</option>
                <option value="2011">2011</option>
                <option value="2012">2012 – 18.01.2013</option>
                <option value="vor-1953">Geburtsjahr vor 1953</option>
              </select>
            </>
          ) : (
            <>
              <label htmlFor="fs-birth" className="mb-1.5 block text-xs font-bold text-gray-600 uppercase">
                2. Ihr Geburtsjahr
              </label>
              <select
                id="fs-birth"
                value={birthGroup}
                onChange={(e) => setBirthGroup(e.target.value)}
                className="no-focus-outline min-h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm font-semibold text-black focus:border-amber-500 focus:ring-2 focus:ring-amber-400/35"
              >
                <option value="1971+">1953 oder später</option>
                <option value="vor-1953">Vor 1953 geboren</option>
              </select>
            </>
          )}
        </div>
      </div>

      <div
        aria-live="polite"
        className={`mt-5 flex items-start gap-3 rounded-xl border p-4 ${
          status === "abgelaufen"
            ? "border-red-200 bg-red-50 text-red-950"
            : status === "akut"
              ? "border-amber-300 bg-amber-50 text-amber-950"
              : "border-emerald-200 bg-emerald-50 text-emerald-950"
        }`}
      >
        {status === "zukunft" ? (
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-700" aria-hidden="true" />
        ) : (
          <AlertTriangle
            className={`mt-0.5 size-5 shrink-0 ${status === "abgelaufen" ? "text-red-700" : "text-amber-700"}`}
            aria-hidden="true"
          />
        )}
        <div>
          <p className="font-mono text-xs font-bold uppercase">Ihre gesetzliche Frist</p>
          <p className="text-lg font-extrabold">{deadline}</p>
          <p className="mt-1 text-xs leading-relaxed sm:text-sm">{note}</p>
        </div>
      </div>
    </div>
  );
}
