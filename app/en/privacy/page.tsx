import type { Metadata } from "next";
import Legal from "@/components/Legal";

export const metadata: Metadata = {
  title: "Privacy and legal notice · Achille Balme",
  description: "No cookies, no advertising trackers, anonymous traffic measurement. Privacy policy and legal notice for Achille Balme’s website.",
  alternates: { canonical: "/en/privacy", languages: { fr: "/confidentialite", en: "/en/privacy" } },
};
export default function Page() { return <Legal lang="en" />; }
