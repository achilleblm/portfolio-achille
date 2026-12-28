import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return { rules: [
      { userAgent: "*", allow: "/" },
      // Keep screenshots and share images out of Google Images; the favicon must stay crawlable.
      { userAgent: "Googlebot-Image", disallow: ["/projets/*.webp", "/_next/image", "/og-"] },
    ], sitemap: "https://achillebalme.dev/sitemap.xml", host: "https://achillebalme.dev" };
}
