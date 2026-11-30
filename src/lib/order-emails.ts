import "server-only";
import { escapeHtml } from "@/lib/mail";
import { formatMoney } from "@/lib/currency";
import type { OrderRecord, WithdrawalRecord } from "@/lib/orders";
import { getSiteUrl, SITE_NAME } from "@/lib/site";

const SITE_URL = () => getSiteUrl();

function emailShell(title: string, body: string): string {
  return `<!doctype html>
<html lang="de">
<body style="margin:0;background:#f4f3ef;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#12151c">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f3ef;padding:28px 12px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:580px;background:#ffffff;border:1px solid #e4e0d8;border-radius:14px;overflow:hidden">
        <tr>
          <td style="padding:20px 28px;background:#ffffff;border-bottom:1px solid #eeeeee;color:#000000;font-weight:700;font-size:18px;letter-spacing:-0.01em">
            ${escapeHtml(SITE_NAME)}
          </td>
        </tr>
        <tr>
          <td style="padding:28px">
            <h1 style="margin:0 0 16px;font-size:21px;line-height:1.3;color:#12151c">${title}</h1>
            ${body}
          </td>
        </tr>
        <tr>
          <td style="padding:18px 28px;background:#f9f8f6;border-top:1px solid #e4e0d8;color:#556070;font-size:12px;line-height:1.6">
            ${escapeHtml(SITE_NAME)} ist ein unabhängiger Online-Fotodienst und keine staatliche Behörde.<br>
            <a href="${SITE_URL()}" style="color:#163a70">${SITE_URL().replace(/^https?:\/\//, "")}</a>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function row(label: string, value: string): string {
  return `<tr><td style="padding:7px 0;color:#556070;font-size:14px;width:44%">${escapeHtml(label)}</td><td style="padding:7px 0;font-size:14px;font-weight:600;color:#12151c">${escapeHtml(value)}</td></tr>`;
}

export function customerOrderEmail(o: OrderRecord): { subject: string; html: string; text: string } {
  const price = formatMoney(o.amount, o.currency);
  const subject = `Ihr biometrisches Foto ist bereit — Bestellung ${o.orderId}`;
  const html = emailShell(
    "Ihr Foto steht zum Download bereit",
    `<p style="margin:0 0 18px;font-size:15px;line-height:1.6">Vielen Dank für Ihre Bestellung bei ${escapeHtml(SITE_NAME)}. Ihre wasserzeichenfreie Datei für <strong>${escapeHtml(o.documentLabel)}</strong> ist ab sofort verfügbar.</p>
<p style="margin:0 0 22px">
  <a href="${escapeHtml(o.imageUrl)}" style="display:inline-block;background:#fbbf24;color:#000000;text-decoration:none;font-weight:700;padding:14px 22px;border-radius:12px">
    Digitales Foto herunterladen (${escapeHtml(o.dimensions)} px)
  </a>
</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e4e0d8;padding-top:10px">
  ${row("Bestellnummer (PayPal)", o.orderId)}
  ${row("Produkt", "Digital- & Druck-Paket (Einmalzahlung)")}
  ${row("Dokument", `${o.documentLabel} (${o.dimensions} px)`)}
  ${row("Gesamtbetrag (inkl. MwSt.)", price)}
</table>
<p style="margin:18px 0 0;padding:12px 14px;background:#f9f8f6;border:1px solid #e4e0d8;border-radius:10px;font-size:13px;color:#3d4654;line-height:1.6">
  <strong>Praxis-Tipp:</strong> Laden Sie die JPG-Datei für Online-Portale unverändert hoch (ohne zusätzliches Zuschneiden). Für Papierabzüge können Sie den 10×15-cm-Druckbogen direkt auf der Download-Seite erstellen und bei dm, Rossmann, Müller, BIPA oder Migros ausdrucken.
</p>
<p style="margin:14px 0 0;font-size:12px;color:#556070;line-height:1.6">
  <strong>Bestätigung gemäß § 356 Abs. 5 BGB:</strong> Sie haben vor Abschluss der Bestellung ausdrücklich zugestimmt, dass wir vor Ablauf der Widerrufsfrist mit der Bereitstellung der digitalen Inhalte beginnen, und Ihre Kenntnis bestätigt, dass Ihr Widerrufsrecht mit Beginn der Ausführung erlischt.
</p>`
  );

  const text = [
    "Ihr biometrisches Foto steht zum Download bereit",
    "",
    `Download (${o.dimensions} px): ${o.imageUrl}`,
    "",
    `Bestellnummer (PayPal): ${o.orderId}`,
    `Dokument: ${o.documentLabel} (${o.dimensions} px)`,
    `Bezahlt (inkl. MwSt.): ${price}`,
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
