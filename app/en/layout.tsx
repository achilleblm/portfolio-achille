import type { Metadata } from "next";
import { RootShell } from "@/components/RootShell";

export const metadata: Metadata = {
  metadataBase: new URL("https://achillebalme.dev"),
  title: "Achille Balme · Software developer, Switzerland",
  description: "Portfolio of Achille Balme, Swiss-certified software developer in Vevey: application development, IT support, web projects. Available from January 2027.",
  alternates: { canonical: "/en", languages: { fr: "/", en: "/en" } },
  icons: { icon: "/logo.svg", apple: "/logo.svg" },
  authors: [{ name: "Achille Balme" }],
  openGraph: { title: "Achille Balme · Software developer", description: "Application development and IT support, Vevey–Lausanne. Portfolio, plus an interactive Mac version.", type: "website", locale: "en_US", url: "/en" },
  twitter: { card: "summary_large_image" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
