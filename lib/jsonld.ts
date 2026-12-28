import { person, t } from "@/data/site";
import type { Lang, Project } from "@/content/projects";
import { homeHref, projectHref } from "./routes";

const base = "https://achillebalme.dev";

/** Case study: breadcrumb and the work itself, linked to the same Person as the home page. */
export function projectJsonLd(p: Project, lang: Lang) {
  const url = base + projectHref(p.id, lang);
  const home = lang === "fr" ? base : base + homeHref(lang);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: person.name, item: home },
          { "@type": "ListItem", position: 2, name: t.projects.title[lang], item: `${home}#projets` },
          { "@type": "ListItem", position: 3, name: p.title[lang], item: url },
        ],
      },
      {
        "@type": "CreativeWork",
        name: p.title[lang],
        description: p.summary[lang],
        url,
        inLanguage: lang,
        dateCreated: p.year,
        creator: { "@type": "Person", "@id": `${base}/#person`, name: person.name, url: base },
      },
    ],
  };
}

export function jsonLd(lang: "fr" | "en") {
  const url = "https://achillebalme.dev" + (lang === "en" ? "/en" : "");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://achillebalme.dev/#person",
        name: person.name,
        url,
        jobTitle: lang === "fr" ? "Développeur full stack" : "Full stack developer",
        hasCredential: { "@type": "EducationalOccupationalCredential", name: "CFC Informaticien, développement d’applications", credentialCategory: "Certificat fédéral de capacité" },
        address: { "@type": "PostalAddress", addressLocality: "Vevey", addressRegion: "VD", addressCountry: "CH" },
        nationality: (lang === "fr" ? ["Suisse", "France"] : ["Switzerland", "France"]).map((c) => ({ "@type": "Country", name: c })),
        alumniOf: { "@type": "EducationalOrganization", name: "EPSIC, Lausanne" },
        knowsLanguage: ["fr", "en", "de"],
        knowsAbout: ["Java", "SQL", "TypeScript", "React", "Next.js", "Web development", "IT support"],
        sameAs: [person.github, person.linkedin],
      },
      {
        "@type": "WebSite",
        "@id": "https://achillebalme.dev/#website",
        url: "https://achillebalme.dev",
        name: "Achille Balme",
        inLanguage: lang,
        publisher: { "@id": "https://achillebalme.dev/#person" },
      },
      {
        "@type": "ProfilePage",
        url,
        inLanguage: lang,
        mainEntity: { "@id": "https://achillebalme.dev/#person" },
        isPartOf: { "@id": "https://achillebalme.dev/#website" },
      },
    ],
  };
}
