import "server-only";
import { isMailConfigured, MAIL_TO, sendMail } from "@/lib/mail";
import { adminOrderEmail, customerOrderEmail } from "@/lib/order-emails";
import {
  claimPendingOrder,
  getOrderByOrderId,
  updateOrderMail,
  type OrderRecord,
} from "@/lib/orders";
import { verifyPayPalOrder } from "@/lib/paypal-verify";
import { SUPPORT_EMAIL } from "@/lib/site";

/** Versendet Kunden- und Admin-Mail für eine bezahlte Bestellung. */
export async function sendOrderMails(record: OrderRecord): Promise<OrderRecord["mail"]> {
  const mail: OrderRecord["mail"] = { customer: "skipped", admin: "skipped" };
  if (!isMailConfigured()) return mail;
  const replyTo = SUPPORT_EMAIL || MAIL_TO();
  const [c, a] = await Promise.allSettled([
    sendMail({ to: record.customerEmail, replyTo, ...customerOrderEmail(record) }),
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
