import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { VISA_SLUGS } from "@/data/visa-pages";
import { DACH_DOC_SLUGS } from "@/data/dach-doc-pages";
import { GUIDE_PAGES } from "@/data/guide-pages";

const CORE_ROUTES: Array<{ path: string; priority: number; changeFrequency: "weekly" | "monthly" }> = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/visum-foto", priority: 0.9, changeFrequency: "weekly" },
  { path: "/oesterreich/passfoto", priority: 0.9, changeFrequency: "monthly" },
  { path: "/schweiz/fuehrerausweis-foto", priority: 0.9, changeFrequency: "monthly" },
  { path: "/schweiz/swisspass-foto", priority: 0.85, changeFrequency: "monthly" },
];

const LEGAL_ROUTES = ["/impressum", "/datenschutz", "/agb", "/widerruf"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL.replace(/\/+$/, "");

  const entries: MetadataRoute.Sitemap = [
    ...CORE_ROUTES.map((r) => ({
      url: `${base}${r.path === "/" ? "" : r.path}`,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...DACH_DOC_SLUGS.map((slug) => ({
      url: `${base}/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...VISA_SLUGS.map((slug) => ({
      url: `${base}/visum-foto/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...Object.keys(GUIDE_PAGES).map((slug) => ({
      url: `${base}/ratgeber/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...LEGAL_ROUTES.map((path) => ({
      url: `${base}${path}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];

  return entries;
}
