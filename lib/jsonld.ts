import { person } from "@/data/site";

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
        image: "https://achillebalme.dev/og-fr.png",
        jobTitle: lang === "fr" ? "Informaticien CFC, développement d’applications" : "Software developer (Swiss federal diploma, application development)",
        address: { "@type": "PostalAddress", addressLocality: "Vevey", addressRegion: "VD", addressCountry: "CH" },
        nationality: ["CH", "FR"].map((c) => ({ "@type": "Country", name: c })),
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
