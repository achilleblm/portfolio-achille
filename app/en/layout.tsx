import type { Metadata } from "next";
import { RootShell } from "@/components/RootShell";

export const viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f6f8ff" }, { media: "(prefers-color-scheme: dark)", color: "#0b1020" }] };

export const metadata: Metadata = {
  metadataBase: new URL("https://achillebalme.dev"),
  title: "Achille Balme Portfolio · Full Stack Developer",
  description: "Applications and websites, from interface to server. Swiss-certified developer in Vevey, available from January 2027.",
  alternates: { canonical: "/en", languages: { fr: "/", en: "/en", "x-default": "/" } },
  icons: { icon: "/logo.svg", apple: "/logo.svg" },
  authors: [{ name: "Achille Balme", url: "https://achillebalme.dev" }],
  creator: "Achille Balme",
  keywords: ["Achille Balme","software developer","Vevey","Switzerland","Java","React","Next.js","developer portfolio","Lausanne"],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "none", "max-snippet": -1 } },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: { title: "Achille Balme Portfolio · Full Stack Developer", description: "Applications and websites, from interface to server. Swiss-certified developer in Vevey.", siteName: "Achille Balme", images: [{ url: "/og-share.png", width: 1200, height: 630, alt: "Achille Balme, Full Stack Developer" }], type: "website", locale: "en_US", url: "/en" },
  twitter: { card: "summary_large_image", images: ["/og-share.png"] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
