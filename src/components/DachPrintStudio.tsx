"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import { PDFDocument } from "pdf-lib";
import { Download, FileText, Printer, Scissors, Upload } from "lucide-react";

export interface DachPaperOption {
  id: "10x15" | "13x18" | "a4";
  label: string;
  widthMm: number;
  heightMm: number;
  hint: string;
}

export interface DachPhotoSizeOption {
  id: string;
  label: string;
  widthMm: number;
  heightMm: number;
}

const PAPERS: DachPaperOption[] = [
  {
    id: "10x15",
    label: "10 × 15 cm (Drogerie-Standard)",
    widthMm: 150,
    heightMm: 100,
    hint: "Sofortdruck ab ca. 0,29 € bei dm, Rossmann, Müller, BIPA, CEWE, Migros & Coop.",
  },
  {
    id: "13x18",
    label: "13 × 18 cm (Fotoabzug groß)",
    widthMm: 180,
    heightMm: 130,
    hint: "Mehr Einzelbilder auf einem größeren Laborabzug.",
  },
  {
    id: "a4",
    label: "DIN A4 (210 × 297 mm Heimdrucker)",
    widthMm: 210,
    heightMm: 297,
    hint: "Auf Fotopapier mit Einstellung „Tatsächliche Größe / 100 % Skalierung“ drucken.",
  },
];

const PHOTO_SIZES: DachPhotoSizeOption[] = [
  { id: "35x45", label: "35 × 45 mm (EU / DE / AT / CH / Schengen)", widthMm: 35, heightMm: 45 },
  { id: "51x51", label: "51 × 51 mm (USA & Indien 2×2 Zoll)", widthMm: 51, heightMm: 51 },
  { id: "33x48", label: "33 × 48 mm (China Visum)", widthMm: 33, heightMm: 48 },
  { id: "45x45", label: "45 × 45 mm (Japan Visum)", widthMm: 45, heightMm: 45 },
  { id: "50x60", label: "50 × 60 mm (Türkei Biometrisch)", widthMm: 50, heightMm: 60 },
  { id: "45x60", label: "45 × 60 mm (Bewerbungsfoto)", widthMm: 45, heightMm: 60 },
];

const DPI = 300;
const mmToPx = (mm: number) => Math.round((mm / 25.4) * DPI);
const mmToPt = (mm: number) => (mm / 25.4) * 72;

export interface DachPrintStudioProps {
  initialImageUrl?: string | null;
  initialPaperId?: DachPaperOption["id"];
  initialWidthMm?: number;
  initialHeightMm?: number;
  allowCustomUpload?: boolean;
}

export default function DachPrintStudio({
  initialImageUrl = null,
  initialPaperId = "10x15",
  initialWidthMm = 35,
  initialHeightMm = 45,
  allowCustomUpload = false,
}: DachPrintStudioProps) {
  const sizeOptions = useMemo(
    () =>
      PHOTO_SIZES.some((s) => s.widthMm === initialWidthMm && s.heightMm === initialHeightMm)
        ? PHOTO_SIZES
        : [
            {
              id: `${initialWidthMm}x${initialHeightMm}`,
              label: `${initialWidthMm} × ${initialHeightMm} mm (Passfoto-Maß)`,
              widthMm: initialWidthMm,
              heightMm: initialHeightMm,
            },
            ...PHOTO_SIZES,
          ],
    [initialWidthMm, initialHeightMm]
  );

  const matchedSize =
    sizeOptions.find((s) => s.widthMm === initialWidthMm && s.heightMm === initialHeightMm)?.id ||
    "35x45";

  const [paperId, setPaperId] = useState<DachPaperOption["id"]>(initialPaperId);
  const [sizeId, setSizeId] = useState<string>(matchedSize);
  const [cutMarks, setCutMarks] = useState(true);
  const [customImageSrc, setCustomImageSrc] = useState<string | null>(null);
  const [tileCount, setTileCount] = useState<number>(0);
  const [busyPdf, setBusyPdf] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const imageSrc = customImageSrc ?? initialImageUrl;

  const paper = PAPERS.find((p) => p.id === paperId) || PAPERS[0];
  const photoSize = sizeOptions.find((s) => s.id === sizeId) || sizeOptions[0];

  const renderSheet = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const sheetW = mmToPx(paper.widthMm);
    const sheetH = mmToPx(paper.heightMm);
    canvas.width = sheetW;
    canvas.height = sheetH;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, sheetW, sheetH);

    const tileW = mmToPx(photoSize.widthMm);
    const tileH = mmToPx(photoSize.heightMm);
    const gap = mmToPx(3.5);
    const margin = mmToPx(5);

    const cols = Math.max(1, Math.floor((sheetW - margin * 2 + gap) / (tileW + gap)));
    const rows = Math.max(1, Math.floor((sheetH - margin * 2 + gap) / (tileH + gap)));
    const maxTiles = paper.id === "a4" ? Math.min(cols * rows, 12) : cols * rows;
    const usedRows = Math.ceil(maxTiles / cols);

    const gridW = cols * tileW + (cols - 1) * gap;
    const gridH = usedRows * tileH + (usedRows - 1) * gap;
    const startX = Math.round((sheetW - gridW) / 2);
    const startY = Math.round((sheetH - gridH) / 2);

    let loadedImg: HTMLImageElement | null = null;
    if (imageSrc) {
      loadedImg = await new Promise<HTMLImageElement | null>((resolve) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = imageSrc;
      });
    }

    let drawn = 0;
    for (let r = 0; r < usedRows; r++) {
      for (let c = 0; c < cols; c++) {
        if (drawn >= maxTiles) break;
        const x = startX + c * (tileW + gap);
        const y = startY + r * (tileH + gap);

        if (loadedImg) {
          const srcRatio = loadedImg.naturalWidth / loadedImg.naturalHeight;
          const dstRatio = tileW / tileH;
          let sx = 0;
          let sy = 0;
          let sw = loadedImg.naturalWidth;
          let sh = loadedImg.naturalHeight;
          if (srcRatio > dstRatio) {
            sw = loadedImg.naturalHeight * dstRatio;
            sx = (loadedImg.naturalWidth - sw) / 2;
          } else if (srcRatio < dstRatio) {
            sh = loadedImg.naturalWidth / dstRatio;
            sy = (loadedImg.naturalHeight - sh) * 0.25;
          }
          ctx.drawImage(loadedImg, sx, sy, sw, sh, x, y, tileW, tileH);
        } else {
          ctx.fillStyle = "#F1EFEA";
          ctx.fillRect(x, y, tileW, tileH);
          ctx.fillStyle = "#6B7280";
          ctx.font = `${Math.round(tileW * 0.085)}px sans-serif`;
          ctx.textAlign = "center";
          ctx.fillText(`${photoSize.widthMm}×${photoSize.heightMm} mm`, x + tileW / 2, y + tileH / 2);
        }

        if (cutMarks) {
          ctx.strokeStyle = "#9CA3AF";
          ctx.lineWidth = 2;
          ctx.strokeRect(x, y, tileW, tileH);

          const tick = mmToPx(2);
          ctx.strokeStyle = "#374151";
          ctx.beginPath();
          ctx.moveTo(x - tick, y);
          ctx.lineTo(x, y);
          ctx.moveTo(x, y - tick);
          ctx.lineTo(x, y);

          ctx.moveTo(x + tileW, y);
          ctx.lineTo(x + tileW + tick, y);
          ctx.moveTo(x + tileW, y - tick);
          ctx.lineTo(x + tileW, y);

          ctx.moveTo(x - tick, y + tileH);
          ctx.lineTo(x, y + tileH);
          ctx.moveTo(x, y + tileH);
          ctx.lineTo(x, y + tileH + tick);

          ctx.moveTo(x + tileW, y + tileH);
          ctx.lineTo(x + tileW + tick, y + tileH);
          ctx.moveTo(x + tileW, y + tileH);
          ctx.lineTo(x + tileW, y + tileH + tick);
          ctx.stroke();
        }

        drawn++;
      }
    }

    // Dezente Maßstabs-Fußzeile am unteren Rand
    ctx.fillStyle = "#6B7280";
    ctx.font = `${mmToPx(2.3)}px monospace`;
    ctx.textAlign = "right";
    ctx.fillText(
      `Maßstab 100 % (300 DPI) · ${paper.label.split(" (")[0]} · ${photoSize.widthMm}×${photoSize.heightMm} mm`,
      sheetW - mmToPx(4),
      sheetH - mmToPx(2)
    );

    setTileCount(drawn);
  }, [paper, photoSize, cutMarks, imageSrc]);

  useEffect(() => {
    void renderSheet();
  }, [renderSheet]);

  function onLocalUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setCustomImageSrc(reader.result);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function downloadJpg() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `druckbogen-${paper.id}-${photoSize.id}-300dpi.jpg`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      },
      "image/jpeg",
      0.96
    );
  }

  async function downloadPdf() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setBusyPdf(true);
    try {
      const jpgDataUrl = canvas.toDataURL("image/jpeg", 0.96);
      const pdfDoc = await PDFDocument.create();
      const pageW = mmToPt(paper.widthMm);
      const pageH = mmToPt(paper.heightMm);
      const page = pdfDoc.addPage([pageW, pageH]);
      const jpgImage = await pdfDoc.embedJpg(jpgDataUrl);
      page.drawImage(jpgImage, { x: 0, y: 0, width: pageW, height: pageH });
      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `druckbogen-${paper.id}-${photoSize.id}-100prozent.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } finally {
      setBusyPdf(false);
    }
  }

  return (
    <div className="rounded-2xl bg-white p-4 ring-1 ring-gray-200 sm:p-6">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div className="min-w-0 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-amber-700 uppercase">
            <Printer className="size-4" aria-hidden="true" />
            Druckbogen-Generator (300 DPI)
          </div>

          {allowCustomUpload && (
            <div>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-amber-500 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900 transition-colors hover:bg-amber-100"
              >
                <Upload className="size-4" aria-hidden="true" />
                Eigenes fertiges Passfoto auf Druckbogen setzen
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                aria-label="Eigenes fertiges Passfoto vom Gerät auswählen"
                onChange={onLocalUpload}
              />
            </div>
          )}

          <div>
            <label htmlFor="print-paper" className="mb-1 block text-xs font-bold text-gray-600 uppercase">
              Papierformat wählen
            </label>
            <select
              id="print-paper"
              value={paperId}
              onChange={(e) => setPaperId(e.target.value as DachPaperOption["id"])}
              className="no-focus-outline min-h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm font-semibold text-black focus:border-amber-500 focus:ring-2 focus:ring-amber-400/35"
            >
              {PAPERS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs leading-relaxed text-gray-600">{paper.hint}</p>
          </div>

          <div>
            <label htmlFor="print-size" className="mb-1 block text-xs font-bold text-gray-600 uppercase">
              Einzelbild-Maß
            </label>
            <select
              id="print-size"
              value={sizeId}
              onChange={(e) => setSizeId(e.target.value)}
              className="no-focus-outline min-h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm font-semibold text-black focus:border-amber-500 focus:ring-2 focus:ring-amber-400/35"
            >
              {sizeOptions.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          <label className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm font-medium text-black">
            <input
              type="checkbox"
              checked={cutMarks}
              onChange={(e) => setCutMarks(e.target.checked)}
              className="size-4 shrink-0 accent-amber-500"
            />
            <Scissors className="size-4 shrink-0 text-gray-600" aria-hidden="true" />
            <span>Schnittmarken einblenden ({tileCount} Fotos auf dem Bogen)</span>
          </label>

          <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
            <button
              type="button"
              onClick={downloadJpg}
              disabled={!imageSrc}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-amber-500 active:bg-amber-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Download className="size-4" aria-hidden="true" />
              JPG für Fototerminal ({paper.id})
            </button>
            <button
              type="button"
              onClick={() => void downloadPdf()}
              disabled={!imageSrc || busyPdf}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-medium text-black ring-1 ring-gray-200 transition-colors ring-inset hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FileText className="size-4 text-amber-700" aria-hidden="true" />
              {busyPdf ? "PDF wird erstellt…" : "Maßstabsgetreues PDF"}
            </button>
          </div>
        </div>

        <div className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-gray-200 bg-gray-100 p-4">
          <canvas
            ref={canvasRef}
            aria-label={`Vorschau des 300-DPI Druckbogens (${tileCount} Fotos auf ${paper.label})`}
            className="max-h-72 w-auto max-w-full rounded border border-gray-200 bg-white shadow-sm"
          />
          <p className="mt-2.5 text-center font-mono text-[11px] text-gray-600">
            Vorschau: {tileCount} × ({photoSize.widthMm}×{photoSize.heightMm} mm) auf {paper.label.split(" (")[0]}
          </p>
        </div>
      </div>
    </div>
  );
}
