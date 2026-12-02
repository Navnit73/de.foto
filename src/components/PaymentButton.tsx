"use client";

import { useEffect, useRef, useState } from "react";
import { PayPalButtons, PayPalScriptProvider, usePayPalScriptReducer } from "@paypal/react-paypal-js";
import { AlertCircle, CheckCircle2, Info, Loader2 } from "lucide-react";

/**
 * PayPal Smart Buttons (PayPal, SEPA-Lastschrift & Debit-/Kreditkarte),
 * Bestellung wird serverseitig angelegt (Preis vom Server) und in /api/paypal/capture-order
 * in EINEM Schritt erfasst, geprüft, gespeichert und per Mail ausgeliefert – unabhängig vom Browser.
 */

const CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "test";

export interface PaidOrder {
  orderID: string;
  payerID: string;
  name: string;
  email: string;
  /** PayPal hat die Zahlung angenommen, aber noch nicht final bestätigt (z. B. SEPA). */
  pending?: boolean;
  /** Server hat die Bestellmail bereits versendet. */
  emailed?: boolean;
}

export interface PaymentButtonProps {
  amount: number;
  currency: string;
  description: string;
  customId?: string;
  disabled?: boolean;
  /** Bestelldaten, die der Server zusammen mit der Abbuchung speichert und ausliefert. */
  getOrderDetails: () => Record<string, unknown>;
  onSuccess: (order: PaidOrder) => void;
}

type Toast = { message: string; type: "success" | "error" | "info" } | null;

function ScriptStatus() {
  const [{ isPending, isRejected }] = usePayPalScriptReducer();
  if (isRejected) {
    return (
      <p role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 p-3.5 text-sm text-red-800">
        <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        Die Zahlung ist derzeit nicht erreichbar. Bitte laden Sie die Seite neu oder versuchen Sie es später erneut.
      </p>
    );
  }
  if (isPending) {
    return (
      <p className="flex items-center justify-center gap-2 py-4 text-sm text-gray-600" aria-live="polite">
        <Loader2 className="size-4 animate-spin text-amber-700" aria-hidden="true" /> Sicherer PayPal-Checkout wird geladen …
      </p>
    );
  }
  return null;
}

export default function PaymentButton({
  amount,
  currency,
  description,
  customId,
  disabled = false,
  getOrderDetails,
  onSuccess,
}: PaymentButtonProps) {
  const [toast, setToast] = useState<Toast>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const buttonActions = useRef<{ enable: () => Promise<void>; disable: () => Promise<void> } | null>(null);
  const disabledRef = useRef(disabled);
  // PayPal-Callbacks werden nur bei forceReRender neu gebunden -> immer den aktuellen
  // onSuccess-Handler verwenden (sonst Stale Closure mit leerer E-Mail-Adresse).
  const onSuccessRef = useRef(onSuccess);
  const orderDetailsRef = useRef(getOrderDetails);
  useEffect(() => {
    onSuccessRef.current = onSuccess;
    orderDetailsRef.current = getOrderDetails;
  });

  useEffect(() => {
    disabledRef.current = disabled;
    void (disabled ? buttonActions.current?.disable() : buttonActions.current?.enable());
  }, [disabled]);

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    []
  );

  const showToast = (message: string, type: NonNullable<Toast>["type"] = "info") => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ message, type });
    toastTimer.current = setTimeout(() => setToast(null), 6500);
  };

  return (
    <div className="w-full">
      {CLIENT_ID === "test" && (
        <p className="mb-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-medium text-amber-900">
          PayPal-Testmodus aktiv: Es wird kein echtes Geld abgebucht. Setzen Sie NEXT_PUBLIC_PAYPAL_CLIENT_ID für den Live-Betrieb.
        </p>
      )}

      <PayPalScriptProvider
        key={currency}
        options={{ clientId: CLIENT_ID, currency, intent: "capture", locale: "de_DE" }}
      >
        <ScriptStatus />
        <PayPalButtons
          style={{ layout: "vertical", shape: "rect", color: "blue", label: "pay" }}
          forceReRender={[amount, currency, description]}
          onInit={(_data, actions) => {
            buttonActions.current = actions;
            if (disabledRef.current) void actions.disable();
          }}
          onClick={(_data, actions) => {
            return disabledRef.current ? actions.reject() : actions.resolve();
          }}
          createOrder={async () => {
            // Betrag wird ausschließlich serverseitig festgelegt.
            const res = await fetch("/api/paypal/create-order", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ currency, resultId: customId, description }),
            });
            const data = (await res.json().catch(() => ({}))) as { ok?: boolean; id?: string };
            if (!res.ok || !data.ok || !data.id) throw new Error("create-order failed");
            return data.id;
          }}
          onApprove={async (data, actions) => {
            showToast("Zahlung wird verarbeitet …", "info");

            let result: {
              ok?: boolean;
              code?: string;
              pending?: boolean;
              emailed?: boolean;
              orderID?: string;
              payerID?: string;
              name?: string;
              email?: string;
            };
            try {
              const res = await fetch("/api/paypal/capture-order", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  ...orderDetailsRef.current(),
                  orderID: data.orderID,
                  resultId: customId,
                }),
              });
              result = await res.json();
            } catch (err) {
              console.error("PayPal capture error:", err);
              showToast("Die Zahlung konnte nicht bestätigt werden. Bitte prüfen Sie Ihr PayPal-Konto, bevor Sie es erneut versuchen. Falls abgebucht wurde, kontaktieren Sie bitte den Support.", "error");
              return;
            }

            if (!result.ok) {
              if (result.code === "INSTRUMENT_DECLINED") {
                showToast("Ihre Zahlungsmethode wurde abgelehnt. Bitte wählen Sie eine andere Zahlungsart.", "error");
                return actions.restart();
              }
              showToast("Die Zahlung wurde nicht bestätigt. Bitte kontaktieren Sie den Support, falls abgebucht wurde.", "error");
              return;
            }

            showToast(
              result.pending
                ? "Zahlung wird von PayPal geprüft …"
                : "Zahlung erfolgreich! Ihr Foto wird bereitgestellt …",
              result.pending ? "info" : "success"
            );
            onSuccessRef.current({
              orderID: result.orderID || data.orderID,
              payerID: result.payerID || "",
              name: result.name || "",
              email: result.email || "",
              pending: result.pending,
              emailed: result.emailed,
            });
          }}
          onError={(err) => {
            console.error("PayPal error:", err);
            showToast("Die Zahlung ist fehlgeschlagen. Bitte versuchen Sie es erneut oder wählen Sie eine andere Zahlungsart.", "error");
          }}
          onCancel={() => showToast("Zahlung abgebrochen. Sie können jederzeit fortfahren.", "info")}
        />
      </PayPalScriptProvider>

      {toast && (
        <div
          role={toast.type === "error" ? "alert" : "status"}
          className={`mt-3 flex items-start gap-2.5 rounded-xl p-3.5 text-sm ${
            toast.type === "success"
              ? "border border-emerald-200 bg-emerald-50 text-emerald-900"
              : toast.type === "error"
                ? "border border-red-200 bg-red-50 text-red-800"
                : "bg-gray-100 text-black"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-700" aria-hidden="true" />
          ) : toast.type === "error" ? (
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          ) : (
            <Info className="mt-0.5 size-4 shrink-0 text-amber-700" aria-hidden="true" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
