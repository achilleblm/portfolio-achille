import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { fmtT, SYNTH_SONGS, useMusic, useNow, type Song } from '../music'
import { search as searchAudius, searchKnown, trending } from '../audius'
import { useStore } from '../store'

/* Lecteur inspiré de l'interface d'un service de streaming : thème noir, vert, bibliothèque à gauche, lecteur en bas.
   Contenu : titres connus en extraits de 30 s (recherche iTunes via le serveur du site), morceaux complets du catalogue libre Audius,
   et créations générées localement. */

const G = '#1ed760'
const C = { base: '#000', panel: '#121212', card: '#181818', hover: '#1f1f1f', hi: '#2a2a2a', text: '#fff', dim: '#b3b3b3', mute: '#7a7a7a' }

type PL = { key: string; name: string; desc: string; colors: [string, string]; genre?: string; local?: boolean; liked?: boolean }
const PLAYLISTS: PL[] = [
  { key: 'trending', name: 'Tendances du moment', desc: 'Les morceaux les plus écoutés cette semaine', colors: ['#e0457b', '#5b1a6b'] },
  { key: 'lofi', name: 'Lo-fi pour coder', desc: 'Concentration, sans paroles', colors: ['#509bf5', '#1c2f6b'], genre: 'Lo-Fi' },
  { key: 'electro', name: 'Électro', desc: 'Électronique, de la deep à la bass', colors: ['#00b3a4', '#0c3a42'], genre: 'Electronic' },
  { key: 'rap', name: 'Rap', desc: 'Hip-hop et rap du moment', colors: ['#f59b23', '#8a2a14'], genre: 'Hip-Hop/Rap' },
  { key: 'house', name: 'House', desc: 'Pour garder le rythme', colors: ['#8e44ec', '#2e1060'], genre: 'House' },
  { key: 'chill', name: 'Chill', desc: 'Ambiances calmes', colors: ['#1db954', '#0b3d20'], genre: 'Ambient' },
  { key: 'pop', name: 'Pop', desc: 'Refrains qui restent', colors: ['#e8115b', '#4a0a20'], genre: 'Pop' },
  { key: 'local', name: 'Créations originales', desc: 'Composées en direct par ton navigateur', colors: ['#f093fb', '#4a2f7a'], local: true },
]
const LIKED: PL = { key: 'liked', name: 'Titres likés', desc: 'Tes coups de cœur', colors: ['#4b2fd6', '#8ec7c0'], liked: true }

/* ---------- favoris (stockés dans le navigateur) ---------- */
const LK = 'mon-mac:liked'
const loadLiked = (): Song[] => { try { return JSON.parse(localStorage.getItem(LK) || '[]') } catch { return [] } }
function useLiked() {
  const [liked, setLiked] = useState<Song[]>(loadLiked)
  useEffect(() => { const f = () => setLiked(loadLiked()); window.addEventListener('liked-change', f); return () => window.removeEventListener('liked-change', f) }, [])
  const toggle = (s: Song) => {
    const cur = loadLiked(); const next = cur.some((x) => x.id === s.id) ? cur.filter((x) => x.id !== s.id) : [s, ...cur]
    try { localStorage.setItem(LK, JSON.stringify(next)) } catch { /* stockage indisponible */ }
    window.dispatchEvent(new Event('liked-change'))
  }
  return { liked, isLiked: (id: string) => liked.some((x) => x.id === id), toggle }
}

/* ---------- données ---------- */
function useSongs(pl: PL | null, liked: Song[]) {
  const [st, setSt] = useState<{ songs: Song[]; loading: boolean; error: boolean }>({ songs: [], loading: true, error: false })
  useEffect(() => {
    if (!pl) return
    if (pl.local) { setSt({ songs: SYNTH_SONGS, loading: false, error: false }); return }
    if (pl.liked) { setSt({ songs: liked, loading: false, error: false }); return }
    let live = true
    setSt((s) => ({ ...s, loading: true }))
    trending(pl.genre).then((songs) => live && setSt({ songs, loading: false, error: false })).catch(() => live && setSt({ songs: [], loading: false, error: true }))
    return () => { live = false }
  }, [pl?.key, pl?.liked ? liked : null])
  return st
}

/* ---------- icônes ---------- */
const I = {
  home: (on: boolean) => <svg width="22" height="22" viewBox="0 0 24 24" fill={on ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M3.5 10.5 12 3.5l8.5 7V20a.5.5 0 0 1-.5.5h-5v-6h-6v6H4a.5.5 0 0 1-.5-.5z" /></svg>,
  search: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m20 20-4.6-4.6" /></svg>,
  lib: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"><path d="M4 3.5v17M9 3.5v17M14 4l5.5 16" /></svg>,
  play: (s = 16) => <svg width={s} height={s} viewBox="0 0 16 16" fill="currentColor"><path d="M4 2.6v10.8a.6.6 0 0 0 .9.5l8.6-5.4a.6.6 0 0 0 0-1L4.9 2.1a.6.6 0 0 0-.9.5z" /></svg>,
  pause: (s = 16) => <svg width={s} height={s} viewBox="0 0 16 16" fill="currentColor"><rect x="3" y="2" width="3.6" height="12" rx="1" /><rect x="9.4" y="2" width="3.6" height="12" rx="1" /></svg>,
  prev: <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M3.3 1a.7.7 0 0 1 .7.7v5.15l9.95-5.75a.7.7 0 0 1 1.05.6v12.6a.7.7 0 0 1-1.05.6L4 9.15v5.15a.7.7 0 0 1-1.4 0V1.7a.7.7 0 0 1 .7-.7z" /></svg>,
  next: <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M12.7 1a.7.7 0 0 0-.7.7v5.15L2.05 1.1A.7.7 0 0 0 1 1.7v12.6a.7.7 0 0 0 1.05.6L12 9.15v5.15a.7.7 0 0 0 1.4 0V1.7a.7.7 0 0 0-.7-.7z" /></svg>,
  heart: (on: boolean) => <svg width="16" height="16" viewBox="0 0 24 24" fill={on ? G : 'none'} stroke={on ? G : 'currentColor'} strokeWidth="2"><path d="M12 20.5s-7.5-4.6-9.3-9.4C1.4 7.6 3.6 4 7.2 4c2 0 3.5 1.1 4.8 2.8C13.3 5.1 14.8 4 16.8 4c3.6 0 5.8 3.6 4.5 7.1-1.8 4.8-9.3 9.4-9.3 9.4z" /></svg>,
  vol: <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M9.7 1.2a.6.6 0 0 1 .3.5v12.6a.6.6 0 0 1-1 .45L4.9 11H2a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h2.9L9 1.25a.6.6 0 0 1 .7-.05z" /><path d="M12 4.5a5 5 0 0 1 0 7" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>,
  note: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M9 18V5l11-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="17" cy="16" r="3" /></svg>,
}

/* ---------- briques ---------- */
const Cover = ({ song, size, radius = 6 }: { song: Song; size: number | string; radius?: number }) => (
  <div className="flex-none overflow-hidden grid place-items-center" style={{ width: size, height: size, borderRadius: radius, background: `linear-gradient(145deg, ${song.color[0]}, ${song.color[1]})` }}>
    {song.art ? <img src={song.art} alt="" loading="lazy" className="w-full h-full object-cover" draggable={false} onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none' }} /> : <span className="text-white/80">{I.note}</span>}
  </div>
)
const PlCover = ({ pl, size, radius = 6 }: { pl: PL; size: number; radius?: number }) => (
  <div className="flex-none relative overflow-hidden" style={{ width: size, height: size, borderRadius: radius, background: `linear-gradient(140deg, ${pl.colors[0]}, ${pl.colors[1]})` }}>
    {pl.liked
      ? <div className="absolute inset-0 grid place-items-center text-white"><svg width={size * 0.36} height={size * 0.36} viewBox="0 0 24 24" fill="#fff"><path d="M12 20.5s-7.5-4.6-9.3-9.4C1.4 7.6 3.6 4 7.2 4c2 0 3.5 1.1 4.8 2.8C13.3 5.1 14.8 4 16.8 4c3.6 0 5.8 3.6 4.5 7.1-1.8 4.8-9.3 9.4-9.3 9.4z" /></svg></div>
      : size >= 90 && <div className="absolute left-[9%] right-[9%] bottom-[9%] font-extrabold text-white leading-[1.02] tracking-[-0.03em]" style={{ fontSize: size * 0.13 }}>{pl.name}</div>}
  </div>
)
const GreenPlay = ({ on, onClick, size = 48 }: { on: boolean; onClick: (e: React.MouseEvent) => void; size?: number }) => (
  <button aria-label={on ? 'Pause' : 'Lecture'} onClick={onClick} className="grid place-items-center rounded-full text-black transition hover:scale-105 active:scale-95 shadow-[0_8px_16px_rgba(0,0,0,.35)]" style={{ width: size, height: size, background: G }}>
    {on ? I.pause(size * 0.36) : <span style={{ marginLeft: size * 0.04 }}>{I.play(size * 0.36)}</span>}
  </button>
)
const Shelf = ({ title, children, onMore }: { title: string; children: ReactNode; onMore?: () => void }) => (
  <section className="mt-7">
    <div className="flex items-end justify-between mb-2 px-1">
      <h3 className="text-[21px] font-bold tracking-[-0.02em] text-white">{title}</h3>
      {onMore && <button onClick={onMore} className="text-[13px] font-semibold hover:underline" style={{ color: C.dim }}>Tout afficher</button>}
    </div>
    {children}
  </section>
)

/* ---------- vue principale ---------- */
type View = { k: 'home' } | { k: 'search' } | { k: 'pl'; key: string }

export default function Music() {
  const m = useMusic()
  const now = useNow()
  const { liked, isLiked, toggle: toggleLike } = useLiked()
  const [view, setView] = useState<View>({ k: 'home' })
  const [hist, setHist] = useState<View[]>([])
  const [q, setQ] = useState('')
  const ref = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(1000)
  useEffect(() => { const ro = new ResizeObserver(([e]) => setW(e.contentRect.width)); ro.observe(ref.current!); return () => ro.disconnect() }, [])
  const narrow = w < 720
  const go = (v: View) => { setHist((h) => [...h, view]); setView(v); scroller.current?.scrollTo({ top: 0 }) }
  const back = () => setHist((h) => { if (!h.length) return h; setView(h[h.length - 1]); return h.slice(0, -1) })

  const allPl = [LIKED, ...PLAYLISTS]
  const plOf = (k: string) => allPl.find((p) => p.key === k) ?? PLAYLISTS[0]
  const isCur = (s: Song) => now.id === s.id
  const playFrom = (list: Song[], i: number) => {
    const s = list[i]; if (!s) return
    if (isCur(s)) { m.toggle(); return }
    if (s.src) m.playList(list, i)
    else m.play(SYNTH_SONGS.findIndex((x) => x.id === s.id))
  }
  const hour = new Date().getHours()
  const hello = hour < 5 ? 'Bonne nuit' : hour < 18 ? 'Bonjour' : 'Bonsoir'

  return (
    <div ref={ref} className="h-full flex flex-col text-white select-none" style={{ background: C.base, fontFeatureSettings: '"tnum" 0' }}>
      {/* Barre du haut : feux de la fenêtre, accueil, recherche */}
      <div className="h-[56px] flex-none flex items-center gap-2 pr-3" style={{ paddingLeft: narrow ? 128 : 92 }} data-drag>
        {!narrow && <button aria-label="Retour" disabled={!hist.length} onClick={back} className="w-8 h-8 rounded-full grid place-items-center disabled:opacity-40" style={{ background: C.panel }}>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M10 3 5 8l5 5" /></svg>
        </button>}
        <div className="flex-1 flex items-center justify-center gap-2 min-w-0" data-drag>
          <button aria-label="Accueil" onClick={() => go({ k: 'home' })} className={`${narrow ? 'w-10 h-10' : 'w-12 h-12'} flex-none rounded-full grid place-items-center hover:scale-105 transition`} style={{ background: C.hi, color: view.k === 'home' ? '#fff' : C.dim }}>{I.home(view.k === 'home')}</button>
          <label className={`flex items-center gap-2.5 ${narrow ? 'h-10' : 'h-12'} rounded-full px-3.5 w-full max-w-[440px] transition focus-within:ring-2 focus-within:ring-white`} style={{ background: C.hi, color: C.dim }}>
            {I.search}
            <input value={q} onFocus={() => view.k !== 'search' && go({ k: 'search' })} onChange={(e) => { setQ(e.target.value); if (view.k !== 'search') go({ k: 'search' }) }}
              placeholder={narrow ? 'Rechercher' : 'Que souhaitez-vous écouter ?'} aria-label="Rechercher" className="flex-1 min-w-0 bg-transparent outline-none text-[15px] text-white placeholder:text-[#9a9a9a] selectable" />
            {q && <button aria-label="Effacer" onClick={() => setQ('')} className="text-[18px] leading-none">×</button>}
          </label>
        </div>
      </div>

      <div className="flex-1 min-h-0 flex gap-2 px-2">
        {/* Bibliothèque */}
        {!narrow && (
          <aside className="w-[264px] flex-none rounded-lg flex flex-col min-h-0" style={{ background: C.panel }}>
            <div className="flex items-center gap-2.5 px-4 h-14 font-bold text-[15.5px]" style={{ color: C.dim }}>{I.lib}<span className="text-white">Bibliothèque</span></div>
            <div className="flex gap-2 px-4 pb-2">{['Playlists', 'Genres'].map((t) => <span key={t} className="rounded-full px-3 h-8 grid place-items-center text-[13px]" style={{ background: C.hi }}>{t}</span>)}</div>
            <div className="flex-1 scroll px-2 pb-2">
              {allPl.map((p) => {
                const on = view.k === 'pl' && view.key === p.key
                return (
                  <button key={p.key} onClick={() => go({ k: 'pl', key: p.key })} className="w-full flex items-center gap-3 p-2 rounded-md text-left hover:bg-[#1f1f1f]" style={on ? { background: C.hi } : undefined}>
                    <PlCover pl={p} size={46} radius={4} />
                    <span className="min-w-0">
                      <span className="block text-[15px] truncate" style={{ color: on ? G : '#fff' }}>{p.name}</span>
                      <span className="block text-[13px] truncate" style={{ color: C.dim }}>{p.liked ? `Playlist · ${liked.length} titre${liked.length > 1 ? 's' : ''}` : p.local ? 'Playlist · Ce Mac' : 'Playlist · Audius'}</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </aside>
        )}

        {/* Contenu */}
        <main ref={scroller} className="flex-1 min-w-0 rounded-lg scroll relative" style={{ background: C.panel }}>
          {view.k === 'home' && <Home hello={hello} narrow={narrow} playlists={PLAYLISTS} open={(k) => go({ k: 'pl', key: k })} playFrom={playFrom} isCur={isCur} playing={m.playing} />}
          {view.k === 'search' && <Search q={q} open={(k) => go({ k: 'pl', key: k })} playFrom={playFrom} isCur={isCur} playing={m.playing} />}
          {view.k === 'pl' && <Playlist pl={plOf(view.key)} liked={liked} narrow={narrow} playFrom={playFrom} isCur={isCur} playing={m.playing} isLiked={isLiked} toggleLike={toggleLike} />}
        </main>
      </div>

      <Player narrow={narrow} liked={isLiked(now.id)} onLike={() => toggleLike(now)} />
    </div>
  )
}

/* ---------- Accueil ---------- */
type PlayProps = { playFrom: (l: Song[], i: number) => void; isCur: (s: Song) => boolean; playing: boolean }

function Home({ hello, narrow, playlists, open, playFrom, isCur, playing }: { hello: string; narrow: boolean; playlists: PL[]; open: (k: string) => void } & PlayProps) {
  const top = useSongs(playlists[0], [])
  const lofi = useSongs(playlists[1], [])
  const electro = useSongs(playlists[2], [])
  const head = playlists[0].colors[1]
  return (
    <div className="pb-8">
      <div className="absolute inset-x-0 top-0 h-[300px] pointer-events-none" style={{ background: `linear-gradient(180deg, ${head}cc, transparent)` }} />
      <div className="relative px-5 pt-5">
        <h2 className="text-[28px] font-bold tracking-[-0.03em]">{hello}</h2>
        <div className={`grid gap-2 mt-4 ${narrow ? 'grid-cols-2' : 'grid-cols-[repeat(auto-fill,minmax(210px,1fr))]'}`}>
          {playlists.slice(0, narrow ? 4 : 8).map((p) => (
            <button key={p.key} onClick={() => open(p.key)} className="group flex items-center gap-3 rounded-md overflow-hidden text-left transition hover:bg-white/20 h-14" style={{ background: 'rgba(255,255,255,.08)' }}>
              <PlCover pl={p} size={56} radius={0} />
              <span className="flex-1 min-w-0 text-[13.5px] font-bold truncate pr-2">{p.name}</span>
            </button>
          ))}
        </div>
        {top.error && <Offline />}
        <Row title="Tendances du moment" st={top} onMore={() => open('trending')} {...{ playFrom, isCur, playing }} />
        <Row title="Lo-fi pour coder" st={lofi} onMore={() => open('lofi')} {...{ playFrom, isCur, playing }} />
        <Row title="Électro" st={electro} onMore={() => open('electro')} {...{ playFrom, isCur, playing }} />
        <Row title="Créations originales" st={{ songs: SYNTH_SONGS, loading: false, error: false }} onMore={() => open('local')} {...{ playFrom, isCur, playing }} />
        <p className="text-[11.5px] mt-8 px-1" style={{ color: C.mute }}>Musique : catalogue libre Audius (morceaux complets mis en ligne par leurs artistes) ; dans la recherche, extraits de titres connus fournis par Apple Music. Interface d’inspiration, sans lien avec un service existant.</p>
      </div>
    </div>
  )
}
const Offline = () => <div className="mt-5 rounded-lg px-4 py-3 text-[13.5px]" style={{ background: C.hi, color: C.dim }}>Le catalogue en ligne ne répond pas pour le moment. Les créations originales restent disponibles.</div>

function Row({ title, st, onMore, playFrom, isCur, playing }: { title: string; st: { songs: Song[]; loading: boolean; error: boolean }; onMore: () => void } & PlayProps) {
  if (st.error) return null
  return (
    <Shelf title={title} onMore={onMore}>
      <div className="grid grid-flow-col auto-cols-[minmax(150px,1fr)] gap-1 overflow-hidden -mx-1">
        {st.loading
          ? Array.from({ length: 6 }, (_, i) => <div key={i} className="p-3"><div className="aspect-square rounded-md animate-pulse" style={{ background: C.hi }} /><div className="h-3 mt-3 rounded w-3/4" style={{ background: C.hi }} /></div>)
          : st.songs.slice(0, 8).map((s, i) => <Card key={s.id} s={s} on={isCur(s) && playing} onPlay={() => playFrom(st.songs, i)} />)}
      </div>
    </Shelf>
  )
}
function Card({ s, on, onPlay }: { s: Song; on: boolean; onPlay: () => void }) {
  return (
    <div onDoubleClick={onPlay} className="group p-3 rounded-md transition hover:bg-[#1f1f1f] cursor-default min-w-0">
      <div className="relative shadow-[0_8px_24px_rgba(0,0,0,.5)] rounded-md"><Cover song={s} size="100%" />
        <div className={`absolute right-2 bottom-2 transition ${on ? 'opacity-100' : 'opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'}`}><GreenPlay size={44} on={on} onClick={(e) => { e.stopPropagation(); onPlay() }} /></div>
      </div>
      <div className="mt-2.5 text-[14.5px] font-semibold truncate" style={{ color: on ? G : '#fff' }}>{s.title}</div>
      <div className="text-[13px] truncate" style={{ color: C.dim }}>{s.artist}</div>
    </div>
  )
}

/* ---------- Recherche ---------- */
type Res = { known: Song[]; full: Song[]; loading: boolean; error: boolean }
function Search({ q, open, playFrom, isCur, playing }: { q: string; open: (k: string) => void } & PlayProps) {
  const [st, setSt] = useState<Res>({ known: [], full: [], loading: false, error: false })
  const term = q.trim()
  useEffect(() => {
    if (term.length < 2) { setSt({ known: [], full: [], loading: false, error: false }); return }
    let live = true
    setSt((s) => ({ ...s, loading: true }))
    const t = setTimeout(() => {
      const local = SYNTH_SONGS.filter((s) => (s.title + s.artist).toLowerCase().includes(term.toLowerCase()))
      let fullFailed = false
      Promise.all([searchKnown(term), searchAudius(term).catch(() => { fullFailed = true; return [] as Song[] })])
        .then(([known, full]) => live && setSt({ known, full: [...local, ...full], loading: false, error: fullFailed && !known.length }))
    }, 350)
    return () => { live = false; clearTimeout(t) }
  }, [term])
  if (term.length < 2) return (
    <div className="px-5 pt-5 pb-8">
      <h2 className="text-[22px] font-bold tracking-[-0.02em]">Parcourir tout</h2>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-4 mt-4">
        {PLAYLISTS.map((p) => (
          <button key={p.key} onClick={() => open(p.key)} className="relative aspect-[1.6] rounded-lg overflow-hidden text-left p-3.5" style={{ background: p.colors[0] }}>
            <span className="text-[19px] font-bold tracking-[-0.02em] leading-tight">{p.name}</span>
            <span className="absolute -right-3 -bottom-2 w-[86px] h-[86px] rotate-[25deg] rounded shadow-[0_6px_16px_rgba(0,0,0,.4)]" style={{ background: `linear-gradient(140deg, ${p.colors[1]}, ${p.colors[0]})` }} />
          </button>
        ))}
      </div>
      <p className="text-[12.5px] mt-6" style={{ color: C.mute }}>Cherche un artiste ou un titre : les titres connus se jouent en extrait de 30 secondes, les morceaux du catalogue libre Audius en entier.</p>
    </div>
  )
  const top = st.known.length ? st.known : st.full
  const best = top[0]
  const side = top.slice(1, 5)
  const fullRest = st.known.length ? st.full : st.full.slice(5)
  const knownRest = st.known.slice(5)
  return (
    <div className="px-5 pt-5 pb-8">
      {st.loading && !best && <p style={{ color: C.dim }} className="text-[14px]">Recherche…</p>}
      {!st.loading && !best && <p style={{ color: C.dim }} className="text-[14px]">{st.error ? 'Les catalogues en ligne ne répondent pas pour le moment.' : `Aucun résultat pour « ${term} ».`}</p>}
      {best && (
        <div className="grid gap-6" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
          <div>
            <h3 className="text-[21px] font-bold tracking-[-0.02em] mb-2">Meilleur résultat</h3>
            <div onDoubleClick={() => playFrom(top, 0)} className="group relative rounded-lg p-5 transition hover:bg-[#282828]" style={{ background: C.card }}>
              <Cover song={best} size={92} />
              <div className="mt-4 text-[26px] font-bold tracking-[-0.03em] truncate" style={{ color: isCur(best) ? G : '#fff' }}>{best.title}</div>
              <div className="text-[14px] mt-0.5 flex items-center gap-2 min-w-0" style={{ color: C.dim }}>{best.preview && <Badge />}<span className="truncate">Titre · <span className="text-white">{best.artist}</span></span></div>
              <div className={`absolute right-5 bottom-5 transition ${isCur(best) && playing ? '' : 'opacity-0 group-hover:opacity-100'}`}><GreenPlay on={isCur(best) && playing} onClick={() => playFrom(top, 0)} /></div>
            </div>
          </div>
          <div className="min-w-0">
            <h3 className="text-[21px] font-bold tracking-[-0.02em] mb-2">Titres</h3>
            {side.map((s, i) => <TrackRow key={s.id} s={s} n={i + 2} compact on={isCur(s)} playing={playing} onPlay={() => playFrom(top, i + 1)} />)}
          </div>
        </div>
      )}
      {knownRest.length > 0 && <Shelf title="Plus de titres connus"><div>{knownRest.map((s, i) => <TrackRow key={s.id} s={s} n={i + 6} on={isCur(s)} playing={playing} onPlay={() => playFrom(st.known, i + 5)} />)}</div></Shelf>}
      {fullRest.length > 0 && <Shelf title="Morceaux complets · catalogue libre"><div>{fullRest.map((s, i) => <TrackRow key={s.id} s={s} n={i + 1} on={isCur(s)} playing={playing} onPlay={() => playFrom(fullRest, i)} />)}</div></Shelf>}
      {best && <p className="text-[11.5px] mt-8" style={{ color: C.mute }}>Extraits fournis par Apple Music, morceaux complets par Audius.</p>}
    </div>
  )
}
const Badge = () => <span className="flex-none rounded-[3px] px-1 text-[9.5px] font-bold uppercase tracking-wide leading-[15px]" style={{ background: '#b3b3b3', color: '#000' }}>Extrait</span>
const Ext = ({ href }: { href: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="flex-none text-[12px] hover:text-white hover:underline" style={{ color: C.dim }} title="Écouter le titre complet sur Apple Music">Apple Music ↗</a>
)

/* ---------- Playlist ---------- */
function Playlist({ pl, liked, narrow, playFrom, isCur, playing, isLiked, toggleLike }: { pl: PL; liked: Song[]; narrow: boolean; isLiked: (id: string) => boolean; toggleLike: (s: Song) => void } & PlayProps) {
  const st = useSongs(pl, liked)
  const total = useMemo(() => st.songs.reduce((a, s) => a + s.duration, 0), [st.songs])
  const curIn = st.songs.some(isCur)
  return (
    <div className="pb-8">
      <div className="relative px-5 pt-14 pb-6 flex items-end gap-5" style={{ background: `linear-gradient(180deg, ${pl.colors[0]}, ${pl.colors[1]})` }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(180deg, transparent 40%, rgba(0,0,0,.45))' }} />
        <div className="relative shadow-[0_8px_40px_rgba(0,0,0,.5)]"><PlCover pl={pl} size={narrow ? 120 : 190} radius={6} /></div>
        <div className="relative min-w-0">
          <div className="text-[13px] font-semibold">Playlist</div>
          <h2 className="font-extrabold tracking-[-0.04em] leading-none mt-1.5 mb-3" style={{ fontSize: narrow ? 30 : Math.max(36, Math.min(64, 760 / Math.max(8, pl.name.length))) }}>{pl.name}</h2>
          <div className="text-[13.5px]" style={{ color: 'rgba(255,255,255,.75)' }}>{pl.desc}</div>
          <div className="text-[13.5px] mt-1"><b>{pl.local ? 'Ce Mac' : pl.liked ? 'Toi' : 'Audius'}</b> · {st.songs.length} titres{total ? `, ${Math.floor(total / 60)} min` : ''}</div>
        </div>
      </div>
      <div className="relative" style={{ background: `linear-gradient(180deg, ${pl.colors[1]}55, transparent 220px)` }}>
        <div className="px-5 py-5 flex items-center gap-6">
          <GreenPlay size={56} on={curIn && playing} onClick={() => (curIn ? useMusic.getState().toggle() : playFrom(st.songs, 0))} />
        </div>
        <div className="px-5">
          {!narrow && <div className="grid grid-cols-[28px_1fr_40px_56px] gap-4 px-4 h-9 items-center text-[13px] border-b border-white/10 mb-2" style={{ color: C.dim }}><span className="text-right">#</span><span>Titre</span><span /><span className="text-right">Durée</span></div>}
          {st.loading && <p className="px-4 py-3 text-[14px]" style={{ color: C.dim }}>Chargement…</p>}
          {st.error && <Offline />}
          {!st.loading && !st.songs.length && !st.error && <p className="px-4 py-6 text-[14px]" style={{ color: C.dim }}>{pl.liked ? 'Les titres que tu aimes apparaîtront ici. Clique sur le cœur dans le lecteur.' : 'Aucun titre.'}</p>}
          {st.songs.map((s, i) => <TrackRow key={s.id} s={s} n={i + 1} on={isCur(s)} playing={playing} onPlay={() => playFrom(st.songs, i)} liked={isLiked(s.id)} onLike={() => toggleLike(s)} compact={narrow} />)}
        </div>
      </div>
    </div>
  )
}

function TrackRow({ s, n, on, playing, onPlay, liked, onLike, compact }: { s: Song; n: number; on: boolean; playing: boolean; onPlay: () => void; liked?: boolean; onLike?: () => void; compact?: boolean }) {
  return (
    <div onDoubleClick={onPlay} className={`group grid items-center gap-4 px-4 h-14 rounded-md hover:bg-white/10 ${compact ? 'grid-cols-[28px_1fr_48px]' : 'grid-cols-[28px_1fr_40px_56px]'}`}>
      <button onClick={onPlay} aria-label={on && playing ? 'Pause' : `Lire ${s.title}`} className="text-right text-[15px] tabular-nums" style={{ color: on ? G : C.dim }}>
        <span className="group-hover:hidden">{on && playing ? <Eq /> : n}</span>
        <span className="hidden group-hover:inline-block text-white">{on && playing ? I.pause(14) : I.play(14)}</span>
      </button>
      <div className="flex items-center gap-3 min-w-0">
        <Cover song={s} size={40} radius={4} />
        <div className="min-w-0"><div className="text-[15px] truncate" style={{ color: on ? G : '#fff' }}>{s.title}</div><div className="text-[13.5px] flex items-center gap-1.5 min-w-0 group-hover:text-white" style={{ color: C.dim }}>{s.preview && <Badge />}<span className="truncate">{s.artist}</span>{s.link && <span className="hidden group-hover:inline-flex ml-1"><Ext href={s.link} /></span>}</div></div>
      </div>
      {!compact && <button aria-label={liked ? 'Retirer des titres likés' : 'Ajouter aux titres likés'} onClick={onLike} className={`justify-self-center ${liked ? '' : 'opacity-0 group-hover:opacity-100'}`} style={{ color: C.dim }}>{onLike ? I.heart(!!liked) : null}</button>}
      <span className="text-right text-[13.5px] tabular-nums" style={{ color: C.dim }}>{s.duration ? fmtT(s.duration) : ''}</span>
    </div>
  )
}
const Eq = () => <span className="inline-flex items-end gap-[2px] h-3.5" aria-hidden>{[0, 1, 2, 3].map((i) => <i key={i} className="block w-[3px] rounded-sm" style={{ background: G, height: '100%', animation: `island-bar .8s ${i * 0.15}s ease-in-out infinite alternate` }} />)}</span>

/* ---------- Lecteur ---------- */
function Player({ narrow, liked, onLike }: { narrow: boolean; liked: boolean; onLike: () => void }) {
  const m = useMusic(); const now = useNow()
  const vol = useStore((s) => s.settings.volume)
  const setSetting = useStore.getState().setSetting
  const dur = m.duration || now.duration || 1
  const pct = Math.min(100, (m.elapsed / dur) * 100)
  const seekable = m.mode === 'stream'
  const bar = (value: number, onSet?: (p: number) => void) => (
    <div className={`group relative flex-1 h-3 flex items-center ${onSet ? 'cursor-pointer' : ''}`} onPointerDown={(e) => {
      if (!onSet) return
      const el = e.currentTarget; const set = (x: number) => { const r = el.getBoundingClientRect(); onSet(Math.max(0, Math.min(1, (x - r.left) / r.width))) }
      set(e.clientX); el.setPointerCapture(e.pointerId)
      const mv = (ev: PointerEvent) => set(ev.clientX); const up = () => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up) }
      el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up)
    }}>
      <div className="w-full h-1 rounded-full overflow-hidden" style={{ background: '#4d4d4d' }}><div className="h-full rounded-full bg-white group-hover:bg-[#1ed760]" style={{ width: `${value}%` }} /></div>
      {onSet && <span className="absolute w-3 h-3 rounded-full bg-white opacity-0 group-hover:opacity-100 -translate-x-1/2 shadow" style={{ left: `${value}%` }} />}
    </div>
  )
  return (
    <div className={`flex-none flex items-center gap-3 px-3 ${narrow ? 'h-[76px]' : 'h-[80px]'}`} style={{ background: C.base }}>
      <div className={`flex items-center gap-3 min-w-0 ${narrow ? 'flex-1' : 'w-[30%]'}`}>
        <Cover song={now} size={54} radius={4} />
        <div className="min-w-0"><div className="text-[14px] font-medium truncate">{now.title}</div><div className="text-[12px] flex items-center gap-1.5 min-w-0" style={{ color: C.dim }}>{now.preview && <Badge />}<span className="truncate">{now.artist}</span></div>{now.link && !narrow && <Ext href={now.link} />}</div>
        <button aria-label={liked ? 'Retirer des titres likés' : 'Ajouter aux titres likés'} onClick={onLike} className="flex-none ml-1" style={{ color: C.dim }}>{I.heart(liked)}</button>
      </div>
      <div className={`flex flex-col items-center ${narrow ? '' : 'flex-1 max-w-[720px]'}`}>
        <div className="flex items-center gap-5">
          {!narrow && <button aria-label="Précédent" onClick={m.prev} className="hover:text-white" style={{ color: C.dim }}>{I.prev}</button>}
          <button aria-label={m.playing ? 'Pause' : 'Lecture'} onClick={m.toggle} className="w-9 h-9 rounded-full bg-white text-black grid place-items-center hover:scale-105 active:scale-95 transition">{m.playing ? I.pause(15) : <span className="ml-0.5">{I.play(15)}</span>}</button>
          <button aria-label="Suivant" onClick={m.next} className="hover:text-white" style={{ color: C.dim }}>{I.next}</button>
        </div>
        {!narrow && (
          <div className="flex items-center gap-2 w-full mt-1.5 text-[11.5px] tabular-nums" style={{ color: C.dim }}>
            <span className="w-9 text-right">{fmtT(m.elapsed)}</span>
            {bar(pct, seekable ? (p) => m.seek(p * dur) : undefined)}
            <span className="w-9">{fmtT(dur)}</span>
          </div>
        )}
      </div>
      {!narrow && (
        <div className="w-[30%] flex items-center justify-end gap-2" style={{ color: C.dim }}>
          {I.vol}
          <div className="w-[110px] flex">{bar(vol, (p) => setSetting('volume', Math.round(p * 100)))}</div>
        </div>
      )}
    </div>
  )
}
