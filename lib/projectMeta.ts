import type { Metadata } from "next";
import type { Lang, Project } from "@/content/projects";
import { projectHref } from "./routes";

export function projectMeta(p: Project, lang: Lang): Metadata {
  const title = `${p.title[lang]} · ${lang === "fr" ? "Projet d’Achille Balme" : "Project by Achille Balme"}`;
  const description = p.summary[lang];
  const img = p.images?.find((i) => i.device === "desktop");
  return {
    title,
    description,
    alternates: { canonical: projectHref(p.id, lang), languages: { fr: projectHref(p.id, "fr"), en: projectHref(p.id, "en") } },
    openGraph: {
      title, description, type: "article", url: projectHref(p.id, lang), locale: lang === "fr" ? "fr_CH" : "en_GB",
      images: img ? [{ url: img.src, width: 1440, height: 900, alt: img.alt[lang] }] : [{ url: lang === "fr" ? "/og-fr.png" : "/og-en.png", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}
