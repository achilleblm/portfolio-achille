import { motion } from 'motion/react'
import { useEffect } from 'react'
import { DocIcon, FolderIcon } from '../icons'
import { useUI } from '../uiStore'

/** Aperçu rapide (barre d'espace) façon Quick Look. */
export default function QuickLook() {
  const ql = useUI((s) => s.ql)!
  const close = () => useUI.getState().setQL(null)
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === ' ' || e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close() } else if (e.key === 'Enter') { close(); ql.run?.() } }
    window.addEventListener('keydown', k, true)
    return () => window.removeEventListener('keydown', k, true)
  }, [ql])
  return (
    <div className="fixed inset-0 z-[970] grid place-items-center" style={{ background: 'rgba(0,0,0,.28)' }} onPointerDown={(e) => { if (e.target === e.currentTarget) close() }}>
      <motion.div data-panel role="dialog" aria-label={`Aperçu de ${ql.label}`} initial={{ scale: 0.86, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        className="glass glass-menu rounded-[18px] overflow-hidden w-[min(520px,calc(100vw-32px))] shadow-2xl">
        <div className="h-[44px] flex items-center justify-between px-4 border-b sep">
          <button onClick={close} aria-label="Fermer" className="w-3 h-3 rounded-full" style={{ background: '#ff5f57' }} />
          <span className="text-[13px] font-semibold truncate px-3">{ql.label}</span>
          {ql.run ? <button onClick={() => { close(); ql.run!() }} className="chip rounded-full px-3 h-[26px] text-[12px]">Ouvrir</button> : <span className="w-12" />}
        </div>
        <div className="p-6 flex flex-col items-center text-center gap-2 min-h-[260px] justify-center">
          {ql.img ? <img src={ql.img} alt={ql.label} className="max-h-[300px] max-w-full rounded-lg" style={{ boxShadow: '0 6px 24px rgba(0,0,0,.35)' }} />
            : ql.kind === 'Dossier' ? <FolderIcon size={104} /> : <DocIcon size={104} label={ql.kind.slice(0, 3).toUpperCase()} />}
          <p className="text-[17px] font-semibold mt-2">{ql.label}</p>
          <p className="dim text-[12.5px]">{ql.kind}</p>
          <div className="text-[13.5px] leading-relaxed opacity-90 mt-1">{ql.lines.map((l, i) => <p key={i}>{l}</p>)}</div>
        </div>
        <div className="h-[32px] flex items-center justify-center dim text-[11.5px] border-t sep">Espace pour fermer · Entrée pour ouvrir</div>
      </motion.div>
    </div>
  )
}
