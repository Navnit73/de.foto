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
} from "lucide-react";
import { DACH_DOCUMENTS, getDocumentById, type DachDocumentPreset } from "@/config/dach-documents";
import { compressImageTo3MB } from "@/lib/image-compress";
import {
  makePreviewDataUrl,
  requestPhotoProcessing,
  saveProcessedResult,
} from "@/lib/photo-processing";

export interface PhotoStudioUploaderProps {
  initialDocumentId?: string;
  variantOptions?: string[];
  lockDocument?: boolean;
  ctaLabel?: string;
  swissSpelling?: boolean;
}

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILE_SIZE_MB = 20;

const PROCESSING_STEPS_DE = [
  "Gesicht, Augenlinie & Kopfhaltung erkennen",
  "Hintergrund durch neutrales Weiß/Hellgrau ersetzen",
  "Auf offizielle Kopfgröße und Augenlinie zuschneiden",
  "Auf exakte Pixel- & Druckmaße skalieren",
];

const PROCESSING_STEPS_CH = [
  "Gesicht, Augenlinie & Kopfhaltung erkennen",
  "Hintergrund durch neutrales Weiss/Hellgrau ersetzen",
  "Auf offizielle Kopfgrösse und Augenlinie zuschneiden",
  "Auf exakte Pixel- & Druckmasse skalieren",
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
      1800
    );
    return () => clearInterval(id);
  }, [stage, steps.length]);

  useEffect(() => {
    if (stage === "processing") {
      containerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [stage]);

  async function handleFile(f: File) {
    setError(null);
    if (!ACCEPTED_TYPES.includes(f.type)) {
      setError("Bitte laden Sie ein Foto im Format JPEG, PNG oder WebP hoch.");
      return;
    }
    if (f.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      setError(
        swissSpelling
          ? `Ihr Foto darf maximal ${MAX_FILE_SIZE_MB} MB gross sein.`
          : `Ihr Foto darf maximal ${MAX_FILE_SIZE_MB} MB groß sein.`
      );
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

  const btnPrimary =
    "inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 font-semibold text-black transition-colors hover:bg-amber-500 active:bg-amber-500 disabled:cursor-not-allowed disabled:opacity-60";
  const stageIdx = stage === "upload" ? 0 : 1;

  return (
    <div id="foto-studio" ref={containerRef} className="scroll-mt-28 rounded-3xl bg-gray-100 p-2 text-left">
      <div className="rounded-2xl bg-white p-4 sm:p-6">
        {/* Progress — identisch zu IcaoPhotoTool */}
        <ol className="mb-5 grid grid-cols-4 gap-1.5 text-[11px] font-medium text-gray-600 sm:text-xs" aria-label="Fortschritt">
          {["Upload", "Biometrie", "Vorschau", "Download"].map((label, i) => (
            <li key={label} className="flex flex-col gap-1.5" aria-current={i === stageIdx ? "step" : undefined}>
              <span className={`h-1.5 rounded-full ${i <= stageIdx ? "bg-amber-400" : "bg-gray-200"}`} />
              <span className={i <= stageIdx ? "text-black" : ""}>{label}</span>
            </li>
          ))}
        </ol>

        {error && (
          <div role="alert" className="mb-4 flex items-start gap-2.5 rounded-xl bg-red-50 p-3.5 text-sm text-red-800">
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {stage === "upload" ? (
          <div className="space-y-4">
            {variantOptions && variantOptions.length > 1 && (
              <div role="group" aria-label="Dokumentenvariante wählen" className="flex flex-wrap gap-2">
                {variantOptions.map((vid) => {
                  const preset = getDocumentById(vid);
                  const active = selectedId === vid;
                  return (
                    <button
                      key={vid}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedId(vid)}
                      className={`min-h-10 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? "border-amber-400 bg-amber-400 text-black"
                          : "border-gray-200 bg-gray-50 text-gray-700 hover:border-amber-400 hover:text-black"
                      }`}
                    >
                      {preset.shortLabel} ({preset.pixelLabel.split(" ")[0]})
                    </button>
                  );
                })}
              </div>
            )}

            {!lockDocument && (
              <div>
                <label htmlFor="defoto-doc-select" className="mb-1.5 block text-sm font-medium text-gray-700">
                  Für welches Dokument, Visum oder Land ist dieses Foto?
                </label>
                <div className="relative">
                  <select
                    id="defoto-doc-select"
                    value={selectedId}
                    onChange={(e) => setSelectedId(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 py-3 pr-10 pl-3.5 text-sm font-medium text-black transition-colors hover:border-gray-300 focus:border-amber-400"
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
                    className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-gray-500"
                    aria-hidden="true"
                  />
                </div>
              </div>
            )}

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
              className={`group cursor-pointer rounded-2xl border-2 border-dashed p-6 text-center transition-colors sm:p-10 ${
                isDragging
                  ? "border-amber-400 bg-amber-50"
                  : "border-gray-200 bg-gray-50 hover:border-amber-400 hover:bg-amber-50/50"
              }`}
            >
              <span className="mx-auto mb-3 flex size-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                <ImagePlus className="size-6" aria-hidden="true" />
              </span>
              <p className="text-base font-bold text-black sm:text-lg">Foto hochladen oder aufnehmen</p>
              <p className="mt-1 text-sm text-gray-600">
                JPEG, PNG oder WebP bis {MAX_FILE_SIZE_MB} MB · Smartphone-Foto genügt
              </p>
              <span className={`${btnPrimary} mt-4 w-full sm:w-auto`}>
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
              aria-label="Foto vom Gerät auswählen"
            />

            <ul className="grid grid-cols-1 gap-2 text-sm text-gray-600 sm:grid-cols-2">
              {[
                "Gerade in die Kamera blicken, neutraler Ausdruck",
                "Augen offen, Mund geschlossen, ohne Brille",
                swissSpelling ? "Gleichmässiges Licht, keine Schatten" : "Gleichmäßiges Licht, keine Schatten",
                "Beliebiger Hintergrund – wird automatisch ersetzt",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-amber-400 text-black">
                    <Check className="size-2.5" strokeWidth={3.5} aria-hidden="true" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <p className="flex items-center gap-1.5 text-xs text-gray-600">
              <Lock className="size-3.5 shrink-0" aria-hidden="true" />
              Kostenlose Prüfung &amp; Vorschau ({activeDoc.sizeLabel} · {activeDoc.targetWidthPx}×{activeDoc.targetHeightPx} px).
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center py-6 text-center" aria-live="polite">
            {originalPreview && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={originalPreview}
                alt=""
                className="mb-4 size-24 rounded-full object-cover ring-4 ring-amber-200"
              />
            )}
            <Loader2 className="mb-3 size-8 animate-spin text-amber-600" aria-hidden="true" />
            <p className="text-lg font-bold text-black">
              Foto wird auf {activeDoc.shortLabel} angepasst…
            </p>
            <ul className="mt-4 space-y-2 text-left text-sm">
              {steps.map((s, i) => (
                <li key={s} className={`flex items-center gap-2 ${i <= stepIndex ? "text-black" : "text-gray-600"}`}>
                  {i < stepIndex ? (
                    <CheckCircle2 className="size-4 text-amber-700" aria-hidden="true" />
                  ) : (
                    <span className="size-4 rounded-full border-2 border-gray-300" aria-hidden="true" />
                  )}
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
