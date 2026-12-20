import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { content } from '../content'
import { fmtLoginDate, useNow } from '../hooks'
import { AppIcon, IWifi } from '../icons'
import Signal from './Signal'
import { play } from '../sound'
import { backUrl, isEmbed, useStore } from '../store'
import Battery from './Battery'

/** Écran verrouillé façon iPhone : on glisse vers le haut pour entrer. */
export default function MobileLock() {
  const enter = useStore((s) => s.enter)
  const now = useNow(1000)
  const [leaving, setLeaving] = useState(false)
  const go = () => { if (leaving) return; setLeaving(true); play('login'); setTimeout(enter, 260) }
  useEffect(() => {
    const f = (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go() } }
    window.addEventListener('keydown', f)
    return () => window.removeEventListener('keydown', f)
  }) // eslint-disable-line
  const hm = new Intl.DateTimeFormat('fr-CH', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(now)
  const [torch, setTorch] = useState(false)

  return (
    <motion.div
      className="fixed inset-0 z-[1000] flex flex-col items-center text-white select-none overflow-hidden"
      style={{ background: 'linear-gradient(180deg, rgba(8,10,22,.35) 0%, rgba(8,10,22,.15) 40%, rgba(8,10,22,.55) 100%)', backdropFilter: 'blur(2px)', touchAction: 'none' }}
      initial={{ opacity: 1 }} exit={{ y: '-100%', opacity: 0, transition: { duration: 0.42, ease: [0.4, 0, 0.2, 1] } }}
      drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0.7, bottom: 0 }}
      onDragEnd={(_, i) => { if (i.offset.y < -90 || i.velocity.y < -500) go() }}
      onClick={() => { /* le toucher simple affiche juste l'astuce : il faut glisser */ }}
    >
      <div className="absolute top-0 inset-x-0 h-[32px] flex items-center justify-end gap-2 px-5 text-[14px]">
        <Signal /><IWifi size={16} /><Battery small />
      </div>

      <div className="mt-[58px] flex flex-col items-center">
        <div className="text-[19px] font-semibold opacity-90">{fmtLoginDate(now)}</div>
        <div className="font-bold tabular-nums leading-[1] whitespace-nowrap" style={{ fontSize: 'clamp(78px,24vw,104px)', letterSpacing: '-0.04em', color: 'rgba(255,255,255,.9)', textShadow: '0 4px 30px rgba(0,0,0,.25)' }}>{hm}</div>
      </div>

      <div className="mt-8 w-[calc(100%-24px)]">
        <div className="rounded-[22px] p-3 flex gap-3 items-center" style={{ background: 'rgba(255,255,255,.18)', backdropFilter: 'blur(22px)' }}>
          <span className="w-[38px] h-[38px] flex-none"><AppIcon id="mail" /></span>
          <span className="min-w-0 flex-1">
            <span className="flex justify-between text-[12px] opacity-70"><span>Mail</span><span>maintenant</span></span>
            <span className="block text-[14.5px] font-semibold leading-snug">{content.name}</span>
            <span className="block text-[13.5px] leading-snug opacity-90">Bienvenue sur mon portfolio. Glisse vers le haut pour entrer.</span>
          </span>
        </div>
      </div>

      <div className="mt-auto w-full flex items-end justify-between px-9 pb-3" onPointerDown={(e) => e.stopPropagation()}>
        <button aria-label="Lampe torche" onClick={() => setTorch((t) => !t)} className="w-[50px] h-[50px] rounded-full grid place-items-center active:scale-95 transition" style={{ background: torch ? '#fff' : 'rgba(30,30,34,.55)', color: torch ? '#111' : '#fff', backdropFilter: 'blur(20px)' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M7 2h10v4l-2 3v13a1.500 1.500 0 0 1-1.500 1.500h-3A1.500 1.500 0 0 1 9 22V9L7 6V2zm5 8a1.500 1.500 0 0 0-1.500 1.500v2a1.500 1.500 0 0 0 3 0v-2A1.500 1.500 0 0 0 12 10z" /></svg>
        </button>
        <button aria-label="Appareil photo" onClick={() => { go(); setTimeout(() => useStore.getState().open('photos'), 500) }} className="w-[50px] h-[50px] rounded-full grid place-items-center active:scale-95 transition" style={{ background: 'rgba(30,30,34,.55)', backdropFilter: 'blur(20px)' }}>
          <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden><path d="M4 8h3l1.500-2.500h7L17 8h3v11H4z" /><circle cx="12" cy="13" r="3.500" /></svg>
        </button>
      </div>
      {torch && <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 100%, rgba(255,255,255,.55), rgba(255,255,255,0) 70%)' }} />}

      <div className="w-full flex flex-col items-center pb-2" style={{ paddingBottom: 'max(8px, env(safe-area-inset-bottom))' }}>
        {!isEmbed() && <a href={backUrl()} onClick={(e) => e.stopPropagation()} className="text-[13px] opacity-70 underline underline-offset-4 mb-4">← Retour au site</a>}
        <motion.span className="text-[14px] opacity-80 mb-3" animate={{ y: [0, -6, 0], opacity: [0.5, 0.95, 0.5] }} transition={{ duration: 2.2, repeat: Infinity }}>Glisse vers le haut pour ouvrir</motion.span>
        <button aria-label="Ouvrir" onClick={go} className="h-6 w-full grid place-items-center"><span className="block w-[134px] h-[5px] rounded-full bg-white/80" /></button>
      </div>
    </motion.div>
  )
}
