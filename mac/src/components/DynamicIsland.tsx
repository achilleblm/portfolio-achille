import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { AppIcon, INext, IPause, IPlay, IPrev } from '../icons'
import { useMusic, useNow } from '../music'
import { useUI } from '../uiStore'
import { useStore } from '../store'

type Mode = 'idle' | 'music' | 'musicOpen' | 'notif'

/** Dynamic Island : pastille en haut de l'écran qui s'adapte (musique en cours, notifications). */
export default function DynamicIsland() {
  const { playing, idx, toggle, next, prev } = useMusic()
  const notif = useUI((s) => s.notifs[s.notifs.length - 1])
  const [open, setOpen] = useState(false)
  const [shown, setShown] = useState<number | null>(null)
  const tr = useNow(); void idx

  // Une notification s'affiche 4 s dans l'île puis se replie.
  useEffect(() => {
    if (!notif) return
    setShown(notif.id)
    const t = setTimeout(() => setShown((s) => (s === notif.id ? null : s)), 4000)
    return () => clearTimeout(t)
  }, [notif?.id]) // eslint-disable-line

  useEffect(() => {
    if (!open) return
    const f = (e: PointerEvent) => { if (!(e.target as Element | null)?.closest?.('[data-island]')) setOpen(false) }
    document.addEventListener('pointerdown', f)
    return () => document.removeEventListener('pointerdown', f)
  }, [open])

  const showNotif = notif && shown === notif.id
  const mode: Mode = showNotif ? 'notif' : open ? 'musicOpen' : playing ? 'music' : 'idle'
  const vw = typeof window === 'undefined' ? 390 : window.innerWidth
  const dims: Record<Mode, { w: number; h: number; r: number }> = {
    idle: { w: 112, h: 30, r: 15 },
    music: { w: 176, h: 30, r: 15 },
    notif: { w: Math.min(360, vw - 24), h: 72, r: 36 },
    musicOpen: { w: Math.min(360, vw - 24), h: 128, r: 36 },
  }
  const d = dims[mode]

  const bars = [0.5, 0.9, 0.65, 1, 0.55]
  const b = 'w-10 h-10 grid place-items-center rounded-full active:scale-90 transition'

  return (
    <div className="fixed top-[5px] inset-x-0 z-[1200] flex justify-center pointer-events-none">
      <motion.div data-island data-panel layout
        initial={false} animate={{ width: d.w, height: d.h, borderRadius: d.r }}
        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
        onClick={() => {
          if (mode === 'notif' && notif) { notif.run?.(); setShown(null) }
          else if (mode === 'music') setOpen(true)
        }}
        className="pointer-events-auto bg-black text-white overflow-hidden relative" style={{ boxShadow: '0 0 0 .5px rgba(255,255,255,.08)' }}>
        <AnimatePresence initial={false} mode="popLayout">
          {mode === 'music' && (
            <motion.div key="m" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex items-center justify-between px-2">
              <span className="w-[22px] h-[22px] rounded-md flex-none overflow-hidden bg-cover bg-center" style={{ background: tr.art ? `center / cover no-repeat url(${tr.art})` : `linear-gradient(145deg, ${tr.color[0]}, ${tr.color[1]})` }} />
              <span className="flex items-end gap-[2px] h-[14px]">
                {bars.map((h, i) => <span key={i} className="w-[3px] rounded-full" style={{ height: `${h * 100}%`, background: tr.color[0], transformOrigin: "bottom", animation: `island-bar ${0.7 + i * 0.13}s ease-in-out ${i * 0.07}s infinite alternate` }} />)}
              </span>
            </motion.div>
          )}
          {mode === 'musicOpen' && (
            <motion.div key="mo" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.12 } }} exit={{ opacity: 0 }} className="absolute inset-0 p-4 flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <span className="w-[52px] h-[52px] rounded-xl flex-none overflow-hidden bg-cover bg-center" style={{ background: tr.art ? `center / cover no-repeat url(${tr.art})` : `linear-gradient(145deg, ${tr.color[0]}, ${tr.color[1]})` }} />
                <span className="min-w-0"><span className="block font-semibold text-[15px] truncate">{tr.title}</span><span className="block text-[12.5px] opacity-60 truncate">{tr.artist}</span></span>
              </div>
              <div className="flex items-center justify-center gap-5 -mt-1">
                <button aria-label="Précédent" onClick={prev} className={b}><IPrev size={20} /></button>
                <button aria-label={playing ? 'Pause' : 'Lecture'} onClick={toggle} className={b}>{playing ? <IPause size={26} /> : <IPlay size={26} />}</button>
                <button aria-label="Suivant" onClick={next} className={b}><INext size={20} /></button>
              </div>
            </motion.div>
          )}
          {mode === 'notif' && notif && (
            <motion.div key="n" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.12 } }} exit={{ opacity: 0 }} className="absolute inset-0 px-4 flex items-center gap-3">
              <span className="w-[40px] h-[40px] flex-none">{notif.icon ? <AppIcon id={notif.icon} /> : <span className="block w-full h-full rounded-[10px]" style={{ background: 'var(--accent)' }} />}</span>
              <span className="min-w-0"><span className="block font-semibold text-[14px] leading-tight truncate">{notif.title}</span><span className="block text-[12.5px] opacity-70 leading-tight line-clamp-2">{notif.body}</span></span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
