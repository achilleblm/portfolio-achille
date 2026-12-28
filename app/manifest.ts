import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Achille Balme",
    short_name: "A. Balme",
    description: "Portfolio d’Achille Balme, développeur full stack à Vevey.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b1020",
    theme_color: "#0b1020",
    icons: [{ src: "/logo.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png" }],
  };
}
