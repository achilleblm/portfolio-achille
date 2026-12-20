import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";

const base = "https://achillebalme.dev";
const pair = (fr: string, en: string, priority: number) => [
  { url: base + fr, lastModified: new Date("2026-12-20"), priority, alternates: { languages: { fr: base + fr, en: base + en } } },
  { url: base + en, lastModified: new Date("2026-12-20"), priority, alternates: { languages: { fr: base + fr, en: base + en } } },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pair("", "/en", 1),
    { url: `${base}/mac`, lastModified: new Date("2026-12-20"), priority: 0.7 },
    ...projects.flatMap((p) => pair(`/projets/${p.id}`, `/en/projects/${p.id}`, 0.8)),
    ...pair("/confidentialite", "/en/privacy", 0.2),
  ];
}
