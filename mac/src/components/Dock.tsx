import { AnimatePresence, motion, useAnimationControls, useMotionValue, useSpring, useTransform, type MotionValue } from 'motion/react'
import { useEffect, useRef } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { AppIcon, type DockId } from '../icons'
import { useViewport } from '../hooks'
import { useStore, type AppId, type Win } from '../store'
import { useDesk } from '../deskStore'
import { play } from '../sound'

const LEFT: Exclude<DockId, 'trashfull'>[] = ['finder', 'apps', 'safari', 'photos', 'notes', 'mail', 'terminal', 'code', 'assistant', 'music', 'settings']
const LABEL: Record<string, string> = { readme: 'Lisez-moi', cv: 'CV.pdf', about: 'À propos de ce Mac', finder: 'Finder', apps: 'Applications', safari: 'Safari', photos: 'Photos', notes: 'Notes', mail: 'Mail', terminal: 'Terminal', code: 'Code', assistant: 'Assistant', music: 'Musique', settings: 'Réglages Système', trash: 'Corbeille' }

function DockIcon({ id, mouseX, base, peak, mini }: { id: Exclude<DockId, 'trashfull'>; mouseX: MotionValue<number>; base: number; peak: number; mini?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const controls = useAnimationControls()
  const full = useDesk((st) => id === 'trash' && st.saved.trashed.length > 0)
  const virtual = id === 'apps'
  const running = useStore((s) => (virtual ? false : !!s.windows[id as AppId]))
  const tick = useStore((s) => (virtual ? 0 : s.launch[id as AppId] ?? 0))
  const { open, togglePanel } = useStore.getState()

  const dist = useTransform(mouseX, (x) => { const b = ref.current?.getBoundingClientRect(); return b ? x - b.x - b.width / 2 : 9999 })
  const size = useSpring(useTransform(dist, [-140, 0, 140], [base, peak, base]), { mass: 0.1, stiffness: 170, damping: 14 })

  useEffect(() => { if (tick > 0) void controls.start({ y: [0, -30, 0, -15, 0], transition: { duration: 0.85, ease: 'easeOut' } }) }, [tick, controls])

  const click = () => { play('click'); if (id === 'apps') togglePanel('apps'); else open(id as AppId) }

  return (
    <motion.div animate={controls} className="relative group flex flex-col items-center">
      <span className="glass pointer-events-none absolute -top-[46px] whitespace-nowrap rounded-lg px-3 py-1 text-[12.5px] opacity-0 group-hover:opacity-100 transition-opacity z-10" style={{ boxShadow: '0 0 0 .5px var(--ring)' }}>{LABEL[id]}</span>
      <motion.button ref={ref as never} {...(mini ? { 'data-dock-mini': id } : { 'data-dock': id })} data-panel aria-label={LABEL[id]} onClick={click} style={{ width: size, height: size }} className="block">
        <AppIcon id={full ? 'trashfull' : id} />
      </motion.button>
      <span className="absolute -bottom-[6px] w-1 h-1 rounded-full" style={{ background: 'var(--text)', opacity: running && !mini ? 0.85 : 0 }} />
    </motion.div>
  )
}

function MiniTile({ win, base }: { win: Win; base: number }) {
  const open = useStore((s) => s.open)
  const h = Math.round(base * 0.82)
  const ratio = win.w / win.h
  const w = Math.round(Math.max(h * 0.95, Math.min(h * 1.75, h * ratio)))
  return (
    <motion.div className="relative group flex-none self-end" style={{ height: h }}
      initial={{ width: 0, opacity: 0, scale: 0.3 }} animate={{ width: w, opacity: 1, scale: 1 }} exit={{ width: 0, opacity: 0, scale: 0.3 }}
      transition={{ type: 'spring', stiffness: 380, damping: 30 }}>
      <span className="glass pointer-events-none absolute -top-[46px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg px-3 py-1 text-[12.5px] opacity-0 group-hover:opacity-100 transition-opacity z-10" style={{ boxShadow: '0 0 0 .5px var(--ring)' }}>{LABEL[win.id]}</span>
      <button data-dock-mini={win.id} data-panel aria-label={`Rouvrir ${LABEL[win.id]}`} onClick={() => { play('click'); open(win.id) }}
        className="block rounded-[9px] overflow-hidden transition-transform hover:scale-[1.06]"
        style={{ width: w, height: h, background: win.thumb ? `url(${win.thumb}) center/cover no-repeat, var(--win)` : 'var(--win)', boxShadow: '0 0 0 1px var(--ring), 0 3px 10px rgba(0,0,0,.35)' }}>
        {!win.thumb && <span className="absolute inset-x-0 top-0 h-[9px] flex items-center gap-[2px] pl-[5px]" style={{ background: 'var(--chip)' }}>{['#ff5f57', '#febc2e', '#28c840'].map((c) => <i key={c} className="block w-[3px] h-[3px] rounded-full" style={{ background: c }} />)}</span>}
      </button>
      <span className="absolute block pointer-events-none" style={{ width: Math.round(h * 0.5), height: Math.round(h * 0.5), right: -6, bottom: -6, filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.45))' }}><AppIcon id={win.id as DockId} /></span>
    </motion.div>
  )
}

export default function Dock() {
  const mouseX = useMotionValue(Infinity)
  const { w } = useViewport()
  const small = w < 720
  const minimized = useStore(useShallow((s) => Object.values(s.windows).filter((x): x is Win => !!x && x.minimized).sort((a, b) => a.z - b.z)))
  const base = small ? Math.max(26, Math.min(46, Math.floor((w - 44) / 12.4))) : w < 1100 ? 42 : 47
  const peak = small ? base : Math.round(base * 1.6)
  return (
    <div
      id="dock"
      onMouseMove={(e) => mouseX.set(e.clientX)} onMouseLeave={() => mouseX.set(Infinity)}
      className="glass fixed left-1/2 -translate-x-1/2 z-[950] flex items-end px-2.5 rounded-[24px]"
      style={{ bottom: 'max(10px, env(safe-area-inset-bottom))', height: base + 16, paddingBottom: 8, maxWidth: '98vw', gap: small ? 5 : 9 }}
    >
      {LEFT.map((id) => <DockIcon key={id} id={id} mouseX={mouseX} base={base} peak={peak} />)}
      <div id="dock-sep" className="self-center w-px mx-0.5" style={{ height: base * 0.85, background: 'var(--ring)' }} />
      <AnimatePresence initial={false}>
        {minimized.map((win) => <MiniTile key={`mini-${win.id}`} win={win} base={base} />)}
      </AnimatePresence>
      <DockIcon id="trash" mouseX={mouseX} base={base} peak={peak} />
    </div>
  )
}
