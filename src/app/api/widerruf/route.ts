import { NextResponse, type NextRequest } from "next/server";
import crypto from "crypto";
import { z } from "zod";
import { isDbConfigured, saveWithdrawalRecord, type WithdrawalRecord } from "@/lib/orders";
import { isMailConfigured, MAIL_TO, sendMail } from "@/lib/mail";
import { withdrawalConfirmationEmail } from "@/lib/order-emails";
import { SUPPORT_EMAIL } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const WithdrawalSchema = z.object({
  orderId: z.string().trim().min(3, "Bitte geben Sie Ihre Bestellnummer an.").max(80),
  customerName: z.string().trim().min(2, "Bitte geben Sie Ihren vollständigen Namen an.").max(120),
  customerEmail: z.string().trim().toLowerCase().email("Bitte geben Sie eine gültige E-Mail-Adresse an.").max(254),
  reason: z.string().trim().max(500).optional(),
});

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Ungültige Anfrage." }, { status: 400 });
  }

  const parsed = WithdrawalSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Bitte prüfen Sie Ihre Eingaben." },
      { status: 422 }
    );
  }

  const ip =
    req.headers.get("cf-connecting-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  const ipHash = crypto
    .createHash("sha256")
    .update(`${process.env.IP_HASH_SALT || "defoto"}:${ip}`)
    .digest("hex")
    .slice(0, 20);

  const withdrawalId = `WID-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString("hex").toUpperCase()}`;
  const submittedAt = new Date();

  const record: WithdrawalRecord = {
    withdrawalId,
    orderId: parsed.data.orderId,
    customerName: parsed.data.customerName,
    customerEmail: parsed.data.customerEmail,
    reason: parsed.data.reason || undefined,
    ipHash,
    confirmationEmailed: false,
    submittedAt,
  };

  if (isMailConfigured()) {
    const confirmation = withdrawalConfirmationEmail(record);
    // Getrennt versenden: Der Händler muss den Widerruf auch erfahren, wenn die Kundenmail scheitert.
    const [customer, admin] = await Promise.allSettled([
      sendMail({ to: record.customerEmail, replyTo: SUPPORT_EMAIL || MAIL_TO(), ...confirmation }),
      MAIL_TO()
        ? sendMail({
            to: MAIL_TO(),
            replyTo: record.customerEmail,
            subject: `[WIDERRUF §356a] ${record.orderId} — ${record.withdrawalId}`,
            html: confirmation.html,
            text: confirmation.text,
          })
        : Promise.resolve(""),
    ]);
    record.confirmationEmailed = customer.status === "fulfilled";
    for (const r of [customer, admin]) {
      if (r.status === "rejected")
        console.error("[widerruf] mail error:", r.reason instanceof Error ? r.reason.message : r.reason);
    }
  } else {
    console.error("[widerruf] mail not configured — withdrawal", record.withdrawalId, "only stored in DB");
  }

  if (isDbConfigured()) {
    try {
      await saveWithdrawalRecord(record);
    } catch (err) {
      console.error("[widerruf] DB error:", err instanceof Error ? err.message : err);
    }
  }

  return NextResponse.json({
    ok: true,
    withdrawalId,
    submittedAt: submittedAt.toISOString(),
    confirmationEmailed: record.confirmationEmailed,
  });
}
