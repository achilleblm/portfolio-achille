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
  url?: string;
  urlLabel?: T;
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
    kind: { fr: "Application interne · projet de fin d’apprentissage", en: "Internal application · final apprenticeship project" },
    status: { fr: "Livré", en: "Delivered" },
    summary: {
      fr: "Évolution de l’application interne qui gère les boutiques Jaeger-LeCoultre du monde entier : ouvertures et fermetures automatisées, traitements planifiés, intégrations XML et interface modernisée.",
      en: "Evolution of the internal application that manages Jaeger-LeCoultre boutiques worldwide: automated openings and closings, scheduled jobs, XML integrations and a modernised interface.",
    },
    context: {
      fr: "Chez Jaeger-LeCoultre, une application interne tient le référentiel des boutiques de la marque dans le monde. Ouvrir ou fermer une boutique demandait des opérations manuelles en base, et une partie de l’interface datait de plusieurs années.",
      en: "At Jaeger-LeCoultre, an internal application holds the reference data for the brand’s boutiques worldwide. Opening or closing a boutique required manual database operations, and part of the interface was several years old.",
    },
    role: {
      fr: "Projet de fin d’apprentissage (TPI) : analyse, développement et mise en production.",
      en: "Final apprenticeship project: analysis, development and release.",
    },
    work: {
      fr: [
        "Automatisation des ouvertures et fermetures de boutiques",
        "Traitements planifiés pour les mises à jour en base",
        "Intégrations XML",
        "Refonte d’une interface héritée en JSP",
      ],
      en: [
        "Automated boutique openings and closings",
        "Scheduled jobs for database updates",
        "XML integrations",
        "Rebuild of a legacy JSP interface",
      ],
    },
    result: {
      fr: ["Moins d’opérations administratives manuelles", "Traitements plus fiables, car planifiés et reproductibles", "Une interface plus claire pour les utilisateurs internes"],
      en: ["Fewer manual administrative operations", "More reliable processing, scheduled and repeatable", "A clearer interface for internal users"],
    },
    stack: ["Java", "JSP", "SQL", "XML", "Maven", "Git"],
    internal: true,
    featured: true,
    mac: { category: "Web", gradient: "linear-gradient(135deg,#3a4a63,#101826)" },
  },
  {
    id: "bo-et-retro",
    title: { fr: "Bô & Rétro", en: "Bô & Rétro" },
    year: "2026",
    kind: { fr: "Site e-commerce", en: "E-commerce website" },
    status: { fr: "En cours", en: "In progress" },
    summary: {
      fr: "Site e-commerce pour une brocante vintage de Vevey : direction artistique chaleureuse, pensé d’abord pour le mobile, boutique branchée sur Shopify.",
      en: "E-commerce website for a vintage brocante in Vevey: warm art direction, mobile first, shop powered by Shopify.",
    },
    context: {
      fr: "Une brocante familiale qui vendait jusque-là sur Instagram et Etsy, et qui ouvre une boutique physique à Vevey. Il lui fallait un site à son image, où l’on peut aussi acheter.",
      en: "A family-run brocante that sold on Instagram and Etsy until now, and is opening a physical shop in Vevey. It needed a website that looks like it, where people can also buy.",
    },
    role: {
      fr: "Conception, direction artistique et développement de A à Z.",
      en: "Design, art direction and development, end to end.",
    },
    work: {
      fr: [
        "Direction artistique : tons neutres, typographie serif, mise en scène des pièces",
        "Pages pensées d’abord pour le mobile",
        "Catalogue, panier et paiement via Shopify, sans quitter le site jusqu’au paiement",
        "Déploiement continu sur Vercel depuis GitHub",
      ],
      en: [
        "Art direction: neutral tones, serif typography, staged product photos",
        "Mobile-first pages",
        "Catalogue, cart and checkout through Shopify, on site until payment",
        "Continuous deployment to Vercel from GitHub",
      ],
    },
    result: {
      fr: ["Version en ligne, en cours de finition avant l’ouverture de la boutique"],
      en: ["Live version, being finished before the shop opens"],
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Shopify", "Vercel"],
    url: "https://bo-et-retro-v2.vercel.app/",
    urlLabel: { fr: "Voir le site", en: "Visit the site" },
    images: [
      { src: "/projets/bo-et-retro-desktop.webp", device: "desktop", alt: { fr: "Page d’accueil de Bô & Rétro sur ordinateur", en: "Bô & Rétro home page on desktop" } },
      { src: "/projets/bo-et-retro-mobile.webp", device: "mobile", alt: { fr: "Page d’accueil de Bô & Rétro sur mobile", en: "Bô & Rétro home page on mobile" } },
    ],
    mac: { category: "Web", gradient: "linear-gradient(135deg,#b08a5b,#4a3322)", best: true, behindTheScenes: [{ name: "direction-artistique", ext: "pdf" }, { name: "structure-des-pages", ext: "pdf" }] },
  },
  {
    id: "dajuma",
    title: { fr: "Puri Dajuma", en: "Puri Dajuma" },
    year: "2026",
    kind: { fr: "Site d’hôtels à Bali", en: "Hotel website, Bali" },
    status: { fr: "Version de travail en ligne", en: "Working version live" },
    summary: {
      fr: "Site pour deux hôtels familiaux de l’ouest de Bali : les deux adresses, un séjour combiné, l’histoire de la famille, des guides et la réservation, en cinq langues.",
      en: "Website for two family-run hotels in West Bali: both properties, a combined stay, the family story, guides and booking, in five languages.",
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
        "Pages hôtels, séjour combiné, histoire, journal, guides et plans d’accès",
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
      fr: ["Base en ligne, pas encore la version finale"],
      en: ["Base version live, not the final release yet"],
    },
    stack: ["Next.js", "React", "TypeScript", "Vercel"],
    url: "https://dajuma-theta.vercel.app/",
    urlLabel: { fr: "Voir la version de travail", en: "See the working version" },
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
        "Nouvelle page d’accueil autour du parcours « de la réservation au départ »",
        "Pages fonctionnalités, tarifs, ressources et contact",
        "Site bilingue, recherche intégrée, accès à la démo",
        "Version de développement déployée pour recueillir les retours",
      ],
      en: [
        "New home page built around the “from booking to checkout” journey",
        "Features, pricing, resources and contact pages",
        "Bilingual site, built-in search, demo access",
        "Development version deployed to gather feedback",
      ],
    },
    result: {
      fr: ["Version de développement en ligne, reprise du contenu en cours"],
      en: ["Development version live, content migration in progress"],
    },
    stack: ["Vite", "JavaScript", "HTML / CSS", "Vercel"],
    url: "https://pmshotelier-dev.vercel.app/",
    urlLabel: { fr: "Voir la version de développement", en: "See the development version" },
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
    status: { fr: "En ligne", en: "Live" },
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
