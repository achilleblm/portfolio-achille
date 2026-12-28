import { useEffect, useRef, useState } from 'react'
import { toCanvas } from 'html-to-image'
import { useDesk } from '../deskStore'
import { play } from '../sound'
import { notify, useUI } from '../uiStore'

const stamp = () => {
  const d = new Date(); const p = (n: number) => String(n).padStart(2, '0')
  return `Capture d’écran ${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} à ${p(d.getHours())}.${p(d.getMinutes())}.${p(d.getSeconds())}`
}

/** Capture d'écran : tirer un rectangle, le fichier atterrit sur le bureau. */
export default function Screenshot() {
  const [r, setR] = useState<{ x: number; y: number; w: number; h: number } | null>(null)
  const start = useRef<{ x: number; y: number } | null>(null)
  const close = () => useUI.getState().setShot(false)

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); close() } }
    window.addEventListener('keydown', k, true)
    return () => window.removeEventListener('keydown', k, true)
  }, [])

  const grab = async (box: { x: number; y: number; w: number; h: number }) => {
    const root = document.getElementById('root')
    if (!root || box.w < 8 || box.h < 8) { close(); return }
    close()
    await new Promise((res) => setTimeout(res, 60))
    try {
      const full = await toCanvas(root, { pixelRatio: 1, cacheBust: false, skipFonts: true, backgroundColor: '#000', filter: (n) => !(n instanceof HTMLElement && (n.hasAttribute('data-shot') || n.tagName === 'IFRAME' || n.tagName === 'OBJECT')) })
      const k = Math.min(1, 1100 / box.w)
      const out = document.createElement('canvas')
      out.width = Math.round(box.w * k); out.height = Math.round(box.h * k)
      out.getContext('2d')!.drawImage(full, box.x, box.y, box.w, box.h, 0, 0, out.width, out.height)
      const img = out.toDataURL('image/jpeg', 0.72)
      const name = stamp()
      useDesk.getState().addShot({ key: `shot-${Date.now()}`, name, img })
      play('shot')
      notify({ title: 'Capture enregistrée', body: `« ${name} » est sur le bureau.`, app: 'Capture d’écran', icon: 'photos' })
    } catch {
      notify({ title: 'Capture impossible', body: 'Le navigateur a refusé de rendre cette zone.', app: 'Capture d’écran', icon: 'photos' })
    }
  }

  return (
    <div data-shot data-panel className="fixed inset-0 z-[990]" style={{ cursor: 'crosshair', background: r ? 'transparent' : 'rgba(0,0,0,.18)' }}
      onPointerDown={(e) => { start.current = { x: e.clientX, y: e.clientY }; setR({ x: e.clientX, y: e.clientY, w: 0, h: 0 }); (e.target as HTMLElement).setPointerCapture(e.pointerId) }}
      onPointerMove={(e) => { const s = start.current; if (s) setR({ x: Math.min(s.x, e.clientX), y: Math.min(s.y, e.clientY), w: Math.abs(e.clientX - s.x), h: Math.abs(e.clientY - s.y) }) }}
      onPointerUp={() => { const b = r; start.current = null; if (b) void grab(b); else close() }}>
      {!r && <div className="absolute left-1/2 top-[18vh] -translate-x-1/2 glass glass-menu rounded-xl px-4 py-2 text-[13px]">Tire un rectangle pour capturer · Échap pour annuler</div>}
      {r && (
        <>
          <div className="absolute" style={{ left: r.x, top: r.y, width: r.w, height: r.h, outline: '1px solid rgba(255,255,255,.9)', boxShadow: '0 0 0 9999px rgba(0,0,0,.28)' }} />
          <div className="absolute text-[11px] px-1.5 rounded" style={{ left: r.x + r.w + 6, top: r.y + r.h + 6, background: 'rgba(0,0,0,.7)', color: '#fff' }}>{Math.round(r.w)} × {Math.round(r.h)}</div>
        </>
      )}
    </div>
  )
}
