import { useEffect, useMemo, useRef, useState, type PointerEvent as RPE } from 'react'
import { bestProjects, allProjects, content, persoProjects } from '../content'
import { useUI } from '../uiStore'
import { useDesk, type Pos } from '../deskStore'
import { DocIcon, FolderIcon } from '../icons'
import { play } from '../sound'
import { MENUBAR_H, setDark, useStore } from '../store'
import Widgets from './Widgets'

interface DeskItem { key: string; label: string; folder?: boolean; ext?: string; custom?: boolean; img?: string; run: () => void }
interface Menu { x: number; y: number; kind: 'bg' | 'icon' }

const IW = 92, IH = 98, STEP = 104
const WALLS = 4

export default function Desktop() {
  const { open, setPanel, setSetting } = useStore.getState()
  const box = useRef<HTMLDivElement>(null)
  const saved = useDesk((s) => s.saved)
  const setSaved = useDesk.getState().setSaved
  const [sel, setSel] = useState<Set<string>>(new Set())
  const [drag, setDrag] = useState<{ dx: number; dy: number } | null>(null)
  const [band, setBand] = useState<{ x: number; y: number; w: number; h: number } | null>(null)
  const [menu, setMenu] = useState<Menu | null>(null)
  const [renaming, setRenaming] = useState<string | null>(null)
  const [trashHot, setTrashHot] = useState(false)

  const preview = (q: { key: string; label: string; kind: string; lines: string[]; img?: string; run?: () => void }) => useUI.getState().setQL(q)
  const base: DeskItem[] = [
    { key: 'readme', label: 'Lisez-moi', ext: 'txt', run: () => open('readme') },
    { key: 'best', label: 'Meilleurs projets', folder: true, run: () => open('finder', { loc: 'best' }) },
    { key: 'cv', label: 'CV.pdf', ext: 'pdf', run: () => open('cv') },
    { key: 'projects', label: 'Projets', folder: true, run: () => open('finder', { loc: 'projects' }) },
    { key: 'perso', label: 'Perso', folder: true, run: () => open('finder', { loc: 'perso' }) },
  ].filter((it) => it.key !== 'perso' || persoProjects().length > 0)
  const items: DeskItem[] = [
    ...base,
    ...saved.custom.map((c): DeskItem => c.img
      ? ({ key: c.key, label: c.name, custom: true, img: c.img, run: () => preview({ key: c.key, label: saved.names[c.key] ?? c.name, kind: 'Image JPEG', lines: ['Capture d’écran'], img: c.img }) })
      : ({ key: c.key, label: c.name, folder: true, custom: true, run: () => open('finder', { loc: `empty:${saved.names[c.key] ?? c.name}` }) })),
  ].map((it) => ({ ...it, label: saved.names[it.key] ?? it.label }))

  const size = () => { const r = box.current?.getBoundingClientRect(); return { w: r?.width ?? 1200, h: r?.height ?? 800 } }
  const clamp = (p: Pos): Pos => { const { w, h } = size(); return { r: Math.max(0, Math.min(w - IW, p.r)), y: Math.max(MENUBAR_H - 4, Math.min(h - IH - 96, p.y)) } }
  const defaultPos = (i: number): Pos => {
    const { h } = size(); const perCol = Math.max(1, Math.floor((h - 44 - 110) / STEP))
    return { r: 12 + Math.floor(i / perCol) * (IW + 8), y: 44 + (i % perCol) * STEP }
  }
  const posOf = (key: string, i: number): Pos => clamp(saved.pos[key] ?? defaultPos(i))
  const positions = useMemo(() => Object.fromEntries(items.map((it, i) => [it.key, posOf(it.key, i)])), [saved, items.length]) // eslint-disable-line

  useEffect(() => { document.body.classList.toggle('trash-hot', trashHot); return () => document.body.classList.remove('trash-hot') }, [trashHot])
  const close = () => setMenu(null)
  useEffect(() => {
    if (!menu) return
    const off = () => setMenu(null)
    window.addEventListener('pointerdown', off); window.addEventListener('blur', off); window.addEventListener('resize', off)
    return () => { window.removeEventListener('pointerdown', off); window.removeEventListener('blur', off); window.removeEventListener('resize', off) }
  }, [menu])

  // Clavier : Entrée ouvre, F2 renomme, Suppr met un dossier créé à la corbeille, ⌘A sélectionne tout
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.target !== document.body && !(e.target as HTMLElement)?.closest?.('[data-icon]')) return
      if (useStore.getState().phase !== 'desktop') return
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'a') { e.preventDefault(); setSel(new Set(items.map((i) => i.key))) }
      else if (e.key === 'Escape') { setSel(new Set()); setMenu(null) }
      else if (e.key === 'Enter' && sel.size) items.filter((i) => sel.has(i.key)).forEach((i) => i.run())
      else if (e.key === ' ' && sel.size >= 1) { e.preventDefault(); const it = items.find((i) => sel.has(i.key)); if (it) describe(it) }
      else if (e.key === 'F2' && sel.size === 1) setRenaming([...sel][0])
      else if ((e.key === 'Backspace' || e.key === 'Delete') && sel.size) trash([...sel])
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })

  const describe = (it: DeskItem) => {
    const ql = (kind: string, lines: string[]) => preview({ key: it.key, label: it.label, kind, lines, run: it.run, img: it.img })
    if (it.img) { it.run(); return }
    if (it.key === 'readme') ql('Document texte', [content.tagline, content.bio])
    else if (it.key === 'cv') ql('Document PDF', ['CV d’Achille Balme', 'Développement d’applications · Jaeger-LeCoultre · CFC'])
    else if (it.key === 'best') ql('Dossier', [`${bestProjects().length} projet à la une`, ...bestProjects().map((p) => `• ${p.title}`)])
    else if (it.key === 'projects') ql('Dossier', [`${allProjects().length} projets`, ...allProjects().map((p) => `• ${p.title} · ${p.subtitle}`)])
    else if (it.key === 'perso') ql('Dossier', ['Projets personnels'])
    else ql('Dossier', ['Dossier vide'])
  }
  const trash = (keys: string[]) => {
    const del = keys.filter((k) => saved.custom.some((c) => c.key === k))
    if (!del.length) return
    play('close')
    useDesk.getState().trash(del)
    setSel(new Set())
  }
  const newFolder = (at?: { x: number; y: number }) => {
    const key = `dir-${Date.now()}`
    const { w } = size()
    const same = saved.custom.filter((c) => !c.img).length + 1
    const name = same === 1 ? 'Nouveau dossier' : `Nouveau dossier ${same}`
    const pos = at ? clamp({ r: w - at.x - IW / 2, y: at.y - 40 }) : undefined
    setSaved((s) => ({ ...s, custom: [...s.custom, { key, name }], pos: pos ? { ...s.pos, [key]: pos } : s.pos }))
    setSel(new Set([key])); setRenaming(key)
  }
  const arrange = () => setSaved((s) => ({ ...s, pos: {} }))
  const commitName = (key: string, v: string) => {
    const t = v.trim()
    setRenaming(null)
    if (t) setSaved((s) => ({ ...s, names: { ...s.names, [key]: t }, custom: s.custom.map((c) => (c.key === key ? { ...c, name: t } : c)) }))
  }

  // Sélection au lasso
  const startBand = (e: RPE) => {
    if (e.target !== e.currentTarget || e.button !== 0) return
    setPanel(null); setMenu(null)
    const o = box.current!.getBoundingClientRect()
    const x0 = e.clientX - o.left, y0 = e.clientY - o.top
    const keep = e.shiftKey || e.metaKey || e.ctrlKey ? new Set(sel) : new Set<string>()
    setSel(keep)
    const move = (ev: PointerEvent) => {
      const x = ev.clientX - o.left, y = ev.clientY - o.top
      const r = { x: Math.min(x, x0), y: Math.min(y, y0), w: Math.abs(x - x0), h: Math.abs(y - y0) }
      setBand(r)
      const next = new Set(keep)
      box.current!.querySelectorAll<HTMLElement>('[data-icon] [data-hit]').forEach((el) => {
        const b = el.getBoundingClientRect()
        const L = b.left - o.left, T = b.top - o.top
        if (L < r.x + r.w && L + b.width > r.x && T < r.y + r.h && T + b.height > r.y) next.add(el.closest<HTMLElement>('[data-icon]')!.dataset.icon!)
      })
      setSel(next)
    }
    const up = () => { setBand(null); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up) }
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up)
  }

  // Déplacement des icônes (une ou plusieurs)
  const startIcon = (key: string) => (e: RPE) => {
    if (e.button !== 0 || renaming) return
    e.stopPropagation(); setPanel(null); setMenu(null)
    const multi = e.shiftKey || e.metaKey || e.ctrlKey
    let group = sel
    if (multi) { group = new Set(sel); if (sel.has(key)) group.delete(key); else group.add(key); setSel(group); return }
    if (!sel.has(key)) { group = new Set([key]); setSel(group) }
    const sx = e.clientX, sy = e.clientY
    let moved = false
    const dock = () => document.querySelector('[data-dock="trash"]')?.getBoundingClientRect()
    const over = (x: number, y: number) => { const t = dock(); return !!t && x >= t.left - 8 && x <= t.right + 8 && y >= t.top - 8 && y <= t.bottom + 8 }
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - sx, dy = ev.clientY - sy
      if (!moved && Math.hypot(dx, dy) < 4) return
      moved = true; setDrag({ dx, dy }); setTrashHot(over(ev.clientX, ev.clientY))
    }
    const up = (ev: PointerEvent) => {
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up)
      setDrag(null); setTrashHot(false)
      if (!moved) { setSel(new Set([key])); return }
      const dx = ev.clientX - sx, dy = ev.clientY - sy
      if (over(ev.clientX, ev.clientY) && [...group].some((k) => saved.custom.some((c) => c.key === k))) { trash([...group]); return }
      setSaved((s) => {
        const pos = { ...s.pos }
        items.forEach((it, i) => { if (group.has(it.key)) pos[it.key] = clamp({ r: positions[it.key].r - dx, y: positions[it.key].y + dy }) ; void i })
        return { ...s, pos }
      })
    }
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up)
  }

  const wall = useStore((s) => s.settings.wall)
  const dark = useStore((s) => s.settings.dark)
  const menuItems = (() => {
    if (!menu) return []
    if (menu.kind === 'icon') {
      const chosen = items.filter((i) => sel.has(i.key))
      const canTrash = chosen.some((c) => c.custom)
      return [
        { label: 'Ouvrir', on: () => chosen.forEach((c) => c.run()) },
        { label: 'Aperçu rapide', hint: 'espace', on: () => chosen[0] && describe(chosen[0]) },
        ...(chosen.length === 1 ? [{ label: 'Renommer', on: () => setRenaming(chosen[0].key) }] : []),
        ...(canTrash ? [{ sep: true }, { label: 'Placer dans la corbeille', on: () => trash(chosen.map((c) => c.key)) }] : []),
      ]
    }
    return [
      { label: 'Nouveau dossier', on: () => newFolder({ x: menu.x, y: menu.y }) },
      { sep: true },
      { label: 'Capture d’écran…', on: () => setTimeout(() => useUI.getState().setShot(true), 80), hint: '⌃⇧4' },
      { label: 'Mission Control', on: () => useUI.getState().setMC(true), hint: 'F3' },
      { sep: true },
      { label: 'Changer le fond d’écran', on: () => setSetting('wall', (wall + 1) % WALLS) },
      { label: dark ? 'Passer en apparence claire' : 'Passer en apparence sombre', on: () => setDark(!dark) },
      { sep: true },
      { label: 'Ranger les icônes', on: arrange },
      { label: 'Tout sélectionner', on: () => setSel(new Set(items.map((i) => i.key))), hint: '⌘A' },
      { sep: true },
      { label: 'Réglages Système…', on: () => setPanel('cc') },
    ] as { label?: string; sep?: boolean; on?: () => void; hint?: string }[]
  })() as { label?: string; sep?: boolean; on?: () => void; hint?: string }[]

  return (
    <div ref={box} className="absolute inset-0" onPointerDown={startBand}
      onContextMenu={(e) => { if (e.target === e.currentTarget) { e.preventDefault(); setSel(new Set()); setMenu({ x: e.clientX, y: e.clientY, kind: 'bg' }) } }}>
      <Widgets />
      <div className="hidden md:block">
        {items.map((it) => {
          const p = positions[it.key]
          const on = sel.has(it.key)
          const d = drag && on ? drag : null
          return (
            <div key={it.key} data-icon={it.key} role="button" tabIndex={0} aria-label={it.label}
              onPointerDown={startIcon(it.key)} onDoubleClick={() => { if (!renaming) it.run() }}
              onContextMenu={(e) => { e.preventDefault(); e.stopPropagation(); if (!on) setSel(new Set([it.key])); setMenu({ x: e.clientX, y: e.clientY, kind: 'icon' }) }}
              className="absolute flex flex-col items-center gap-[3px] outline-none select-none touch-none"
              style={{ right: p.r, top: p.y, width: IW, transform: d ? `translate(${d.dx}px, ${d.dy}px)` : undefined, zIndex: d ? 30 : 1, opacity: d && trashHot && it.custom ? 0.55 : 1, transition: d ? 'none' : undefined, cursor: 'default' }}>
              <span data-hit className="rounded-[8px] p-[5px] flex items-end justify-center h-[68px] min-w-[68px]" style={{ background: on ? 'rgba(255,255,255,.2)' : 'transparent' }}>
                {it.img ? <img src={it.img} alt="" draggable={false} className="h-[54px] w-[76px] object-cover rounded-[3px] self-center" style={{ border: '2px solid #fff', boxShadow: '0 2px 10px rgba(0,0,0,.5)' }} /> : it.folder ? <FolderIcon size={54} /> : <DocIcon size={56} label={it.ext} />}
              </span>
              <span className="text-[12px] leading-[16px] text-center font-semibold max-w-full" style={{ color: '#fff', textShadow: on ? 'none' : '0 1px 3px rgba(0,0,0,.55)' }}>
                {renaming === it.key ? (
                  <input autoFocus defaultValue={it.label} onFocus={(e) => e.target.select()} onPointerDown={(e) => e.stopPropagation()} onDoubleClick={(e) => e.stopPropagation()}
                    onBlur={(e) => commitName(it.key, e.target.value)}
                    onKeyDown={(e) => { e.stopPropagation(); if (e.key === 'Enter') commitName(it.key, (e.target as HTMLInputElement).value); if (e.key === 'Escape') setRenaming(null) }}
                    className="w-[88px] rounded-[4px] px-1 text-center outline-none selectable" style={{ background: '#fff', color: '#000', boxShadow: '0 0 0 2px var(--accent)' }} />
                ) : (
                  <span className="rounded-[5px] px-[5px] py-[1px]" style={{ background: on ? 'var(--accent)' : 'transparent', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>{it.label}</span>
                )}
              </span>
            </div>
          )
        })}
      </div>
      {band && <div className="marquee" style={{ left: band.x, top: band.y, width: band.w, height: band.h }} />}
      {menu && (
        <div data-panel onPointerDown={(e) => e.stopPropagation()} onContextMenu={(e) => e.preventDefault()}
          className="glass glass-menu pop-in fixed min-w-[230px] rounded-xl p-1.5 z-[960]"
          style={{ left: Math.min(menu.x, window.innerWidth - 246), top: Math.min(menu.y, window.innerHeight - (menu.kind === 'bg' ? 260 : 130)), transformOrigin: 'top left' }}>
          {menuItems.map((m, i) => m.sep
            ? <div key={i} className="my-1.5 h-px sep border-t" />
            : <button key={i} onClick={() => { close(); m.on?.() }} className="w-full text-left flex items-center justify-between px-3 h-[26px] rounded-md text-[13px] hover:bg-[var(--accent)] hover:text-white">
                <span className="whitespace-nowrap">{m.label}</span>{m.hint && <span className="opacity-60 text-[12px] ml-6">{m.hint}</span>}
              </button>)}
        </div>
      )}
    </div>
  )
}
