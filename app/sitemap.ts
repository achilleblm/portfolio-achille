import type { MetadataRoute } from "next";

const base = "https://achillebalme.dev";
const pair = (fr: string, en: string, priority: number) => [
  { url: base + fr, lastModified: new Date("2026-12-19"), priority, alternates: { languages: { fr: base + fr, en: base + en } } },
  { url: base + en, lastModified: new Date("2026-12-19"), priority, alternates: { languages: { fr: base + fr, en: base + en } } },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pair("", "/en", 1),
    { url: `${base}/mac/`, lastModified: new Date("2026-12-19"), priority: 0.7 },
    ...pair("/confidentialite", "/en/privacy", 0.2),
  ];
}
