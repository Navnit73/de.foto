"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import {
  ALL_DOCUMENTS,
  getDocumentById,
  type DachDocumentPreset,
} from "@/config/dach-documents";
import { getPresetFlag } from "@/lib/flags";

export interface DocumentSearchSelectProps {
  value: string;
  onChange: (id: string) => void;
  swissSpelling?: boolean;
}

const GROUPS: Array<{
  label: string;
  match: (d: DachDocumentPreset) => boolean;
}> = [
  {
    label: "Deutschland · Führerschein, Krankenkasse & Alltag",
    match: (d) => d.category === "dach-dokument" || d.category === "alltag",
  },
  {
    label: "Österreich & Schweiz",
    match: (d) => d.category === "oesterreich-schweiz",
  },
  {
    label: "Internationale Visa & Einreise (UK ETA, USA, Indien …)",
    match: (d) => d.category === "visum",
  },
  {
    label: "Alle unterstützten Länder (65+ Passformate)",
    match: (d) => d.category === "weltweit",
  },
];

function normalizeQuery(text: string): string {
  return text
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function matchesPreset(d: DachDocumentPreset, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;

  const haystackRaw = [
    d.label,
    d.shortLabel,
    d.sizeLabel,
    d.pixelLabel,
    d.apiCountryCode,
    d.searchKeywords || "",
  ]
    .join(" ")
    .toLowerCase();

  if (haystackRaw.includes(q)) return true;

  const qNorm = normalizeQuery(rawQuery);
  return normalizeQuery(haystackRaw).includes(qNorm);
}

export default function DocumentSearchSelect({
  value,
  onChange,
  swissSpelling = false,
}: DocumentSearchSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const activeDoc = getDocumentById(value);

  const grouped = useMemo(() => {
    return GROUPS.map((g) => ({
      label: g.label,
      items: ALL_DOCUMENTS.filter((d) => g.match(d) && matchesPreset(d, query)),
    })).filter((g) => g.items.length > 0);
  }, [query]);

  const flatItems = useMemo(() => grouped.flatMap((g) => g.items), [grouped]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => searchInputRef.current?.focus());
    }
  }, [open]);

  function selectPreset(id: string) {
    onChange(id);
    setOpen(false);
    setQuery("");
    triggerRef.current?.focus();
  }

  return (
    <div ref={rootRef} className="relative">
      <label
        id="defoto-doc-label"
        htmlFor="defoto-doc-select"
        className="mb-1.5 block text-sm font-medium text-gray-700"
      >
        Für welches Dokument, Visum oder Land ist dieses Foto?
      </label>

      <button
        ref={triggerRef}
        id="defoto-doc-select"
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls="defoto-doc-listbox"
        aria-labelledby="defoto-doc-label"
        onClick={() => {
          setHighlightedIndex(0);
          setOpen((v) => !v);
        }}
        className={`no-focus-outline flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border bg-gray-50 px-3.5 py-2.5 text-left text-sm font-medium text-black transition-colors ${
          open
            ? "border-amber-500 ring-2 ring-amber-400/35"
            : "border-gray-200 hover:border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/35"
        }`}
      >
        <span className="flex min-w-0 items-center gap-2 truncate">
          <span className="text-base leading-none shrink-0" aria-hidden="true">
            {getPresetFlag(activeDoc)}
          </span>
          <span className="truncate">
            {activeDoc.label}{" "}
            <span className="font-normal text-gray-600">– {activeDoc.sizeLabel}</span>
          </span>
        </span>
        <ChevronDown
          className={`size-4 shrink-0 text-gray-500 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="absolute right-0 left-0 z-30 mt-2 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
          <div className="border-b border-gray-100 p-2">
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3 size-4 text-gray-500"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setHighlightedIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    e.preventDefault();
                    setOpen(false);
                    triggerRef.current?.focus();
                  } else if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setHighlightedIndex((i) =>
                      flatItems.length ? (i + 1) % flatItems.length : 0
                    );
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setHighlightedIndex((i) =>
                      flatItems.length ? (i - 1 + flatItems.length) % flatItems.length : 0
                    );
                  } else if (e.key === "Enter" && flatItems[highlightedIndex]) {
                    e.preventDefault();
                    selectPreset(flatItems[highlightedIndex].id);
                  }
                }}
                placeholder={
                  swissSpelling
                    ? "Land, Dokument oder Grösse suchen (z. B. Schweiz, USA, 35×45)…"
                    : "Land, Dokument oder Größe suchen (z. B. Frankreich, USA, 35×45)…"
                }
                aria-label="Land oder Dokument suchen"
                className="no-focus-outline w-full rounded-xl border border-gray-200 bg-gray-50 py-2 pr-9 pl-9 text-sm text-black focus:border-amber-500 focus:ring-2 focus:ring-amber-400/35"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setHighlightedIndex(0);
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Suchfeld leeren"
                  className="no-focus-outline absolute right-2 flex size-7 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-200 hover:text-black focus:ring-2 focus:ring-amber-400/50"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div
            id="defoto-doc-listbox"
            role="listbox"
            aria-label="Unterstützte Dokumente und Länder"
            className="max-h-72 overflow-y-auto p-1.5"
          >
            {grouped.length === 0 ? (
              <div className="px-3 py-6 text-center text-sm text-gray-600">
                Keine Treffer für „{query}“.{" "}
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    searchInputRef.current?.focus();
                  }}
                  className="no-focus-outline font-semibold text-amber-700 underline-offset-2 hover:underline"
                >
                  Suche zurücksetzen
                </button>
              </div>
            ) : (
              grouped.map((group) => (
                <div key={group.label} className="mb-1.5 last:mb-0">
                  <p className="px-2.5 py-1.5 font-mono text-[11px] font-bold tracking-wider text-gray-500 uppercase">
                    {group.label}
                  </p>
                  {group.items.map((item) => {
                    const idx = flatItems.findIndex((f) => f.id === item.id);
                    const isSelected = item.id === value;
                    const isActive = idx === highlightedIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onMouseEnter={() => setHighlightedIndex(idx)}
                        onClick={() => selectPreset(item.id)}
                        className={`no-focus-outline flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-sm transition-colors ${
                          isSelected
                            ? "bg-amber-100 font-semibold text-black"
                            : isActive
                              ? "bg-gray-100 text-black"
                              : "text-gray-800 hover:bg-gray-100"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <Check
                            className={`size-3.5 shrink-0 ${
                              isSelected ? "text-amber-700 opacity-100" : "opacity-0"
                            }`}
                            aria-hidden="true"
                          />
                          <span className="text-base leading-none shrink-0" aria-hidden="true">
                            {getPresetFlag(item)}
                          </span>
                          <span className="truncate">{item.label}</span>
                        </span>
                        <span className="shrink-0 font-mono text-[11px] text-gray-600">
                          {item.sizeLabel} · {item.targetWidthPx}×{item.targetHeightPx}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
