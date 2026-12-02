import "server-only";
import { escapeHtml } from "@/lib/mail";
import { formatMoney } from "@/lib/currency";
import type { OrderRecord, WithdrawalRecord } from "@/lib/orders";
import { invoiceNumber, vatBreakdown } from "@/lib/invoice";
import { getSiteUrl, SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";

const SITE_URL = () => getSiteUrl();

const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

function emailShell(title: string, body: string, preheader = ""): string {
  return `<!doctype html>
<html lang="de">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${title}</title></head>
<body style="margin:0;padding:0;background:#f4f3ef;font-family:${FONT};color:#12151c;-webkit-font-smoothing:antialiased">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0">${escapeHtml(preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f3ef;padding:32px 12px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">
        <tr><td style="padding:0 4px 16px;font-size:20px;font-weight:800;letter-spacing:-0.02em;color:#000000">
          <span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:#fbbf24;margin-right:8px"></span>${escapeHtml(SITE_NAME)}
        </td></tr>
        <tr><td style="background:#ffffff;border:1px solid #e4e0d8;border-radius:18px;overflow:hidden">
          <div style="height:6px;background:#fbbf24;line-height:6px;font-size:0">&nbsp;</div>
          <div style="padding:32px 32px 28px">
            <h1 style="margin:0 0 14px;font-size:24px;line-height:1.25;letter-spacing:-0.02em;color:#12151c">${title}</h1>
            ${body}
          </div>
        </td></tr>
        <tr><td style="padding:20px 8px;color:#6b7280;font-size:12px;line-height:1.7;text-align:center">
          Fragen? Antworten Sie einfach auf diese E-Mail oder schreiben Sie an
          <a href="mailto:${escapeHtml(SUPPORT_EMAIL)}" style="color:#12151c">${escapeHtml(SUPPORT_EMAIL)}</a>.<br>
          ${escapeHtml(SITE_NAME)} ist ein unabhängiger Online-Fotodienst und keine staatliche Behörde.<br>
          <a href="${SITE_URL()}" style="color:#6b7280">${SITE_URL().replace(/^https?:\/\//, "")}</a> ·
          <a href="${SITE_URL()}/impressum" style="color:#6b7280">Impressum</a> ·
          <a href="${SITE_URL()}/datenschutz" style="color:#6b7280">Datenschutz</a>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function row(label: string, value: string, strong = false): string {
  return `<tr><td style="padding:8px 0;color:#556070;font-size:14px">${escapeHtml(label)}</td><td align="right" style="padding:8px 0;font-size:${strong ? 16 : 14}px;font-weight:${strong ? 800 : 600};color:#12151c">${escapeHtml(value)}</td></tr>`;
}

export function customerOrderEmail(o: OrderRecord): { subject: string; html: string; text: string } {
  // expectedAmount = serverseitiger Preis, den PayPal bestätigt hat (amount kommt vom Client)
  const price = formatMoney(o.expectedAmount, o.currency);
  const { rate, net, vat } = vatBreakdown(o.expectedAmount);
  const invoiceNo = invoiceNumber(o);
  const subject = `Ihr Foto ist bereit – Rechnung ${invoiceNo}`;
  const img = escapeHtml(o.imageUrl);
  const html = emailShell(
    "Ihr Foto ist fertig 🎉",
    `<p style="margin:0 0 24px;font-size:15px;line-height:1.65;color:#3d4654">Vielen Dank für Ihre Bestellung! Ihre wasserzeichenfreie Datei für <strong style="color:#12151c">${escapeHtml(o.documentLabel)}</strong> ist fertig. Das Foto und Ihre Rechnung (PDF) finden Sie auch im Anhang.</p>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f9f8f6;border:1px solid #eeeae2;border-radius:14px">
  <tr>
    <td width="150" valign="top" style="padding:18px">
      <a href="${img}"><img src="${img}" width="132" alt="Ihr biometrisches Foto" style="display:block;width:132px;height:auto;border-radius:8px;border:1px solid #e4e0d8;background:#ffffff"></a>
    </td>
    <td valign="middle" style="padding:18px 18px 18px 4px">
      <div style="font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#b45309">Bereit zum Download</div>
      <div style="margin:6px 0 4px;font-size:17px;font-weight:800;color:#12151c">${escapeHtml(o.documentLabel)}</div>
      <div style="font-size:13px;color:#556070">${escapeHtml(o.dimensions)} px · JPG · biometrisch geprüft</div>
      <a href="${img}" style="display:inline-block;margin-top:16px;background:#fbbf24;color:#000000;text-decoration:none;font-weight:700;font-size:15px;padding:13px 22px;border-radius:12px">Foto herunterladen</a>
    </td>
  </tr>
</table>

<h2 style="margin:30px 0 6px;font-size:16px;color:#12151c">Rechnung ${escapeHtml(invoiceNo)}</h2>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e4e0d8">
  ${row("Biometrisches Foto – Digital- & Druck-Paket", price)}
  ${rate > 0 ? row("Nettobetrag", formatMoney(net, o.currency)) + row(`enthaltene USt. (${rate} %)`, formatMoney(vat, o.currency)) : ""}
  <tr><td colspan="2" style="border-top:1px solid #e4e0d8;font-size:0;line-height:0">&nbsp;</td></tr>
  ${row("Gesamt (bezahlt via PayPal)", price, true)}
</table>
<p style="margin:6px 0 0;font-size:12px;color:#6b7280">PayPal-Transaktion: ${escapeHtml(o.orderId)} · Die vollständige Rechnung liegt als PDF bei.</p>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:26px">
  <tr><td style="padding:16px 18px;background:#fffbeb;border:1px solid #fde68a;border-radius:12px;font-size:13px;line-height:1.65;color:#3d4654">
    <strong style="color:#12151c">So geht's weiter</strong><br>
    1. Online-Antrag: JPG unverändert hochladen, nicht erneut zuschneiden.<br>
    2. Papierabzug: Druckbogen (10×15 cm) auf der Download-Seite erstellen und bei dm, Rossmann, Müller, BIPA oder Migros drucken.
  </td></tr>
</table>

<p style="margin:22px 0 0;font-size:11px;color:#8a93a0;line-height:1.6">
  <strong>Bestätigung gemäß § 356 Abs. 5 BGB:</strong> Sie haben vor Abschluss der Bestellung ausdrücklich zugestimmt, dass wir vor Ablauf der Widerrufsfrist mit der Bereitstellung der digitalen Inhalte beginnen, und Ihre Kenntnis bestätigt, dass Ihr Widerrufsrecht mit Beginn der Ausführung erlischt.
</p>`,
    `Ihr Foto für ${o.documentLabel} ist fertig – Download & Rechnung ${invoiceNo} im Anhang.`
  );

  const text = [
    "Ihr Foto ist fertig",
    "",
    `Download (${o.dimensions} px): ${o.imageUrl}`,
    "",
    `Rechnung: ${invoiceNo} (PDF im Anhang)`,
    `Dokument: ${o.documentLabel} (${o.dimensions} px)`,
    `Gesamt (bezahlt via PayPal): ${price}`,
    `PayPal-Transaktion: ${o.orderId}`,
    "",
    "Hinweis § 356 Abs. 5 BGB: Sie haben der sofortigen Bereitstellung der digitalen Datei zugestimmt und bestätigt, dass das Widerrufsrecht mit Beginn der Ausführung erlischt.",
    "",
    SITE_URL(),
  ].join("\n");

  return { subject, html, text };
}

export function adminOrderEmail(o: OrderRecord): { subject: string; html: string; text: string } {
  const price = formatMoney(o.amount, o.currency);
  const flags = [
    o.priceMatches ? "" : `PREISABWEICHUNG (erwartet ${formatMoney(o.expectedAmount, o.currency)})`,
    o.verification === "verified"
      ? ""
      : `PayPal ${o.verification}${o.verificationNote ? `: ${o.verificationNote}` : ""}`,
  ].filter(Boolean);

  const subject = `Neue Bestellung ${price} — ${o.documentLabel} (${o.orderId})`;
  const html = emailShell(
    `Neue Bestellung: ${escapeHtml(price)}`,
    `${
      flags.length
        ? `<p style="margin:0 0 16px;padding:12px;background:#fef2f2;color:#991b1b;border-radius:10px;font-size:13px;font-weight:600">${flags
            .map(escapeHtml)
            .join("<br>")}</p>`
        : ""
    }
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
  ${row("PayPal Order", o.orderId)}
  ${row("Betrag", `${price} (${o.currency})`)}
  ${row("Kunden-E-Mail", o.customerEmail)}
  ${row("PayPal-Zahler", [o.payerName, o.payerEmail].filter(Boolean).join(" · ") || "—")}
  ${row("Dokument", `${o.documentLabel} [${o.documentId}]`)}
  ${row("Auflösung", `${o.dimensions} px`)}
  ${row("Besucherland", o.visitorCountry || "unbekannt")}
  ${row("Verifizierung", o.verification)}
</table>
<p style="margin:18px 0 0"><a href="${escapeHtml(o.imageUrl)}" style="color:#163a70;font-weight:600">Kundenfoto öffnen</a></p>`
  );

  const text = [
    `Neue Bestellung ${price}`,
    ...flags,
    `PayPal Order: ${o.orderId}`,
    `Kunde: ${o.customerEmail}`,
    `Dokument: ${o.documentLabel} (${o.dimensions} px)`,
    `Besucherland: ${o.visitorCountry || "unbekannt"}`,
    `Verifizierung: ${o.verification}`,
    `Bild: ${o.imageUrl}`,
  ].join("\n");

  return { subject, html, text };
}

export function withdrawalConfirmationEmail(w: WithdrawalRecord): {
  subject: string;
  html: string;
  text: string;
} {
  const formattedDate = new Intl.DateTimeFormat("de-DE", {
    dateStyle: "medium",
    timeStyle: "medium",
    timeZone: "Europe/Berlin",
  }).format(w.submittedAt);

  const subject = `Eingangsbestätigung Ihres Widerrufs (§ 356a BGB) — ${w.withdrawalId}`;
  const html = emailShell(
    "Eingangsbestätigung Ihres Widerrufs",
    `<p style="margin:0 0 16px;font-size:15px;line-height:1.6">Guten Tag ${escapeHtml(w.customerName)},</p>
<p style="margin:0 0 18px;font-size:15px;line-height:1.6">wir bestätigen den unverzüglichen Eingang Ihrer elektronischen Widerrufserklärung gemäß § 356a BGB.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e4e0d8;padding-top:10px">
  ${row("Widerrufs-Referenz", w.withdrawalId)}
  ${row("Bestellnummer", w.orderId)}
  ${row("Eingangszeitpunkt", `${formattedDate} (MEZ/MESZ)`)}
  ${row("E-Mail-Adresse", w.customerEmail)}
  ${w.reason ? row("Anmerkung", w.reason) : ""}
</table>
<p style="margin:18px 0 0;font-size:13px;color:#556070;line-height:1.6">Unser Support prüft Ihren Vorgang umgehend und meldet sich per E-Mail bei Ihnen.</p>`
  );

  const text = [
    `Eingangsbestätigung Ihres Widerrufs (§ 356a BGB)`,
    "",
    `Referenz: ${w.withdrawalId}`,
    `Bestellnummer: ${w.orderId}`,
    `Eingang: ${formattedDate}`,
    `Name: ${w.customerName}`,
    `E-Mail: ${w.customerEmail}`,
    w.reason ? `Anmerkung: ${w.reason}` : "",
    "",
    SITE_URL(),
  ]
    .filter(Boolean)
    .join("\n");

  return { subject, html, text };
}
