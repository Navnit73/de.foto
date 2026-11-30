"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Download,
  Loader2,
  Lock,
  Mail,
  RotateCcw,
  Ruler,
  ShieldCheck,
  ZoomIn,
} from "lucide-react";
import PaymentButton, { type PaidOrder } from "@/components/PaymentButton";
import ImageDialog from "@/components/ImageDialog";
import { usePricing } from "@/components/PricingProvider";
import {
  exportSpecCompliantJpeg,
  loadStoredResult,
  type StoredPhotoResult,
} from "@/lib/photo-processing";

const DachPrintStudio = dynamic(() => import("@/components/DachPrintStudio"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center gap-2 p-8 text-sm text-gray-600">
      <Loader2 className="size-4 animate-spin text-amber-700" aria-hidden="true" />
      10×15 cm &amp; DIN A4 Druckstudio wird geladen…
    </div>
  ),
});

export interface PhotoPreviewProps {
  resultId: string;
  priceCountryName?: string | null;
}

type MailStatus = "sending" | "sent" | "failed";

interface PaidInfo extends PaidOrder {
  paidAt: string;
  customerEmail: string;
  amount: number;
  currency: string;
  mailStatus: MailStatus;
}

const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const UPLOAD_HREF = "/#foto-studio";
const paidKey = (id: string) => `defoto_paid_${id}`;

function loadPaid(id: string): PaidInfo | null {
  try {
    const raw = localStorage.getItem(paidKey(id));
    return raw ? (JSON.parse(raw) as PaidInfo) : null;
  } catch {
    return null;
  }
}

function savePaid(id: string, info: PaidInfo) {
  try {
    localStorage.setItem(paidKey(id), JSON.stringify(info));
  } catch {
    // ignore
  }
}

function pct(value?: number): string | null {
  if (typeof value !== "number" || Number.isNaN(value)) return null;
  const v = value <= 1 ? value * 100 : value;
  return `${Math.round(v)} %`;
}

export default function PhotoPreview({ resultId, priceCountryName }: PhotoPreviewProps) {
  const [result, setResult] = useState<StoredPhotoResult | null | undefined>(undefined);
  const [paid, setPaid] = useState<PaidInfo | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [showGrid, setShowGrid] = useState(true);

  const [email, setEmail] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [waiverAccepted, setWaiverAccepted] = useState(false);
  const [waiverTouched, setWaiverTouched] = useState(false);

  const emailValid = EMAIL_RE.test(email.trim());
  const readyForPayment = emailValid && waiverAccepted;

  const { currency, pricing } = usePricing();

  const paidOrderId = paid?.orderID;

  useEffect(() => {
    // Storage ist erst im Browser verfügbar; Hydratation nach Mount erforderlich.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setResult(loadStoredResult(resultId));
    setPaid(loadPaid(resultId));
  }, [resultId]);

  useEffect(() => {
    if (paidOrderId) window.scrollTo({ top: 0, behavior: "smooth" });
  }, [paidOrderId]);

  if (result === undefined) {
    return (
      <div className="flex items-center justify-center gap-2 py-20 text-sm text-gray-600" aria-live="polite">
        <Loader2 className="size-5 animate-spin text-amber-700" aria-hidden="true" />
        Ihre Biometrie-Vorschau wird geladen…
      </div>
    );
  }

  if (result === null) {
    return (
      <div className="mx-auto max-w-md rounded-2xl bg-white p-8 text-center ring-1 ring-gray-200">
        <AlertCircle className="mx-auto mb-3 size-8 text-amber-700" aria-hidden="true" />
        <h1 className="text-xl font-bold text-black">Vorschau nicht mehr im Browser gespeichert</h1>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          Aus Datenschutzgründen werden Vorschauen lokal in Ihrer aktuellen Browser-Sitzung gehalten. Bitte laden Sie Ihr Foto kurz erneut hoch. Falls Sie bereits bezahlt haben, prüfen Sie Ihr E-Mail-Postfach.
        </p>
        <Link
          href={UPLOAD_HREF}
          className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-amber-500 active:bg-amber-500"
        >
          <RotateCcw className="size-4" aria-hidden="true" /> Neues Foto hochladen
        </Link>
      </div>
    );
  }

  const previewUrl = result.preview_url || result.image_url;
  const fullImageUrl = result.image_url || result.preview_url;
  const targetDims =
    result.target_dimensions ||
    result.dimensions ||
    `${result.target_width_px}x${result.target_height_px}`;
  const fileName = `passfoto-${result.document_id}-${targetDims}.jpg`;

  async function recordOrder(info: PaidInfo) {
    if (!result) return;
    let next: MailStatus = "failed";
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderID: info.orderID,
          email: info.customerEmail,
          amount: info.amount,
          currency: info.currency,
          resultId: result.result_id,
          documentId: result.document_id,
          documentLabel: result.document_label,
          countryCode: result.country_code,
          documentType: result.document_type,
          dimensions: targetDims,
          imageUrl: fullImageUrl,
          withdrawalWaiverAccepted: true,
          payerEmail: info.email || undefined,
          payerName: info.name || undefined,
          payerID: info.payerID || undefined,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; emailed?: boolean };
      next = res.ok && data.ok && data.emailed ? "sent" : "failed";
    } catch {
      next = "failed";
    }
    const updated = { ...info, mailStatus: next };
    savePaid(resultId, updated);
    setPaid(updated);
  }

  function handlePaid(order: PaidOrder) {
    const info: PaidInfo = {
      ...order,
      paidAt: new Date().toISOString(),
      customerEmail: email.trim().toLowerCase(),
      amount: pricing.amountInSubunits,
      currency,
      mailStatus: "sending",
    };
    savePaid(resultId, info);
    setPaid(info);
    void recordOrder(info);
  }

  async function handleDownloadSingle() {
    if (!fullImageUrl || !result) return;
    setDownloading(true);
    try {
      const calibrated = await exportSpecCompliantJpeg(fullImageUrl, {
        widthPx: result.target_width_px || 413,
        heightPx: result.target_height_px || 531,
        maxKb: result.max_kb,
      });
      if (calibrated) {
        const blobUrl = URL.createObjectURL(calibrated);
        const a = document.createElement("a");
        a.href = blobUrl;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
        return;
      }
      window.open(fullImageUrl, "_blank", "noopener");
    } finally {
      setDownloading(false);
    }
  }

  const metrics = result.metrics;
  const checks = [
    {
      label: `Zielformat kalibriert: ${result.width_mm} × ${result.height_mm} mm (${targetDims} px)`,
      detail: result.max_kb ? `Dateigröße ≤ ${result.max_kb} KB` : null,
    },
    {
      label: "Kopfgröße und Augenlinie nach ICAO-/DIN-Vorgaben ausgerichtet",
      detail: pct(metrics?.head_height_pct) ? `Kopfhöhe ${pct(metrics?.head_height_pct)}` : null,
    },
    {
      label: "Scheitelabstand zum oberen Bildrand geprüft",
      detail: pct(metrics?.top_margin_pct) ? `Rand oben ${pct(metrics?.top_margin_pct)}` : null,
    },
    {
      label: metrics?.background_corrected
        ? "Hintergrund automatisch freigestellt und aufgehellt"
        : "Heller, gleichmäßiger Hintergrund geprüft",
      detail: null,
    },
  ];

  const btnPrimary =
    "inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 font-semibold text-black transition-colors hover:bg-amber-500 active:bg-amber-500 disabled:cursor-not-allowed disabled:opacity-60";
  const btnSecondary =
    "inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-medium text-black ring-1 ring-gray-200 transition-colors ring-inset hover:bg-gray-50";
  const stageIdx = paid ? 3 : 2;

  return (
    <div className="rounded-3xl bg-gray-100 p-2 text-left">
      {previewUrl && (
        <ImageDialog
          open={zoomOpen}
          onClose={() => setZoomOpen(false)}
          src={previewUrl}
          alt={`Biometrische Vorschau: ${result.document_label}`}
          caption={`Nachher · ${targetDims} px · ${result.document_label}`}
          showGrid={showGrid}
        />
      )}

      <div className="rounded-2xl bg-white p-4 sm:p-6">
        {/* Progress */}
        <ol
          aria-label="Fortschritt"
          className="mb-5 grid grid-cols-4 gap-1.5 text-[11px] font-medium text-gray-600 sm:text-xs"
        >
          {["Upload", "Biometrie", "Vorschau", "Download"].map((label, i) => (
            <li key={label} className="flex flex-col gap-1.5" aria-current={i === stageIdx ? "step" : undefined}>
              <span className={`h-1.5 rounded-full ${i <= stageIdx ? "bg-amber-400" : "bg-gray-200"}`} />
              <span className={i <= stageIdx ? "text-black" : ""}>{label}</span>
            </li>
          ))}
        </ol>

        {!paid ? (
          <div className="grid gap-6 md:grid-cols-2 lg:gap-10">
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h1 className="text-xl font-bold text-black sm:text-2xl">
                  Ihre Biometrie-Vorschau
                </h1>
                <button
                  type="button"
                  aria-pressed={showGrid}
                  onClick={() => setShowGrid((v) => !v)}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-gray-100 px-3 py-2 text-xs font-medium text-gray-800 transition-colors hover:bg-gray-200"
                >
                  <Ruler className="size-3.5 text-amber-700" aria-hidden="true" />
                  {showGrid ? "Prüfraster aus" : "Prüfraster an"}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {result.original_preview && (
                  <figure className="text-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={result.original_preview}
                      alt="Originalfoto"
                      className="aspect-[7/9] w-full rounded-xl bg-gray-100 object-cover"
                    />
                    <figcaption className="mt-1.5 text-xs text-gray-600">Vorher</figcaption>
                  </figure>
                )}

                {previewUrl && (
                  <figure className={`text-center ${result.original_preview ? "" : "col-span-2 mx-auto max-w-xs"}`}>
                    <button
                      type="button"
                      onClick={() => setZoomOpen(true)}
                      aria-haspopup="dialog"
                      aria-label={`Vorschau vergrößern (${result.document_label})`}
                      className="group relative block w-full cursor-zoom-in rounded-xl"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={previewUrl}
                        alt={`Vorschau ${result.document_label}`}
                        className="aspect-[7/9] w-full rounded-xl bg-gray-100 object-contain ring-2 ring-amber-400 transition-[box-shadow] select-none group-hover:ring-4"
                        onContextMenu={(e) => e.preventDefault()}
                        draggable={false}
                      />
                      {showGrid && (
                        <span className="pointer-events-none absolute inset-0">
                          <span className="absolute inset-x-0 top-[10%] border-t border-dashed border-amber-500/80" />
                          <span className="absolute inset-x-0 top-[44%] border-t border-dashed border-black/50" />
                          <span className="absolute inset-x-0 top-[82%] border-t border-dashed border-amber-500/80" />
                        </span>
                      )}
                      <span className="absolute right-2 bottom-2 flex items-center gap-1 rounded-full bg-black/80 px-2.5 py-1 text-xs font-medium text-white transition-colors group-hover:bg-black">
                        <ZoomIn className="size-3.5" aria-hidden="true" /> Vergrößern
                      </span>
                    </button>
                    <figcaption className="mt-1.5 text-xs font-semibold text-amber-700">
                      Nachher · {targetDims} px
                    </figcaption>
                  </figure>
                )}
              </div>

              <ul className="mt-4 space-y-2 text-sm" aria-label="Geprüfte Biometrie-Kriterien">
                {checks.map((c) => (
                  <li key={c.label} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-amber-700" aria-hidden="true" />
                    <span className="text-black">
                      {c.label}
                      {c.detail && <span className="text-gray-600"> — {c.detail}</span>}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={UPLOAD_HREF}
                className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-black"
              >
                <RotateCcw className="size-4" aria-hidden="true" /> Anderes Foto verwenden
              </Link>
            </div>

            {/* Rechte Spalte: Ein-Tarif-Checkout (7,99 € / CHF 8.99 — kein Expert-Edit) */}
            <div>
              <h2 className="mb-1 text-lg font-bold text-black">Digital- &amp; Druck-Paket</h2>
              {priceCountryName && (
                <p className="mb-3 text-xs text-gray-600">
                  Preis in {currency} für {priceCountryName} (inkl. MwSt.)
                </p>
              )}

              <div className="rounded-2xl bg-amber-50 p-4 ring-2 ring-amber-400 ring-inset">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 font-bold text-black">
                    <ShieldCheck className="size-4 text-amber-700" aria-hidden="true" />
                    Komplett-Paket (Digital &amp; Druck)
                  </span>
                  <span className="text-lg font-extrabold tabular-nums text-black">
                    {pricing.amountFormatted}
                  </span>
                </div>
                <ul className="mt-2.5 space-y-1.5">
                  {[
                    `Wasserzeichenfreie JPEG-Datei (${targetDims} px${result.max_kb ? `, ≤ ${result.max_kb} KB` : ""})`,
                    "Druckfertiger 10×15-cm-Bogen (dm, Rossmann, Müller, BIPA, Migros)",
                    "Maßstabsgetreue DIN-A4-Druckvorlage (PDF & JPG, 300 DPI)",
                    "Sofort-Download & Versand per E-Mail · kein Abo",
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-1.5 text-sm text-gray-700">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-amber-700" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 space-y-3">
                <p className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-black">Gesamtpreis (inkl. MwSt.)</span>
                  <span className="text-lg font-extrabold tabular-nums text-black">
                    {pricing.amountFormatted}{" "}
                    <span className="text-xs font-medium text-gray-600">{currency}</span>
                  </span>
                </p>

                <div>
                  <label htmlFor="defoto-email" className="mb-1.5 block text-sm font-semibold text-black">
                    E-Mail-Adresse für Ihren Download
                  </label>
                  <div
                    className={`flex items-center gap-2 rounded-xl bg-gray-100 px-4 ring-inset focus-within:ring-2 focus-within:ring-amber-400 ${
                      emailTouched && !emailValid ? "ring-2 ring-red-500" : "ring-1 ring-gray-200"
                    }`}
                  >
                    <Mail className="size-4 shrink-0 text-gray-500" aria-hidden="true" />
                    <input
                      id="defoto-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      aria-invalid={emailTouched && !emailValid}
                      aria-describedby="defoto-email-hint"
                      placeholder="name@beispiel.de"
                      className="no-focus-outline w-full bg-transparent py-3 text-base text-black outline-none sm:text-sm"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onBlur={() => setEmailTouched(true)}
                      required
                    />
                  </div>
                  <p
                    id="defoto-email-hint"
                    className={`mt-1.5 text-xs ${emailTouched && !emailValid ? "font-medium text-red-700" : "text-gray-600"}`}
                  >
                    {emailTouched && !emailValid
                      ? "Bitte geben Sie eine gültige E-Mail-Adresse ein."
                      : "Wir senden Ihre Datei und Bestellbestätigung an diese Adresse."}
                  </p>
                </div>

                {/* Pflicht-Checkbox § 356 Abs. 5 BGB */}
                <label className="flex cursor-pointer items-start gap-2.5 rounded-xl bg-gray-50 p-3 text-xs leading-relaxed text-gray-700 ring-1 ring-gray-200">
                  <input
                    id="defoto-waiver"
                    type="checkbox"
                    checked={waiverAccepted}
                    aria-invalid={waiverTouched && !waiverAccepted}
                    aria-describedby={waiverTouched && !waiverAccepted ? "defoto-waiver-err" : undefined}
                    onChange={(e) => {
                      setWaiverAccepted(e.target.checked);
                      setWaiverTouched(true);
                    }}
                    className="mt-0.5 size-4 shrink-0 accent-amber-500"
                  />
                  <span>
                    Ich stimme ausdrücklich zu, dass vor Ablauf der Widerrufsfrist mit der Bereitstellung der digitalen Bilddatei begonnen wird, und bestätige meine Kenntnis, dass mein{" "}
                    <Link href="/widerruf" target="_blank" rel="noopener noreferrer" className="font-medium underline hover:text-black">
                      Widerrufsrecht
                    </Link>{" "}
                    mit Beginn des Downloads erlischt (§ 356 Abs. 5 BGB). Es gelten die{" "}
                    <Link href="/agb" target="_blank" rel="noopener noreferrer" className="font-medium underline hover:text-black">
                      AGB
                    </Link>
                    .
                  </span>
                </label>
                {waiverTouched && !waiverAccepted && (
                  <p id="defoto-waiver-err" role="alert" className="text-xs font-medium text-red-700">
                    Bitte bestätigen Sie den Hinweis zum Sofort-Download digitaler Inhalte.
                  </p>
                )}

                {fullImageUrl ? (
                  <div className="relative">
                    {!readyForPayment && (
                      <button
                        type="button"
                        onClick={() => {
                          setEmailTouched(true);
                          setWaiverTouched(true);
                          if (!emailValid) {
                            document.getElementById("defoto-email")?.focus();
                          } else {
                            document.getElementById("defoto-waiver")?.focus();
                          }
                        }}
                        aria-label="Bitte zuerst E-Mail-Adresse eingeben und Widerrufshinweis bestätigen"
                        className="absolute inset-0 z-10 cursor-pointer rounded-xl bg-transparent"
                      />
                    )}
                    <div
                      className={readyForPayment ? "" : "opacity-55"}
                      aria-disabled={!readyForPayment}
                    >
                      <PaymentButton
                        amount={pricing.amountInSubunits}
                        currency={currency}
                        description={`Biometrisches Foto (${result.document_label}) + Druckbogen`}
                        customId={result.result_id}
                        disabled={!readyForPayment}
                        onSuccess={handlePaid}
                      />
                    </div>
                  </div>
                ) : (
                  <p role="alert" className="rounded-xl bg-red-50 p-3.5 text-sm text-red-800">
                    Ihre Sitzung ist abgelaufen. Bitte laden Sie das Foto erneut hoch.
                  </p>
                )}

                <p className="flex items-center justify-center gap-1.5 text-center text-xs text-gray-600">
                  <Lock className="size-3.5 shrink-0" aria-hidden="true" />
                  Sicher bezahlen mit PayPal oder Karte · Einmalzahlung, kein Abo
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <h1 className="text-xl font-bold text-black sm:text-2xl">Ihr Foto ist bereit</h1>
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-xl bg-amber-50 p-4 text-sm ring-1 ring-amber-200 ring-inset"
            >
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-amber-700" aria-hidden="true" />
              <span>
                Zahlung abgeschlossen. PayPal-Referenz: <span className="font-mono">{paid.orderID}</span>.{" "}
                {paid.mailStatus === "sent" && (
                  <>Wir haben Ihr Foto zusätzlich an <strong>{paid.customerEmail}</strong> gesendet.</>
                )}
                {paid.mailStatus === "sending" && (
                  <>Foto wird an <strong>{paid.customerEmail}</strong> gesendet…</>
                )}
                {paid.mailStatus === "failed" && (
                  <>Bitte laden Sie Ihre Datei direkt hier unten herunter.</>
                )}
              </span>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => void handleDownloadSingle()}
                disabled={downloading || !fullImageUrl}
                className={`${btnPrimary} flex-1`}
              >
                {downloading ? (
                  <Loader2 className="size-5 animate-spin" aria-hidden="true" />
                ) : (
                  <Download className="size-5" aria-hidden="true" />
                )}
                Einzeldatei herunterladen ({targetDims} px)
              </button>
              <Link href={UPLOAD_HREF} className={btnSecondary}>
                <RotateCcw className="size-5" aria-hidden="true" /> Weiteres Foto erstellen
              </Link>
            </div>

            {fullImageUrl && (
              <div>
                <h2 className="mb-2 text-lg font-bold text-black">
                  Druckbogen für Drogerie (10×15 cm) &amp; DIN A4
                </h2>
                <DachPrintStudio
                  initialImageUrl={fullImageUrl}
                  initialPaperId="10x15"
                  initialWidthMm={result.width_mm}
                  initialHeightMm={result.height_mm}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
