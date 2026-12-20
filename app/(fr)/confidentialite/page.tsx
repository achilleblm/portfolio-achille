import type { Metadata } from "next";
import Legal from "@/components/Legal";

export const metadata: Metadata = {
  title: "Confidentialité et mentions légales · Achille Balme",
  description: "Aucun cookie, aucun traceur publicitaire, mesure d’audience anonyme. Politique de confidentialité et mentions légales du site d’Achille Balme.",
  alternates: { canonical: "/confidentialite", languages: { fr: "/confidentialite", en: "/en/privacy" } },
};
export default function Page() { return <Legal lang="fr" />; }
