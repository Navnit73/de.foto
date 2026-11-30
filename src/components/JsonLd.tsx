import { PRICING } from "@/lib/pricing";
import { SITE_NAME, SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

export interface JsonLdFaqEntry {
  question: string;
  answer: string;
}

export interface JsonLdBreadcrumb {
  name: string;
  path: string;
}

export interface JsonLdProps {
  pagePath: string;
  pageName: string;
  description: string;
  dateModified: string;
  faqItems?: JsonLdFaqEntry[];
  howToSteps?: Array<{ name: string; text: string }>;
  howToName?: string;
  appName?: string;
  breadcrumbs?: JsonLdBreadcrumb[];
  citations?: string[];
  topic?: string;
  includeAppOffer?: boolean;
  inLanguage?: "de-DE" | "de-AT" | "de-CH" | "de";
}

export default function JsonLd({
  pagePath,
  pageName,
  description,
  dateModified,
  faqItems = [],
  howToSteps = [],
  howToName = "Biometrisches Foto online erstellen",
  appName,
  breadcrumbs = [],
  citations = [],
  topic,
  includeAppOffer = true,
  inLanguage = "de",
}: JsonLdProps) {
  const baseUrl = SITE_URL.replace(/\/+$/, "");
  const normalizedPath = pagePath === "/" ? "" : `/${pagePath.replace(/^\/+|\/+$/g, "")}`;
  const pageUrl = `${baseUrl}${normalizedPath}` || baseUrl;
  const orgId = `${baseUrl}/#organization`;
  const pageId = `${pageUrl}#webpage`;
  const appId = `${pageUrl}#app`;

  const graphNodes: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": orgId,
      name: SITE_NAME,
      url: baseUrl,
      logo: `${baseUrl}/logo.svg`,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Kundenservice",
        email: SUPPORT_EMAIL,
        availableLanguage: ["German"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: SITE_NAME,
      publisher: { "@id": orgId },
      inLanguage,
    },
    {
      "@type": "WebPage",
      "@id": pageId,
      url: pageUrl,
      name: pageName,
      description,
      isPartOf: { "@id": `${baseUrl}/#website` },
      about: topic ? [{ "@type": "Thing", name: topic }] : undefined,
      author: { "@id": orgId },
      dateModified,
      ...(citations.length ? { citation: citations } : {}),
      inLanguage,
    },
  ];

  if (includeAppOffer) {
    graphNodes.push({
      "@type": "WebApplication",
      "@id": appId,
      name: appName || `${SITE_NAME} Passfoto-Studio`,
      url: `${pageUrl}#foto-studio`,
      applicationCategory: "PhotographyApplication",
      operatingSystem: "Webbrowser (iOS, Android, macOS, Windows)",
      offers: [
        {
          "@type": "Offer",
          name: "Kostenlose Biometrie-Prüfung & Vorschau",
          price: "0",
          priceCurrency: "EUR",
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: PRICING.productName,
          price: PRICING.amount.toFixed(2),
          priceCurrency: PRICING.currency,
          description: PRICING.productDescription,
          availability: "https://schema.org/InStock",
        },
      ],
      provider: { "@id": orgId },
    });
  }

  if (howToSteps.length > 0) {
    graphNodes.push({
      "@type": "HowTo",
      name: howToName,
      step: howToSteps.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.name,
        text: s.text,
      })),
    });
  }

  if (faqItems.length > 0) {
    graphNodes.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqItems.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }

  if (breadcrumbs.length > 0) {
    graphNodes.push({
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: breadcrumbs.map((crumb, index) => {
        const crumbPath =
          crumb.path === "/" ? "" : `/${crumb.path.replace(/^\/+|\/+$/g, "")}`;
        return {
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          item: `${baseUrl}${crumbPath}`,
        };
      }),
    });
  }

  const graph = {
    "@context": "https://schema.org",
    "@graph": graphNodes,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
