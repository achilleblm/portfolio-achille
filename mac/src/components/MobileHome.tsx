import { useEffect, useRef, useState, type ReactNode } from 'react'
import { content } from '../content'
import { Avatar } from '../apps/Readme'
import { AppIcon, DocIcon } from '../icons'
import { useStore, type AppId } from '../store'
import { play } from '../sound'
import { rememberIcon } from '../mobileFx'

interface Tile { key: string; id?: AppId; label: string; icon: ReactNode; run: () => void }

const PAGE = 12
const SIZE = 60

export default function MobileHome() {
  const { open, setClassic, quit } = useStore.getState()
  const hasWin = useStore((st) => Object.values(st.windows).some((w) => !w.minimized))
  const [page, setPage] = useState(0)
  const pager = useRef<HTMLDivElement>(null)

  const app = (id: AppId, label: string, payload?: Record<string, any>): Tile => ({ key: id + label, id, label, icon: <AppIcon id={id} />, run: () => open(id, payload) })
  const tiles: Tile[] = [
    app('finder', 'Projets', { loc: 'projects' }),
    app('photos', 'Photos'),
    app('notes', 'Notes'),
    app('mail', 'Mail'),
    app('safari', 'Safari'),
    app('terminal', 'Terminal'),
    app('assistant', 'Assistant'),
    app('music', 'Musique'),
    app('code', 'Code'),
    app('settings', 'Réglages'),
    { key: 'cv', id: 'cv', label: 'CV', icon: <div className="w-full h-full grid place-items-center"><DocIcon size={SIZE - 8} label="pdf" /></div>, run: () => open('cv') },
    ...content.projects.map((p): Tile => ({
      key: p.id, id: 'safari', label: p.title,
      icon: <div className="w-full h-full rounded-[22%] grid place-items-center text-white font-extrabold text-[26px] tracking-tight" style={{ background: p.cover ? `url(${p.cover}) center/cover` : p.gradient, boxShadow: 'inset 0 0 0 .5px rgba(255,255,255,.25)', textShadow: '0 1px 4px rgba(0,0,0,.35)' }}>{p.cover ? null : p.title.replace(/[^A-Za-zÀ-ÿ0-9 ]/g, '').split(' ').filter(Boolean).slice(0, 2).map((x) => x[0]).join('').toUpperCase()}</div>,
      run: () => open('safari', { projectId: p.id }),
    })),
  ]
  const pages = Array.from({ length: Math.ceil(tiles.length / PAGE) }, (_, i) => tiles.slice(i * PAGE, (i + 1) * PAGE))

  useEffect(() => {
    const el = pager.current
    if (!el) return
    const f = () => setPage(Math.round(el.scrollLeft / el.clientWidth))
    el.addEventListener('scroll', f, { passive: true })
    return () => el.removeEventListener('scroll', f)
  }, [])

  const dock: Tile[] = [app('finder', 'Projets', { loc: 'projects' }), app('photos', 'Photos'), app('notes', 'Notes'), app('mail', 'Mail')]
  const tap = (t: Tile) => (e: { currentTarget: Element }) => { play('click'); if (t.id) rememberIcon(t.id, e.currentTarget.querySelector('span') ?? e.currentTarget); t.run() }

  return (
    <div className="absolute inset-0 pt-[32px] flex flex-col" style={{ paddingBottom: 'calc(96px + env(safe-area-inset-bottom))', transform: hasWin ? 'scale(.9)' : 'none', opacity: hasWin ? 0.5 : 1, filter: hasWin ? 'blur(3px)' : 'none', transition: 'transform .35s cubic-bezier(.3,.8,.3,1), opacity .3s, filter .3s' }}>
      <section className="glass mx-4 mt-3 rounded-[26px] p-4 flex-none">
        <div className="flex items-center gap-3.5">
          <Avatar size={58} />
          <div className="min-w-0">
            <h1 className="text-[22px] font-bold leading-tight truncate">{content.name}</h1>
            <div className="dim text-[13.5px] truncate">{content.tagline}</div>
          </div>
        </div>
        <p className="mt-3 text-[14.5px] leading-snug">{content.bio}</p>
        <div className="flex gap-2.5 mt-3.5">
          <button onClick={() => open('finder', { loc: 'projects' })} className="rounded-full px-4 h-10 font-semibold text-[15px] bg-white text-black">Voir les projets</button>
          <button onClick={() => setClassic(true)} className="chip rounded-full px-4 h-10 font-semibold text-[15px]">Vue classique</button>
        </div>
        <button onClick={quit} className="dim text-[13px] mt-3 underline underline-offset-2">← Retour au site</button>
      </section>

      <div ref={pager} className="flex-1 min-h-0 flex overflow-x-auto snap-x snap-mandatory mt-5" style={{ scrollbarWidth: 'none' }}>
        {pages.map((pg, i) => (
          <div key={i} className="snap-center flex-none w-full px-4 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
            <div className="grid grid-cols-4 gap-x-1 gap-y-5 content-start">
              {pg.map((t) => (
                <button key={t.key} onClick={tap(t)} className="flex flex-col items-center gap-1.5 min-w-0" aria-label={t.label}>
                  <span className="block" style={{ width: SIZE, height: SIZE }}>{t.icon}</span>
                  <span className="text-[12px] leading-tight text-center w-full truncate px-0.5" style={{ textShadow: '0 1px 3px rgba(0,0,0,.45)', color: '#fff' }}>{t.label}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {pages.length > 1 && (
        <div className="flex justify-center py-2 flex-none">
          <div className="glass rounded-full px-1 h-6 flex items-center">
            {pages.map((_, i) => (
              <button key={i} aria-label={`Page ${i + 1}`} onClick={() => pager.current?.scrollTo({ left: i * pager.current.clientWidth, behavior: 'smooth' })}
                className="w-6 h-6 grid place-items-center"><span className="block w-[7px] h-[7px] rounded-full" style={{ background: '#fff', opacity: i === page ? 1 : 0.4 }} /></button>
            ))}
          </div>
        </div>
      )}

      <nav className="glass fixed inset-x-3 z-[950] rounded-[30px] flex items-center justify-around px-3 transition-all duration-200" style={{ opacity: hasWin ? 0 : 1, pointerEvents: hasWin ? 'none' : 'auto', transform: hasWin ? 'translateY(30px)' : 'none', bottom: 'max(10px, env(safe-area-inset-bottom))', height: 76 }} data-panel>
        {dock.map((t) => (
          <button key={t.key} onClick={tap(t)} aria-label={t.label} style={{ width: 56, height: 56 }}>{t.icon}</button>
        ))}
      </nav>
    </div>
  )
}
