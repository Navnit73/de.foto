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
      <Loader2
        className="size-4 animate-spin text-amber-700"
        aria-hidden="true"
      />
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
  /** Zahlung von PayPal angenommen, aber noch nicht final bestätigt (z. B. SEPA). */
  pending?: boolean;
  /** PayPal hat die wartende Zahlung abgelehnt / zurückgebucht. */
  declined?: boolean;
}

const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const UPLOAD_HREF = "/#foto-studio";
const paidKey = (id: string) => `defoto_paid_${id}`;

function loadPaid(id: string): PaidInfo | null {
  try {
    const raw = localStorage.getItem(paidKey(id));
    if (!raw) return null;
    const info = JSON.parse(raw) as PaidInfo;
    // "sending" kann nach Reload nie abgeschlossen werden -> nicht ewig "wird gesendet…" zeigen
    return info.mailStatus === "sending"
      ? { ...info, mailStatus: "failed" }
      : info;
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

export default function PhotoPreview({
  resultId,
  priceCountryName,
}: PhotoPreviewProps) {
  const [result, setResult] = useState<StoredPhotoResult | null | undefined>(
    undefined,
  );
  const [paid, setPaid] = useState<PaidInfo | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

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

  // Wartende Zahlung (SEPA/E-Check): Status regelmäßig beim Server abfragen.
  const isPending = Boolean(paid?.pending && !paid?.declined);
  useEffect(() => {
    if (!isPending || !paidOrderId) return;
    let stopped = false;
    const poll = async () => {
      try {
        const res = await fetch(
          `/api/orders/status?orderID=${encodeURIComponent(paidOrderId)}`,
          { cache: "no-store" },
        );
        const data = (await res.json()) as {
          ok?: boolean;
          status?: string;
          paypalStatus?: string | null;
          emailed?: boolean;
        };
        if (stopped || !data.ok) return;
        const declined =
          data.paypalStatus === "denied" || data.paypalStatus === "reversed";
        if (data.status === "paid" || declined) {
          setPaid((prev) => {
            if (!prev) return prev;
            const next: PaidInfo = {
              ...prev,
              pending: false,
              declined,
              mailStatus: data.emailed ? "sent" : "failed",
            };
            savePaid(resultId, next);
            return next;
          });
        }
      } catch {
        // nächster Versuch
      }
    };
    const timer = setInterval(() => void poll(), 15000);
    void poll();
    return () => {
      stopped = true;
      clearInterval(timer);
    };
  }, [isPending, paidOrderId, resultId]);

  if (result === undefined) {
    return (
      <div
        className="flex items-center justify-center gap-2 py-20 text-sm text-gray-600"
        aria-live="polite"
      >
        <Loader2
          className="size-5 animate-spin text-amber-700"
          aria-hidden="true"
        />
        Ihre Biometrie-Vorschau wird geladen…
      </div>
    );
  }

  if (result === null && paid) {
    return (
      <div className="mx-auto max-w-md rounded-2xl bg-white p-8 text-center ring-1 ring-gray-200">
        <CheckCircle2
          className="mx-auto mb-3 size-8 text-amber-700"
          aria-hidden="true"
        />
        <h1 className="text-xl font-bold text-black">Zahlung erfasst</h1>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          Ihre Zahlung (PayPal-Referenz{" "}
          <span className="font-mono">{paid.orderID}</span>) ist eingegangen.
          Die Vorschau ist in diesem Browser nicht mehr gespeichert – Ihr Foto
          wurde an <strong>{paid.customerEmail}</strong> gesendet. Bitte prüfen
          Sie auch den Spam-Ordner oder kontaktieren Sie unseren Support.
        </p>
        <Link
          href={UPLOAD_HREF}
          className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-amber-500 active:bg-amber-500"
        >
          <RotateCcw className="size-4" aria-hidden="true" /> Weiteres Foto
          erstellen
        </Link>
      </div>
    );
  }

  if (result === null) {
    return (
      <div className="mx-auto max-w-md rounded-2xl bg-white p-8 text-center ring-1 ring-gray-200">
        <AlertCircle
          className="mx-auto mb-3 size-8 text-amber-700"
          aria-hidden="true"
        />
        <h1 className="text-xl font-bold text-black">
          Vorschau nicht mehr im Browser gespeichert
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          Aus Datenschutzgründen werden Vorschauen lokal in Ihrer aktuellen
          Browser-Sitzung gehalten. Bitte laden Sie Ihr Foto kurz erneut hoch.
          Falls Sie bereits bezahlt haben, prüfen Sie Ihr E-Mail-Postfach.
        </p>
        <Link
          href={UPLOAD_HREF}
          className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-amber-500 active:bg-amber-500"
        >
          <RotateCcw className="size-4" aria-hidden="true" /> Neues Foto
          hochladen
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

  async function recordOrder(initial: PaidInfo) {
    let info = initial;
    if (!result) return;
    let next: MailStatus = "failed";
    const body = JSON.stringify({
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
    });
    // Bezahlte Bestellung darf nicht an einem Netzwerk-/Serverfehler verloren gehen -> erneut versuchen.
    for (let attempt = 0; attempt < 3; attempt++) {
      if (attempt) await new Promise((r) => setTimeout(r, 2000 * attempt));
      try {
        const res = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body,
        });
        const data = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          emailed?: boolean;
          pending?: boolean;
          error?: string;
        };
        if (!res.ok) console.error("[orders]", res.status, data.error);
        next = res.ok && data.ok && data.emailed ? "sent" : "failed";
        if (res.ok && data.ok && typeof data.pending === "boolean")
          info = { ...info, pending: data.pending };
        if (res.status < 500 && res.status !== 429) break; // 4xx: Wiederholen hilft nicht
      } catch {
        next = "failed";
      }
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
      pending: order.pending,
    };
    savePaid(resultId, info);
    setPaid(info);
    void recordOrder(info);
    // Sofort-Download nach bestätigter Zahlung; Button bleibt als Fallback (z. B. iOS blockiert).
    if (!order.pending) void handleDownloadSingle();
  }

  async function handleDownloadSingle() {
    if (!fullImageUrl || !result) return;
    setDownloading(true);
    setDownloadError(false);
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
    } catch {
      setDownloadError(true);
    } finally {
      setDownloading(false);
    }
  }

  const btnPrimary =
    "inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 font-semibold text-black transition-colors hover:bg-amber-500 active:bg-amber-500 disabled:cursor-not-allowed disabled:opacity-60";
  const btnSecondary =
    "inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-medium text-black ring-1 ring-gray-200 transition-colors ring-inset hover:bg-gray-50";

  return (
    <div
      className={
        paid ? "mx-auto w-full max-w-7xl px-4 text-left sm:px-6" : "text-left"
      }
    >
      {previewUrl && (
        <ImageDialog
          open={zoomOpen}
          onClose={() => setZoomOpen(false)}
          src={previewUrl}
          alt={`Biometrische Vorschau: ${result.document_label}`}
          caption={`Nachher · ${targetDims} px · ${result.document_label}`}
        />
      )}

      <div className={paid ? "rounded-2xl bg-white p-4 sm:p-6" : undefined}>
        {!paid ? (
          <div className="grid md:min-h-[calc(100vh-6rem)] md:grid-cols-2">
            {/* Linke Hälfte: Vorschau */}
            <div className="flex flex-col justify-center bg-gray-200 px-3 py-5 sm:px-8 sm:py-10 lg:px-12 xl:px-16">
              <h1 className="mb-3 text-xl font-bold text-black sm:mb-6 sm:text-3xl">
                Ihre Biometrie-Vorschau
              </h1>

              {previewUrl && (
                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  aria-haspopup="dialog"
                  aria-label={`Vorschau vergrößern (${result.document_label})`}
                  className="mx-auto block w-full max-w-xl cursor-zoom-in lg:max-w-[35.3rem]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={previewUrl}
                    alt={`Vorschau ${result.document_label}`}
                    className="h-auto max-h-[75vh] w-full object-contain select-none"
                    onContextMenu={(e) => e.preventDefault()}
                    draggable={false}
                  />
                </button>
              )}
            </div>

            {/* Rechte Spalte: Ein-Tarif-Checkout */}
            <div className="flex flex-col justify-center bg-white px-4 py-8 sm:px-8 sm:py-10 lg:px-12 xl:px-16">
              <h2 className="mb-1 text-xl font-bold text-black">
                Digital- &amp; Druck-Paket
              </h2>
              {priceCountryName && (
                <p className="mb-4 text-sm text-gray-700">
                  Preis in {currency} für {priceCountryName} (inkl. MwSt.)
                </p>
              )}

              <div className="border-y-2 border-black py-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 font-bold text-black">
                    <ShieldCheck
                      className="size-4 text-black"
                      aria-hidden="true"
                    />
                    Komplett-Paket (Digital &amp; Druck)
                  </span>
                  <span className="text-right text-lg font-extrabold tabular-nums text-black">
                    {pricing.amountFormatted}
                    <span className="block text-xs font-medium text-gray-700">
                      inkl. MwSt. · {currency}
                    </span>
                  </span>
                </div>
                <ul className="mt-2.5 space-y-1.5">
                  {[
                    `Wasserzeichenfreie JPEG-Datei (${targetDims} px${result.max_kb ? `, ≤ ${result.max_kb} KB` : ""})`,
                    "Druckfertiger 10×15-cm-Bogen (dm, Rossmann, Müller, BIPA, Migros)",
                    "Maßstabsgetreue DIN-A4-Druckvorlage (PDF & JPG, 300 DPI)",
                    "Sofort-Download & Versand per E-Mail · kein Abo",
                  ].map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-1.5 text-sm text-gray-900"
                    >
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-black"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 space-y-3">
                <div>
                  <label
                    htmlFor="defoto-email"
                    className="mb-1.5 block text-sm font-semibold text-black"
                  >
                    E-Mail-Adresse für Ihren Download
                  </label>
                  <div
                    className={`flex items-center gap-2 border-2 bg-white px-3 focus-within:border-black ${
                      emailTouched && !emailValid
                        ? "border-red-700"
                        : "border-gray-500"
                    }`}
                  >
                    <Mail
                      className="size-4 shrink-0 text-gray-700"
                      aria-hidden="true"
                    />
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
                    className={`mt-1.5 text-xs ${emailTouched && !emailValid ? "font-medium text-red-700" : "text-gray-700"}`}
                  >
                    {emailTouched && !emailValid
                      ? "Bitte geben Sie eine gültige E-Mail-Adresse ein."
                      : "Wir senden Ihre Datei und Bestellbestätigung an diese Adresse."}
                  </p>
                </div>

                {/* Pflicht-Checkbox § 356 Abs. 5 BGB */}
                <label className="flex cursor-pointer items-start gap-2.5 border-l-4 border-gray-900 bg-gray-100 p-3 text-xs leading-relaxed text-gray-900">
                  <input
                    id="defoto-waiver"
                    type="checkbox"
                    checked={waiverAccepted}
                    aria-invalid={waiverTouched && !waiverAccepted}
                    aria-describedby={
                      waiverTouched && !waiverAccepted
                        ? "defoto-waiver-err"
                        : undefined
                    }
                    onChange={(e) => {
                      setWaiverAccepted(e.target.checked);
                      setWaiverTouched(true);
                    }}
                    className="mt-0.5 size-4 shrink-0 accent-black"
                  />
                  <span>
                    Ich stimme ausdrücklich zu, dass vor Ablauf der
                    Widerrufsfrist mit der Bereitstellung der digitalen
                    Bilddatei begonnen wird, und bestätige meine Kenntnis, dass
                    mein{" "}
                    <Link
                      href="/widerruf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium underline hover:text-black"
                    >
                      Widerrufsrecht
                    </Link>{" "}
                    mit Beginn des Downloads erlischt (§ 356 Abs. 5 BGB). Es
                    gelten die{" "}
                    <Link
                      href="/agb"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium underline hover:text-black"
                    >
                      AGB
                    </Link>
                    .
                  </span>
                </label>
                {waiverTouched && !waiverAccepted && (
                  <p
                    id="defoto-waiver-err"
                    role="alert"
                    className="text-xs font-medium text-red-700"
                  >
                    Bitte bestätigen Sie den Hinweis zum Sofort-Download
                    digitaler Inhalte.
                  </p>
                )}

                {fullImageUrl ? (
                  <div className="relative isolate">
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
                        className="absolute inset-0 z-10 cursor-not-allowed bg-transparent"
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
                  <p
                    role="alert"
                    className="rounded-xl bg-red-50 p-3.5 text-sm text-red-800"
                  >
                    Ihre Sitzung ist abgelaufen. Bitte laden Sie das Foto erneut
                    hoch.
                  </p>
                )}

                <p className="flex items-center justify-center gap-1.5 text-center text-xs text-gray-700">
                  <Lock className="size-3.5 shrink-0" aria-hidden="true" />
                  Sicher bezahlen mit PayPal oder Karte · Einmalzahlung, kein
                  Abo
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <h1 className="text-xl font-bold text-black sm:text-2xl">
              {paid.declined
                ? "Zahlung nicht bestätigt"
                : paid.pending
                  ? "Zahlung wird geprüft"
                  : "Ihr Foto ist bereit"}
            </h1>
            {paid.declined ? (
              <p
                role="alert"
                className="rounded-xl bg-red-50 p-4 text-sm text-red-800"
              >
                PayPal hat die Zahlung (Referenz{" "}
                <span className="font-mono">{paid.orderID}</span>) nicht
                bestätigt. Es wird kein Foto ausgeliefert. Bitte versuchen Sie
                es erneut oder kontaktieren Sie den Support.
              </p>
            ) : paid.pending ? (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl bg-amber-50 p-4 text-sm ring-1 ring-amber-200 ring-inset"
              >
                <Loader2
                  className="mt-0.5 size-5 shrink-0 animate-spin text-amber-700"
                  aria-hidden="true"
                />
                <span>
                  PayPal prüft Ihre Zahlung noch (Referenz{" "}
                  <span className="font-mono">{paid.orderID}</span>), z. B. bei
                  SEPA-Lastschrift. Sobald sie bestätigt ist, erscheint hier der
                  Download und wir senden Ihr Foto an{" "}
                  <strong>{paid.customerEmail}</strong>. Sie können diese Seite
                  offen lassen.
                </span>
              </div>
            ) : (
              <>
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl bg-amber-50 p-4 text-sm ring-1 ring-amber-200 ring-inset"
                >
                  <CheckCircle2
                    className="mt-0.5 size-5 shrink-0 text-amber-700"
                    aria-hidden="true"
                  />
                  <span>
                    Zahlung abgeschlossen. PayPal-Referenz:{" "}
                    <span className="font-mono">{paid.orderID}</span>.{" "}
                    {paid.mailStatus === "sent" && (
                      <>
                        Wir haben Ihr Foto zusätzlich an{" "}
                        <strong>{paid.customerEmail}</strong> gesendet.
                      </>
                    )}
                    {paid.mailStatus === "sending" && (
                      <>
                        Foto wird an <strong>{paid.customerEmail}</strong>{" "}
                        gesendet…
                      </>
                    )}
                    {paid.mailStatus === "failed" && (
                      <>
                        Bitte laden Sie Ihre Datei direkt hier unten herunter.
                      </>
                    )}
                  </span>
                </div>

                {downloadError && (
                  <p
                    role="alert"
                    className="rounded-xl bg-red-50 p-3.5 text-sm text-red-800"
                  >
                    Der Download ist fehlgeschlagen. Bitte versuchen Sie es
                    erneut oder nutzen Sie die E-Mail mit Ihrem Foto.
                  </p>
                )}
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => void handleDownloadSingle()}
                    disabled={downloading || !fullImageUrl}
                    className={`${btnPrimary} flex-1`}
                  >
                    {downloading ? (
                      <Loader2
                        className="size-5 animate-spin"
                        aria-hidden="true"
                      />
                    ) : (
                      <Download className="size-5" aria-hidden="true" />
                    )}
                    Einzeldatei herunterladen ({targetDims} px)
                  </button>
                  <Link href={UPLOAD_HREF} className={btnSecondary}>
                    <RotateCcw className="size-5" aria-hidden="true" /> Weiteres
                    Foto erstellen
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
              </>
            )}
            {(paid.pending || paid.declined) && (
              <Link href={UPLOAD_HREF} className={btnSecondary}>
                <RotateCcw className="size-5" aria-hidden="true" /> Weiteres
                Foto erstellen
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
