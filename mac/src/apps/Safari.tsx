import { memo, useEffect, useRef, useState } from 'react'
import { content, projectById, type Project } from '../content'
import { IChevL, IChevR, IGlobe, ILock, IPlus, IShare } from '../icons'
import type { AppProps } from './types'

const cover = (p: Project) => (p.cover ? `url(${p.cover}) center/cover` : p.gradient)

function ProjectPage({ p }: { p: Project }) {
  return (
    <article className="selectable">
      <header className="relative h-[250px] flex items-end p-8" style={{ background: cover(p) }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,.55), transparent 65%)' }} />
        <div className="relative text-white">
          <div className="text-[12px] tracking-[.14em] font-semibold opacity-80">{p.category.toUpperCase()} · {p.year}</div>
          <h1 className="text-[34px] font-extrabold leading-tight tracking-tight">{p.title}</h1>
          <p className="opacity-85 text-[15px]">{p.subtitle}</p>
        </div>
      </header>
      <div className="max-w-[720px] mx-auto px-8 py-8">
        <h2 className="text-[13px] font-bold tracking-[.12em] dim mb-2">CONTEXTE</h2>
        <p className="text-[16px] leading-relaxed">{p.context}</p>
        <p className="text-[15px] leading-relaxed mt-3 dim">{p.role}</p>
        {p.stats.length > 0 && (
          <div className="grid gap-3 mt-7" style={{ gridTemplateColumns: `repeat(${Math.min(p.stats.length, 3)}, 1fr)` }}>
            {p.stats.map((s) => (
              <div key={s.label} className="chip rounded-2xl p-4">
                <div className="text-[22px] font-bold leading-tight">{s.value}</div>
                <div className="dim text-[12.5px] mt-1.5">{s.label}</div>
              </div>
            ))}
          </div>
        )}
        {p.work.length > 0 && (<>
          <h2 className="text-[13px] font-bold tracking-[.12em] dim mt-8 mb-2">CE QUE J’AI FAIT</h2>
          <ul className="space-y-1.5 text-[15px] leading-relaxed list-disc pl-5">{p.work.map((w) => <li key={w}>{w}</li>)}</ul>
        </>)}
        {p.result.length > 0 && (<>
          <h2 className="text-[13px] font-bold tracking-[.12em] dim mt-8 mb-2">RÉSULTAT</h2>
          <ul className="space-y-1.5 text-[15px] leading-relaxed list-disc pl-5">{p.result.map((w) => <li key={w}>{w}</li>)}</ul>
        </>)}
        <h2 className="text-[13px] font-bold tracking-[.12em] dim mt-8 mb-2">OUTILS</h2>
        <div className="flex flex-wrap gap-2">{p.tools.map((t) => <span key={t} className="chip rounded-full px-3 py-1 text-[12.5px]">{t}</span>)}</div>
        {p.images.length > 0 ? (<>
          <h2 className="text-[13px] font-bold tracking-[.12em] dim mt-8 mb-2">IMAGES</h2>
          <div className="grid gap-3 items-start" style={{ gridTemplateColumns: '3fr 1fr' }}>
            {p.images.map((im) => <img key={im.src} src={im.src} alt={im.alt} loading="lazy" className="w-full rounded-xl border sep" />)}
          </div>
        </>) : p.internal ? (
          <p className="dim text-[13.5px] mt-8">Application interne : pas de captures publiques, par confidentialité.</p>
        ) : null}
        <div className="flex flex-wrap gap-3 mt-8">
          {p.url && !p.url.startsWith('/') && <a href={p.url} target="_blank" rel="noreferrer" className="inline-block rounded-full px-5 py-2.5 text-white font-medium" style={{ background: 'var(--accent-strong)' }}>Voir le site ↗</a>}
          {p.devUrl && <a href={p.devUrl} target="_blank" rel="noreferrer" className="chip inline-block rounded-full px-5 py-2.5 font-medium">Version de travail ↗</a>}
        </div>
      </div>
    </article>
  )
}

type Page = { k: 'home' } | { k: 'project'; id: string } | { k: 'web'; url: string } | { k: 'search'; q: string }
interface Tab { id: number; stack: Page[]; i: number; n: number }

const SITES: { label: string; url: string; hint: string }[] = [
  { label: 'Wikipédia', url: 'https://fr.wikipedia.org', hint: 'Encyclopédie' },
  { label: 'OpenStreetMap', url: 'https://www.openstreetmap.org/export/embed.html?bbox=6.80%2C46.44%2C6.88%2C46.48&layer=mapnik', hint: 'Carte de Vevey' },
]

function toUrl(raw: string): string | null {
  const t = raw.trim()
  if (/\s/.test(t) || !t) return null
  if (/^https?:\/\//i.test(t)) return t
  if (/^[\w-]+(\.[\w-]+)+(\/.*)?$/.test(t)) return `https://${t}`
  return null
}

function resolve(raw: string): Page {
  const t = raw.trim()
  if (!t) return { k: 'home' }
  const low = t.toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '')
  if (low === content.domain || low === content.domain + '/') return { k: 'home' }
  const proj = content.projects.find((p) => low.endsWith(`/projets/${p.id}`) || p.title.toLowerCase() === low || p.id === low)
  if (proj) return { k: 'project', id: proj.id }
  const url = toUrl(t)
  return url ? { k: 'web', url } : { k: 'search', q: t }
}

const label = (pg: Page) => {
  if (pg.k === 'home') return 'Favoris'
  if (pg.k === 'project') return projectById(pg.id)?.title ?? 'Projet'
  if (pg.k === 'search') return `Recherche : ${pg.q}`
  try { return new URL(pg.url).hostname.replace(/^www\./, '') } catch { return pg.url }
}
const addr = (pg: Page) => {
  if (pg.k === 'home') return content.domain
  if (pg.k === 'project') return `${content.domain}/projets/${pg.id}`
  if (pg.k === 'search') return pg.q
  return pg.url.replace(/^https?:\/\//, '').replace(/\/$/, '')
}

function WebPage({ url, n }: { url: string; n: number }) {
  return (
    <div className="h-full flex flex-col">
      <div className="flex-none flex items-center gap-3 px-4 py-2 text-[12.5px] border-b sep" style={{ background: 'var(--win2)' }}>
        <span className="dim flex-1 min-w-0">Certains sites interdisent l'affichage dans une page. S'il reste blanc, ouvre-le dans un vrai onglet.</span>
        <a href={url} target="_blank" rel="noreferrer" className="rounded-full px-3 py-1 text-white font-medium whitespace-nowrap" style={{ background: 'var(--accent-strong)' }}>Ouvrir ↗</a>
      </div>
      <iframe key={`${url}-${n}`} src={url} title={url} className="flex-1 min-h-0 w-full border-0 bg-white" referrerPolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" />
    </div>
  )
}

function Home({ go }: { go: (pg: Page) => void }) {
  return (
    <div className="max-w-[760px] mx-auto px-8 py-10">
      <h1 className="text-[26px] font-bold mb-1">Favoris</h1>
      <p className="dim mb-6">Mes projets s'ouvrent ici. Tape une adresse ou un mot dans la barre pour naviguer.</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {content.projects.map((pr) => (
          <button key={pr.id} onClick={() => go({ k: 'project', id: pr.id })} className="text-left group">
            <div className="aspect-[16/10] rounded-2xl transition-transform group-hover:scale-[1.03]" style={{ background: cover(pr) }} />
            <div className="mt-2 text-[13px] font-medium truncate">{pr.title}</div>
            <div className="dim text-[12px] truncate">{pr.subtitle}</div>
          </button>
        ))}
      </div>
      <h2 className="text-[13px] font-bold tracking-[.12em] dim mt-10 mb-3">LIENS</h2>
      <div className="flex flex-wrap gap-2.5">
        {content.github && <a className="chip rounded-full px-4 py-2 text-[13.5px]" href={content.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
        {content.linkedin && <a className="chip rounded-full px-4 py-2 text-[13.5px]" href={content.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
        {SITES.map((st) => <button key={st.url} className="chip rounded-full px-4 py-2 text-[13.5px]" onClick={() => go({ k: 'web', url: st.url })}>{st.label} <span className="dim text-[12px]">· {st.hint}</span></button>)}
      </div>
    </div>
  )
}

function Search({ q, go }: { q: string; go: (pg: Page) => void }) {
  const l = q.toLowerCase()
  const res = content.projects.filter((p) => `${p.title} ${p.subtitle} ${p.category} ${p.tools.join(' ')}`.toLowerCase().includes(l))
  return (
    <div className="max-w-[640px] mx-auto px-8 py-10">
      <h1 className="text-[22px] font-bold mb-4">Résultats pour « {q} »</h1>
      {res.length === 0 && <p className="dim mb-4">Aucun projet ne correspond.</p>}
      <div className="flex flex-col gap-2 mb-6">
        {res.map((p) => (
          <button key={p.id} onClick={() => go({ k: 'project', id: p.id })} className="chip rounded-xl p-3 text-left flex items-center gap-3">
            <span className="w-14 h-9 rounded-lg flex-none" style={{ background: cover(p) }} />
            <span className="min-w-0"><span className="block text-[14px] font-medium truncate">{p.title}</span><span className="block dim text-[12.5px] truncate">{p.subtitle}</span></span>
          </button>
        ))}
      </div>
      <a className="inline-block rounded-full px-5 py-2.5 text-white font-medium" style={{ background: 'var(--accent-strong)' }} href={`https://duckduckgo.com/?q=${encodeURIComponent(q)}`} target="_blank" rel="noreferrer">Chercher sur le web ↗</a>
    </div>
  )
}

function Safari({ payload, nonce }: AppProps) {
  const seq = useRef(1)
  const input = useRef<HTMLInputElement>(null)
  const focusNext = useRef(false)
  const first = (): Page => (payload?.projectId ? { k: 'project', id: payload.projectId } : { k: 'home' })
  const [tabs, setTabs] = useState<Tab[]>(() => [{ id: 0, stack: [first()], i: 0, n: 0 }])
  const [cur, setCur] = useState(0)
  const [text, setText] = useState<string | null>(null) // null = pas en cours de saisie
  const tab = tabs.find((t) => t.id === cur) ?? tabs[0]
  const page = tab.stack[tab.i]
  const upd = (id: number, f: (t: Tab) => Tab) => setTabs((ts) => ts.map((t) => (t.id === id ? f(t) : t)))
  const go = (pg: Page) => { setText(null); upd(tab.id, (t) => ({ ...t, stack: [...t.stack.slice(0, t.i + 1), pg], i: t.i + 1 })) }
  const newTab = () => { const id = seq.current++; setTabs((ts) => [...ts, { id, stack: [{ k: 'home' }], i: 0, n: 0 }]); setCur(id); setText(''); focusNext.current = true }
  const closeTab = (id: number) => {
    if (tabs.length === 1) { upd(id, (t) => ({ ...t, stack: [{ k: 'home' }], i: 0 })); return }
    const idx = tabs.findIndex((t) => t.id === id)
    const rest = tabs.filter((t) => t.id !== id)
    setTabs(rest)
    if (cur === id) setCur(rest[Math.min(idx, rest.length - 1)].id)
  }
  useEffect(() => { if (nonce > 0 && payload?.projectId) go({ k: 'project', id: payload.projectId }) }, [nonce]) // eslint-disable-line
  useEffect(() => { if (focusNext.current) { focusNext.current = false; input.current?.focus() } }, [cur, tabs.length])
  const p = page.k === 'project' ? projectById(page.id) : undefined
  const shown = text ?? addr(page)

  return (
    <>
      <div className="h-[56px] flex-none flex items-center gap-3 pl-[92px] pr-4 border-b sep" data-drag style={{ background: 'var(--win2)' }}>
        <div className="flex">
          <button aria-label="Précédent" disabled={tab.i === 0} onClick={() => upd(tab.id, (t) => ({ ...t, i: t.i - 1 }))} className="w-7 h-8 grid place-items-center disabled:opacity-30"><IChevL size={18} /></button>
          <button aria-label="Suivant" disabled={tab.i >= tab.stack.length - 1} onClick={() => upd(tab.id, (t) => ({ ...t, i: t.i + 1 }))} className="w-7 h-8 grid place-items-center disabled:opacity-30"><IChevR size={18} /></button>
        </div>
        <form className="chip flex-1 max-w-[560px] mx-auto h-[34px] rounded-full flex items-center gap-1.5 px-3 text-[13px] min-w-0" data-nodrag
          onSubmit={(e) => { e.preventDefault(); go(resolve(shown)); (document.activeElement as HTMLElement | null)?.blur() }}>
          {page.k === 'web' ? <IGlobe size={13} className="dim flex-none" /> : <ILock size={13} className="dim flex-none" />}
          <input ref={input} aria-label="Adresse" value={shown} onChange={(e) => setText(e.target.value)} onFocus={(e) => { setText(shown); e.target.select() }} onBlur={() => setText(null)}
            placeholder="Rechercher ou saisir un site" spellCheck={false} autoCapitalize="off" autoCorrect="off"
            className="flex-1 min-w-0 bg-transparent outline-none text-center focus:text-left" />
          {page.k === 'web' && <button type="button" aria-label="Recharger" className="dim flex-none" onMouseDown={(e) => e.preventDefault()} onClick={() => upd(tab.id, (t) => ({ ...t, n: t.n + 1 }))}>↻</button>}
        </form>
        <a aria-label="Ouvrir dans un vrai onglet" title="Ouvrir dans un vrai onglet" className="dim" href={page.k === 'web' ? page.url : '/'} target="_blank" rel="noreferrer"><IShare size={18} /></a>
        <button aria-label="Nouvel onglet" onClick={newTab} className="dim"><IPlus size={18} /></button>
      </div>

      {tabs.length > 1 && (
        <div className="h-[34px] flex-none flex items-stretch gap-1 px-2 pt-1 border-b sep overflow-x-auto" style={{ background: 'var(--win2)' }} data-nodrag>
          {tabs.map((t) => (
            <div key={t.id} role="tab" aria-selected={t.id === cur} onClick={() => { setCur(t.id); setText(null) }}
              className={`group flex items-center gap-1.5 pl-3 pr-1.5 rounded-t-lg text-[12.5px] min-w-[110px] max-w-[200px] flex-1 cursor-default ${t.id === cur ? 'chip' : 'dim'}`}>
              <span className="truncate flex-1">{label(t.stack[t.i])}</span>
              <button aria-label="Fermer l'onglet" onClick={(e) => { e.stopPropagation(); closeTab(t.id) }} className="w-4 h-4 rounded grid place-items-center opacity-60 hover:opacity-100 hover:bg-white/10">×</button>
            </div>
          ))}
        </div>
      )}

      <div className="flex-1 min-h-0 scroll" style={{ background: 'var(--win)', overflowY: page.k === 'web' ? 'hidden' : undefined }}>
        {page.k === 'project' && p ? <ProjectPage p={p} /> : page.k === 'web' ? <WebPage url={page.url} n={tab.n} /> : page.k === 'search' ? <Search q={page.q} go={go} /> : <Home go={go} />}
      </div>
    </>
  )
}
export default memo(Safari)
