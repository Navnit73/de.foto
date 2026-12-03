import "server-only";
import type { Collection } from "mongodb";
import { getDb } from "@/lib/db/mongodb";

/**
 * Bestell- & Widerrufsdatensätze in eigenen Collections (de_foto),
 * vollständig getrennt von anderen Projekten auf demselben MongoDB-Cluster.
 */

const ORDERS_COLLECTION = "defoto_orders";
const WITHDRAWALS_COLLECTION = "defoto_withdrawals";

export type VerificationStatus = "verified" | "pending" | "unverified" | "verification_failed";
export type MailStatus = "sent" | "failed" | "skipped";

export interface OrderRecord {
  orderId: string;
  status: "paid" | "pending";
  paypalStatus?: string;
  paypalStatusAt?: Date;
  verification: VerificationStatus;
  verificationNote?: string;
  plan: "standard";
  amount: number;
  currency: string;
  expectedAmount: number;
  priceMatches: boolean;
  customerEmail: string;
  payerEmail?: string;
  payerName?: string;
  payerId?: string;
  resultId: string;
  documentId: string;
  documentLabel: string;
  documentCountryCode: string;
  documentType: string;
  dimensions: string;
  imageUrl: string;
  visitorCountry: string | null;
  withdrawalWaiverAccepted: boolean;
  ipHash?: string;
  userAgent?: string;
  mail: { customer: MailStatus; admin: MailStatus; error?: string };
  createdAt: Date;
  updatedAt: Date;
}

export interface WithdrawalRecord {
  withdrawalId: string;
  orderId: string;
  customerName: string;
  customerEmail: string;
  reason?: string;
  ipHash?: string;
  confirmationEmailed: boolean;
  submittedAt: Date;
}

let ordersIndexesReady: Promise<unknown> | null = null;
let withdrawalIndexesReady: Promise<unknown> | null = null;

export function isDbConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI);
}

export async function getOrdersCollection(): Promise<Collection<OrderRecord>> {
  const db = await getDb();
  const col = db.collection<OrderRecord>(ORDERS_COLLECTION);
  ordersIndexesReady ??= Promise.all([
    col.createIndex({ orderId: 1 }, { unique: true, name: "orderId_unique" }),
    col.createIndex({ customerEmail: 1, createdAt: -1 }, { name: "customerEmail_createdAt" }),
    col.createIndex({ createdAt: -1 }, { name: "createdAt_desc" }),
  ]).catch((err) => {
    ordersIndexesReady = null;
    throw err;
  });
  await ordersIndexesReady;
  return col;
}

export async function insertOrderOnce(
  record: Omit<OrderRecord, "createdAt" | "updatedAt" | "mail">
): Promise<{ inserted: boolean; existing?: OrderRecord }> {
  const col = await getOrdersCollection();
  const now = new Date();
  const res = await col.updateOne(
    { orderId: record.orderId },
    {
      $setOnInsert: {
        ...record,
        mail: { customer: "skipped", admin: "skipped" },
        createdAt: now,
        updatedAt: now,
      },
    },
    { upsert: true }
  );
  if (res.upsertedCount === 1) return { inserted: true };
  const existing = await col.findOne({ orderId: record.orderId });
  return { inserted: false, existing: existing ?? undefined };
}

export async function updateOrderMail(orderId: string, mail: OrderRecord["mail"]) {
  const col = await getOrdersCollection();
  await col.updateOne({ orderId }, { $set: { mail, updatedAt: new Date() } });
}

export async function getWithdrawalsCollection(): Promise<Collection<WithdrawalRecord>> {
  const db = await getDb();
  const col = db.collection<WithdrawalRecord>(WITHDRAWALS_COLLECTION);
  withdrawalIndexesReady ??= Promise.all([
    col.createIndex({ withdrawalId: 1 }, { unique: true, name: "withdrawalId_unique" }),
    col.createIndex({ orderId: 1, submittedAt: -1 }, { name: "orderId_submittedAt" }),
  ]).catch((err) => {
    withdrawalIndexesReady = null;
    throw err;
  });
  await withdrawalIndexesReady;
  return col;
}

export async function saveWithdrawalRecord(record: WithdrawalRecord): Promise<void> {
  const col = await getWithdrawalsCollection();
  await col.insertOne(record);
}

/** PayPal-Capture-Events → interner Status (reihenfolgeunabhängig über Event-Zeit). */
export const PAYPAL_EVENT_STATUS: Record<string, string> = {
  "PAYMENT.CAPTURE.PENDING": "pending",
  "PAYMENT.CAPTURE.COMPLETED": "completed",
  "PAYMENT.CAPTURE.DENIED": "denied",
  "PAYMENT.CAPTURE.REFUNDED": "refunded",
  "PAYMENT.CAPTURE.REVERSED": "reversed",
};

const EVENTS_COLLECTION = "defoto_paypal_events";
let eventIndexesReady: Promise<unknown> | null = null;

export async function getPayPalEventsCollection() {
  const db = await getDb();
  const col = db.collection(EVENTS_COLLECTION);
  eventIndexesReady ??= Promise.all([
    col.createIndex({ eventId: 1 }, { unique: true, name: "eventId_unique" }),
    col.createIndex({ orderId: 1, eventTime: -1 }, { name: "orderId_eventTime" }),
  ]).catch((err) => {
    eventIndexesReady = null;
    throw err;
  });
  await eventIndexesReady;
  return col;
}

/**
 * Setzt den PayPal-Status einer Bestellung aus dem NEUESTEN gespeicherten Event.
 * Funktioniert unabhängig von der Ankunftsreihenfolge und auch, wenn das Event vor der
 * Bestellung eintraf (wird nach dem Speichern der Bestellung erneut aufgerufen).
 */
export async function applyLatestPayPalStatus(orderId: string): Promise<string | null> {
  const events = await getPayPalEventsCollection();
  const latest = await events
    .find({ orderId, paypalStatus: { $exists: true } })
    .sort({ eventTime: -1 })
    .limit(1)
    .next();
  if (!latest) return null;
  const col = await getOrdersCollection();
  await col.updateOne(
    { orderId },
    { $set: { paypalStatus: latest.paypalStatus as string, paypalStatusAt: latest.eventTime as Date, updatedAt: new Date() } }
  );
  return latest.paypalStatus as string;
}

/** Atomar von "pending" auf "paid" setzen; nur der Aufrufer, der das schafft, liefert aus. */
export async function claimPendingOrder(orderId: string): Promise<OrderRecord | null> {
  const col = await getOrdersCollection();
  return col.findOneAndUpdate(
    { orderId, status: "pending" },
    { $set: { status: "paid", verification: "verified", updatedAt: new Date() } },
    { returnDocument: "after" }
  );
}

export async function getOrderByOrderId(orderId: string): Promise<OrderRecord | null> {
  const col = await getOrdersCollection();
  return col.findOne({ orderId });
}

/** Noch nicht bestätigte (SEPA/E-Check) Bestellungen der letzten Tage – für den Cron-Abgleich. */
export async function listPendingOrderIds(since: Date): Promise<string[]> {
  const col = await getOrdersCollection();
  const rows = await col
    .find({ status: "pending", createdAt: { $gte: since } }, { projection: { orderId: 1 } })
    .limit(200)
    .toArray();
  return rows.map((r) => r.orderId);
}

/** Bezahlte Bestellung zu einem Foto (resultId) – für den Download-Link im PayPal-Beleg. */
export async function getPaidOrderByResultId(resultId: string): Promise<OrderRecord | null> {
  const col = await getOrdersCollection();
  // shortcut: kein Index auf resultId, ok bei wenigen tausend Bestellungen; ab ~50k Index anlegen.
  return col.findOne({ resultId, status: "paid" }, { sort: { createdAt: -1 } });
}
