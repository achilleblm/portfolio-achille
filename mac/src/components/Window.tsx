import { motion } from 'motion/react'
import { useLayoutEffect, useState, type PointerEvent as RPointerEvent } from 'react'
import { MENUBAR_H, SIZES, isSmall, useStore, type Win } from '../store'
import { APPS } from '../apps/registry'
import { play } from '../sound'
import { iconRects } from '../mobileFx'

type Dir = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw'
const HANDLES: { dir: Dir; cls: string; cursor: string }[] = [
  { dir: 'n', cls: 'top-0 left-3 right-3 h-1.5', cursor: 'ns-resize' },
  { dir: 's', cls: 'bottom-0 left-3 right-3 h-1.5', cursor: 'ns-resize' },
  { dir: 'w', cls: 'left-0 top-3 bottom-3 w-1.5', cursor: 'ew-resize' },
  { dir: 'e', cls: 'right-0 top-3 bottom-3 w-1.5', cursor: 'ew-resize' },
  { dir: 'nw', cls: 'top-0 left-0 w-4 h-4', cursor: 'nwse-resize' },
  { dir: 'ne', cls: 'top-0 right-0 w-4 h-4', cursor: 'nesw-resize' },
  { dir: 'sw', cls: 'bottom-0 left-0 w-4 h-4', cursor: 'nesw-resize' },
  { dir: 'se', cls: 'bottom-0 right-0 w-4 h-4', cursor: 'nwse-resize' },
]

export default function Window({ win, active }: { win: Win; active: boolean }) {
  const { close, minimize, toggleMax, focus, setRect } = useStore.getState()
  const app = APPS[win.id]
  const [fly, setFly] = useState({ x: 0, y: 0 })
  const small = isSmall()

  // Cible de l'animation de réduction : l'icône du Dock de l'app.
  useLayoutEffect(() => {
    if (!win.minimized) return
    const el = document.querySelector(`[data-dock-mini="${win.id}"]`) ?? document.getElementById('dock-sep') ?? document.getElementById('dock')
    if (!el) return
    const r = el.getBoundingClientRect()
    setFly({ x: r.left + r.width / 2 - (win.x + win.w / 2), y: r.top + r.height / 2 - (win.y + win.h / 2) })
  }, [win.minimized, win.id, win.x, win.y, win.w, win.h])

  const startDrag = (e: RPointerEvent) => {
    focus(win.id)
    const t = e.target as HTMLElement
    if (!t.closest('[data-drag]') || t.closest('[data-nodrag],button,input,textarea,a,select')) return
    if (win.maximized || e.button !== 0) return
    const sx = e.clientX, sy = e.clientY, ox = win.x, oy = win.y
    const move = (ev: PointerEvent) => setRect(win.id, { x: ox + ev.clientX - sx, y: Math.max(MENUBAR_H - 6, oy + ev.clientY - sy) })
    const up = () => { document.body.classList.remove('is-dragging'); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up) }
    document.body.classList.add('is-dragging')
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  const startResize = (dir: Dir) => (e: RPointerEvent) => {
    e.stopPropagation(); e.preventDefault()
    focus(win.id)
    const [minW, minH] = SIZES[win.id].min ?? [300, 200]
    const s = { x: e.clientX, y: e.clientY, ...{ wx: win.x, wy: win.y, ww: win.w, wh: win.h } }
    const move = (ev: PointerEvent) => {
      let { wx: x, wy: y, ww: w, wh: h } = s
      const dx = ev.clientX - s.x, dy = ev.clientY - s.y
      if (dir.includes('e')) w = Math.max(minW, s.ww + dx)
      if (dir.includes('s')) h = Math.max(minH, s.wh + dy)
      if (dir.includes('w')) { w = Math.max(minW, s.ww - dx); x = s.wx + (s.ww - w) }
      if (dir.includes('n')) { h = Math.max(minH, s.wh - dy); y = Math.max(MENUBAR_H - 6, s.wy + (s.wh - h)); h = s.wh + (s.wy - y) }
      setRect(win.id, { x, y, w, h })
    }
    const up = () => { document.body.classList.remove('is-dragging'); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up) }
    document.body.classList.add('is-dragging')
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  // Animation d'ouverture / fermeture façon iOS : la fenêtre part de l'icône touchée et y retourne.
  const ir = iconRects[win.id]
  const origin = small
    ? { x: (ir?.cx ?? window.innerWidth / 2) - (win.x + win.w / 2), y: (ir?.cy ?? window.innerHeight - 60) - (win.y + win.h / 2), scaleX: (ir?.w ?? 60) / win.w, scaleY: (ir?.h ?? 60) / win.h, borderRadius: 14 }
    : null

  const Comp = app.Comp
  const cls = ['win', active ? 'active' : '', win.anim ? 'animating' : '', win.maximized ? 'max' : ''].join(' ')

  return (
    <motion.div
      role="dialog" data-win={win.id} aria-label={app.title} inert={win.minimized}
      className={cls}
      style={{ left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z, pointerEvents: win.minimized ? 'none' : 'auto' }}
      initial={origin ? { ...origin, opacity: 0.4 } : { opacity: 0, scale: 0.9 }}
      animate={origin ? { x: 0, y: 0, scaleX: 1, scaleY: 1, borderRadius: 0, opacity: 1 } : win.minimized ? { opacity: 0, scale: 0.12, x: fly.x, y: fly.y } : { opacity: 1, scale: 1, x: 0, y: 0 }}
      exit={origin ? { ...origin, opacity: 0, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } } : { opacity: 0, scale: 0.94, transition: { duration: 0.14 } }}
      transition={origin ? { type: 'spring', stiffness: 300, damping: 32, mass: 0.9 } : { type: 'spring', stiffness: 420, damping: 34, mass: 0.9 }}
      onPointerDown={startDrag}
      onDoubleClick={(e) => {
        const t = e.target as HTMLElement
        if (t.closest('[data-drag]') && !t.closest('[data-nodrag],button,input,textarea,a')) toggleMax(win.id)
      }}
    >
      {small ? (
        <button data-nodrag aria-label="Retour à l’accueil" onClick={() => { play('close'); close(win.id) }}
          className="absolute z-50 top-[7px] left-2 h-[30px] pl-1.5 pr-3 rounded-full flex items-center gap-0.5 text-[14px] font-semibold chip" style={{ backdropFilter: 'blur(10px)' }}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M11 3.5L5.500 9l5.500 5.500" /></svg>Accueil
        </button>
      ) : (
      <div className="lights" data-nodrag>
        <button className="light r" aria-label="Fermer" onClick={() => { play('close'); close(win.id) }}><svg viewBox="0 0 8 8" aria-hidden><path d="M1.6 1.6l4.8 4.8M6.4 1.6L1.6 6.4" /></svg></button>
        <button className="light y" aria-label="Réduire" onClick={() => { play('close'); minimize(win.id) }}><svg viewBox="0 0 8 8" aria-hidden><path d="M1.3 4h5.4" /></svg></button>
        <button className="light g" aria-label="Agrandir" onClick={() => toggleMax(win.id)}><svg viewBox="0 0 8 8" aria-hidden><path className="f" d="M1.8 1.8h3L1.8 4.8zM6.2 6.2h-3l3-3z" /></svg></button>
      </div>
      )}

      {app.chrome === 'standard' && (
        <div className="titlebar sep border-b" data-drag style={{ background: 'var(--win2)' }}>
          <span className="dim" style={{ color: active ? 'var(--text)' : 'var(--dim)' }}>{app.title}</span>
        </div>
      )}

      <div className="relative flex-1 min-h-0 flex flex-col">
        <Comp payload={win.payload} nonce={win.nonce} />
        {win.id === 'cv' && !active && <div className="absolute inset-0 z-30" />}
      </div>

      {!win.maximized && !small && HANDLES.map((h) => (
        <div key={h.dir} className={`absolute z-40 ${h.cls}`} style={{ cursor: h.cursor }} onPointerDown={startResize(h.dir)} />
      ))}
    </motion.div>
  )
}
