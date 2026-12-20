import { notify, useUI } from '../uiStore'
import { useState, type ReactNode } from 'react'
import { categories, content } from '../content'
import { useNow, fmtBarDate, fmtBarTime, useViewport } from '../hooks'
import { ISearch, IShield, IToggles, IWifi } from '../icons'
import { useStore } from '../store'
import Battery from './Battery'
import { setAnchor } from './StatusMenus'
import Signal from './Signal'

interface Item { label: string; href?: string; onClick?: () => void; disabled?: boolean; sep?: boolean; hint?: string }

function Dropdown({ items, left }: { items: Item[]; left: number }) {
  return (
    <div data-panel className="glass glass-menu pop-in fixed top-[34px] min-w-[240px] rounded-xl p-1.5 z-[960]" style={{ left, transformOrigin: 'top left' }}>
      {items.map((it, i) => it.sep
        ? <div key={i} className="my-1.5 h-px sep border-t" />
        : <button key={i} disabled={it.disabled} onClick={it.onClick} className="w-full text-left flex items-center justify-between px-3 h-[26px] rounded-md text-[13px] disabled:opacity-40 enabled:hover:bg-[var(--accent)] enabled:hover:text-white">
            <span className="whitespace-nowrap">{it.label}</span>{it.hint && <span className="opacity-60 text-[12px] ml-6 whitespace-nowrap">{it.hint}</span>}
          </button>)}
    </div>
  )
}

type Key = 'apple' | 'name' | 'projects' | 'about' | 'contact'

export default function MenuBar() {
  const now = useNow(1000)
  const { w } = useViewport()
  const panel = useStore((s) => s.panel)
  const classic = useStore((s) => s.classic)
  const vpn = useStore((s) => s.settings.vpn)
  const wifi = useStore((s) => s.settings.wifi)
  const { togglePanel, setPanel, open, lock, sleep, restart, shutdown, quit, closeAll, minimizeAll, setClassic } = useStore.getState()
  const [pos, setPos] = useState<Record<Key, number>>({ apple: 0, name: 0, projects: 0, about: 0, contact: 0 })
  const [copied, setCopied] = useState(false)
  const small = w < 760

  const track = (k: Key) => (el: HTMLElement | null) => { if (el) { const r = el.getBoundingClientRect(); if (Math.abs(r.left - pos[k]) > 1) setPos((p) => ({ ...p, [k]: r.left })) } }
  const run = (fn: () => void) => () => { setPanel(null); fn() }
  const link = (url: string) => run(() => { window.open(url, '_blank', 'noopener') })
  const copy = async () => {
    try { await navigator.clipboard.writeText(content.email); setCopied(true); notify({ title: 'Adresse copiée', body: content.email, icon: 'mail', app: 'Presse-papiers' }); setTimeout(() => { setCopied(false); setPanel(null) }, 900) } catch { setPanel(null) }
  }
  const sep: Item = { sep: true, label: '' }

  const apple: Item[] = [
    { label: 'À propos de ce Mac', onClick: run(() => open('about')) },
    { label: 'Réglages Système…', onClick: () => setPanel('cc') },
    sep,
    { label: 'Suspendre l’activité', onClick: run(sleep) },
    { label: 'Redémarrer…', onClick: run(restart) },
    { label: 'Éteindre…', onClick: run(shutdown) },
    sep,
    { label: 'Verrouiller l’écran', onClick: run(lock), hint: '⌃⌘Q' },
    { label: 'Quitter le Mac…', onClick: run(quit), hint: '⇧⌘Q' },
  ]
  const nameMenu: Item[] = [
    { label: 'À propos de moi', onClick: run(() => open('readme')) },
    { label: 'Mon CV', onClick: run(() => open('cv')) },
    sep,
    ...(w < 720 && classic ? [{ label: 'Ouvrir la vue mobile', onClick: run(() => setClassic(false)) }] : []),
    { label: 'Mission Control', onClick: run(() => useUI.getState().setMC(true)), hint: 'F3' },
    { label: 'Afficher le bureau', onClick: run(minimizeAll) },
    { label: 'Capture d’écran…', onClick: run(() => setTimeout(() => useUI.getState().setShot(true), 80)), hint: '⌃⇧4' },
    { label: 'Fermer toutes les fenêtres', onClick: run(closeAll) },
  ]
  const projectsMenu: Item[] = [
    { label: 'Tous les projets', onClick: run(() => open('finder', { loc: 'projects' })) },
    sep,
    ...categories.map((c) => ({ label: `${c} (${content.projects.filter((p) => p.category === c).length})`, onClick: run(() => open('finder', { loc: `cat:${c}` })) })),
    sep,
    ...content.projects.map((p) => ({ label: p.title, onClick: run(() => open('safari', { projectId: p.id })) })),
  ]
  const aboutMenu: Item[] = [
    { label: 'À propos', onClick: run(() => open('readme')) },
    { label: 'Parcours', onClick: run(() => open('notes', { noteId: 'parcours' })) },
    { label: 'Compétences', onClick: run(() => open('notes', { noteId: 'competences' })) },
    { label: 'Outils', onClick: run(() => open('notes', { noteId: 'outils' })) },
    sep,
    { label: 'Mon CV', onClick: run(() => open('cv')) },
  ]
  const contactMenu: Item[] = [
    { label: 'M’écrire', onClick: run(() => open('mail')) },
    { label: copied ? 'Adresse copiée ✓' : 'Copier mon adresse e-mail', onClick: copy },
    sep,
    { label: 'LinkedIn ↗', onClick: content.linkedin ? link(content.linkedin) : undefined, disabled: !content.linkedin },
    { label: 'GitHub ↗', onClick: content.github ? link(content.github) : undefined, disabled: !content.github },
    sep,
    { label: 'Mon CV', onClick: run(() => open('cv')) },
  ]
  const mi = (label: ReactNode, key: Key, bold = false) => (
    <button key={key} ref={track(key)} data-panel onClick={() => togglePanel(key)} className={`px-2.5 h-[24px] rounded-md whitespace-nowrap ${bold ? 'font-bold' : ''}`} style={panel === key ? { background: 'var(--chip)' } : undefined}>{label}</button>
  )
  const menus: Record<Key, Item[]> = { apple, name: nameMenu, projects: projectsMenu, about: aboutMenu, contact: contactMenu }
  const cur = panel && panel in menus ? (panel as Key) : null

  if (small) {
    return (
      <header className="fixed top-0 inset-x-0 z-[940] h-[32px] flex items-center px-4 text-[14px]" style={{ color: 'var(--text)' }}>
        <button data-panel onClick={() => togglePanel('cc')} aria-label="Centre de contrôle" className="font-semibold tabular-nums h-full pr-3">{fmtBarTime(now).slice(0, 5)}</button>
        <div className="flex-1 h-full" onClick={() => togglePanel('cc')} />
        <button data-panel onClick={() => togglePanel('cc')} aria-label="Centre de contrôle" className="h-full flex items-center gap-2 pl-1.5">
          <span style={{ opacity: vpn ? 1 : 0.4 }}><IShield size={15} /></span>
          <Signal />
          <span className="relative" style={{ opacity: wifi ? 1 : 0.4 }}><IWifi size={16} />{!wifi && <span className="absolute left-[-1px] top-[8px] w-[18px] h-[1.6px] bg-current rotate-45 rounded" />}</span>
          <Battery small />
        </button>
      </header>
    )
  }

  return (
    <>
    <header className="glass fixed top-0 inset-x-0 z-[940] h-[32px] flex items-center px-2 text-[13px]" style={{ boxShadow: 'none', backdropFilter: 'none', WebkitBackdropFilter: 'none', textShadow: '0 0 6px rgba(0,0,0,.25)', background: 'transparent' }}>
      {mi(<span className="font-extrabold tracking-tight">{content.initials}</span>, 'apple')}
      {mi(content.name, 'name', true)}
      {mi('Projets', 'projects')}
      {!small && mi('À propos', 'about')}
      {!small && mi('Contact', 'contact')}
      <div className="flex-1" />
      {!small && <button data-panel aria-label="VPN" title={vpn ? 'VPN connecté' : 'VPN désactivé'} className="w-7 h-6 grid place-items-center" style={{ opacity: vpn ? 1 : 0.45 }}><IShield size={16} /></button>}
      <button data-panel aria-label="Batterie" onClick={(e) => { setAnchor('battery', e.currentTarget); togglePanel('battery') }} className="h-6 grid place-items-center rounded-md" style={panel === 'battery' ? { background: 'var(--chip)' } : undefined}><Battery small={small} /></button>
      {!small && <button data-panel aria-label="Wi-Fi" title={wifi ? 'Wi-Fi : Mon réseau' : 'Wi-Fi désactivé'} onClick={(e) => { setAnchor('wifi', e.currentTarget); togglePanel('wifi') }} className="w-8 h-6 grid place-items-center relative rounded-md" style={{ opacity: wifi ? 1 : 0.45, ...(panel === 'wifi' ? { background: 'var(--chip)', opacity: 1 } : {}) }}>
        <IWifi size={17} />{!wifi && <span className="absolute w-[19px] h-[1.6px] bg-current rotate-45 rounded" />}
      </button>}
      <button data-panel aria-label="Recherche" onClick={() => togglePanel('spotlight')} className="w-8 h-6 grid place-items-center rounded-md"><ISearch size={16} /></button>
      <button data-panel aria-label="Centre de contrôle" onClick={() => togglePanel('cc')} className="w-8 h-6 grid place-items-center rounded-md" style={panel === 'cc' ? { background: 'var(--chip)' } : undefined}><IToggles size={17} /></button>
      <span className="px-2.5 tabular-nums whitespace-nowrap">{small ? fmtBarTime(now).slice(0, 5) : `${fmtBarDate(now)} ${fmtBarTime(now)}`}</span>
    </header>
    {cur && <Dropdown items={menus[cur]} left={Math.max(4, Math.min(pos[cur], w - 270))} />}
    </>
  )
}
