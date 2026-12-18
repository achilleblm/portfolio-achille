import type { Metadata } from "next";
import { RootShell } from "@/components/RootShell";

export const viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f6f8ff" }, { media: "(prefers-color-scheme: dark)", color: "#0b1020" }] };

export const metadata: Metadata = {
  metadataBase: new URL("https://achillebalme.dev"),
  title: "Achille Balme · Informaticien CFC, développement d’applications",
  description: "Portfolio d’Achille Balme, informaticien CFC à Vevey : développement d’applications, support IT, projets web. Disponible dès janvier 2027.",
  alternates: { canonical: "/", languages: { fr: "/", en: "/en", "x-default": "/" } },
  icons: { icon: "/logo.svg", apple: "/logo.svg" },
  authors: [{ name: "Achille Balme", url: "https://achillebalme.dev" }],
  creator: "Achille Balme",
  keywords: ["Achille Balme","informaticien CFC","développeur Vevey","développement d’applications","Java","React","Next.js","portfolio développeur","Suisse romande","Lausanne"],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: { title: "Achille Balme · Informaticien CFC", description: "Développement d’applications et support IT, Vevey–Lausanne. Portfolio, et version Mac interactive.", siteName: "Achille Balme", images: [{ url: "/og-fr.png", width: 1200, height: 630, alt: "Achille Balme, informaticien CFC" }], type: "website", locale: "fr_CH", url: "/" },
  twitter: { card: "summary_large_image", images: ["/og-fr.png"] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="fr">{children}</RootShell>;
}
