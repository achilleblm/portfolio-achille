import { memo, useEffect, useMemo, useState, type ReactNode } from 'react'
import { allProjects, bestProjects, categories, content, persoProjects, projectById, type Category, type Project } from '../content'
import { DocIcon, FolderIcon, IChevL, IChevR, IClock, IDesktop, IFilm, IFolder, IGallery, IGlobe, IGrid, IImage, IList, IPen, ISearch, IStar } from '../icons'
import { useStore, type AppId } from '../store'
import type { AppProps } from './types'

type Loc = 'recents' | 'best' | 'projects' | 'perso' | 'desktop' | `cat:${Category}` | `project:${string}` | `empty:${string}`
interface Item { key: string; kind: 'project' | 'folder' | 'file' | 'bts' | 'page'; label: string; sub?: string; project?: Project; loc?: Loc; app?: AppId; ext?: string; type: string; year?: number }

const plural = (n: number) => `${n} ${n > 1 ? 'éléments' : 'élément'}`
const nItems = (p: Project) => plural(p.behindTheScenes.length + 1)
const asItem = (p: Project): Item => ({ key: p.id, kind: 'project', label: p.title, sub: nItems(p), project: p, type: 'Dossier', year: p.year })

function labelOf(loc: Loc): string {
  if (loc === 'recents') return 'Récents'
  if (loc === 'best') return 'Meilleurs projets'
  if (loc === 'projects') return 'Projets'
  if (loc === 'perso') return 'Perso'
  if (loc === 'desktop') return 'Bureau'
  if (loc.startsWith('cat:')) return loc.slice(4)
  if (loc.startsWith('empty:')) return loc.slice(6)
  return projectById(loc.slice(8))?.title ?? 'Projet'
}

function itemsOf(loc: Loc): Item[] {
  if (loc.startsWith('empty:')) return []
  if (loc === 'recents') return [...content.projects].sort((a, b) => b.year - a.year).slice(0, 8).map(asItem)
  if (loc === 'best') return bestProjects().map(asItem)
  if (loc === 'projects') return allProjects().map(asItem)
  if (loc === 'perso') return persoProjects().map(asItem)
  if (loc.startsWith('cat:')) return content.projects.filter((p) => p.category === loc.slice(4)).map(asItem)
  if (loc === 'desktop')
    return [
      { key: 'readme', kind: 'file', label: 'Lisez-moi', app: 'readme', type: 'Document', ext: 'txt' },
      { key: 'cv', kind: 'file', label: 'CV Achille Balme.pdf', app: 'cv', type: 'Document PDF', ext: 'pdf' },
      { key: 'f-best', kind: 'folder', label: 'Meilleurs projets', loc: 'best', sub: plural(bestProjects().length), type: 'Dossier' },
      { key: 'f-proj', kind: 'folder', label: 'Projets', loc: 'projects', sub: plural(allProjects().length), type: 'Dossier' },
      ...(persoProjects().length ? [{ key: 'f-perso', kind: 'folder', label: 'Perso', loc: 'perso', sub: plural(persoProjects().length), type: 'Dossier' } as Item] : []),
    ]
  const p = projectById(loc.slice(8))
  if (!p) return []
  return [
    { key: 'page', kind: 'page', label: 'Page du projet', sub: 'Ouvrir dans Safari', project: p, type: 'Page web', ext: 'html' },
    ...p.behindTheScenes.map((b): Item => ({ key: b.name + b.ext, kind: 'bts', label: `${b.name}.${b.ext}`, ext: b.ext, type: `Fichier ${b.ext.toUpperCase()}` })),
  ]
}

const catIcon: Record<Category, (p: { size?: number }) => ReactNode> = { Photo: IImage, 'Vidéo & motion': IFilm, Web: IGlobe, Design: IPen }

function Finder({ payload, nonce }: AppProps) {
  const open = useStore((s) => s.open)
  const [hist, setHist] = useState<{ stack: Loc[]; i: number }>({ stack: [(payload?.loc as Loc) ?? 'best'], i: 0 })
  const [view, setView] = useState<'grid' | 'list' | 'gallery'>('grid')
  const [query, setQuery] = useState('')
  const [sel, setSel] = useState<string | null>(null)
  const loc = hist.stack[hist.i]

  const go = (l: Loc) => {
    if (l === loc) return
    setHist((h) => ({ stack: [...h.stack.slice(0, h.i + 1), l], i: h.i + 1 }))
    setSel(null); setQuery('')
  }
  useEffect(() => { if (payload?.loc && nonce > 0) go(payload.loc as Loc) }, [nonce]) // eslint-disable-line

  const items = useMemo(() => itemsOf(loc).filter((it) => it.label.toLowerCase().includes(query.toLowerCase())), [loc, query])

  const activate = (it: Item) => {
    if (it.kind === 'project' && it.project) go(`project:${it.project.id}`)
    else if (it.kind === 'folder' && it.loc) go(it.loc)
    else if (it.kind === 'file' && it.app) open(it.app)
    else if (it.kind === 'page' && it.project) open('safari', { projectId: it.project.id })
  }

  const side = (l: Loc, label: string, icon: ReactNode, count?: number) => {
    const on = loc === l || (!!parent && parent === l)
    return (
      <button key={l} onClick={() => go(l)} className={`w-full flex items-center gap-2.5 px-2.5 h-[30px] rounded-lg text-[13px] ${on ? 'chip' : 'hoverable'}`}>
        <span style={{ color: 'var(--accent)' }}>{icon}</span>
        <span className="flex-1 text-left truncate">{label}</span>
        {count !== undefined && <span className="dim text-[12px]">{count}</span>}
      </button>
    )
  }

  // Dossier parent d'un projet : le dernier dossier visité avant lui (sinon « Meilleurs projets »)
  const parentOf = (i: number): Loc => { for (let k = i - 1; k >= 0; k--) if (!hist.stack[k].startsWith('project:')) return hist.stack[k]; return 'best' }
  const parent = loc.startsWith('project:') ? parentOf(hist.i) : null
  const crumbs: { label: string; to?: Loc }[] = [
    { label: 'Macintosh HD', to: 'projects' }, { label: 'Utilisateurs', to: 'projects' }, { label: content.firstName.toLowerCase(), to: 'projects' },
    ...(parent ? [{ label: labelOf(parent), to: parent }, { label: labelOf(loc) }] : [{ label: labelOf(loc) }]),
  ]
  useEffect(() => {
    const el = document.activeElement
    const onKey = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || (el && el.tagName === 'INPUT')) return
      if (!document.querySelector('.win.active [data-finder]')) return
      if (e.key === '[' && hist.i > 0) { e.preventDefault(); setHist((h) => ({ ...h, i: h.i - 1 })) }
      else if (e.key === ']' && hist.i < hist.stack.length - 1) { e.preventDefault(); setHist((h) => ({ ...h, i: h.i + 1 })) }
      else if (e.key === 'ArrowUp' && parent) { e.preventDefault(); go(parent) }
      else if (e.key === 'ArrowDown' && sel) { const it = items.find((x) => x.key === sel); if (it) { e.preventDefault(); activate(it) } }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })
  const count = items.length

  return (
    <div className="flex flex-1 min-h-0" data-finder>
      {/* Barre latérale */}
      <aside className="sidebar-glass hidden sm:flex w-[210px] flex-none pt-[52px] px-2.5 pb-3 border-r sep flex-col gap-0.5 scroll" data-drag>
        <div className="dim text-[11.5px] font-semibold px-2.5 pt-1 pb-1">Favoris</div>
        {side('recents', 'Récents', <IClock size={17} />)}
        {side('best', 'Meilleurs projets', <IStar size={17} />, bestProjects().length)}
        {side('projects', 'Projets', <IFolder size={17} />, allProjects().length)}
        {persoProjects().length > 0 && side('perso', 'Perso', <IImage size={17} />, persoProjects().length)}
        {side('desktop', 'Bureau', <IDesktop size={17} />)}
        <div className="dim text-[11.5px] font-semibold px-2.5 pt-4 pb-1">Catégories</div>
        {categories.map((c) => { const I = catIcon[c]; return side(`cat:${c}`, c, <I size={17} />, content.projects.filter((p) => p.category === c).length) })}
      </aside>

      {/* Contenu */}
      <section className="flex-1 min-w-0 flex flex-col" style={{ background: 'var(--win)' }}>
        <div className="h-[56px] flex-none flex items-center gap-3 pl-[88px] pr-4 sm:pl-4" data-drag>
          <div className="chip rounded-full flex items-center h-[34px] px-1">
            <button aria-label="Précédent" disabled={hist.i === 0} onClick={() => setHist((h) => ({ ...h, i: h.i - 1 }))} className="w-8 h-8 grid place-items-center rounded-full disabled:opacity-30 hoverable"><IChevL size={17} /></button>
            <button aria-label="Suivant" disabled={hist.i >= hist.stack.length - 1} onClick={() => setHist((h) => ({ ...h, i: h.i + 1 }))} className="w-8 h-8 grid place-items-center rounded-full disabled:opacity-30 hoverable"><IChevR size={17} /></button>
          </div>
          <h2 className="text-[17px] font-bold truncate flex-1 min-w-0 pointer-events-none">{labelOf(loc)}</h2>
          <div className="chip rounded-full flex items-center h-[34px] px-1 gap-0.5" data-nodrag>
            {([['grid', IGrid, 'Icônes'], ['list', IList, 'Liste'], ['gallery', IGallery, 'Galerie']] as const).map(([v, I, l]) => (
              <button key={v} aria-label={l} aria-pressed={view === v} onClick={() => setView(v)} className={`w-8 h-7 grid place-items-center rounded-full ${view === v ? 'bg-[var(--ring)]' : ''}`}><I size={17} /></button>
            ))}
          </div>
          <label className="chip rounded-full hidden sm:flex items-center gap-2 h-[34px] px-3 w-[190px]" data-nodrag>
            <ISearch size={15} className="dim" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher" className="bg-transparent outline-none w-full text-[13px] placeholder:text-[var(--dim)] selectable" />
          </label>
        </div>

        <div className="sm:hidden flex gap-2 overflow-x-auto px-4 pb-2 flex-none" data-nodrag>
          {([['recents', 'Récents'], ['best', 'Meilleurs projets'], ['projects', 'Projets'], ...(persoProjects().length ? [['perso', 'Perso']] : []), ['desktop', 'Bureau'], ...categories.map((c) => [`cat:${c}`, c])] as [Loc, string][]).map(([l, t]) => (
            <button key={l} onClick={() => go(l)} className="rounded-full px-3.5 h-[30px] whitespace-nowrap text-[13px] flex-none" style={{ background: loc === l ? 'var(--accent)' : 'var(--chip)', color: loc === l ? '#fff' : 'var(--text)' }}>{t}</button>
          ))}
        </div>
        <div className="flex-1 min-h-0 scroll p-5" onClick={() => setSel(null)}>
          {count === 0 && <p className="dim text-center mt-16">Aucun élément</p>}
          {view !== 'list' ? (
            <div className="flex flex-wrap gap-x-2 gap-y-3 content-start">
              {items.map((it) => (
                <button key={it.key} onClick={(e) => { e.stopPropagation(); setSel(it.key) }} onDoubleClick={() => activate(it)}
                  className="flex flex-col items-center gap-1.5 p-2 rounded-xl text-center" style={{ width: view === 'gallery' ? 170 : 128, background: sel === it.key ? 'var(--chip)' : 'transparent' }}>
                  <div className="flex items-end justify-center" style={{ height: view === 'gallery' ? 118 : 84 }}>
                    {it.kind === 'project' || it.kind === 'folder' ? <FolderIcon size={view === 'gallery' ? 104 : 74} cover={it.project?.cover ? `url(${it.project.cover})` : it.project?.gradient} />
                      : it.kind === 'page' ? <FolderIcon size={view === 'gallery' ? 104 : 74} cover={it.project?.gradient} />
                      : <DocIcon size={view === 'gallery' ? 104 : 74} label={it.ext} />}
                  </div>
                  <span className="text-[12.5px] leading-tight line-clamp-2 px-1 rounded" style={sel === it.key ? { background: 'var(--accent)', color: '#fff' } : undefined}>{it.label}</span>
                  {it.sub && <span className="text-[11.5px]" style={{ color: 'var(--accent)' }}>{it.sub}</span>}
                </button>
              ))}
            </div>
          ) : (
            <table className="w-full text-[13px]">
              <thead><tr className="dim text-left text-[12px]"><th className="font-medium pb-2">Nom</th><th className="font-medium pb-2">Type</th><th className="font-medium pb-2 w-16">Année</th></tr></thead>
              <tbody>
                {items.map((it, i) => (
                  <tr key={it.key} onClick={(e) => { e.stopPropagation(); setSel(it.key) }} onDoubleClick={() => activate(it)} className={i % 2 ? '' : 'chip'} style={sel === it.key ? { background: 'var(--accent)', color: '#fff' } : undefined}>
                    <td className="py-1.5 pl-2 rounded-l-md">{it.label}</td><td>{it.type}</td><td className="rounded-r-md">{it.year ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <footer className="h-[30px] flex-none border-t sep flex items-center gap-1.5 px-4 text-[12px] dim">
          <div className="flex-1 flex items-center gap-1 min-w-0 overflow-hidden whitespace-nowrap">
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-1">
                {i > 0 && <IChevR size={11} />}
                {c.to && i < crumbs.length - 1
                  ? <button onClick={() => c.to && go(c.to)} className="flex items-center gap-1 rounded px-0.5 hover:text-[var(--text)]"><IFolder size={13} /><span>{c.label}</span></button>
                  : <span className="flex items-center gap-1 text-[var(--text)]"><IFolder size={13} /><span>{c.label}</span></span>}
              </span>
            ))}
          </div>
          <span>{count} élément{count > 1 ? 's' : ''}</span>
        </footer>
      </section>
    </div>
  )
}
export default memo(Finder)
