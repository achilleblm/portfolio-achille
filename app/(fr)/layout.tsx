import type { Metadata } from "next";
import { RootShell } from "@/components/RootShell";

export const metadata: Metadata = {
  metadataBase: new URL("https://achillebalme.dev"),
  title: "Achille Balme · Informaticien CFC, développement d’applications",
  description: "Portfolio d’Achille Balme, informaticien CFC à Vevey : développement d’applications, support IT, projets web. Disponible dès janvier 2027.",
  alternates: { canonical: "/", languages: { fr: "/", en: "/en" } },
  icons: { icon: "/logo.svg", apple: "/logo.svg" },
  authors: [{ name: "Achille Balme" }],
  openGraph: { title: "Achille Balme · Informaticien CFC", description: "Développement d’applications et support IT, Vevey–Lausanne. Portfolio, et version Mac interactive.", type: "website", locale: "fr_CH", url: "/" },
  twitter: { card: "summary_large_image" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="fr">{children}</RootShell>;
}
