"use client";

import { useEffect, useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ImagePlus,
  Loader2,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { DACH_DOCUMENTS, getDocumentById, type DachDocumentPreset } from "@/config/dach-documents";
import { compressImageTo3MB } from "@/lib/image-compress";
import {
  makePreviewDataUrl,
  requestPhotoProcessing,
  saveProcessedResult,
} from "@/lib/photo-processing";

export interface PhotoStudioUploaderProps {
  /** Vorbelegtes Dokument (z. B. "visum-usa", "fuehrerschein-de", "oesterreich-pass"). */
  initialDocumentId?: string;
  /** Optionale Schnellauswahl-Tabs oberhalb des Uploads (z. B. e-Visum vs. Botschaftsvisum). */
  variantOptions?: string[];
  /** Optionales Dokument-Dropdown sperren oder offen lassen. */
  lockDocument?: boolean;
  /** Individueller Button-Text im Upload-Feld. */
  ctaLabel?: string;
  /** Schweizer Rechtschreibung ohne ß. */
  swissSpelling?: boolean;
}

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILE_SIZE_MB = 20;

const PROCESSING_STEPS_DE = [
  "Gesicht, Augenlinie & Kopfhaltung vermessen",
  "Hintergrund sauber freistellen & vereinheitlichen",
  "Kopfgröße & Randabstände auf Norm kalibrieren",
  "Exakte Pixel- & Druckauflösung generieren",
];

const PROCESSING_STEPS_CH = [
  "Gesicht, Augenlinie & Kopfhaltung vermessen",
  "Hintergrund sauber freistellen & vereinheitlichen",
  "Kopfgrösse & Randabstände auf Norm kalibrieren",
  "Exakte Pixel- & Druckauflösung generieren",
];

export default function PhotoStudioUploader({
  initialDocumentId = "fuehrerschein-de",
  variantOptions,
  lockDocument = false,
  ctaLabel = "Foto kostenlos prüfen",
  swissSpelling = false,
}: PhotoStudioUploaderProps) {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState(initialDocumentId);
  const [stage, setStage] = useState<"upload" | "processing">("upload");
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [originalPreview, setOriginalPreview] = useState<string | null>(null);
  const [stepIndex, setStepIndex] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeDoc: DachDocumentPreset = getDocumentById(selectedId);
  const steps = swissSpelling ? PROCESSING_STEPS_CH : PROCESSING_STEPS_DE;

  useEffect(() => {
    if (stage !== "processing") return;
    const id = setInterval(
      () => setStepIndex((i) => Math.min(i + 1, steps.length - 1)),
      1700
    );
    return () => clearInterval(id);
  }, [stage, steps.length]);

  useEffect(() => {
    if (stage === "processing") {
      containerRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [stage]);

  async function handleFile(f: File) {
    setError(null);
    if (!ACCEPTED_TYPES.includes(f.type)) {
      setError("Bitte laden Sie eine JPG-, PNG- oder WebP-Datei hoch.");
      return;
    }
    if (f.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      setError(`Ihre Datei ist größer als ${MAX_FILE_SIZE_MB} MB. Bitte wählen Sie ein kleineres Bild.`);
      return;
    }

    setStage("processing");
    setStepIndex(0);

    let previewData: string | null = null;
    try {
      previewData = await makePreviewDataUrl(f);
      setOriginalPreview(previewData);
    } catch {
      // Vorschau optional
    }

    let uploadFile = f;
    try {
      uploadFile = (await compressImageTo3MB(f)).file;
    } catch {
      // Original nutzen
    }

    try {
      const apiResult = await requestPhotoProcessing(
        uploadFile,
        activeDoc.apiCountryCode,
        activeDoc.apiDocumentType
      );
      const id = saveProcessedResult(apiResult, {
        documentId: activeDoc.id,
        documentLabel: activeDoc.label,
        countryCode: activeDoc.apiCountryCode,
        documentType: activeDoc.apiDocumentType,
        targetDimensions: `${activeDoc.targetWidthPx}x${activeDoc.targetHeightPx}`,
        targetWidthPx: activeDoc.targetWidthPx,
        targetHeightPx: activeDoc.targetHeightPx,
        widthMm: activeDoc.widthMm,
        heightMm: activeDoc.heightMm,
        minKb: activeDoc.minKb,
        maxKb: activeDoc.maxKb,
        originalPreview: previewData,
      });
      router.push(`/vorschau/${encodeURIComponent(id)}`);
    } catch (err) {
      setStage("upload");
      setOriginalPreview(null);
      setError(
        err instanceof Error
          ? err.message
          : "Das Foto konnte nicht verarbeitet werden. Bitte verwenden Sie eine frontale, gut ausgeleuchtete Aufnahme."
      );
    }
  }

  function onFileChange(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) void handleFile(f);
    e.target.value = "";
  }

  function onDrop(e: DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files?.[0];
    if (f) void handleFile(f);
  }

  const stageIdx = stage === "upload" ? 0 : 1;

  return (
    <div
      id="foto-studio"
      ref={containerRef}
      className="relative scroll-mt-24 rounded-3xl border border-line bg-surface p-5 shadow-[0_18px_45px_-20px_rgba(35,18,18,0.18)] sm:p-6"
    >
      {/* Dezente Sucher-Eckmarkierungen (Präzisions-Atelier Signatur) */}
      <span aria-hidden="true" className="pointer-events-none absolute top-2.5 left-2.5 size-3 border-t-2 border-l-2 border-cobalt/40" />
      <span aria-hidden="true" className="pointer-events-none absolute top-2.5 right-2.5 size-3 border-t-2 border-r-2 border-cobalt/40" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 size-3 border-b-2 border-l-2 border-cobalt/40" />
      <span aria-hidden="true" className="pointer-events-none absolute right-2.5 bottom-2.5 size-3 border-r-2 border-b-2 border-cobalt/40" />

      {/* Schrittanzeige */}
      <ol
        aria-label="Fortschritt"
        className="mb-5 grid grid-cols-4 gap-2 text-[11px] font-medium text-slate"
      >
        {["1. Upload", "2. Kalibrierung", "3. Vorschau", "4. Download"].map((label, i) => (
          <li key={label} className="flex flex-col gap-1.5" aria-current={i === stageIdx ? "step" : undefined}>
            <span
              className={`h-1 rounded-full transition-colors ${
                i <= stageIdx ? "bg-cobalt" : "bg-line"
              }`}
            />
            <span className={i <= stageIdx ? "font-semibold text-ink" : ""}>{label}</span>
          </li>
        ))}
      </ol>

      {error && (
        <div role="alert" className="mb-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {stage === "upload" ? (
        <div className="space-y-4">
          {/* Varianten-Umschalter (z. B. Indien e-Visum vs. Botschaft) */}
          {variantOptions && variantOptions.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {variantOptions.map((vid) => {
                const preset = getDocumentById(vid);
                const active = selectedId === vid;
                return (
                  <button
                    key={vid}
                    type="button"
                    onClick={() => setSelectedId(vid)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                      active
                        ? "border-cta bg-cta text-cta-ink"
                        : "border-line bg-canvas text-ink hover:border-cta"
                    }`}
                  >
                    {preset.shortLabel} ({preset.pixelLabel.split(" ")[0]})
                  </button>
                );
              })}
            </div>
          )}

          {/* Dokument-Auswahl */}
          {!lockDocument && (
            <div>
              <label
                htmlFor="defoto-doc-select"
                className="mb-1.5 block font-mono text-[11px] font-semibold tracking-wider text-slate uppercase"
              >
                Dokument & Zielformat wählen
              </label>
              <div className="relative">
                <select
                  id="defoto-doc-select"
                  value={selectedId}
                  onChange={(e) => setSelectedId(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-line bg-canvas py-3 pr-10 pl-3.5 text-sm font-semibold text-ink transition-colors hover:border-cobalt/60 focus:border-cobalt"
                >
                  <optgroup label="Deutschland · Führerschein, Krankenkasse & Alltag">
                    {DACH_DOCUMENTS.filter(
                      (d) => d.category === "dach-dokument" || d.category === "alltag"
                    ).map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.label} — {d.sizeLabel}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Österreich & Schweiz">
                    {DACH_DOCUMENTS.filter((d) => d.category === "oesterreich-schweiz").map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.label} — {d.sizeLabel}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Internationale Visa & Einreise (UK ETA, USA, Indien …)">
                    {DACH_DOCUMENTS.filter((d) => d.category === "visum").map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.label} — {d.sizeLabel}
                      </option>
                    ))}
                  </optgroup>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-slate"
                  aria-hidden="true"
                />
              </div>
            </div>
          )}

          {/* Technische Ziel-Telemetrie */}
          <div className="grid grid-cols-3 gap-2 rounded-xl border border-line bg-canvas p-2.5 font-mono text-[11px]">
            <div>
              <span className="block text-[10px] text-slate uppercase">Format</span>
              <span className="font-semibold text-ink">{activeDoc.sizeLabel.split(" ")[0]} {activeDoc.sizeLabel.split(" ")[1]} {activeDoc.sizeLabel.split(" ")[2]}</span>
            </div>
            <div>
              <span className="block text-[10px] text-slate uppercase">Digital</span>
              <span className="font-semibold text-ink">
                {activeDoc.targetWidthPx}×{activeDoc.targetHeightPx} px
              </span>
            </div>
            <div>
              <span className="block text-[10px] text-slate uppercase">Status</span>
              <span className="inline-flex items-center gap-1 font-semibold text-ok">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                {activeDoc.acceptanceStatus === "erlaubt" ? "Zulässig" : "Hinweis"}
              </span>
            </div>
          </div>

          {/* Drag & Drop Upload-Zone */}
          <div
            role="button"
            tabIndex={0}
            aria-label="Foto hochladen oder aufnehmen. Datei hierher ziehen oder klicken."
            onClick={() => inputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                inputRef.current?.click();
              }
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={onDrop}
            className={`group cursor-pointer rounded-2xl border-2 border-dashed p-6 text-center transition-all sm:p-8 ${
              isDragging
                ? "border-cta bg-cta-soft/60"
                : "border-line bg-canvas hover:border-cta hover:bg-lavender/35"
            }`}
          >
            <span className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-cta text-cta-ink transition-transform group-hover:scale-105">
              <ImagePlus className="size-6" aria-hidden="true" />
            </span>
            <p className="text-base font-bold text-ink">Smartphone-Foto hochladen oder auswählen</p>
            <p className="mt-1 text-xs text-slate">
              JPG, PNG oder WebP bis {MAX_FILE_SIZE_MB} MB · jeder Hintergrund wird automatisch entfernt
            </p>
            <span className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-cta px-6 py-3 text-sm font-bold text-cta-ink transition-colors group-hover:bg-cta-hover sm:w-auto">
              {ctaLabel}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </div>

          <input
            ref={inputRef}
            type="file"
            accept={ACCEPTED_TYPES.join(",")}
            className="sr-only"
            onChange={onFileChange}
            aria-label="Bilddatei vom Gerät auswählen"
          />

          {/* Kurz-Checkliste */}
          <ul className="grid grid-cols-1 gap-1.5 text-xs text-slate sm:grid-cols-2">
            {[
              "Gerader Blick direkt in die Kamera",
              "Neutraler Ausdruck, Mund geschlossen",
              "Gleichmäßiges Tageslicht ohne Schatten",
              "Vorschau 100 % kostenlos & unverbindlich",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-ok-soft text-ok">
                  <Check className="size-2.5" strokeWidth={3} aria-hidden="true" />
                </span>
                {swissSpelling ? item.replace("Gleichmäßiges", "Gleichmässiges") : item}
              </li>
            ))}
          </ul>

          <p className="flex items-center gap-1.5 border-t border-line pt-3 text-[11px] text-slate">
            <Lock className="size-3.5 shrink-0 text-cobalt" aria-hidden="true" />
            DSGVO-konforme Verarbeitung · Keine Weitergabe · Kein Konto erforderlich
          </p>
        </div>
      ) : (
        <div className="flex flex-col items-center py-8 text-center" aria-live="polite">
          {originalPreview && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={originalPreview}
              alt=""
              className="mb-4 size-24 rounded-xl object-cover ring-2 ring-cobalt"
            />
          )}
          <Loader2 className="mb-3 size-7 animate-spin text-cobalt" aria-hidden="true" />
          <p className="text-base font-bold text-ink">
            Kalibriere Foto für {activeDoc.shortLabel} …
          </p>
          <ul className="mt-4 space-y-2 text-left text-xs sm:text-sm">
            {steps.map((s, i) => (
              <li key={s} className={`flex items-center gap-2 ${i <= stepIndex ? "text-ink" : "text-slate/45"}`}>
                {i < stepIndex ? (
                  <CheckCircle2 className="size-4 shrink-0 text-ok" aria-hidden="true" />
                ) : (
                  <span className="size-4 shrink-0 rounded-full border-2 border-line" aria-hidden="true" />
                )}
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
