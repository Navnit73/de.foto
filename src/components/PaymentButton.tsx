"use client";

import { useEffect, useRef, useState } from "react";
import { PayPalButtons, PayPalScriptProvider, usePayPalScriptReducer } from "@paypal/react-paypal-js";
import { AlertCircle, CheckCircle2, Info, Loader2 } from "lucide-react";

/**
 * PayPal Smart Buttons (PayPal, SEPA-Lastschrift & Debit-/Kreditkarte),
 * identischer Zahlungsablauf wie im Referenzprojekt:
 * Bestellung wird im Browser erstellt & erfasst, Betrag/Währung geprüft
 * und anschließend an /api/orders zur serverseitigen Prüfung & Lieferung übermittelt.
 */

const CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "test";

export interface PaidOrder {
  orderID: string;
  payerID: string;
  name: string;
  email: string;
}

export interface PaymentButtonProps {
  amount: number;
  currency: string;
  description: string;
  customId?: string;
  disabled?: boolean;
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
  onSuccess,
}: PaymentButtonProps) {
  const [toast, setToast] = useState<Toast>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const buttonActions = useRef<{ enable: () => Promise<void>; disable: () => Promise<void> } | null>(null);
  const disabledRef = useRef(disabled);

  useEffect(() => {
    disabledRef.current = disabled;
    void (disabled ? buttonActions.current?.disable() : buttonActions.current?.enable());
  }, [disabled]);

  const expectedValue = (amount / 100).toFixed(2);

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
          createOrder={(_data, actions) =>
            actions.order.create({
              intent: "CAPTURE",
              purchase_units: [
                {
                  amount: { currency_code: currency, value: expectedValue },
                  description: description.slice(0, 127),
                  ...(customId ? { custom_id: customId.slice(0, 127) } : {}),
                },
              ],
              application_context: { shipping_preference: "NO_SHIPPING" },
            })
          }
          onApprove={async (data, actions) => {
            if (!actions.order) return;
            showToast("Zahlung wird verarbeitet …", "info");

            let details;
            try {
              details = await actions.order.capture();
            } catch (err) {
              if (String(err).includes("INSTRUMENT_DECLINED")) {
                showToast("Ihre Zahlungsmethode wurde abgelehnt. Bitte wählen Sie eine andere Zahlungsart.", "error");
                return actions.restart();
              }
              console.error("PayPal capture error:", err);
              showToast("Die Zahlung konnte nicht abgeschlossen werden. Es wurde nichts abgebucht.", "error");
              return;
            }

            const capture = details?.purchase_units?.[0]?.payments?.captures?.[0];
            const orderOk = details?.status === "COMPLETED" || details?.status === "APPROVED";
            const captureOk = !capture?.status || capture.status === "COMPLETED" || capture.status === "PENDING";
            const amountOk =
              !capture?.amount?.value ||
              (Number(capture.amount.value) === Number(expectedValue) &&
                (!capture.amount.currency_code || capture.amount.currency_code === currency));

            if (!orderOk || !captureOk || !amountOk) {
              showToast("Die Zahlung wurde nicht bestätigt. Bitte kontaktieren Sie den Support, falls abgebucht wurde.", "error");
              return;
            }

            const name = details.payer?.name?.given_name
              ? `${details.payer.name.given_name} ${details.payer.name.surname || ""}`.trim()
              : "";

            showToast("Zahlung erfolgreich! Ihr Foto wird bereitgestellt …", "success");
            onSuccess({
              orderID: details.id || data.orderID,
              payerID: details.payer?.payer_id || "",
              name,
              email: details.payer?.email_address || "",
            });
          }}
          onError={(err) => {
            console.error("PayPal error:", err);
            showToast("Zahlung fehlgeschlagen oder abgebrochen. Es wurde nichts berechnet.", "error");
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
