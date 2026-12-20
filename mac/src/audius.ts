import type { Song } from './music'

/**
 * Catalogue musical libre Audius (morceaux complets, gratuits, mis en ligne par les artistes).
 * Lecture seule, sans clé : si l'API ne répond pas, l'app retombe sur les créations locales.
 */
const APP = 'AchilleBalmeMac'
const HOSTS = ['https://api.audius.co', 'https://discoveryprovider.audius.co']
let host: string | null = null
const cache = new Map<string, Promise<Song[]>>()

const PALETTE: [string, string][] = [['#e0457b', '#7a1f8c'], ['#1db954', '#0b5e2a'], ['#f59b23', '#b3361f'], ['#3a7bd5', '#1c2f6b'], ['#8e44ec', '#3a1470'], ['#00b3a4', '#0c4a52'], ['#e8115b', '#5c0a26'], ['#509bf5', '#234a80']]
export const colorOf = (id: string): [string, string] => { let h = 0; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; return PALETTE[h % PALETTE.length] }

async function get(path: string): Promise<any[]> {
  const order = host ? [host, ...HOSTS.filter((h) => h !== host)] : HOSTS
  for (const h of order) {
    try {
      const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 8000)
      const r = await fetch(`${h}/v1${path}${path.includes('?') ? '&' : '?'}app_name=${APP}`, { signal: ctl.signal })
      clearTimeout(t)
      if (!r.ok) continue
      const j = await r.json()
      if (!Array.isArray(j?.data)) continue
      host = h
      return j.data
    } catch { /* hôte suivant */ }
  }
  throw new Error('Catalogue indisponible')
}

const toSong = (t: any): Song | null => {
  if (!t?.id || !t.title || t.is_streamable === false || t.stream_conditions || t.is_delete) return null
  return {
    id: String(t.id), title: String(t.title), artist: String(t.user?.name ?? 'Artiste inconnu'),
    art: t.artwork?.['480x480'] ?? t.artwork?.['150x150'] ?? undefined,
    duration: Number(t.duration) || 0, color: colorOf(String(t.id)),
    src: `${host}/v1/tracks/${t.id}/stream?app_name=${APP}`,
  }
}
const list = (key: string, path: string) => {
  if (!cache.has(key)) {
    const p = get(path).then((d) => d.map(toSong).filter(Boolean).slice(0, 30) as Song[])
    p.catch(() => cache.delete(key))
    cache.set(key, p)
  }
  return cache.get(key)!
}

export const trending = (genre?: string) => list(`t:${genre ?? ''}`, `/tracks/trending?limit=40${genre ? `&genre=${encodeURIComponent(genre)}` : ''}`)
export const search = (q: string) => list(`s:${q.toLowerCase()}`, `/tracks/search?query=${encodeURIComponent(q)}&limit=40`)

/**
 * Titres connus (extraits de 30 s) : la recherche passe par une route du site (/api/music/search),
 * qui interroge l'API de recherche iTunes côté serveur. En local (Vite seul), la route n'existe pas : on renvoie une liste vide.
 */
const known = new Map<string, Promise<Song[]>>()
export const searchKnown = (q: string): Promise<Song[]> => {
  const k = q.toLowerCase()
  if (!known.has(k)) {
    const p = fetch(`/api/music/search?q=${encodeURIComponent(q)}`)
      .then((r) => (r.ok ? r.json() : { data: [] }))
      .then((j: { data?: { id: string; title: string; artist: string; art?: string; src: string; link?: string }[] }) =>
        (j.data ?? []).map((t) => ({ ...t, duration: 30, color: colorOf(t.id), preview: true }) as Song))
      .catch(() => [] as Song[])
    known.set(k, p)
  }
  return known.get(k)!
}
