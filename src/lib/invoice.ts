import "server-only";
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFImage } from "pdf-lib";
import { formatMoney } from "@/lib/currency";
import type { OrderRecord } from "@/lib/orders";
import { SITE_NAME, SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

/**
 * PDF-Rechnung (§ 14 UStG) mit eingebettetem Kundenfoto.
 * Verkäuferangaben kommen aus der Umgebung, damit sie nie erfunden werden:
 *   INVOICE_SELLER_NAME, INVOICE_SELLER_ADDRESS ("Straße 1, 12345 Berlin, Deutschland"),
 *   INVOICE_TAX_ID ("USt-IdNr.: DE123456789" oder "Steuernr.: …"),
 *   INVOICE_VAT_RATE (Standard 19; 0 = Kleinunternehmer § 19 UStG).
 */

export function invoiceNumber(o: Pick<OrderRecord, "orderId" | "createdAt">): string {
  // shortcut: eindeutig über die PayPal-Order-ID statt fortlaufendem Zähler; Zähler-Collection nur bei Steuerberater-Wunsch
  const d = new Date(o.createdAt);
  const ymd = `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}`;
  return `RE-${ymd}-${o.orderId}`;
}

export function vatBreakdown(gross: number) {
  const raw = Number(process.env.INVOICE_VAT_RATE?.trim() || 19);
  const rate = Number.isFinite(raw) && raw >= 0 ? raw : 19;
  const net = Math.round(gross / (1 + rate / 100));
  return { rate, net, vat: gross - net };
}

/** Helvetica kann nur WinAnsi — alles andere ersetzen statt den PDF-Bau abstürzen zu lassen. */
const safe = (s: string) =>
  s.replace(/[  ]/g, " ").replace(/[^\x20-\x7E\xA0-\xFF€–—„“”‘’•…×]/g, "?");

const C = {
  ink: rgb(0.07, 0.08, 0.11),
  muted: rgb(0.36, 0.4, 0.46),
  line: rgb(0.89, 0.88, 0.85),
  soft: rgb(0.976, 0.972, 0.965),
  amber: rgb(0.984, 0.749, 0.141),
};

const fmtDate = (d: Date) =>
  new Intl.DateTimeFormat("de-DE", { dateStyle: "medium", timeZone: "Europe/Berlin" }).format(d);

export async function buildInvoicePdf(o: OrderRecord, photo?: Uint8Array): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  pdf.setTitle(`Rechnung ${invoiceNumber(o)}`);
  pdf.setAuthor(SITE_NAME);
  const page = pdf.addPage([595.28, 841.89]); // A4
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const W = page.getWidth();
  const M = 50;

  const text = (s: string, x: number, y: number, size = 10, f: PDFFont = font, color = C.ink) =>
    page.drawText(safe(s), { x, y, size, font: f, color });
  const right = (s: string, xRight: number, y: number, size = 10, f: PDFFont = font, color = C.ink) =>
    text(s, xRight - f.widthOfTextAtSize(safe(s), size), y, size, f, color);

  const seller = process.env.INVOICE_SELLER_NAME?.trim() || SITE_NAME;
  const sellerAddr = (process.env.INVOICE_SELLER_ADDRESS || "").split(",").map((s) => s.trim()).filter(Boolean);
  const taxId = process.env.INVOICE_TAX_ID?.trim() || "";
  const { rate, net, vat } = vatBreakdown(o.expectedAmount);
  const money = (v: number) => formatMoney(v, o.currency);
  const date = new Date(o.createdAt);

  // Kopfband
  page.drawRectangle({ x: 0, y: 791.89, width: W, height: 50, color: C.amber });
  text(SITE_NAME, M, 810, 18, bold);
  right("RECHNUNG", W - M, 810, 18, bold);

  // Verkäufer (Absenderzeile) & Käufer
  let y = 760;
  text([seller, ...sellerAddr].join(" · "), M, y, 7.5, font, C.muted);
  y -= 22;
  text("Rechnung an", M, y, 8, bold, C.muted);
  y -= 15;
  for (const l of [o.payerName, o.customerEmail].filter(Boolean) as string[]) {
    text(l, M, y, 11, l === o.payerName ? bold : font);
    y -= 15;
  }

  // Rechnungsdaten rechts
  const meta: Array<[string, string]> = [
    ["Rechnungsnr.", invoiceNumber(o)],
    ["Rechnungsdatum", fmtDate(date)],
    ["Leistungsdatum", fmtDate(date)],
    ["Zahlungsart", "PayPal"],
  ];
  let my = 738;
  for (const [k, v] of meta) {
    text(k, 330, my, 9, font, C.muted);
    right(v, W - M, my, 9, bold);
    my -= 15;
  }

  // Positionstabelle
  y = 640;
  page.drawRectangle({ x: M, y: y - 6, width: W - 2 * M, height: 22, color: C.soft });
  text("Pos.", M + 8, y, 9, bold, C.muted);
  text("Beschreibung", M + 45, y, 9, bold, C.muted);
  text("Menge", 400, y, 9, bold, C.muted);
  right("Betrag", W - M - 8, y, 9, bold, C.muted);
  y -= 28;
  text("1", M + 8, y, 10);
  text("Biometrisches Foto – Digital- & Druck-Paket", M + 45, y, 10, bold);
  text("1", 410, y, 10);
  right(money(o.expectedAmount), W - M - 8, y, 10, bold);
  y -= 14;
  text(`${o.documentLabel} · ${o.dimensions} px · digitale Lieferung`, M + 45, y, 8.5, font, C.muted);
  y -= 16;
  page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.7, color: C.line });

  // Summen
  y -= 22;
  const totals: Array<[string, string]> =
    rate > 0
      ? [
          ["Nettobetrag", money(net)],
          [`zzgl. ${rate} % USt.`, money(vat)],
        ]
      : [];
  for (const [k, v] of totals) {
    text(k, 340, y, 10, font, C.muted);
    right(v, W - M - 8, y, 10);
    y -= 16;
  }
  y -= 10;
  page.drawRectangle({ x: 330, y: y - 8, width: W - M - 330, height: 26, color: C.amber });
  text("Gesamtbetrag", 340, y, 11, bold);
  right(money(o.expectedAmount), W - M - 8, y, 11, bold);
  y -= 30;
  text(`Bezahlt am ${fmtDate(date)} via PayPal (Transaktion ${o.orderId}).`, M, y, 9, font, C.muted);
  if (rate === 0) {
    y -= 13;
    text("Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.", M, y, 9, font, C.muted);
  }

  // Kundenfoto
  let img: PDFImage | null = null;
  if (photo) {
    img = await pdf.embedJpg(photo).catch(() => pdf.embedPng(photo).catch(() => null));
  }
  if (img) {
    y -= 40;
    text("Ihr Foto", M, y, 10, bold);
    const h = 170;
    const w = (img.width / img.height) * h;
    y -= h + 12;
    page.drawRectangle({ x: M - 4, y: y - 4, width: w + 8, height: h + 8, borderColor: C.line, borderWidth: 1 });
    page.drawImage(img, { x: M, y, width: w, height: h });
    text(o.documentLabel, M + w + 20, y + h - 12, 10, bold);
    text(`${o.dimensions} px · ${o.documentCountryCode}`, M + w + 20, y + h - 27, 9, font, C.muted);
    text("Die Originaldatei liegt dieser E-Mail als JPG bei.", M + w + 20, y + h - 42, 9, font, C.muted);
  }

  // Fußzeile
  page.drawLine({ start: { x: M, y: 70 }, end: { x: W - M, y: 70 }, thickness: 0.7, color: C.line });
  text([seller, ...sellerAddr].join(" · "), M, 56, 7.5, font, C.muted);
  text([taxId, SUPPORT_EMAIL, SITE_URL.replace(/^https?:\/\//, "")].filter(Boolean).join(" · "), M, 44, 7.5, font, C.muted);

  return pdf.save();
}
