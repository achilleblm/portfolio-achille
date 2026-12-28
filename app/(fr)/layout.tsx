import type { Metadata } from "next";
import { RootShell } from "@/components/RootShell";

export const viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f6f8ff" }, { media: "(prefers-color-scheme: dark)", color: "#0b1020" }] };

export const metadata: Metadata = {
  metadataBase: new URL("https://achillebalme.dev"),
  title: "Achille Balme Portfolio · Full Stack Developer",
  description: "Développeur full stack à Vevey, informaticien CFC. Applications et sites web, de l’interface au serveur : Java, SQL, React, Next.js.",
  alternates: { canonical: "/", languages: { fr: "/", en: "/en", "x-default": "/" } },
  icons: { icon: "/logo.svg", apple: "/apple-touch-icon.png" },
  authors: [{ name: "Achille Balme", url: "https://achillebalme.dev" }],
  creator: "Achille Balme",
  keywords: ["Achille Balme","développeur full stack","informaticien CFC","développeur Vevey","développement d’applications","Java","React","Next.js","portfolio développeur","Suisse romande","Lausanne"],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "none", "max-snippet": -1 } },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: { title: "Achille Balme Portfolio · Full Stack Developer", description: "Développeur full stack à Vevey, informaticien CFC. Applications et sites web, de l’interface au serveur : Java, SQL, React, Next.js.", siteName: "Achille Balme", images: [{ url: "/og-share.png", width: 1200, height: 630, alt: "Achille Balme, Full Stack Developer" }], type: "website", locale: "fr_CH", url: "/" },
  twitter: { card: "summary_large_image", images: ["/og-share.png"] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="fr">{children}</RootShell>;
}
