import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://achillebalme.dev";
  return [
    { url: base, lastModified: new Date(), alternates: { languages: { fr: base, en: `${base}/en` } } },
    { url: `${base}/en`, lastModified: new Date() },
    { url: `${base}/mac/`, lastModified: new Date() },
  ];
}
