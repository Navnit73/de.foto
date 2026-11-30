/**
 * Client-Hilfsfunktionen für Upload an /api/passport-photo, Browser-Speicherung
 * fürR /vorschau/[id] sowie exakten Pixel-/KB-Portal-Export.
 */

import type { PassportProcessResult } from "@/lib/passport-api";

export interface ProcessedResultMeta {
  documentId: string;
  documentLabel: string;
  countryCode: string;
  documentType: string;
  targetDimensions: string;
  targetWidthPx: number;
  targetHeightPx: number;
  widthMm: number;
  heightMm: number;
  minKb?: number;
  maxKb?: number;
  originalPreview?: string | null;
}

export interface StoredPhotoResult extends PassportProcessResult {
  result_id: string;
  document_id: string;
  document_label: string;
  country_code: string;
  document_type: string;
  target_dimensions: string;
  target_width_px: number;
  target_height_px: number;
  width_mm: number;
  height_mm: number;
  min_kb?: number;
  max_kb?: number;
  original_preview?: string;
  timestamp: number;
}

export async function requestPhotoProcessing(
  file: File,
  countryCode: string,
  documentType: string
): Promise<PassportProcessResult> {
  const fileExt = file.name.split(".").pop() || "jpg";
  const freshFile = new File([file], `upload_${Date.now()}.${fileExt}`, {
    type: file.type,
  });

  const formData = new FormData();
  formData.append("image", freshFile);
  formData.append("country_code", countryCode);
  formData.append("document_type", documentType || "passport");

  const res = await fetch("/api/passport-photo", {
    method: "POST",
    body: formData,
  });

  let data: PassportProcessResult;
  try {
    data = await res.json();
  } catch {
    throw new Error("Die Foto-Verarbeitung lieferte eine unerwartete Antwort. Bitte erneut versuchen.");
  }
  if (!res.ok || data.status === "error" || data.error) {
    throw new Error(data.error || "Das Foto konnte nicht verarbeitet werden. Bitte nutzen Sie eine frontale Aufnahme.");
  }
  return data;
}

const STORAGE_PREFIX = "defoto_res_";
const LATEST_KEY = `${STORAGE_PREFIX}latest`;
const MAX_STORED_RESULTS = 3;

function writeResult(store: Storage, resultId: string, json: string): boolean {
  try {
    store.setItem(`${STORAGE_PREFIX}${resultId}`, json);
    store.setItem(LATEST_KEY, json);
    return true;
  } catch {
    try {
      store.removeItem(`${STORAGE_PREFIX}${resultId}`);
    } catch {
      // ignore
    }
    return false;
  }
}

function pruneOldResults(store: Storage, keepId: string): void {
  try {
    const entries: Array<{ key: string; ts: number }> = [];
    for (let i = 0; i < store.length; i++) {
      const key = store.key(i);
      if (!key || !key.startsWith(STORAGE_PREFIX) || key === LATEST_KEY) continue;
      if (key === `${STORAGE_PREFIX}${keepId}`) continue;
      let ts = 0;
      try {
        ts = Number(JSON.parse(store.getItem(key) || "{}").timestamp) || 0;
      } catch {
        // ignore
      }
      entries.push({ key, ts });
    }
    entries
      .sort((a, b) => b.ts - a.ts)
      .slice(MAX_STORED_RESULTS - 1)
      .forEach(({ key }) => store.removeItem(key));
  } catch {
    // ignore
  }
}

export function saveProcessedResult(
  result: PassportProcessResult,
  meta: ProcessedResultMeta
): string {
  const timestamp = Date.now();
  const resultId = result.result_id || `res_${meta.documentId}_${timestamp}`;

  const payload: StoredPhotoResult = {
    ...result,
    result_id: resultId,
    document_id: meta.documentId,
    document_label: meta.documentLabel,
    country_code: meta.countryCode,
    document_type: meta.documentType,
    target_dimensions: meta.targetDimensions,
    target_width_px: meta.targetWidthPx,
    target_height_px: meta.targetHeightPx,
    width_mm: meta.widthMm,
    height_mm: meta.heightMm,
    min_kb: meta.minKb,
    max_kb: meta.maxKb,
    original_preview: meta.originalPreview ?? undefined,
    timestamp,
  };

  if (typeof window !== "undefined") {
    const full = JSON.stringify(payload);
    const slim = JSON.stringify({ ...payload, original_preview: undefined });
    const stores: Array<() => Storage> = [() => window.sessionStorage, () => window.localStorage];
    for (const getStore of stores) {
      let store: Storage;
      try {
        store = getStore();
      } catch {
        continue;
      }
      pruneOldResults(store, resultId);
      if (!writeResult(store, resultId, full)) writeResult(store, resultId, slim);
    }
  }

  return resultId;
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export function loadStoredResult(id: string): StoredPhotoResult | null {
  const ids = Array.from(new Set([id, safeDecode(id)]));
  const stores: Array<() => Storage> = [() => sessionStorage, () => localStorage];
  for (const getStore of stores) {
    try {
      const store = getStore();
      for (const key of ids) {
        const raw = store.getItem(`${STORAGE_PREFIX}${key}`);
        if (raw) return JSON.parse(raw) as StoredPhotoResult;
      }
      const latest = store.getItem(LATEST_KEY);
      if (latest) {
        const parsed = JSON.parse(latest) as StoredPhotoResult;
        if (ids.includes(parsed.result_id)) return parsed;
      }
    } catch {
      // ignore
    }
  }
  return null;
}

export async function makePreviewDataUrl(file: Blob, maxEdge = 1600): Promise<string> {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas nicht verfügbar");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    return canvas.toDataURL("image/jpeg", 0.88);
  } catch {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () =>
        typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("Lesefehler"));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  }
}

/**
 * Erzeugt eine exakt auf Zielpixel und Ziel-KB (z. B. China 40–120 KB, Saudi 200×200 px,
 * USA ≤ 240 KB) kalibrierte JPEG-Datei direkt aus der bezahlten API-Bilddatei.
 */
export async function exportSpecCompliantJpeg(
  imageUrl: string,
  options: { widthPx: number; heightPx: number; maxKb?: number }
): Promise<Blob | null> {
  try {
    const res = await fetch(imageUrl, { mode: "cors" });
    if (!res.ok) return null;
    const rawBlob = await res.blob();
    const bitmap = await createImageBitmap(rawBlob);

    const canvas = document.createElement("canvas");
    canvas.width = options.widthPx;
    canvas.height = options.heightPx;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      bitmap.close();
      return rawBlob;
    }

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const srcRatio = bitmap.width / bitmap.height;
    const dstRatio = canvas.width / canvas.height;
    let sx = 0;
    let sy = 0;
    let sw = bitmap.width;
    let sh = bitmap.height;

    if (srcRatio > dstRatio) {
      sw = bitmap.height * dstRatio;
      sx = (bitmap.width - sw) / 2;
    } else if (srcRatio < dstRatio) {
      sh = bitmap.width / dstRatio;
      sy = (bitmap.height - sh) * 0.28;
    }

    ctx.drawImage(bitmap, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
    bitmap.close();

    const maxBytes = options.maxKb ? options.maxKb * 1024 : Number.POSITIVE_INFINITY;
    const qualities = [0.96, 0.92, 0.88, 0.84, 0.78, 0.72, 0.65, 0.58];
    let best: Blob | null = null;

    for (const q of qualities) {
      const candidate = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", q));
      if (!candidate) continue;
      best = candidate;
      if (candidate.size <= maxBytes) break;
    }
    return best;
  } catch {
    return null;
  }
}
