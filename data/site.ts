export type Lang = "fr" | "en";
type L<T> = Record<Lang, T>;

export const person = {
  name: "Achille Balme",
  email: "achille.balme@gmail.com",
  github: "https://github.com/achilleblm",
  linkedin: "https://www.linkedin.com/in/achille-balme/",
  cv: "/Achille%20Balme%20CV.pdf",
  city: "Vevey",
  tz: "Europe/Zurich",
  coords: "46.46° N · 6.84° E",
  site: "achillebalme.dev",
};

export const t = {
  nav: {
    fr: [["profil", "Profil"], ["projets", "Projets"], ["parcours", "Parcours"], ["competences", "Compétences"], ["contact", "Contact"]],
    en: [["profil", "Profile"], ["projets", "Projects"], ["parcours", "Experience"], ["competences", "Skills"], ["contact", "Contact"]],
  } as L<string[][]>,
  macNav: { fr: "Version Mac", en: "Mac version" } as L<string>,
  hero: {
    role: { fr: "Développeur full stack", en: "Full stack developer" } as L<string>,
    line: {
      fr: "Informaticien CFC, formé chez Jaeger-LeCoultre. Applications et sites web, de l’interface au serveur.",
      en: "Swiss-certified developer, trained at Jaeger-LeCoultre. Applications and websites, from interface to server.",
    } as L<string>,
    ctaMac: { fr: "Ouvrir mon Mac", en: "Open my Mac" } as L<string>,
    ctaContact: { fr: "Me contacter", en: "Get in touch" } as L<string>,
    ctaCv: { fr: "Télécharger le CV", en: "Download CV" } as L<string>,
    local: { fr: "Heure à Vevey", en: "Time in Vevey" } as L<string>,
    scroll: { fr: "Défiler", en: "Scroll" } as L<string>,
  },
  stats: [
    { v: 5, s: "", l: { fr: "ans chez Jaeger-LeCoultre", en: "years at Jaeger-LeCoultre" } },
    { v: 10, s: "", l: { fr: "mois de service militaire, galon payé", en: "months of military service, NCO rank" } },
    { v: "CFC", s: "", l: { fr: "obtenu en 2025 à l’EPSIC, Lausanne", en: "Swiss federal diploma, EPSIC Lausanne, 2025" } },
    { v: 4, s: "", l: { fr: "projets web en cours ou livrés", en: "web projects shipped or in progress" } },
  ] as { v: number | string; s: string; l: L<string> }[],
  profile: {
    kicker: { fr: "Profil", en: "Profile" } as L<string>,
    heading: { fr: "Profil", en: "Profile" } as L<string>,
    title: {
      fr: "Un développeur de terrain, à l’aise du code à la hotline.",
      en: "A hands-on developer, comfortable from code to help desk.",
    } as L<string>,
    p: {
      fr: [
        "J’ai appris le métier dans une manufacture horlogère : des applications internes (Java, SQL, intranets), des données qui doivent être justes, et des utilisateurs qui ne pardonnent pas une interface bancale.",
        "Je passe naturellement du backend au support : tickets ServiceNow, comptes et droits d’accès, parc informatique. Ça m’a appris à écouter avant de coder, et à livrer ce qui sert vraiment.",
        "En parallèle, je construis mes propres projets web avec une stack moderne (React, Next.js, TypeScript). Ce site en est un exemple, et son petit frère se trouve en version Mac.",
      ],
      en: [
        "I learned the trade at a watchmaking manufacture: internal applications (Java, SQL, intranets), data that has to be right, and users who do not forgive a clumsy interface.",
        "I move naturally between backend work and support: ServiceNow tickets, accounts and access rights, IT equipment. It taught me to listen before coding and to ship what is actually useful.",
        "On the side I build my own web projects with a modern stack (React, Next.js, TypeScript). This site is one of them, and its little brother lives in the Mac version.",
      ],
    } as L<string[]>,
  },
  path: {
    kicker: { fr: "Parcours", en: "Experience" } as L<string>,
    title: { fr: "Cinq ans de métier, un CFC et quelques détours utiles.", en: "Five years on the job, a CFC and a few useful detours." } as L<string>,
    items: [
      {
        when: "2026",
        what: { fr: "Service militaire", en: "Military service" },
        where: { fr: "Armée suisse", en: "Swiss Armed Forces" },
        pts: {
          fr: ["10 mois effectués : école de recrues, école de sous-officiers, paiement du galon", "Leadership, organisation, gestion du stress"] ,
          en: ["10 months completed: recruit school, NCO school, rank earned in the field", "Leadership, organisation, stress management"],
        },
      },
      {
        when: "2024 — 2025",
        what: { fr: "Cofondateur", en: "Co-founder" },
        where: { fr: "WebCustom SNC", en: "WebCustom SNC" },
        pts: {
          fr: ["Lancement d’une agence de marketing digital à deux associés", "Clients, devis, planning, réalisation. Clôturée en octobre 2025, une première vraie leçon d’entrepreneur."],
          en: ["Launched a digital marketing agency with a partner", "Clients, quotes, planning, delivery. Closed in October 2025, a first real lesson in running a business."],
        },
      },
      {
        when: "2020 — 2025",
        what: { fr: "Apprenti informaticien", en: "IT apprentice" },
        where: { fr: "Jaeger-LeCoultre", en: "Jaeger-LeCoultre" },
        pts: {
          fr: [
            "Développement et maintenance d’applications internes et d’intranets (Java, SQL, HTML, CSS, JavaScript)",
            "Évolution d’outils métiers, versionnage avec Git",
            "Support aux utilisateurs via ServiceNow, comptes et droits d’accès, parc informatique",
          ],
          en: [
            "Development and maintenance of internal applications and intranets (Java, SQL, HTML, CSS, JavaScript)",
            "Evolution of business tools, version control with Git",
            "User support through ServiceNow, accounts and access rights, IT equipment",
          ],
        },
      },
      {
        when: "2020 — 2025",
        what: { fr: "CFC Informaticien, développement d’applications", en: "Federal VET diploma (CFC), application development" },
        where: { fr: "EPSIC, Lausanne", en: "EPSIC, Lausanne" },
        pts: { fr: ["Formation duale, certificat fédéral obtenu en 2025"], en: ["Dual-track apprenticeship, federal certificate earned in 2025"] },
      },
    ],
  },
  projects: {
    title: { fr: "Projets", en: "Projects" } as L<string>,
    featuredTitle: { fr: "Ce que j’ai construit, et ce que je construis.", en: "What I have built, and what I am building." } as L<string>,
    lead: {
      fr: "Une application métier livrée chez Jaeger-LeCoultre, et des sites que je conçois et développe pour de vrais clients.",
      en: "A business application delivered at Jaeger-LeCoultre, and websites I design and build for real clients.",
    } as L<string>,
    caseStudy: { fr: "Lire l’étude de cas", en: "Read the case study" } as L<string>,
    internalNote: { fr: "Application interne : pas de captures publiques, par confidentialité.", en: "Internal application: no public screenshots, for confidentiality." } as L<string>,
    context: { fr: "Contexte", en: "Context" } as L<string>,
    role: { fr: "Mon rôle", en: "My role" } as L<string>,
    work: { fr: "Ce que j’ai fait", en: "What I did" } as L<string>,
    result: { fr: "Résultat", en: "Outcome" } as L<string>,
    stack: { fr: "Technologies", en: "Technologies" } as L<string>,
    status: { fr: "Statut", en: "Status" } as L<string>,
    year: { fr: "Année", en: "Year" } as L<string>,
    currentSite: { fr: "Site actuel", en: "Current site" } as L<string>,
    back: { fr: "← Tous les projets", en: "← All projects" } as L<string>,
    next: { fr: "Projet suivant", en: "Next project" } as L<string>,
    flow: {
      fr: ["Dates et fuseau horaire saisis dans l’intranet", "Tâche planifiée, à 6 h et 20 h heure locale", "Statut de la boutique mis à jour en base", "Données XML envoyées aux systèmes connectés", "Boutique visible ou retirée du site de la marque"],
      en: ["Dates and time zone entered in the intranet", "Scheduled job, at 6 am and 8 pm local time", "Boutique status updated in the database", "XML data sent to connected systems", "Boutique shown on or removed from the brand’s website"],
    } as L<string[]>,
    flowCaption: { fr: "Schéma simplifié du fonctionnement, sans détail confidentiel.", en: "Simplified diagram of how it works, without confidential details." } as L<string>,
  },
  skills: {
    kicker: { fr: "Compétences", en: "Skills" } as L<string>,
    title: { fr: "La boîte à outils.", en: "The toolbox." } as L<string>,
    groups: [
      { h: { fr: "Développement", en: "Development" }, items: ["Java", "SQL", "JavaScript", "TypeScript", "HTML / CSS", "React", "Next.js", "Git / GitHub"] },
      { h: { fr: "Systèmes", en: "Systems" }, items: ["Windows", "macOS", "Linux", "Bash (notions)", "PowerShell (notions)"] },
      { h: { fr: "Support et outils", en: "Support and tooling" }, items: ["ServiceNow", { fr: "Résolution d’incidents", en: "Incident resolution" }, { fr: "Gestion de parc", en: "Equipment management" }, { fr: "Diagnostic matériel et logiciel", en: "Hardware and software diagnostics" }, "Vercel", "Shopify", { fr: "Outils IA (Claude, ChatGPT)", en: "AI tools (Claude, ChatGPT)" }] },
    ] as { h: L<string>; items: (string | L<string>)[] }[],
    langs: {
      h: { fr: "Langues", en: "Languages" } as L<string>,
      items: [
        { n: { fr: "Français", en: "French" }, l: { fr: "langue maternelle", en: "native" } },
        { n: { fr: "Anglais", en: "English" }, l: { fr: "B2, usage professionnel", en: "B2, professional use" } },
        { n: { fr: "Allemand", en: "German" }, l: { fr: "niveau scolaire", en: "school level" } },
      ],
    },
    life: {
      h: { fr: "Hors écran", en: "Off screen" } as L<string>,
      items: {
        fr: ["Natation : Traversée du Léman 2025, Championnats suisses 2018", "Automobile et ingénierie mécanique", "Fitness et boxe anglaise"],
        en: ["Swimming: Lake Geneva crossing 2025, Swiss Championships 2018", "Cars and mechanical engineering", "Fitness and boxing"],
      } as L<string[]>,
    },
  },
  mac: {
    kicker: { fr: "Version Mac", en: "Mac version" } as L<string>,
    title: { fr: "Et si mon CV était un Mac ?", en: "What if my résumé were a Mac?" } as L<string>,
    text: {
      fr: "J’ai aussi construit mon portfolio comme un vrai bureau macOS : fenêtres qu’on déplace, Dock, Finder, Safari à onglets, Spotlight qui répond à tes questions, Mission Control et même une corbeille. Même contenu, autre manière de l’explorer.",
      en: "I also built my portfolio as a real macOS desktop: draggable windows, a Dock, Finder, tabbed Safari, a Spotlight that answers your questions, Mission Control and even a trash can. Same content, another way to explore it.",
    } as L<string>,
    cta: { fr: "Entrer dans le Mac", en: "Enter the Mac" } as L<string>,
    hint: { fr: "Conseil : essaie ⌘ Espace, puis pose une question.", en: "Tip: try ⌘ Space, then ask a question." } as L<string>,
  },
  contact: {
    kicker: { fr: "Contact", en: "Contact" } as L<string>,
    title: { fr: "Travaillons ensemble.", en: "Let’s work together." } as L<string>,
    text: {
      fr: "Basé à Vevey, au bord du Léman. Un projet, une question, un café : écris-moi.",
      en: "Based in Vevey, on Lake Geneva. A project, a question, a coffee: write to me.",
    } as L<string>,
    projectCta: { fr: "Une question sur ce projet ? Parlons-en.", en: "A question about this project? Let’s talk." } as L<string>,
    copy: { fr: "Copier l’adresse", en: "Copy address" } as L<string>,
    copied: { fr: "Copié", en: "Copied" } as L<string>,
  },
  legal: { fr: "Confidentialité et mentions légales", en: "Privacy and legal notice" } as L<string>,
  legalHref: { fr: "/confidentialite", en: "/en/privacy" } as L<string>,
  footer: {
    fr: "Conçu à Vevey, avec Next.js, TypeScript et Tailwind.",
    en: "Designed in Vevey with Next.js, TypeScript and Tailwind.",
  } as L<string>,
};
export const pick = <T,>(v: Record<Lang, T>, l: Lang): T => v[l];
