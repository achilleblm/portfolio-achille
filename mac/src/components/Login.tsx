import { motion } from 'motion/react'
import { useEffect } from 'react'
import { content } from '../content'
import { fmtLoginDate, fmtLoginTime, useNow } from '../hooks'
import { IBattery, IWifi } from '../icons'
import { Avatar } from '../apps/Readme'
import { play } from '../sound'
import { backUrl, isEmbed, useStore } from '../store'

export default function Login() {
  const enter = useStore((s) => s.enter)
  const now = useNow(1000)
  const go = () => { play('login'); enter() }

  useEffect(() => {
    const f = (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go() } }
    window.addEventListener('keydown', f)
    return () => window.removeEventListener('keydown', f)
  }, []) // eslint-disable-line

  return (
    <motion.div
      className="fixed inset-0 z-[1000] flex flex-col items-center text-white cursor-pointer select-none"
      style={{ background: 'radial-gradient(1100px 700px at 50% 30%, #2a2d34 0%, #1b1d22 70%)' }}
      initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.06, filter: 'blur(14px)' }} transition={{ duration: 0.55, ease: [0.3, 0.7, 0.2, 1] }}
      onClick={go}
    >
      {!isEmbed() && <a href={backUrl()} onClick={(e) => e.stopPropagation()} className="absolute top-3 left-5 text-[13px] opacity-80 hover:opacity-100 underline-offset-4 hover:underline">← Retour au site</a>}
      <div className="absolute top-2.5 right-5 flex items-center gap-3 opacity-90"><IWifi size={17} /><IBattery level={0.55} /></div>

      <div className="mt-[10vh] text-center">
        <div className="text-[clamp(16px,1.6vw,22px)] font-semibold opacity-90">{fmtLoginDate(now)}</div>
        <div className="font-semibold leading-none tabular-nums" style={{ fontSize: 'clamp(64px,min(9vw,15vh),128px)', color: 'rgba(255,255,255,.74)', letterSpacing: '-0.02em', marginTop: 4 }}>{fmtLoginTime(now)}</div>
      </div>

      <div className="mt-auto mb-[7vh] flex flex-col items-center">
        <Avatar size={64} />
        <div className="mt-2.5 text-[15px] font-medium">{content.name}</div>
        <button className="mt-3 flex items-center gap-2.5 rounded-full pl-4 pr-1 h-[34px] text-[13.5px] font-normal" style={{ background: 'rgba(255,255,255,.2)', backdropFilter: 'blur(20px)' }} onClick={(e) => { e.stopPropagation(); go() }}>
          Entrer sur mon Mac
          <span className="grid place-items-center w-[26px] h-[26px] rounded-full" style={{ background: 'rgba(255,255,255,.3)' }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </span>
        </button>
        <p className="mt-3 text-[13px] opacity-60">Pas de mot de passe : clique n'importe où ou appuie sur Entrée.</p>
      </div>
    </motion.div>
  )
}
