import { useEffect, useMemo, useRef, useState } from 'react'
import { content } from '../content'
import { AppIcon, ISearch, type DockId } from '../icons'
import { useStore, type AppId } from '../store'
import { APPS } from '../apps/registry'
import { ask } from '../ask'
import { notify } from '../uiStore'

interface Res { key: string; label: string; sub: string; icon?: DockId; run: () => void }

export default function Spotlight() {
  const { open, setPanel } = useStore.getState()
  const [q, setQ] = useState('')
  const [i, setI] = useState(0)
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => ref.current?.focus(), [])

  const all = useMemo<Res[]>(() => {
    const go = (fn: () => void) => () => { setPanel(null); fn() }
    const apps = (Object.keys(APPS) as AppId[]).filter((a) => a !== 'about').map((a): Res => ({ key: a, label: APPS[a].title, sub: 'Application', icon: a, run: go(() => open(a)) }))
    const projects = content.projects.map((p): Res => ({ key: p.id, label: p.title, sub: `Projet · ${p.category}`, run: go(() => open('safari', { projectId: p.id })) }))
    return [...apps, ...projects]
  }, []) // eslint-disable-line
  const res = useMemo(() => (q.trim() ? all.filter((r) => r.label.toLowerCase().includes(q.toLowerCase())).slice(0, 7) : []), [q, all])

  const answer = useMemo(() => ask(q), [q])
  const act = (a: NonNullable<typeof answer>['actions'][number]) => {
    setPanel(null)
    if (a.do === 'open') open(a.app as AppId, a.payload)
    else if (a.do === 'link') window.open(a.url, '_blank', 'noopener')
    else if (a.do === 'copy') { void navigator.clipboard?.writeText(a.url ?? ''); notify({ title: 'Adresse copiée', body: a.url ?? '', icon: 'mail', app: 'Presse-papiers' }) }
  }

  return (
    <div className="fixed inset-0 z-[965]" onPointerDown={(e) => { if (e.target === e.currentTarget) setPanel(null) }}>
      <div data-panel role="dialog" aria-label="Recherche" className="glass glass-menu pop-in absolute left-1/2 -translate-x-1/2 top-[18vh] w-[min(620px,calc(100vw-24px))] rounded-[22px] overflow-hidden" style={{ transformOrigin: 'top center' }}>
        <label className="flex items-center gap-3 px-5 h-[58px]">
          <ISearch size={22} className="dim" />
          <input ref={ref} value={q} onChange={(e) => { setQ(e.target.value); setI(0) }} placeholder="Rechercher ou demander" aria-label="Recherche" className="flex-1 bg-transparent outline-none text-[20px] selectable"
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setI((x) => Math.min(x + 1, res.length - 1)) }
              else if (e.key === 'ArrowUp') { e.preventDefault(); setI((x) => Math.max(x - 1, 0)) }
              else if (e.key === 'Enter') res[i]?.run()
            }} />
        </label>
        {answer && (
          <div className="border-t sep p-4 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-[12px] dim"><span className="w-[7px] h-[7px] rounded-full" style={{ background: 'var(--accent)' }} />Réponse</div>
            <p className="text-[14.5px] leading-relaxed whitespace-pre-line selectable">{answer.text}</p>
            {answer.actions.length > 0 && <div className="flex flex-wrap gap-2">{answer.actions.map((a) => <button key={a.label} onClick={() => act(a)} className="chip rounded-full px-3.5 h-[30px] text-[13px] font-medium">{a.label}</button>)}</div>}
          </div>
        )}
        {res.length > 0 && (
          <ul className="border-t sep p-2">
            {res.map((r, k) => (
              <li key={r.key}>
                <button onClick={r.run} onMouseEnter={() => setI(k)} className="w-full flex items-center gap-3 px-3 h-[44px] rounded-lg text-left" style={k === i ? { background: 'var(--accent)', color: '#fff' } : undefined}>
                  <span className="w-7 h-7 grid place-items-center">{r.icon ? <AppIcon id={r.icon} /> : <span className="w-6 h-6 rounded-md" style={{ background: 'var(--ring)' }} />}</span>
                  <span className="flex-1 truncate">{r.label}</span><span className="text-[12px] opacity-70">{r.sub}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
