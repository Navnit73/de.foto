import "server-only";

/** Serverseitige PayPal-Orders-API (Preis wird ausschließlich auf dem Server festgelegt). */

const API_BASE = () =>
  process.env.PAYPAL_ENV === "sandbox"
    ? "https://api-m.sandbox.paypal.com"
    : "https://api-m.paypal.com";

export function isPayPalConfigured(): boolean {
  const id = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
  return Boolean(id && id !== "test" && process.env.PAYPAL_CLIENT_SECRET);
}

async function accessToken(): Promise<string> {
  const auth = Buffer.from(
    `${process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`
  ).toString("base64");
  const res = await fetch(`${API_BASE()}/v1/oauth2/token`, {
    method: "POST",
    headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=client_credentials",
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`paypal token ${res.status}`);
  return ((await res.json()) as { access_token: string }).access_token;
}

export async function createPayPalOrder(input: {
  value: string;
  currency: string;
  description: string;
  customId: string;
}): Promise<string> {
  const token = await accessToken();
  const res = await fetch(`${API_BASE()}/v2/checkout/orders`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [
        {
          amount: { currency_code: input.currency, value: input.value },
          description: input.description.slice(0, 127),
          custom_id: input.customId.slice(0, 127),
        },
      ],
      application_context: { shipping_preference: "NO_SHIPPING" },
    }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`paypal create ${res.status}`);
  const { id } = (await res.json()) as { id?: string };
  if (!id) throw new Error("paypal create: no id");
  return id;
}

export interface CaptureResult {
  ok: boolean;
  /** PayPal-Issue-Code bei Fehlern, z. B. INSTRUMENT_DECLINED */
  code?: string;
  orderStatus?: string;
  captureStatus?: string;
  amount?: string;
  currency?: string;
  customId?: string;
  payerId?: string;
  payerName?: string;
  payerEmail?: string;
}

interface CaptureResponse {
  status?: string;
  details?: Array<{ issue?: string }>;
  payer?: { payer_id?: string; email_address?: string; name?: { given_name?: string; surname?: string } };
  purchase_units?: Array<{
    custom_id?: string;
    payments?: {
      captures?: Array<{ status?: string; custom_id?: string; amount?: { value?: string; currency_code?: string } }>;
    };
  }>;
}

function toCaptureResult(data: CaptureResponse): CaptureResult {
  const unit = data.purchase_units?.[0];
  const capture = unit?.payments?.captures?.[0];
  const name = data.payer?.name?.given_name
    ? `${data.payer.name.given_name} ${data.payer.name.surname || ""}`.trim()
    : "";
  return {
    ok: true,
    orderStatus: data.status,
    captureStatus: capture?.status,
    amount: capture?.amount?.value,
    currency: capture?.amount?.currency_code,
    // Die Capture-Antwort liefert custom_id nur am Capture-Objekt, nicht an purchase_units.
    customId: capture?.custom_id ?? unit?.custom_id,
    payerId: data.payer?.payer_id,
    payerName: name,
    payerEmail: data.payer?.email_address,
  };
}

export async function capturePayPalOrder(orderId: string): Promise<CaptureResult> {
  const token = await accessToken();
  const res = await fetch(`${API_BASE()}/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    cache: "no-store",
  });
  const data = (await res.json().catch(() => ({}))) as CaptureResponse;
  if (!res.ok) return { ok: false, code: data.details?.[0]?.issue || `HTTP_${res.status}` };
  return toCaptureResult(data);
}

/** Liest eine bereits erfasste Bestellung (z. B. nach ORDER_ALREADY_CAPTURED bei Wiederholung). */
export async function getPayPalOrder(orderId: string): Promise<CaptureResult> {
  const token = await accessToken();
  const res = await fetch(`${API_BASE()}/v2/checkout/orders/${encodeURIComponent(orderId)}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  const data = (await res.json().catch(() => ({}))) as CaptureResponse;
  if (!res.ok) return { ok: false, code: data.details?.[0]?.issue || `HTTP_${res.status}` };
  return toCaptureResult(data);
}
