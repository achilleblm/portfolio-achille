import type { NextConfig } from "next";

const common = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

// Strict CSP for the Next site (the Mac, a static Vite build, keeps the common headers).
// Preview deployments also allow the Vercel toolbar (vercel.live), never production.
const preview = process.env.VERCEL_ENV === "preview";
const live = preview ? " https://vercel.live https://*.pusher.com wss://*.pusher.com" : "";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${preview ? " https://vercel.live" : ""}`,
  `style-src 'self' 'unsafe-inline'${preview ? " https://vercel.live" : ""}`,
  `img-src 'self' data: blob:${preview ? " https://vercel.live https://vercel.com" : ""}`,
  `font-src 'self' data:${preview ? " https://vercel.live https://assets.vercel.com" : ""}`,
  `connect-src 'self'${live}`,
  `frame-src 'self'${preview ? " https://vercel.live" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

// CSP for the Mac (static Vite build): no inline scripts; it only talks to the Audius catalogue,
// Open-Meteo and this site's own /api routes. Artwork and audio come from several CDNs (https: only),
// and the built-in Safari frames external https sites.
const macCsp = [
  "default-src 'self'",
  `script-src 'self'${preview ? " https://vercel.live" : ""}`,
  `style-src 'self' 'unsafe-inline'${preview ? " https://vercel.live" : ""}`,
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob: https:",
  `connect-src 'self' https://api.audius.co https://discoveryprovider.audius.co https://api.open-meteo.com${live}`,
  "font-src 'self' data:",
  "frame-src 'self' https:",
  "worker-src 'self' blob:",
  "object-src 'self'", // the CV app embeds /CV%20Achille%20Balme.pdf
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Custom 404 for unknown URLs (the app has two root layouts: FR and EN)
  experimental: { globalNotFound: true },
  // Le « Mac » est un build Vite statique servi depuis public/mac
  async rewrites() {
    return [{ source: "/mac", destination: "/mac/index.html" }, { source: "/mac/", destination: "/mac/index.html" }];
  },
  async redirects() {
    return [
      { source: "/Achille%20Balme%20CV.pdf", destination: "/CV%20Achille%20Balme.pdf", permanent: false },
      { source: "/CV_Achille_Balme.pdf", destination: "/CV%20Achille%20Balme.pdf", permanent: false },
      { source: "/cv", destination: "/CV%20Achille%20Balme.pdf", permanent: false },
      // One canonical domain: the default vercel.app alias redirects to achillebalme.dev
      { source: "/:path*", has: [{ type: "host", value: "achillebalme.vercel.app" }], destination: "https://achillebalme.dev/:path*", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: common },
      // The CV stays downloadable but out of search results
      { source: "/:file(.*\\.pdf)", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      // Project captures and the share image stay on the site, out of every image search (robots.txt only covers Google)
      { source: "/projets/:file(.*\\.webp)", headers: [{ key: "X-Robots-Tag", value: "noindex, noimageindex" }] },
      { source: "/_next/image", headers: [{ key: "X-Robots-Tag", value: "noindex, noimageindex" }] },
      { source: "/og-share.png", headers: [{ key: "X-Robots-Tag", value: "noindex, noimageindex" }] },
      { source: "/((?!mac).*)", headers: [{ key: "Content-Security-Policy", value: csp }] },
      { source: "/mac", headers: [{ key: "Content-Security-Policy", value: macCsp }] },
      { source: "/mac/:path*", headers: [{ key: "Content-Security-Policy", value: macCsp }] },
    ];
  },
};

export default nextConfig;
