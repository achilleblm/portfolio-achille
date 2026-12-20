import { content, projectById } from './content'

export interface Answer { text: string; actions: { label: string; do: 'open' | 'link' | 'copy'; app?: string; payload?: Record<string, any>; url?: string }[] }

const has = (q: string, ...w: string[]) => w.some((x) => q.includes(x))
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

/** Réponses locales (aucun serveur, aucune IA externe) à partir du contenu du portfolio. */
export function ask(raw: string): Answer | null {
  const q = norm(raw)
  if (q.trim().length < 3) return null
  const c = content
  if (has(q, 'dispo', 'embauch', 'recrut', 'cherch', 'poste', 'emploi', 'job', 'disponib')) return { text: c.goal, actions: [{ label: 'Écrire à Achille', do: 'open', app: 'mail' }, { label: 'Voir le CV', do: 'open', app: 'cv' }] }
  if (has(q, 'contact', 'mail', 'email', 'ecrire', 'joindre', 'telephone', 'appeler')) return { text: `Le plus simple : ${c.email}. Il répond vite.`, actions: [{ label: 'Écrire un mail', do: 'open', app: 'mail' }, { label: 'Copier l’adresse', do: 'copy', url: c.email }] }
  if (has(q, 'cv', 'curriculum', 'parcours', 'experience')) return { text: c.cv.summary, actions: [{ label: 'Ouvrir le CV', do: 'open', app: 'cv' }, { label: 'Lire le parcours', do: 'open', app: 'notes', payload: { noteId: 'parcours' } }] }
  if (has(q, 'competence', 'skill', 'techno', 'stack', 'langage', 'sait', 'sais', 'maitrise', 'outil')) return { text: `Compétences : ${c.cv.skills.slice(0, 9).join(', ')}…`, actions: [{ label: 'Voir les compétences', do: 'open', app: 'notes', payload: { noteId: 'competences' } }] }
  if (has(q, 'formation', 'etude', 'ecole', 'cfc', 'diplome', 'apprenti')) return { text: c.cv.education.map((e) => `${e.when} · ${e.what} (${e.where})`).join('\n'), actions: [{ label: 'Voir le CV', do: 'open', app: 'cv' }] }
  if (has(q, 'jaeger', 'jlc', 'richemont')) return { text: c.cv.experience.find((e) => e.where === 'Jaeger-LeCoultre')?.points.join(' · ') ?? c.bio, actions: [{ label: 'Voir le CV', do: 'open', app: 'cv' }] }
  if (has(q, 'bo et retro', 'bo & retro', 'retro', 'brocante')) { const p = projectById('bo-et-retro')!; return { text: p.context, actions: [{ label: 'Ouvrir le projet', do: 'open', app: 'safari', payload: { projectId: p.id } }] } }
  if (has(q, 'dajuma', 'bali', 'hotel', 'hôtel')) { const p = projectById('dajuma')!; return { text: p.context, actions: [{ label: 'Ouvrir le projet', do: 'open', app: 'safari', payload: { projectId: p.id } }] } }
  if (has(q, 'pms', 'gestion hoteliere', 'gestion hôtelière')) { const p = projectById('pms-hotelier')!; return { text: p.context, actions: [{ label: 'Ouvrir le projet', do: 'open', app: 'safari', payload: { projectId: p.id } }] } }
  if (has(q, 'webcustom', 'web custom', 'agence', 'startup', 'entreprise')) return { text: 'J\'ai cofondé WebCustom SNC, une agence de marketing digital, en 2024 avec un associé. Elle a fermé en octobre 2025 : une première expérience d\'entrepreneur, lancer une structure, démarcher, s\'organiser à deux et savoir arrêter.', actions: [{ label: 'Voir mon CV', do: 'open', app: 'cv' }] }
  if (has(q, 'projet', 'realisation', 'portfolio', 'travail', 'montre')) return { text: `${c.projects.length} projets : ${c.projects.map((p) => p.title).join(', ')}.`, actions: [{ label: 'Tous les projets', do: 'open', app: 'finder', payload: { loc: 'projects' } }] }
  if (has(q, 'github', 'code', 'repo')) return { text: 'Le code est sur GitHub.', actions: [{ label: 'Ouvrir GitHub', do: 'link', url: c.github }] }
  if (has(q, 'linkedin', 'reseau')) return { text: 'Retrouve Achille sur LinkedIn.', actions: [{ label: 'Ouvrir LinkedIn', do: 'link', url: c.linkedin }] }
  if (has(q, 'ou habite', 'habite', 'vit ', 'ville', 'lieu', 'suisse', 'vevey', 'lausanne')) return { text: `${c.location.city}, en Suisse, entre le lac et les montagnes.`, actions: [] }
  if (has(q, 'qui es', 'qui est', 'presente', 'toi', 'achille', 'a propos')) return { text: c.bio, actions: [{ label: 'À propos de moi', do: 'open', app: 'notes', payload: { noteId: 'a-propos' } }] }
  if (has(q, 'hobby', 'loisir', 'passion', 'temps libre', 'sport', 'voiture', 'auto')) return { text: c.cv.interests.join(' · '), actions: [] }
  if (has(q, 'langue', 'anglais', 'allemand')) return { text: c.cv.languages.join(' · '), actions: [] }
  if (has(q, 'une ia', 'intelligence artificielle', 'chatgpt', 'claude', 'robot', 'un bot', 'es-tu humain', 'qui t a')) return { text: 'Je suis un petit assistant local : je réponds à partir du contenu de ce portfolio, sans IA générative ni serveur. Pour le reste, le plus simple est d’écrire à Achille.', actions: [{ label: 'Écrire à Achille', do: 'open', app: 'mail' }] }
  if (has(q, 'musique', 'playlist', 'ecouter', 'chanson')) return { text: 'Le lecteur Musique joue des morceaux originaux, composés en direct par ton navigateur.', actions: [{ label: 'Ouvrir Musique', do: 'open', app: 'music' }] }
  if (has(q, 'meteo', 'il fait quel temps', 'pluie')) return { text: 'La météo de Vevey, en direct.', actions: [{ label: 'Ouvrir Météo', do: 'open', app: 'weather' }] }
  if (has(q, 'salaire', 'pretention', 'tarif', 'remuneration')) return { text: 'Ça se discute volontiers, selon le poste et l’équipe : le mieux est d’écrire à Achille.', actions: [{ label: 'Écrire à Achille', do: 'open', app: 'mail' }] }
  if (has(q, 'ce site', 'ce mac', 'comment as', 'techno du site', 'fabrique')) return { text: 'Ce « Mac » est une application web React/TypeScript : fenêtres, Dock, Spotlight, Mission Control… tout est codé à la main, sans bibliothèque d’interface.', actions: [{ label: 'Ouvrir le code', do: 'open', app: 'code' }, { label: 'Voir GitHub', do: 'link', url: c.github }] }
  if (has(q, 'merci', 'salut', 'bonjour', 'coucou', 'hello')) return { text: 'Salut ! Pose-moi une question : dispo, compétences, projets, contact…', actions: [] }
  return null
}
