import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Le « Mac » est un build Vite statique servi depuis public/mac
  async rewrites() {
    return [{ source: "/mac", destination: "/mac/index.html" }, { source: "/mac/", destination: "/mac/index.html" }];
  },
  async redirects() {
    return [{ source: "/cv", destination: "/CV_Achille_Balme.pdf", permanent: false }];
  },
};

export default nextConfig;
