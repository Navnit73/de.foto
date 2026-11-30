import "server-only";

/**
 * Serverseitiger Client für die Foto-Verarbeitungs-API.
 * Der API-Key verlässt niemals den Server.
 */

const API_BASE_URL =
  process.env.ID_PHOTO_MAKER_API_URL ||
  process.env.PIXPASSPORT_API_URL ||
  process.env.PIX_PASSPORT_API_URL ||
  "https://api.passport-photo-checker.com/";

const API_KEY =
  process.env.ID_PHOTO_MAKER_API_KEY ||
  process.env.PIXPASSPORT_API_KEY ||
  process.env.PIX_PASSPORT_API_KEY ||
  "";

export interface PassportMetrics {
  head_height_pct?: number;
  eye_position_pct?: number;
  top_margin_pct?: number;
  background_valid?: boolean;
  background_corrected?: boolean;
}

export interface PassportProcessResult {
  status: "success" | "error" | string;
  result_id?: string;
  image_url?: string;
  preview_url?: string;
  dimensions?: string;
  format?: string;
  size_kb?: number;
  metrics?: PassportMetrics;
  error?: string;
  message?: string;
}

export interface PassportProcessOptions {
  country_code: string;
  document_type?: string;
}

export function getPassportApiHeaders(): HeadersInit {
  const headers: Record<string, string> = { accept: "*/*" };
  if (API_KEY) {
    headers["X-API-Key"] = API_KEY;
  }
  return headers;
}

export async function processPassportPhoto(
  fileBuffer: Blob | Buffer,
  fileName: string = "passfoto.jpg",
  options: PassportProcessOptions = {
    country_code: "DE",
    document_type: "passport",
  },
  mimeType: string = "image/jpeg"
): Promise<PassportProcessResult> {
  try {
    const formData = new FormData();

    let blob: Blob;
    if (fileBuffer instanceof Blob) {
      blob = fileBuffer.type ? fileBuffer : new Blob([fileBuffer], { type: mimeType });
    } else {
      const uint8 = new Uint8Array(fileBuffer);
      blob = new Blob([uint8], { type: mimeType });
    }

    formData.append("image", blob, fileName);
    formData.append("country_code", options.country_code || "DE");
    formData.append("document_type", options.document_type || "passport");

    const endpoint = `${API_BASE_URL.replace(/\/+$/, "")}/process`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: getPassportApiHeaders(),
      body: formData,
      cache: "no-store",
    });

    if (!response.ok) {
      const errorText = await response.text();
      let parsedError = errorText;
      try {
        const json = JSON.parse(errorText);
        parsedError = json.detail || json.error || json.message || errorText;
        if (Array.isArray(parsedError)) {
          parsedError = parsedError
            .map((e: { msg?: string }) => e.msg || JSON.stringify(e))
            .join(", ");
        }
      } catch {
        // Rohtext beibehalten
      }

      return {
        status: "error",
        error: typeof parsedError === "string" ? parsedError : JSON.stringify(parsedError),
      };
    }

    const result: PassportProcessResult = await response.json();
    return result;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unbekannter Fehler";
    return {
      status: "error",
      error: `Verbindung zur Foto-Verarbeitung fehlgeschlagen: ${message}`,
    };
  }
}
