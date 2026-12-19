export type Lang = "fr" | "en";
type L<T> = Record<Lang, T>;

export const person = {
  name: "Achille Balme",
  email: "achille.balme@gmail.com",
  github: "https://github.com/im4R3S",
  linkedin: "https://www.linkedin.com/in/achille-balme/",
  cv: "/CV_Achille_Balme.pdf",
  city: "Vevey",
  tz: "Europe/Zurich",
  coords: "46.46° N · 6.84° E",
  site: "achillebalme.dev",
};

export const t = {
  nav: {
    fr: [["profil", "Profil"], ["parcours", "Parcours"], ["projets", "Projets"], ["competences", "Compétences"], ["contact", "Contact"]],
    en: [["profil", "Profile"], ["parcours", "Experience"], ["projets", "Projects"], ["competences", "Skills"], ["contact", "Contact"]],
  } as L<string[][]>,
  macNav: { fr: "Version Mac", en: "Mac version" } as L<string>,
  hero: {
    role: { fr: "Informaticien CFC", en: "Software developer" } as L<string>,
    line: {
      fr: "Développement d’applications et support IT, entre Vevey et Lausanne.",
      en: "Application development and IT support, between Vevey and Lausanne.",
    } as L<string>,
    lede: {
      fr: "Cinq ans chez Jaeger-LeCoultre à construire des outils internes qui tiennent la route, puis à les rendre agréables à utiliser. J’aime le code propre, les processus qui s’automatisent et les choses bien finies.",
      en: "Five years at Jaeger-LeCoultre building internal tools that hold up, then making them pleasant to use. I like clean code, processes that run themselves and things that are well finished.",
    } as L<string>,
    avail: { fr: "Disponible dès le 1er janvier 2027", en: "Available from 1 January 2027" } as L<string>,
    ctaMac: { fr: "Ouvrir mon Mac", en: "Open my Mac" } as L<string>,
    ctaCv: { fr: "Télécharger le CV", en: "Download CV" } as L<string>,
    local: { fr: "Heure à Vevey", en: "Time in Vevey" } as L<string>,
    scroll: { fr: "Défiler", en: "Scroll" } as L<string>,
  },
  stats: [
    { v: 5, s: "", l: { fr: "ans chez Jaeger-LeCoultre", en: "years at Jaeger-LeCoultre" } },
    { v: 2025, s: "", l: { fr: "CFC obtenu à l’EPSIC", en: "CFC earned at EPSIC" } },
    { v: 10, s: "", l: { fr: "mois de service militaire, galon payé", en: "months of military service, NCO rank" } },
    { v: 1, s: "", l: { fr: "entreprise cofondée", en: "company co-founded" } },
  ] as { v: number; s: string; l: L<string> }[],
  profile: {
    kicker: { fr: "Profil", en: "Profile" } as L<string>,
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
    kicker: { fr: "Projets", en: "Projects" } as L<string>,
    title: { fr: "Ce que j’ai construit, et ce que je construis.", en: "What I have built, and what I am building." } as L<string>,
    featured: {
      tag: { fr: "À la une · Projet de fin d’apprentissage", en: "Featured · Final apprenticeship project" } as L<string>,
      title: { fr: "Gestion mondiale des points de vente", en: "Global point-of-sale management" } as L<string>,
      org: "Jaeger-LeCoultre · 2025",
      text: {
        fr: "Évolution d’une application interne qui gère les boutiques du monde entier : ouverture et fermeture automatisées, traitements planifiés, mises à jour en base, intégrations XML, et refonte d’une interface héritée.",
        en: "Evolution of an internal application that manages boutiques worldwide: automated opening and closing, scheduled processing, database updates, XML integrations and a rebuilt legacy interface.",
      } as L<string>,
      impact: {
        fr: ["Ouvertures et fermetures de boutiques automatisées", "Moins d’opérations administratives manuelles", "Fiabilité accrue grâce aux traitements planifiés", "Interface héritée modernisée"],
        en: ["Boutique opening and closing automated", "Fewer manual administrative operations", "More reliable thanks to scheduled processing", "Legacy interface modernised"],
      } as L<string[]>,
      stack: ["Java", "JSP", "SQL", "XML", "Maven", "Git"],
    },
    list: [
      {
        n: "02", title: "Bô & Rétro", meta: { fr: "E-commerce · en cours", en: "E-commerce · in progress" },
        text: { fr: "Boutique en ligne pour une brocante vintage familiale : direction artistique chaleureuse, catalogue et paiement via Shopify.", en: "Online shop for a family-run vintage store: warm art direction, catalogue and checkout powered by Shopify." },
        stack: ["Next.js", "TypeScript", "Tailwind", "Shopify"],
      },
      {
        n: "03", title: "Dajuma", meta: { fr: "Site d’hôtels à Bali · version de travail", en: "Bali hotels website · work in progress" },
        text: { fr: "Site de Puri Dajuma, deux hôtels familiaux dans l’ouest de Bali : présentation des adresses, histoire, journal, guides, réservation, disponible en cinq langues.", en: "Website for Puri Dajuma, two family-run hotels in West Bali: the properties, story, journal, guides and booking, available in five languages." },
        stack: ["Vercel"], href: "https://dajuma-theta.vercel.app/",
      },
      {
        n: "04", title: "PMS Hotelier", meta: { fr: "Logiciel hôtelier · en discussion", en: "Hotel software · under discussion" },
        text: { fr: "Un PMS pour gérer réservations, chambres et quotidien d’un hôtel. Le projet est en discussion, le cadre n’est pas encore arrêté.", en: "A property management system for reservations, rooms and day-to-day hotel operations. The project is under discussion and the scope is not set yet." },
        stack: [] as string[],
      },
      {
        n: "05", title: "Mon Mac", meta: { fr: "Portfolio interactif", en: "Interactive portfolio" },
        text: { fr: "Un macOS complet dans le navigateur : Finder, Safari, Mission Control, Spotlight qui répond aux questions. Le CV, version bureau.", en: "A full macOS in the browser: Finder, Safari, Mission Control, a Spotlight that answers questions. The résumé, desktop edition." },
        stack: ["React", "TypeScript", "Zustand", "Motion"], href: "/mac/",
      },
      {
        n: "06", title: "Sybiz", meta: { fr: "Projet web · démarrage", en: "Web project · early stage" },
        text: { fr: "Un projet qui vient de démarrer. Le cadre se précise, cette ligne sera complétée au fil de l’avancement.", en: "A project that has just started. The scope is taking shape and this entry will grow with it." },
        stack: ["Vercel"],
      },
      {
        n: "07", title: "WebCustom", meta: { fr: "Agence · 2024–2025", en: "Agency · 2024–2025" },
        text: { fr: "Agence de marketing digital cofondée avec un associé. Arrêtée en octobre 2025 sans réalisations concrètes, mais très formatrice.", en: "Digital marketing agency co-founded with a partner. Closed in October 2025 without concrete deliveries, but a great teacher." },
        stack: [] as string[],
      },
    ],
    open: { fr: "Ouvrir", en: "Open" } as L<string>,
    impactLabel: { fr: "Impact", en: "Impact" } as L<string>,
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
        { n: { fr: "Français", en: "French" }, l: { fr: "langue maternelle", en: "native" }, d: 5 },
        { n: { fr: "Anglais", en: "English" }, l: { fr: "B2, usage professionnel", en: "B2, professional use" }, d: 4 },
        { n: { fr: "Allemand", en: "German" }, l: { fr: "niveau scolaire", en: "school level" }, d: 2 },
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
      fr: "Je cherche une place dans une équipe IT de la région Vevey–Lausanne, dès janvier 2027. Un projet, une question, un café : écris-moi.",
      en: "I am looking for a place in an IT team around Vevey–Lausanne from January 2027. A project, a question, a coffee: write to me.",
    } as L<string>,
    copy: { fr: "Copier l’adresse", en: "Copy address" } as L<string>,
    copied: { fr: "Copié ✓", en: "Copied ✓" } as L<string>,
  },
  legal: { fr: "Confidentialité et mentions légales", en: "Privacy and legal notice" } as L<string>,
  legalHref: { fr: "/confidentialite", en: "/en/privacy" } as L<string>,
  footer: {
    fr: "Conçu à Vevey, avec Next.js, TypeScript et Tailwind.",
    en: "Designed in Vevey with Next.js, TypeScript and Tailwind.",
  } as L<string>,
};
export const pick = <T,>(v: Record<Lang, T>, l: Lang): T => v[l];
