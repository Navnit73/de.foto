import { NextResponse } from "next/server";
import { completePendingOrder } from "@/lib/order-delivery";
import {
  applyLatestPayPalStatus,
  getPayPalEventsCollection,
  isDbConfigured,
  PAYPAL_EVENT_STATUS,
} from "@/lib/orders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * PayPal-Webhook: https://fotonorm.de/api/paypal/webhook
 * Verifiziert die Signatur über PayPals verify-webhook-signature API (PAYPAL_WEBHOOK_ID),
 * speichert jedes Event idempotent und markiert Bestellungen bei Rückerstattung/Rückbuchung.
 */

const API_BASE = () =>
  process.env.PAYPAL_ENV === "sandbox"
    ? "https://api-m.sandbox.paypal.com"
    : "https://api-m.paypal.com";

interface PayPalEvent {
  id: string;
  event_type: string;
  create_time?: string;
  resource?: {
    id?: string;
    status?: string;
    amount?: { value?: string; currency_code?: string };
    supplementary_data?: { related_ids?: { order_id?: string } };
  };
}

async function verifySignature(req: Request, rawBody: string): Promise<boolean> {
  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
  const secret = process.env.PAYPAL_CLIENT_SECRET;
  const webhookId = process.env.PAYPAL_WEBHOOK_ID;
  if (!clientId || !secret || !webhookId) {
    console.error("[paypal-webhook] missing env", { clientId: !!clientId, secret: !!secret, webhookId: !!webhookId });
    return false;
  }

  const h = req.headers;
  const tokenRes = await fetch(`${API_BASE()}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${clientId}:${secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
    cache: "no-store",
  });
  if (!tokenRes.ok) {
    console.error("[paypal-webhook] token failed", tokenRes.status, await tokenRes.text());
    return false;
  }
  const { access_token } = (await tokenRes.json()) as { access_token: string };

  const res = await fetch(`${API_BASE()}/v1/notifications/verify-webhook-signature`, {
    method: "POST",
    headers: { Authorization: `Bearer ${access_token}`, "Content-Type": "application/json" },
    // Originalbytes einsetzen: neu serialisiertes JSON kann von der signierten Nachricht abweichen.
    body: `${JSON.stringify({
      auth_algo: h.get("paypal-auth-algo"),
      cert_url: h.get("paypal-cert-url"),
      transmission_id: h.get("paypal-transmission-id"),
      transmission_sig: h.get("paypal-transmission-sig"),
      transmission_time: h.get("paypal-transmission-time"),
      webhook_id: webhookId,
    }).slice(0, -1)},"webhook_event":${rawBody}}`,
    cache: "no-store",
  });
  if (!res.ok) {
    console.error("[paypal-webhook] verify call failed", res.status, await res.text());
    return false;
  }
  const { verification_status } = (await res.json()) as { verification_status?: string };
  if (verification_status !== "SUCCESS") {
    console.error("[paypal-webhook] signature", verification_status, "env", process.env.PAYPAL_ENV ?? "live");
  }
  return verification_status === "SUCCESS";
}

export async function POST(req: Request) {
  const rawBody = await req.text();
  let event: PayPalEvent;
  try {
    event = JSON.parse(rawBody) as PayPalEvent;
  } catch {
    return NextResponse.json({ error: "invalid json" }, { status: 400 });
  }
  if (!event?.id || !event?.event_type) {
    return NextResponse.json({ error: "invalid event" }, { status: 400 });
  }

  try {
    if (!(await verifySignature(req, rawBody))) {
      return NextResponse.json({ error: "invalid signature" }, { status: 401 });
    }
  } catch (err) {
    console.error("[paypal-webhook] verify error", err);
    return NextResponse.json({ error: "verification error" }, { status: 500 });
  }

  if (!isDbConfigured()) return NextResponse.json({ received: true });

  try {
    const events = await getPayPalEventsCollection();
    const orderId = event.resource?.supplementary_data?.related_ids?.order_id;
    const paypalStatus = PAYPAL_EVENT_STATUS[event.event_type];
    const eventTime = event.create_time ? new Date(event.create_time) : new Date();

    await events.updateOne(
      { eventId: event.id },
      {
        $setOnInsert: {
          eventId: event.id,
          eventType: event.event_type,
          resourceId: event.resource?.id,
          orderId,
          paypalStatus,
          eventTime,
          amount: event.resource?.amount,
          createdAt: new Date(),
        },
      },
      { upsert: true }
    );

    if (orderId && paypalStatus) {
      // Reihenfolge-unabhängig: Status folgt immer dem Event mit der neuesten PayPal-Zeit.
      // Ist die Bestellung noch nicht gespeichert, greift derselbe Abgleich nach dem Speichern.
      await applyLatestPayPalStatus(orderId);
      // Wartende Zahlung (SEPA/E-Check) ist jetzt bestätigt -> ausliefern.
      if (event.event_type === "PAYMENT.CAPTURE.COMPLETED") await completePendingOrder(orderId);
    }
  } catch (err) {
    console.error("[paypal-webhook] db error", err);
    return NextResponse.json({ error: "server error" }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
