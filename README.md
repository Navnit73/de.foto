# fotonorm.de

Professioneller deutschsprachiger Passfoto- & Visumfoto-Generator für den DACH-Raum (Deutschland, Österreich, Schweiz).

## Tech-Stack

- **Next.js 16** (App Router, React 19, TypeScript)
- **Tailwind CSS v4** (eigenständiges Präzisions-Atelier Designsystem)
- **MongoDB** (Bestellungen & elektronische Widerrufe nach § 356a BGB)
- **PayPal Smart Buttons** (`@paypal/react-paypal-js`) mit EUR (7,99 €) / CHF (8.99 CHF) Geo-Pricing
- **Server-seitiger Bildverarbeitungs-Proxy** (`PIXPASSPORT_API_URL`) + clientseitiger **10×15 cm** (dm/Rossmann/BIPA/Migros) & **DIN A4** Druckbogen-Generator

## Entwicklung

```bash
npm install
npm run dev
```
