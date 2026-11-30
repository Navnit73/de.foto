import "server-only";
import type { Collection } from "mongodb";
import { getDb } from "@/lib/db/mongodb";

/**
 * Bestell- & Widerrufsdatensätze in eigenen Collections (de_foto),
 * vollständig getrennt von anderen Projekten auf demselben MongoDB-Cluster.
 */

const ORDERS_COLLECTION = "defoto_orders";
const WITHDRAWALS_COLLECTION = "defoto_withdrawals";

export type VerificationStatus = "verified" | "unverified" | "verification_failed";
export type MailStatus = "sent" | "failed" | "skipped";

export interface OrderRecord {
  orderId: string;
  status: "paid";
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
