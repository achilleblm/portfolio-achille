import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { APPS } from '../apps/registry'
import { AppIcon } from '../icons'
import { play } from '../sound'
import { activeId, useStore, type AppId } from '../store'
import { captureThumb } from '../thumbs'
import { useUI } from '../uiStore'

/** Mission Control : toutes les fenêtres ouvertes en vignettes. */
export default function MissionControl() {
  const windows = useStore((s) => s.windows)
  const [thumbs, setThumbs] = useState<Record<string, string | undefined>>({})
  const close = () => useUI.getState().setMC(false)
  const list = Object.values(windows).filter(Boolean).map((w) => w!).sort((a, b) => a.id.localeCompare(b.id))
  const act = activeId(windows)

  useEffect(() => {
    let live = true
    ;(async () => {
      for (const w of list) {
        if (w.minimized) { setThumbs((t) => ({ ...t, [w.id]: w.thumb })); continue }
        const th = await captureThumb(w.id, 560)
        if (live) setThumbs((t) => ({ ...t, [w.id]: th }))
      }
    })()
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape' || e.key === 'F3') { e.preventDefault(); close() } }
    window.addEventListener('keydown', k, true)
    return () => { live = false; window.removeEventListener('keydown', k, true) }
  }, []) // eslint-disable-line

  const pick = (id: AppId) => { play('click'); close(); useStore.getState().open(id) }
  return (
    <motion.div data-panel className="fixed inset-0 z-[950] pt-[44px] pb-[120px] px-[6vw] flex flex-col"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{ background: 'rgba(8,10,18,.55)', backdropFilter: 'blur(26px) saturate(1.2)', WebkitBackdropFilter: 'blur(26px) saturate(1.2)' }}
      onPointerDown={(e) => { if (e.target === e.currentTarget) close() }}>
      <div className="flex justify-center mb-4">
        <div className="rounded-lg px-4 h-[34px] grid place-items-center text-[12.5px] font-semibold" style={{ background: 'rgba(255,255,255,.18)', color: '#fff' }}>Bureau 1</div>
      </div>
      {list.length === 0 ? (
        <div className="flex-1 grid place-items-center text-center" style={{ color: '#fff' }}>
          <div><p className="text-[22px] font-semibold">Aucune fenêtre ouverte</p><p className="opacity-70 text-[14px] mt-1">Ouvre une app depuis le Dock, puis reviens ici (F3).</p></div>
        </div>
      ) : (
        <div className="flex-1 min-h-0 flex flex-wrap justify-center content-center gap-x-8 gap-y-7 overflow-auto">
          {list.map((w, i) => {
            const th = thumbs[w.id]
            return (
              <motion.button key={w.id} onClick={() => pick(w.id)} initial={{ scale: 0.7, opacity: 0, y: 30 }} animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 28, delay: i * 0.03 }} whileHover={{ scale: 1.045 }}
                aria-label={`Afficher ${APPS[w.id].title}`} className="flex flex-col items-center gap-2 outline-none group">
                <span className="relative block rounded-[12px] overflow-hidden" style={{ width: 330, height: 330 * Math.min(1, w.h / w.w) + 0, maxHeight: 250, boxShadow: act === w.id ? '0 0 0 3px var(--accent), 0 14px 40px rgba(0,0,0,.5)' : '0 10px 34px rgba(0,0,0,.45)', background: '#26262b' }}>
                  {th ? <img src={th} alt="" className="w-full h-full object-cover object-top" /> : (
                    <span className="absolute inset-0 grid place-items-center"><span className="w-[72px] h-[72px]"><AppIcon id={w.id as AppId} /></span></span>
                  )}
                </span>
                <span className="flex items-center gap-2 text-[13px] font-semibold" style={{ color: '#fff', textShadow: '0 1px 4px rgba(0,0,0,.6)' }}>
                  <span className="w-[18px] h-[18px]"><AppIcon id={w.id as AppId} /></span>{APPS[w.id].title}{w.minimized ? ' (réduite)' : ''}
                </span>
              </motion.button>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}
