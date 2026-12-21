// ─────────────────────────────────────────────────────────────
//  Single source of truth for projects.
//  Read by the Next.js site (app/, components/) AND by the Mac
//  version (mac/src/content.ts). Edit projects here only.
//  Keep this file dependency-free: plain data, no imports.
// ─────────────────────────────────────────────────────────────

export type Lang = "fr" | "en";
type T = Record<Lang, string>;
type TL = Record<Lang, string[]>;

export interface ProjectImage {
  src: string; // served from /public
  alt: T;
  device: "desktop" | "mobile";
}

export interface Project {
  id: string;
  title: T;
  year: string;
  kind: T; // short type, e.g. "E-commerce"
  status: T; // "En cours", "En ligne"...
  summary: T; // one or two sentences for lists
  context: T; // the situation and the problem
  role: T; // what I did, in one sentence
  work: TL; // what was built
  result: TL; // outcome, only facts
  stack: string[];
  url?: string; // final, official address
  urlLabel?: T;
  devUrl?: string; // working / development version, while the project is in progress
  devLabel?: T;
  shotUrl?: string; // page screenshotted by scripts/screenshots.mjs (the most up-to-date version)
  images?: ProjectImage[];
  internal?: boolean; // confidential work, no screenshots
  featured?: boolean;
  /** Mac version only */
  mac: { category: "Web" | "Design"; gradient: string; best?: boolean; behindTheScenes?: { name: string; ext: string }[] };
}

export const projects: Project[] = [
  {
    id: "jaeger-lecoultre",
    title: { fr: "Gestion mondiale des points de vente", en: "Global point-of-sale management" },
    year: "2025",
    kind: { fr: "Application interne · TPI", en: "Internal application · final project" },
    status: { fr: "Livré", en: "Delivered" },
    summary: {
      fr: "Automatisation des ouvertures et fermetures des boutiques Jaeger-LeCoultre dans le monde, à l’heure locale de chacune, et refonte de l’intranet qui les gère.",
      en: "Automated openings and closings of Jaeger-LeCoultre boutiques worldwide, at each one’s local time, and a redesign of the intranet that manages them.",
    },
    context: {
      fr: "L’intranet PointsOfSale gère les points de vente de la marque dans le monde entier. Les ouvertures et fermetures de boutiques s’y faisaient à la main, avec un risque d’oubli et une vraie charge administrative, et son interface datait des années 2004–2010.",
      en: "The PointsOfSale intranet manages the brand’s points of sale worldwide. Boutique openings and closings were handled by hand, with a risk of oversight and real admin work, and its interface dated from 2004–2010.",
    },
    role: {
      fr: "Travail pratique individuel (TPI) de fin d’apprentissage, 90 heures : analyse, maquettes, développement, tests et documentation.",
      en: "Individual final apprenticeship project (TPI), 90 hours: analysis, mock-ups, development, testing and documentation.",
    },
    work: {
      fr: [
        "Tâche planifiée en Java (Quartz) qui active ou désactive chaque boutique à 6 h ou 20 h, heure locale, selon son fuseau horaire",
        "Envoi conditionnel des données XML aux systèmes connectés, dont le site de la marque",
        "Tâche rejouable sans doublon, même après un redémarrage du serveur, avec un journal de chaque action",
        "Refonte des pages JSP (wireframes Figma, puis HTML/CSS) sans toucher à la logique Java ni aux requêtes SQL existantes",
        "Validations dans le navigateur : champs obligatoires, fermeture avant ouverture bloquée, erreurs en français et en anglais",
        "Correction de la conversion des dates entre les champs HTML5 et le format de l’AS400",
      ],
      en: [
        "Scheduled Java job (Quartz) that opens or closes each boutique at 6 am or 8 pm local time, based on its time zone",
        "Conditional sending of XML data to connected systems, including the brand’s website",
        "Job that can be replayed without duplicates, even after a server restart, with a log of every action",
        "Redesign of the JSP pages (Figma wireframes, then HTML/CSS) without touching the existing Java logic or SQL queries",
        "In-browser validation: required fields, closing before opening blocked, errors in French and English",
        "Fixed date conversion between HTML5 fields and the AS400 format",
      ],
    },
    result: {
      fr: [
        "Plus d’ouverture ni de fermeture à saisir à la main : le système s’en charge, au bon moment, dans chaque fuseau horaire",
        "Une interface modernisée, plus lisible et conforme aux codes de la Manufacture",
        "Moins d’incohérences grâce aux contrôles de dates",
        "Un code documenté, pensé pour qu’un autre développeur puisse le reprendre",
      ],
      en: [
        "No more openings or closings to enter by hand: the system handles them, at the right time, in every time zone",
        "A modernised interface, clearer and in line with the Manufacture’s codes",
        "Fewer inconsistencies thanks to date checks",
        "Documented code, written so another developer can take it over",
      ],
    },
    stack: ["Java", "Quartz", "JSP", "SQL", "XML", "JavaScript", "HTML / CSS", "Tomcat", "Maven", "Git", "Figma"],
    internal: true,
    featured: true,
    mac: { category: "Web", gradient: "linear-gradient(135deg,#3a4a63,#101826)" },
  },
  {
    id: "sybiz",
    title: { fr: "SyBiz", en: "SyBiz" },
    year: "2026",
    kind: { fr: "Site d’un cabinet de conseil", en: "Consulting firm website" },
    status: { fr: "En cours", en: "In progress" },
    summary: {
      fr: "Nouveau site pour SyBiz, cabinet genevois de conseil et d’ingénierie : certification ISO, gestion des risques et résilience des infrastructures critiques, en trois langues.",
      en: "New website for SyBiz, a Geneva consulting and engineering firm: ISO certification, risk management and critical infrastructure resilience, in three languages.",
    },
    context: {
      fr: "SyBiz accompagne des organisations exigeantes, de la navigation aérienne aux dispositifs médicaux, sur deux métiers : la certification ISO et la résilience des infrastructures critiques. Le site devait rendre ces deux expertises lisibles et montrer trente ans de terrain à des directions qualité et techniques.",
      en: "SyBiz supports demanding organisations, from air navigation to medical devices, in two fields: ISO certification and critical infrastructure resilience. The site had to make both areas of expertise clear and show thirty years of field experience to quality and technical directors.",
    },
    role: {
      fr: "Conception, rédaction de la structure et développement du site, en français, anglais et allemand.",
      en: "Design, page structure and development of the site, in French, English and German.",
    },
    work: {
      fr: [
        "Architecture en deux pôles, Consulting et Engineering, avec une page par norme ISO (9001, 13485, 22301, 27001)",
        "Pages secteurs, références par domaine, publications et parcours du fondateur",
        "Site trilingue français, anglais et allemand",
        "Direction artistique sobre, pensée pour des décideurs, et parcours vers le diagnostic et le contact",
      ],
      en: [
        "Two-pillar structure, Consulting and Engineering, with one page per ISO standard (9001, 13485, 22301, 27001)",
        "Sector pages, references by field, publications and the founder’s background",
        "Trilingual site: French, English and German",
        "Restrained art direction designed for decision-makers, with paths to the diagnostic and contact",
      ],
    },
    result: {
      fr: ["Version de travail en ligne, avant de remplacer le site actuel de sybiz.ch"],
      en: ["Working version live, before it replaces the current sybiz.ch site"],
    },
    stack: ["Next.js", "React", "TypeScript", "Vercel"],
    url: "https://sybiz.ch/",
    urlLabel: { fr: "Voir le site", en: "Visit the site" },
    devUrl: "https://sybiz-dev.vercel.app/",
    devLabel: { fr: "Version de travail", en: "Working version" },
    shotUrl: "https://sybiz-dev.vercel.app/",
    images: [
      { src: "/projets/sybiz-desktop.webp", device: "desktop", alt: { fr: "Page d’accueil du nouveau site SyBiz sur ordinateur", en: "New SyBiz home page on desktop" } },
      { src: "/projets/sybiz-mobile.webp", device: "mobile", alt: { fr: "Page d’accueil du nouveau site SyBiz sur mobile", en: "New SyBiz home page on mobile" } },
    ],
    mac: { category: "Web", gradient: "linear-gradient(135deg,#2b3a55,#0d1424)", best: true },
  },
  {
    id: "dajuma",
    title: { fr: "Puri Dajuma", en: "Puri Dajuma" },
    year: "2026",
    kind: { fr: "Site d’hôtels à Bali", en: "Hotel website, Bali" },
    status: { fr: "En cours", en: "In progress" },
    summary: {
      fr: "Site pour Puri Dajuma, deux hôtels de l’ouest de Bali : les deux adresses, un séjour combiné, l’histoire du lieu, des guides et la réservation, en cinq langues.",
      en: "Website for Puri Dajuma, two hotels in West Bali: both properties, a combined stay, the story of the place, guides and booking, in five languages.",
    },
    context: {
      fr: "Puri Dajuma compte deux adresses : un éco-resort en bord de mer à Pekutatan et un éco-lodge dans les rizières de Pupuan Sawah. Le site devait présenter les deux, donner envie de les combiner et mener vers la réservation, pour une clientèle internationale.",
      en: "Puri Dajuma has two properties: a beachfront eco-resort in Pekutatan and an eco-lodge in the Pupuan Sawah rice fields. The site had to present both, make guests want to combine them and lead to booking, for an international audience.",
    },
    role: {
      fr: "Conception et développement du site, contenu structuré en cinq langues.",
      en: "Design and development of the site, content structured in five languages.",
    },
    work: {
      fr: [
        "Routage par langue et par page (cinq langues)",
        "Pages hôtels, séjour combiné, histoire du lieu, journal, guides et plans d’accès",
        "Liens vers la réservation de chaque hôtel et contact WhatsApp",
        "Assistant « Ask Dajuma » pour les questions des voyageurs",
      ],
      en: [
        "Routing by language and page (five languages)",
        "Hotel pages, combined stay, story, journal, guides and maps",
        "Links to each hotel’s booking engine and WhatsApp contact",
        "“Ask Dajuma” assistant for travellers’ questions",
      ],
    },
    result: {
      fr: ["Version de travail en ligne, avant la mise en production sur dajuma.com"],
      en: ["Working version live, ahead of the release on dajuma.com"],
    },
    stack: ["Next.js", "React", "TypeScript", "Vercel"],
    url: "https://dajuma.com/",
    urlLabel: { fr: "Voir le site", en: "Visit the site" },
    devUrl: "https://dajuma-dev.vercel.app/",
    shotUrl: "https://dajuma-dev.vercel.app/fr/home/",
    devLabel: { fr: "Version de travail", en: "Working version" },
    images: [
      { src: "/projets/dajuma-desktop.webp", device: "desktop", alt: { fr: "Page d’accueil de Puri Dajuma sur ordinateur, avec les deux hôtels", en: "Puri Dajuma home page on desktop, showing both hotels" } },
      { src: "/projets/dajuma-mobile.webp", device: "mobile", alt: { fr: "Page d’accueil de Puri Dajuma sur mobile", en: "Puri Dajuma home page on mobile" } },
    ],
    mac: { category: "Web", gradient: "linear-gradient(135deg,#2d8a73,#0f3d3a)", best: true },
  },
  {
    id: "pms-hotelier",
    title: { fr: "PMS Hotelier", en: "PMS Hotelier" },
    year: "2026",
    kind: { fr: "Site d’un éditeur de logiciel", en: "Software vendor website" },
    status: { fr: "En cours", en: "In progress" },
    summary: {
      fr: "Nouveau site pour PMS Hôtelier, éditeur d’un logiciel de gestion hôtelière : refonte complète de pmshotelier.com, centrée sur ce qui distingue le produit.",
      en: "New website for PMS Hôtelier, a hotel management software vendor: a full rebuild of pmshotelier.com, focused on what sets the product apart.",
    },
    context: {
      fr: "PMS Hôtelier édite un logiciel qui gère les réservations, les tarifs et la facturation d’hôtels indépendants. L’ancien site ne mettait pas en avant ses vrais arguments : plusieurs points de vente reliés à la note de la chambre et le yield management inclus.",
      en: "PMS Hôtelier makes software that handles bookings, rates and billing for independent hotels. The old site did not highlight its real strengths: several points of sale linked to the room bill, and yield management included.",
    },
    role: {
      fr: "Mission de refonte : design et développement du nouveau site, en reprenant tout le contenu de l’ancien.",
      en: "Rebuild assignment: design and development of the new site, carrying over all the old site’s content.",
    },
    work: {
      fr: [
        "Nouvelle page d’accueil qui présente le logiciel, ses neuf points forts et un aperçu de l’application",
        "Pages fonctionnalités, tarifs, ressources et contact",
        "Site bilingue, recherche intégrée, accès à la démo",
        "Version de développement déployée pour recueillir les retours",
      ],
      en: [
        "New home page presenting the software, its nine key strengths and a preview of the app",
        "Features, pricing, resources and contact pages",
        "Bilingual site, built-in search, demo access",
        "Development version deployed to gather feedback",
      ],
    },
    result: {
      fr: ["Version de développement en ligne, avant de remplacer le site actuel de pmshotelier.com"],
      en: ["Development version live, before it replaces the current pmshotelier.com site"],
    },
    stack: ["Vite", "JavaScript", "HTML / CSS", "Vercel"],
    url: "https://pmshotelier.com/",
    urlLabel: { fr: "Voir le site", en: "Visit the site" },
    devUrl: "https://pmshotelier-dev.vercel.app/",
    shotUrl: "https://pmshotelier-dev.vercel.app/",
    devLabel: { fr: "Version de développement", en: "Development version" },
    images: [
      { src: "/projets/pms-hotelier-desktop.webp", device: "desktop", alt: { fr: "Page d’accueil du nouveau site PMS Hotelier sur ordinateur", en: "New PMS Hotelier home page on desktop" } },
      { src: "/projets/pms-hotelier-mobile.webp", device: "mobile", alt: { fr: "Page d’accueil du nouveau site PMS Hotelier sur mobile", en: "New PMS Hotelier home page on mobile" } },
    ],
    mac: { category: "Web", gradient: "linear-gradient(135deg,#4b45c6,#17144a)", best: true },
  },
  {
    id: "mon-mac",
    title: { fr: "Mon Mac", en: "Mon Mac" },
    year: "2026",
    kind: { fr: "Portfolio interactif", en: "Interactive portfolio" },
    status: { fr: "Terminé", en: "Completed" },
    summary: {
      fr: "Un bureau macOS complet dans le navigateur : fenêtres, Dock, Finder, Safari, Spotlight qui répond aux questions. Version iPhone sur mobile.",
      en: "A full macOS desktop in the browser: windows, Dock, Finder, Safari, a Spotlight that answers questions. iPhone version on mobile.",
    },
    context: {
      fr: "Un CV se parcourt en trente secondes. Je voulais une deuxième porte d’entrée, plus ludique, qui montre en même temps ce que je sais construire côté interface.",
      en: "A résumé is read in thirty seconds. I wanted a second, more playful way in, one that also shows what I can build on the front end.",
    },
    role: {
      fr: "Projet personnel : conception et développement.",
      en: "Personal project: design and development.",
    },
    work: {
      fr: [
        "Gestionnaire de fenêtres : déplacement, redimensionnement, Mission Control",
        "Applications : Finder, Safari à onglets, Notes, Terminal, Météo, Réglages",
        "Spotlight et assistant qui répondent aux questions sur mon parcours",
        "Interface iPhone dédiée sur mobile, modes clair et sombre",
      ],
      en: [
        "Window manager: move, resize, Mission Control",
        "Apps: Finder, tabbed Safari, Notes, Terminal, Weather, Settings",
        "Spotlight and assistant that answer questions about my background",
        "Dedicated iPhone interface on mobile, light and dark modes",
      ],
    },
    result: {
      fr: ["En ligne sous /mac, alimenté par le même contenu que ce site"],
      en: ["Live at /mac, fed by the same content as this site"],
    },
    stack: ["React", "TypeScript", "Vite", "Zustand", "Motion", "Tailwind CSS"],
    url: "/mac/",
    urlLabel: { fr: "Entrer dans le Mac", en: "Enter the Mac" },
    mac: { category: "Design", gradient: "linear-gradient(135deg,#3b5bdb,#12204f)", best: false },
  },
];

export const projectById = (id: string) => projects.find((p) => p.id === id);
