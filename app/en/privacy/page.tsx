import type { Metadata } from "next";
import Legal from "@/components/Legal";

export const metadata: Metadata = {
  title: "Privacy and legal notice · Achille Balme",
  description: "No cookies, no trackers, no personal data collected. Privacy policy and legal notice for Achille Balme’s website.",
  alternates: { canonical: "/en/privacy", languages: { fr: "/confidentialite", en: "/en/privacy" } },
};
export default function Page() { return <Legal lang="en" />; }
