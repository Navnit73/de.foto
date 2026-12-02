import "server-only";
import { buildInvoicePdf, invoiceNumber } from "@/lib/invoice";
import { isMailConfigured, MAIL_TO, sendMail, type MailAttachment } from "@/lib/mail";
import { adminOrderEmail, customerOrderEmail } from "@/lib/order-emails";
import {
  applyLatestPayPalStatus,
  claimPendingOrder,
  getOrderByOrderId,
  insertOrderOnce,
  isDbConfigured,
  updateOrderMail,
  type OrderRecord,
} from "@/lib/orders";
import { verifyPayPalOrder } from "@/lib/paypal-verify";
import { SUPPORT_EMAIL } from "@/lib/site";

/** Foto + PDF-Rechnung. Scheitert etwas, geht die Mail trotzdem raus (Download-Link steht darin). */
async function orderAttachments(record: OrderRecord): Promise<MailAttachment[]> {
  const out: MailAttachment[] = [];
  let photo: Buffer | undefined;
  try {
    const res = await fetch(record.imageUrl, { cache: "no-store", signal: AbortSignal.timeout(10_000) });
    if (res.ok) photo = Buffer.from(await res.arrayBuffer());
  } catch (err) {
    console.error("[orders] photo fetch failed:", err instanceof Error ? err.message : err);
  }
  if (photo) out.push({ filename: `passfoto-${record.documentId}-${record.dimensions}.jpg`, content: photo });
  try {
    const pdf = await buildInvoicePdf(record, photo);
    out.push({ filename: `Rechnung-${invoiceNumber(record)}.pdf`, content: Buffer.from(pdf) });
  } catch (err) {
    console.error("[orders] invoice failed:", err instanceof Error ? err.message : err);
  }
  return out;
}

/** Versendet Kunden- und Admin-Mail für eine bezahlte Bestellung. */
export async function sendOrderMails(record: OrderRecord): Promise<OrderRecord["mail"]> {
  const mail: OrderRecord["mail"] = { customer: "skipped", admin: "skipped" };
  if (!isMailConfigured()) {
    console.error("[orders] mail skipped: RESEND_API_KEY (or SMTP_*) not set", record.orderId);
    return mail;
  }
  const replyTo = SUPPORT_EMAIL || MAIL_TO();
  const attachments = await orderAttachments(record);
  const [c, a] = await Promise.allSettled([
    sendMail({ to: record.customerEmail, replyTo, attachments, ...customerOrderEmail(record) }),
    MAIL_TO()
      ? sendMail({ to: MAIL_TO(), replyTo: record.customerEmail, ...adminOrderEmail(record) })
      : Promise.reject(new Error("MAIL_TO empty")),
  ]);
  mail.customer = c.status === "fulfilled" ? "sent" : "failed";
  mail.admin = a.status === "fulfilled" ? "sent" : "failed";
  const errors = [c, a]
    .filter((r): r is PromiseRejectedResult => r.status === "rejected")
    .map((r) => (r.reason instanceof Error ? r.reason.message : String(r.reason)));
  if (errors.length) {
    mail.error = errors.join(" | ").slice(0, 500);
    console.error("[orders] mail error:", mail.error);
  }
  return mail;
}

export type NewOrder = Omit<OrderRecord, "createdAt" | "updatedAt" | "mail">;

/**
 * Speichert eine von PayPal bestätigte Bestellung genau einmal und liefert aus (Mail).
 * Wiederholte Aufrufe senden nur erneut, wenn der vorige Versand nachweislich scheiterte.
 */
export async function deliverOrder(base: NewOrder): Promise<{ emailed: boolean; pending: boolean }> {
  const now = new Date();
  let record: OrderRecord = { ...base, mail: { customer: "skipped", admin: "skipped" }, createdAt: now, updatedAt: now };
  let send = base.status === "paid";
  let saved = false;

  if (isDbConfigured()) {
    try {
      const res = await insertOrderOnce(base);
      saved = true;
      if (!res.inserted && res.existing) {
        if (res.existing.status === "pending" && base.status === "paid") {
          const done = await completePendingOrder(base.orderId);
          return { emailed: done?.mail?.customer === "sent", pending: done?.status === "pending" };
        }
        // Gespeicherte Daten (E-Mail, Datum) bleiben maßgeblich – keine Umleitung an eine neue Adresse.
        record = res.existing;
        // "skipped" kann heißen, dass der erste Aufruf noch sendet -> nur nach "failed" erneut senden.
        send = record.status === "paid" && record.mail?.customer === "failed";
        if (record.mail?.customer === "sent") return { emailed: true, pending: false };
      }
    } catch (err) {
      console.error("[orders] DB save failed:", err instanceof Error ? err.message : err);
    }
  } else {
    console.error("[orders] MONGODB_URI not set — order not saved:", base.orderId);
  }

  let emailed = false;
  if (send) {
    const mail = await sendOrderMails(record);
    emailed = mail.customer === "sent";
    if (saved) await updateOrderMail(base.orderId, mail).catch((err) => console.error("[orders] mail update failed:", err));
  }
  if (saved) await applyLatestPayPalStatus(base.orderId).catch(() => null);
  return { emailed, pending: record.status === "pending" };
}

/**
 * Schließt eine wartende (PENDING) Bestellung ab, sobald PayPal die Zahlung bestätigt hat:
 * erneute serverseitige Prüfung → atomar auf "paid" setzen → Mails senden (genau einmal).
 */
export async function completePendingOrder(orderId: string): Promise<OrderRecord | null> {
  const order = await getOrderByOrderId(orderId);
  if (!order || order.status !== "pending") return order;

  const verification = await verifyPayPalOrder(orderId, {
    value: (order.expectedAmount / 100).toFixed(2),
    currency: order.currency,
    customId: order.resultId,
  });
  if (verification.status !== "verified") return order;

  const claimed = await claimPendingOrder(orderId);
  if (!claimed) return await getOrderByOrderId(orderId); // anderer Aufruf war schneller

  const mail = await sendOrderMails(claimed);
  await updateOrderMail(orderId, mail);
  return { ...claimed, mail };
}
