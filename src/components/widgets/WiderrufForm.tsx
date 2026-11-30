"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";

/**
 * Zweistufige elektronische Widerrufsfunktion nach § 356a BGB:
 * Stufe 1: Button „Vertrag widerrufen“
 * Stufe 2: Eingabemaske ohne Login-Zwang + Button „Widerruf bestätigen“
 * Nach Absenden: Sofortige elektronische Eingangsbestätigung (Datum, Uhrzeit, Referenz).
 */
export default function WiderrufForm() {
  const [step, setStep] = useState<"trigger" | "form" | "done">("trigger");
  const [orderId, setOrderId] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    withdrawalId: string;
    submittedAt: string;
    confirmationEmailed: boolean;
  } | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/widerruf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, customerName, customerEmail, reason }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        withdrawalId?: string;
        submittedAt?: string;
        confirmationEmailed?: boolean;
      };
      if (!res.ok || !data.ok || !data.withdrawalId) {
        setError(data.error || "Der Widerruf konnte nicht übermittelt werden.");
        return;
      }
      setReceipt({
        withdrawalId: data.withdrawalId,
        submittedAt: data.submittedAt || new Date().toISOString(),
        confirmationEmailed: Boolean(data.confirmationEmailed),
      });
      setStep("done");
    } catch {
      setError("Netzwerkfehler bei der Übermittlung. Bitte versuchen Sie es erneut.");
    } finally {
      setSubmitting(false);
    }
  }

  if (step === "trigger") {
    return (
      <div className="rounded-2xl bg-white p-6 ring-1 ring-gray-200">
        <h2 className="text-lg font-bold text-black">
          Elektronischer Widerruf (§ 356a BGB)
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          Sofern für Ihre Bestellung ein gesetzliches Widerrufsrecht besteht (z. B. weil der Download noch nicht ausgeführt wurde oder kein Verzicht nach § 356 Abs. 5 BGB vorlag), können Sie den Vertrag hier unmittelbar elektronisch widerrufen — ein Kundenkonto ist nicht erforderlich.
        </p>
        <button
          type="button"
          onClick={() => setStep("form")}
          className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-amber-400 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-amber-500 active:bg-amber-500"
        >
          Vertrag widerrufen
        </button>
      </div>
    );
  }

  if (step === "done" && receipt) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-emerald-700" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-bold">Widerruf eingegangen — Eingangsbestätigung</h2>
            <p className="mt-1 text-sm">
              Referenznummer: <strong className="font-mono">{receipt.withdrawalId}</strong>
            </p>
            <p className="mt-1 text-sm">
              Eingangszeitpunkt:{" "}
              <strong className="font-mono">
                {new Intl.DateTimeFormat("de-DE", {
                  dateStyle: "medium",
                  timeStyle: "medium",
                  timeZone: "Europe/Berlin",
                }).format(new Date(receipt.submittedAt))}
              </strong>
            </p>
            <p className="mt-2 text-xs leading-relaxed">
              {receipt.confirmationEmailed
                ? "Eine Eingangsbestätigung auf einem dauerhaften Datenträger wurde soeben an Ihre E-Mail-Adresse gesendet."
                : "Bitte notieren Sie sich diese Referenznummer als Nachweis Ihres fristgerechten Eingangs."}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={(e) => void onSubmit(e)} className="rounded-2xl bg-white p-6 ring-1 ring-gray-200">
      <h2 className="text-lg font-bold text-black">Widerrufsangaben übermitteln</h2>
      <p className="mt-1 text-sm text-gray-600">
        Bitte geben Sie Ihre Bestell- und Kontaktdaten an, damit wir Ihren Widerruf eindeutig zuordnen und per E-Mail bestätigen können.
      </p>

      {error && (
        <div role="alert" className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="wid-order" className="mb-1 block text-xs font-bold text-gray-600 uppercase">
            Bestellnummer / PayPal-Transaktions-ID *
          </label>
          <input
            id="wid-order"
            type="text"
            required
            placeholder="z. B. 8AB12345CD678901E"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            className="no-focus-outline min-h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm text-black focus:border-amber-500 focus:ring-2 focus:ring-amber-400/35"
          />
        </div>
        <div>
          <label htmlFor="wid-name" className="mb-1 block text-xs font-bold text-gray-600 uppercase">
            Vollständiger Name *
          </label>
          <input
            id="wid-name"
            type="text"
            autoComplete="name"
            required
            placeholder="Max Mustermann"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="no-focus-outline min-h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm text-black focus:border-amber-500 focus:ring-2 focus:ring-amber-400/35"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="wid-email" className="mb-1 block text-xs font-bold text-gray-600 uppercase">
          E-Mail-Adresse der Bestellung *
        </label>
        <input
          id="wid-email"
          type="email"
          autoComplete="email"
          required
          placeholder="name@beispiel.de"
          value={customerEmail}
          onChange={(e) => setCustomerEmail(e.target.value)}
          className="no-focus-outline min-h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm text-black focus:border-amber-500 focus:ring-2 focus:ring-amber-400/35"
        />
      </div>

      <div className="mt-4">
        <label htmlFor="wid-reason" className="mb-1 block text-xs font-bold text-gray-600 uppercase">
          Anmerkung (optional)
        </label>
        <textarea
          id="wid-reason"
          rows={2}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="no-focus-outline w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm text-black focus:border-amber-500 focus:ring-2 focus:ring-amber-400/35"
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-amber-500 active:bg-amber-500 disabled:opacity-60"
        >
          {submitting && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
          Widerruf bestätigen
        </button>
        <button
          type="button"
          onClick={() => setStep("trigger")}
          className="min-h-11 rounded-xl bg-white px-4 py-3 text-sm font-medium text-gray-700 ring-1 ring-gray-200 transition-colors hover:bg-gray-50 hover:text-black"
        >
          Abbrechen
        </button>
      </div>
    </form>
  );
}
