// ─────────────────────────────────────────────────────────────
//  TOUT LE CONTENU PERSONNEL EST ICI. Modifie ce fichier pour
//  transformer ce Mac en TON Mac : nom, textes, projets, etc.
//  Les couvertures sont des dégradés ; remplace `cover` par une
//  URL d'image ("/projets/mon-projet.webp") quand tu en as.
// ─────────────────────────────────────────────────────────────

import { projects as sharedProjects, type Project as SharedProject } from '../../content/projects'

export type Category = 'Photo' | 'Vidéo & motion' | 'Web' | 'Design'

export interface Project {
  id: string
  title: string
  subtitle: string
  category: Category
  year: number
  best?: boolean // apparaît dans « Meilleurs projets »
  perso?: boolean // apparaît dans « Perso » au lieu de « Projets »
  gradient: string // couverture de secours
  cover?: string // URL d'image (prioritaire sur le dégradé)
  context: string
  stats: { value: string; label: string }[]
  tools: string[]
  behindTheScenes: { name: string; ext: string }[] // les « coulisses » dans le Finder
  url?: string
  devUrl?: string
  role: string
  work: string[]
  result: string[]
  images: { src: string; alt: string; device: 'desktop' | 'mobile' }[]
  internal?: boolean
}

function toMacProject(p: SharedProject): Project {
  const desktop = p.images?.find((i) => i.device === 'desktop')
  return {
    id: p.id,
    title: p.title.fr.toUpperCase(),
    subtitle: `${p.kind.fr} · ${p.status.fr}`,
    category: p.mac.category,
    year: Number(p.year),
    best: p.mac.best,
    gradient: p.mac.gradient,
    cover: desktop?.src,
    context: p.context.fr,
    stats: [
      { value: p.status.fr, label: 'statut' },
      { value: p.stack[0] ?? '—', label: 'techno principale' },
      { value: p.year, label: 'année' },
    ],
    tools: p.stack,
    behindTheScenes: p.mac.behindTheScenes ?? [],
    url: p.url,
    devUrl: p.devUrl,
    role: p.role.fr,
    work: p.work.fr,
    result: p.result.fr,
    images: (p.images ?? []).map((i) => ({ src: i.src, alt: i.alt.fr, device: i.device })),
    internal: p.internal,
  }
}

export const content = {
  // ── IDENTITÉ : ces valeurs alimentent tout le site (connexion, Lisez-moi, À propos, Mail, menus, CV…) ──
  name: 'Achille Balme',
  firstName: 'Achille',
  initials: 'AB',
  avatar: '', // URL d'une image ronde (sinon les initiales)
  tagline: 'Informaticien CFC · Développement d\'applications · Vevey',
  bio: 'Informaticien CFC, développeur de formation, avec cinq ans d\'expérience chez Jaeger-LeCoultre entre développement d\'applications internes et support aux utilisateurs.',
  goal: 'Disponible dès le 1er janvier 2027 : je cherche une place dans une équipe IT de la région Vevey–Lausanne.',
  email: 'achille.balme@gmail.com',
  phone: '078 916 15 06', // affiché uniquement dans la fenêtre CV ; mets '' pour le masquer
  linkedin: 'https://www.linkedin.com/in/achille-balme',
  github: 'https://github.com/im4R3S',
  domain: 'achillebalme.dev', // affiché dans la barre d'adresse de Safari
  location: { city: 'Vevey', lat: 46.4628, lon: 6.8431 }, // pour la météo
  cvUrl: '/Achille%20Balme%20CV.pdf', // fichier dans le dossier public/
  // Icônes du Dock : remplace les fichiers de src/assets/icons/ (finder, apps, safari, photos, notes, mail, terminal, trash .webp)

  about: [
    ['Puce', 'Développement d\'applications'],
    ['Mémoire', '5 ans d\'expérience'],
    ['Lieu', 'Vevey, CH'],
    ['Outils', 'Java, SQL, JavaScript, React, Git'],
    ['Système', 'Portfolio OS 1.0'],
  ] as [string, string][],

  featuredId: 'bo-et-retro',

  // Projects come from the shared file ../../content/projects.ts (same source as the main site).
  projects: sharedProjects.filter((p) => p.id !== 'mon-mac').map(toMacProject),

  cv: {
    summary: 'Informaticien CFC, développeur de formation, avec cinq ans d\'expérience chez Jaeger-LeCoultre entre développement d\'applications internes et support aux utilisateurs (ServiceNow, comptes et droits d\'accès, parc informatique). Autonome et orienté solution.',
    facts: ['Vevey, Suisse · Nationalité suisse', 'Permis de conduire cat. B', 'Disponible dès le 1er janvier 2027'],
    experience: [
      { when: '2026', what: 'Service militaire · 10 mois effectués', where: 'Armée suisse', points: ['École de recrues, école de sous-officiers et paiement de galon', 'Leadership, organisation et gestion du stress'] },
      { when: '2024 – 2025', what: 'Cofondateur', where: 'WebCustom SNC', points: ['Lancement d\'une agence de marketing digital à deux associés'] },
      { when: '2020 – 2025', what: 'Apprenti informaticien', where: 'Jaeger-LeCoultre', points: ['Développement et maintenance d\'applications internes et d\'intranets (Java, SQL, HTML, CSS, JavaScript)', 'Support aux utilisateurs via ServiceNow, comptes et droits d\'accès, parc informatique'] },
    ],
    education: [
      { when: '2020 – 2025', what: 'CFC Informaticien – Développement d\'applications', where: 'EPSIC, Lausanne' },
      { when: '2018 – 2020', what: 'Certificat de fin d\'études obligatoires', where: 'Collège de l\'Élysée, Lausanne' },
    ],
    skills: ['Java', 'SQL', 'JavaScript', 'HTML / CSS', 'React', 'Git / GitHub', 'ServiceNow', 'Windows', 'macOS', 'Linux', 'Bash (notions)', 'PowerShell (notions)', 'Gestion de parc', 'Résolution d\'incidents'],
    languages: ['Français · langue maternelle', 'Anglais · B2', 'Allemand · niveau scolaire'],
    interests: ['Automobile et ingénierie mécanique', 'Natation (Traversée du Léman 2025)', 'Fitness et boxe anglaise'],
  },

  notes: [
    { id: 'n1', title: 'Bienvenue', body: 'Ces notes sont modifiables : tout est enregistré dans ton navigateur.\n\nTu peux en ajouter, en renommer ou en supprimer.' },
    { id: 'a-propos', title: 'À propos de moi', body: 'Informaticien CFC, développeur de formation. Cinq ans chez Jaeger-LeCoultre entre développement d\'applications internes et support aux utilisateurs.\n\nDisponible dès le 1er janvier 2027, région Vevey–Lausanne.' },
    { id: 'parcours', title: 'Parcours', body: '2026 · Service militaire (10 mois effectués) : école de recrues, école de sous-officiers, paiement de galon.\n2024–2025 · Cofondateur de WebCustom SNC.\n2020–2025 · Apprenti informaticien (CFC) chez Jaeger-LeCoultre, en développement d\'applications.\n2018–2020 · Scolarité obligatoire à Lausanne.' },
    { id: 'competences', title: 'Compétences', body: 'Développement : Java, SQL, JavaScript, HTML / CSS, React.\nSupport : ServiceNow, comptes et droits d\'accès, gestion de parc, résolution d\'incidents.\nSystèmes : Windows, macOS, Linux, notions de Bash et PowerShell.\nLangues : français (langue maternelle), anglais B2, allemand scolaire.' },
    { id: 'outils', title: 'Outils', body: 'Git et GitHub, Vercel, ServiceNow.\nReact, Vite, Next.js, Tailwind CSS, TypeScript.\nShopify pour le e-commerce.' },
  ],
}

const ALL_CATEGORIES: Category[] = ['Photo', 'Vidéo & motion', 'Web', 'Design']
export const categories: Category[] = ALL_CATEGORIES.filter((c) => content.projects.some((p) => p.category === c))
export const bestProjects = () => content.projects.filter((p) => p.best)
export const allProjects = () => content.projects.filter((p) => !p.perso)
export const persoProjects = () => content.projects.filter((p) => p.perso)
export const projectById = (id?: string) => content.projects.find((p) => p.id === id)
