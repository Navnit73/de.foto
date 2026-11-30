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
    <div className="flex items-center justify-center gap-2 p-8 text-sm text-slate">
      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
      10×15 cm & DIN A4 Druckstudio wird geladen…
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
      <div className="flex items-center justify-center gap-2 py-20 text-sm text-slate" aria-live="polite">
        <Loader2 className="size-5 animate-spin text-cobalt" aria-hidden="true" />
        Ihre Biometrie-Vorschau wird geladen…
      </div>
    );
  }

  if (result === null) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-line bg-surface p-8 text-center">
        <AlertCircle className="mx-auto mb-3 size-8 text-copper" aria-hidden="true" />
        <h1 className="text-xl font-bold text-ink">Vorschau nicht mehr im Browser gespeichert</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate">
          Aus Datenschutzgründen werden Vorschauen lokal in Ihrer aktuellen Browser-Sitzung gehalten. Bitte laden Sie Ihr Foto kurz erneut hoch. Falls Sie bereits bezahlt haben, prüfen Sie Ihr E-Mail-Postfach.
        </p>
        <Link
          href={UPLOAD_HREF}
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-cobalt px-6 py-3 text-sm font-semibold text-white hover:bg-cobalt-dark"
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
      label: "Kopfgröße & Augenlinie nach ICAO-/DIN-Proportion ausgerichtet",
      detail: pct(metrics?.head_height_pct) ? `Kopfhöhe ${pct(metrics?.head_height_pct)}` : null,
    },
    {
      label: "Scheitelabstand zum oberen Bildrand geprüft",
      detail: pct(metrics?.top_margin_pct) ? `Rand oben ${pct(metrics?.top_margin_pct)}` : null,
    },
    {
      label: metrics?.background_corrected
        ? "Hintergrund automatisch freigestellt und homogenisiert"
        : "Heller, gleichmäßiger Hintergrund bestätigt",
      detail: null,
    },
  ];

  const stageIdx = paid ? 3 : 2;

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
      {previewUrl && (
        <ImageDialog
          open={zoomOpen}
          onClose={() => setZoomOpen(false)}
          src={previewUrl}
          alt={`Biometrische Vorschau: ${result.document_label}`}
          caption={`${result.document_label} · ${targetDims} px`}
          showGrid={showGrid}
        />
      )}

      {/* Obere Statuszeile */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-ink px-4 py-3 text-xs text-white sm:px-6">
        <span className="font-semibold">{result.document_label}</span>
        <span className="font-mono text-gray-300">
          {result.width_mm} × {result.height_mm} mm · {targetDims} px
        </span>
      </div>

      <div className="p-4 sm:p-8">
        {/* Fortschritt */}
        <ol
          aria-label="Fortschritt"
          className="mb-6 grid grid-cols-4 gap-2 font-mono text-[11px] font-medium text-slate"
        >
          {["1. Aufnahme", "2. KI-Zuschnitt", "3. Vorschau", "4. Download"].map((label, i) => (
            <li key={label} className="flex flex-col gap-1">
              <span className={`h-1 rounded-full ${i <= stageIdx ? "bg-cobalt" : "bg-line"}`} />
              <span className={i <= stageIdx ? "font-semibold text-ink" : ""}>{label}</span>
            </li>
          ))}
        </ol>

        {!paid ? (
          <div className="grid gap-8 lg:grid-cols-[1.08fr_1fr] lg:gap-10">
            {/* Linke Spalte: Vorher/Nachher + Biometrie-Prüfung */}
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h1 className="text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                  Ihre Biometrie-Vorschau
                </h1>
                <button
                  type="button"
                  onClick={() => setShowGrid((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-canvas px-2.5 py-1 font-mono text-xs font-medium text-ink hover:bg-muted"
                >
                  <Ruler className="size-3.5 text-copper" aria-hidden="true" />
                  {showGrid ? "Prüfraster ausblenden" : "Prüfraster einblenden"}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {result.original_preview && (
                  <figure className="text-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={result.original_preview}
                      alt="Originalfoto"
                      className="aspect-[7/9] w-full rounded-xl border border-line bg-muted object-cover"
                    />
                    <figcaption className="mt-1.5 font-mono text-xs text-slate">Original</figcaption>
                  </figure>
                )}

                {previewUrl && (
                  <figure className={`text-center ${result.original_preview ? "" : "col-span-2 max-w-xs mx-auto"}`}>
                    <button
                      type="button"
                      onClick={() => setZoomOpen(true)}
                      aria-haspopup="dialog"
                      className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border-2 border-cobalt bg-muted"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={previewUrl}
                        alt={`Vorschau ${result.document_label}`}
                        className="aspect-[7/9] w-full select-none object-contain"
                        onContextMenu={(e) => e.preventDefault()}
                        draggable={false}
                      />
                      {showGrid && (
                        <span className="pointer-events-none absolute inset-0">
                          <span className="absolute inset-x-0 top-[10%] border-t border-dashed border-copper/80" />
                          <span className="absolute inset-x-0 top-[44%] border-t border-dashed border-cobalt/80" />
                          <span className="absolute inset-x-0 top-[82%] border-t border-dashed border-copper/80" />
                        </span>
                      )}
                      <span className="absolute right-2 bottom-2 flex items-center gap-1 rounded-md bg-ink/80 px-2.5 py-1 text-xs font-medium text-white">
                        <ZoomIn className="size-3.5" aria-hidden="true" /> Vergrößern
                      </span>
                    </button>
                    <figcaption className="mt-1.5 font-mono text-xs font-semibold text-cobalt">
                      Kalibriert · {targetDims} px
                    </figcaption>
                  </figure>
                )}
              </div>

              <ul className="mt-5 space-y-2.5 rounded-xl border border-line bg-canvas p-4 text-sm">
                {checks.map((c) => (
                  <li key={c.label} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-ok" aria-hidden="true" />
                    <span className="text-ink">
                      {c.label}
                      {c.detail && <span className="font-mono text-xs text-slate"> · {c.detail}</span>}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={UPLOAD_HREF}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate hover:text-ink"
              >
                <RotateCcw className="size-4" aria-hidden="true" /> Anderes Foto hochladen
              </Link>
            </div>

            {/* Rechte Spalte: Ein-Tarif-Checkout (7,99 € / CHF 8.99 — kein Expert-Edit) */}
            <div className="rounded-2xl border border-line bg-canvas p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3 border-b border-line pb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-cobalt uppercase">
                    <ShieldCheck className="size-4" aria-hidden="true" /> Einmalzahlung · Kein Abo
                  </span>
                  <h2 className="mt-1 text-lg font-extrabold text-ink">
                    Digital- & Druck-Paket freischalten
                  </h2>
                  {priceCountryName && (
                    <p className="mt-0.5 text-xs text-slate">
                      Preis in {currency} für {priceCountryName} (inkl. gesetzl. MwSt.)
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <span className="text-2xl font-extrabold tabular-nums text-ink">
                    {pricing.amountFormatted}
                  </span>
                  <span className="block font-mono text-[11px] text-slate">inkl. MwSt.</span>
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-sm text-ink">
                {[
                  `Wasserzeichenfreie Einzeldatei (${targetDims} px${result.max_kb ? `, ≤ ${result.max_kb} KB` : ""})`,
                  "Druckfertiger 10 × 15 cm Bogen (dm, Rossmann, Müller, BIPA, Migros)",
                  "Maßstabstreue DIN A4 Druckvorlage als PDF & JPG (300 DPI)",
                  "Sofortiger Download im Browser + Versand per E-Mail",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-ok" strokeWidth={2.75} aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 space-y-4 border-t border-line pt-4">
                <div>
                  <label htmlFor="defoto-email" className="mb-1.5 block text-sm font-semibold text-ink">
                    E-Mail-Adresse für Bilddatei & Bestellbestätigung
                  </label>
                  <div
                    className={`flex items-center gap-2 rounded-xl border bg-surface px-3.5 ${
                      emailTouched && !emailValid ? "border-red-500" : "border-line focus-within:border-cobalt"
                    }`}
                  >
                    <Mail className="size-4 shrink-0 text-slate" aria-hidden="true" />
                    <input
                      id="defoto-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="name@beispiel.de"
                      className="no-focus-outline w-full bg-transparent py-3 text-sm text-ink outline-none"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onBlur={() => setEmailTouched(true)}
                      required
                    />
                  </div>
                  {emailTouched && !emailValid && (
                    <p className="mt-1 text-xs text-red-700">
                      Bitte geben Sie eine gültige E-Mail-Adresse ein.
                    </p>
                  )}
                </div>

                {/* Pflicht-Checkbox § 356 Abs. 5 BGB */}
                <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-line bg-surface p-3 text-xs leading-relaxed text-slate">
                  <input
                    type="checkbox"
                    checked={waiverAccepted}
                    onChange={(e) => {
                      setWaiverAccepted(e.target.checked);
                      setWaiverTouched(true);
                    }}
                    className="mt-0.5 size-4 shrink-0 accent-cobalt"
                  />
                  <span>
                    Ich stimme ausdrücklich zu, dass vor Ablauf der Widerrufsfrist mit der Bereitstellung der digitalen Bilddatei begonnen wird, und bestätige meine Kenntnis, dass mein{" "}
                    <Link href="/widerruf" target="_blank" className="underline hover:text-ink">
                      Widerrufsrecht
                    </Link>{" "}
                    mit Beginn des Downloads erlischt (§ 356 Abs. 5 BGB). Es gelten die{" "}
                    <Link href="/agb" target="_blank" className="underline hover:text-ink">
                      AGB
                    </Link>
                    .
                  </span>
                </label>
                {waiverTouched && !waiverAccepted && (
                  <p className="text-xs text-red-700">
                    Bitte bestätigen Sie den Hinweis zum Sofort-Download digitaler Inhalte.
                  </p>
                )}

                {/* Vertragszusammenfassung direkt über dem Zahlungsbutton (§ 312j BGB) */}
                <div className="flex items-center justify-between rounded-xl border border-cobalt/20 bg-cobalt-soft px-4 py-2.5 text-sm">
                  <span className="font-semibold text-ink">Gesamtpreis (Einmalzahlung inkl. MwSt.)</span>
                  <span className="font-mono text-base font-extrabold text-cobalt">
                    {pricing.amountFormatted}
                  </span>
                </div>

                {fullImageUrl ? (
                  <div
                    className={readyForPayment ? "" : "opacity-60"}
                    onPointerDownCapture={() => {
                      setEmailTouched(true);
                      setWaiverTouched(true);
                    }}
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
                ) : (
                  <p role="alert" className="rounded-xl bg-red-50 p-3.5 text-sm text-red-800">
                    Ihre Sitzung ist abgelaufen. Bitte laden Sie das Foto erneut hoch.
                  </p>
                )}

                <p className="flex items-center justify-center gap-1.5 text-center text-xs text-slate">
                  <Lock className="size-3.5 shrink-0 text-cobalt" aria-hidden="true" />
                  Sichere Zahlung via PayPal, Lastschrift oder Karte · Sofortige Freischaltung
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* Nach erfolgreicher Zahlung */
          <div className="space-y-6">
            <div
              role="status"
              className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-ok-soft p-4 text-sm text-emerald-950"
            >
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-ok" aria-hidden="true" />
              <div>
                <p className="font-bold">Zahlung erfolgreich — Ihr Foto ist freigeschaltet!</p>
                <p className="mt-0.5 text-xs sm:text-sm">
                  PayPal-Referenz: <span className="font-mono font-semibold">{paid.orderID}</span>.{" "}
                  {paid.mailStatus === "sent" && (
                    <>Wir haben den Download-Link zusätzlich an <strong>{paid.customerEmail}</strong> gesendet.</>
                  )}
                  {paid.mailStatus === "sending" && (
                    <>Bestätigungs-E-Mail wird an <strong>{paid.customerEmail}</strong> gesendet…</>
                  )}
                  {paid.mailStatus === "failed" && (
                    <>Bitte speichern Sie Ihre Dateien direkt hier über die Download-Buttons.</>
                  )}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => void handleDownloadSingle()}
                disabled={downloading || !fullImageUrl}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-cta px-6 py-4 text-sm font-bold text-cta-ink transition-colors hover:bg-cta-hover disabled:opacity-50"
              >
                {downloading ? (
                  <Loader2 className="size-5 animate-spin" aria-hidden="true" />
                ) : (
                  <Download className="size-5" aria-hidden="true" />
                )}
                Einzeldatei herunterladen ({targetDims} px JPG)
              </button>
              <Link
                href={UPLOAD_HREF}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface px-5 py-4 text-sm font-semibold text-ink hover:bg-muted"
              >
                <RotateCcw className="size-4" aria-hidden="true" /> Weiteres Foto erstellen
              </Link>
            </div>

            {fullImageUrl && (
              <div className="pt-2">
                <h2 className="mb-3 text-lg font-extrabold text-ink">
                  Druckbogen für Drogerie (10×15 cm) & Heimdrucker (DIN A4)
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
