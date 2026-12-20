import type { NextConfig } from "next";

const common = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

// CSP stricte pour le site Next (le Mac, build Vite statique, garde les en-têtes communs)
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "frame-src 'self'",
  "object-src 'none'",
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
    return [{ source: "/cv", destination: "/CV_Achille_Balme.pdf", permanent: false }];
  },
  async headers() {
    return [
      { source: "/:path*", headers: common },
      { source: "/((?!mac).*)", headers: [{ key: "Content-Security-Policy", value: csp }] },
    ];
  },
};

export default nextConfig;
