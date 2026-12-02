import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

/**
 * Versand über Resend (RESEND_API_KEY). Fallback: SMTP, solange noch kein Resend-Key gesetzt ist.
 * Absender (MAIL_FROM) muss bei Resend eine verifizierte Domain sein, z. B. "fotonorm <bestellung@fotonorm.de>".
 */

let transporter: Transporter | null = null;

const resendConfigured = () => Boolean(process.env.RESEND_API_KEY);
const smtpConfigured = () =>
  Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

export function isMailConfigured(): boolean {
  return resendConfigured() || smtpConfigured();
}

function getTransporter(): Transporter {
  transporter ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    pool: true,
    maxConnections: 2,
  });
  return transporter;
}

export const MAIL_FROM = () => process.env.MAIL_FROM || process.env.SMTP_USER || "";
export const MAIL_TO = () => process.env.MAIL_TO || process.env.SMTP_USER || "";

export interface MailAttachment {
  filename: string;
  content: Buffer;
}

export interface MailMessage {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  attachments?: MailAttachment[];
}

export async function sendMail(msg: MailMessage): Promise<string> {
  if (!isMailConfigured()) {
    throw new Error("Mail nicht konfiguriert (RESEND_API_KEY oder SMTP_HOST/SMTP_USER/SMTP_PASS).");
  }
  if (!resendConfigured()) {
    const info = await getTransporter().sendMail({ from: MAIL_FROM(), ...msg });
    return info.messageId;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: MAIL_FROM(),
      to: [msg.to],
      subject: msg.subject,
      html: msg.html,
      text: msg.text,
      ...(msg.replyTo ? { reply_to: msg.replyTo } : {}),
      ...(msg.attachments?.length
        ? {
            attachments: msg.attachments.map((a) => ({
              filename: a.filename,
              content: a.content.toString("base64"),
            })),
          }
        : {}),
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(20_000),
  });
  const data = (await res.json().catch(() => ({}))) as { id?: string; message?: string };
  if (!res.ok || !data.id) throw new Error(`resend ${res.status}: ${data.message || "unknown"}`);
  return data.id;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
