import "server-only";
import { buildInvoicePdf, invoiceNumber } from "@/lib/invoice";
import { isMailConfigured, MAIL_TO, sendMail, type MailAttachment } from "@/lib/mail";
import { adminOrderEmail, customerOrderEmail } from "@/lib/order-emails";
import {
  claimPendingOrder,
  getOrderByOrderId,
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
