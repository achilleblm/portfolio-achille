import type { CSSProperties, ReactNode } from 'react'
import { IAirdrop, IBluetooth, IGlass, IMoon, INext, IPause, IPlay, IPrev, IShield, ISpeaker, ISun, IWifi } from '../icons'
import { useMusic, useNow } from '../music'
import { play } from '../sound'
import { setDark, useStore, type Settings } from '../store'
import { motion } from 'motion/react'
import { useViewport } from '../hooks'
import { ISearch } from '../icons'

const Circle = ({ on, children, color }: { on: boolean; children: ReactNode; color?: string }) => (
  <span className="grid place-items-center w-9 h-9 rounded-full flex-none text-white leading-none [&>svg]:block" style={{ background: on ? (color ?? 'var(--accent)') : 'var(--ring)', color: on ? '#fff' : 'var(--text)' }}>{children}</span>
)

function Row({ k, on, label, sub, icon, color, tight }: { k: keyof Settings; on: boolean; label: string; sub: string; icon: ReactNode; color?: string; tight?: boolean }) {
  const set = useStore.getState().setSetting
  return (
    <button onClick={() => { play('toggle'); set(k, !on as never) }} className={`flex items-center text-left w-full ${tight ? 'gap-2' : 'gap-2.5'}`} aria-pressed={on}>
      <Circle on={on} color={color}>{icon}</Circle>
      <span className="min-w-0"><span className="block font-semibold text-[13px] leading-tight whitespace-nowrap">{label}</span><span className="dim block text-[12px] truncate">{sub}</span></span>
    </button>
  )
}

function Slide({ title, icon, value, min = 0, max = 100, onChange, children }: { title: string; icon: ReactNode; value: number; min?: number; max?: number; onChange: (v: number) => void; children?: ReactNode }) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div className="chip rounded-2xl px-3.5 pt-2 pb-2.5">
      <div className="font-semibold text-[13.5px] mb-1">{title}</div>
      <div className="relative">
        <input type="range" aria-label={title} className="slider" min={min} max={max} value={value} onChange={(e) => onChange(+e.target.value)} style={{ '--v': `calc(${pct}% * .9 + 13px)` } as CSSProperties} />
        <span className="absolute left-0 top-0 w-[26px] h-[26px] grid place-items-center pointer-events-none" style={{ color: '#4a4c55' }}>{icon}</span>
      </div>
      {children}
    </div>
  )
}

function Media() {
  const { playing, idx, toggle, next, prev } = useMusic()
  const open = useStore.getState().open
  const tr = useNow(); void idx
  const b = 'w-9 h-9 grid place-items-center rounded-full active:scale-95 transition'
  return (
    <div className="chip rounded-2xl p-2 flex items-center gap-3">
      <button aria-label="Ouvrir Musique" onClick={() => open('music')} className="w-11 h-11 rounded-xl flex-none" style={{ background: tr.art ? `center / cover no-repeat url(${tr.art})` : `linear-gradient(145deg, ${tr.color[0]}, ${tr.color[1]})` }} />
      <span className="min-w-0 flex-1"><span className="block font-semibold text-[13px] truncate">{tr.title}</span><span className="dim block text-[12px] truncate">{tr.artist}</span></span>
      <button aria-label="Précédent" onClick={prev} className={b}><IPrev size={17} /></button>
      <button aria-label={playing ? 'Pause' : 'Lecture'} onClick={toggle} className={b}>{playing ? <IPause size={20} /> : <IPlay size={20} />}</button>
      <button aria-label="Suivant" onClick={next} className={b}><INext size={17} /></button>
    </div>
  )
}

export default function ControlCenter() {
  const st = useStore((s) => s.settings)
  const set = useStore.getState().setSetting
  const small = useViewport().w < 760
  const playing = useMusic((m) => m.playing)
  const musicOpen = useStore((s) => !!s.windows.music)
  const showMedia = playing || musicOpen

  const shell = (children: ReactNode) => small ? (
    <div className="fixed inset-0 z-[960]" style={{ background: 'rgba(0,0,0,.32)', backdropFilter: 'blur(26px)', WebkitBackdropFilter: 'blur(26px)' }}>
      <motion.div data-panel role="dialog" aria-label="Centre de contrôle"
        initial={{ y: -60, opacity: 0, scale: 0.96 }} animate={{ y: 0, opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 380, damping: 32 }}
        className="glass absolute inset-x-3 top-[44px] max-h-[calc(100%-70px)] overflow-y-auto rounded-[34px] p-3 flex flex-col gap-2.5" style={{ scrollbarWidth: 'none' }}>
        {children}
        <div className="grid grid-cols-2 gap-2.5">
          <button onClick={() => useStore.getState().setPanel('spotlight')} className="chip rounded-2xl h-12 flex items-center justify-center gap-2 font-semibold text-[14px]"><ISearch size={16} />Rechercher</button>
          <button onClick={() => useStore.getState().lock()} className="chip rounded-2xl h-12 flex items-center justify-center gap-2 font-semibold text-[14px]">🔒 Verrouiller</button>
        </div>
        <button aria-label="Fermer" onClick={() => useStore.getState().setPanel(null)} className="h-7 grid place-items-center -mb-1"><span className="block w-[44px] h-[5px] rounded-full" style={{ background: 'var(--text)', opacity: 0.35 }} /></button>
      </motion.div>
    </div>
  ) : (
    <div data-panel role="dialog" aria-label="Centre de contrôle" className="glass pop-in fixed top-[38px] right-2 z-[960] w-[min(340px,calc(100vw-16px))] rounded-[26px] p-2.5 flex flex-col gap-2">{children}</div>
  )

  return shell(
    <>
      <div className="grid grid-cols-2 gap-2">
        <div className="chip rounded-2xl px-3 py-2.5 flex flex-col gap-2.5">
          <Row k="wifi" on={st.wifi} label="Wi-Fi" sub={st.wifi ? 'Mon réseau' : 'Désactivé'} icon={<IWifi size={19} />} />
          <Row k="bt" on={st.bt} label="Bluetooth" sub={st.bt ? 'Activé' : 'Désactivé'} icon={<IBluetooth size={19} />} />
          <Row k="air" on={st.air} label="AirDrop" sub={st.air ? 'Contacts uniquement' : 'Désactivé'} icon={<IAirdrop size={19} />} />
          <Row k="vpn" on={st.vpn} label="VPN" sub={st.vpn ? 'Connecté' : 'Désactivé'} icon={<IShield size={19} />} color="#30a46c" />
        </div>
        <div className="flex flex-col gap-2">
          <div className="chip rounded-2xl px-2.5 py-2.5 flex-1 flex items-center">
            <Row k="focus" on={st.focus} label="Concentration" sub={st.focus ? 'Activé' : 'Désactivé'} icon={<IMoon size={17} />} color="#7a5af8" tight />
          </div>
          <div className="chip rounded-2xl px-2.5 py-2.5 flex-1 flex items-center">
            <button onClick={() => { play('toggle'); setDark(!st.dark) }} className="flex items-center gap-2 text-left w-full" aria-pressed={st.dark}>
              <Circle on color={st.dark ? '#3a78f2' : '#f5a623'}>{st.dark ? <IMoon size={17} /> : <ISun size={18} />}</Circle>
              <span><span className="block font-semibold text-[13.5px] leading-tight">Apparence</span><span className="dim block text-[12px]">{st.dark ? 'Sombre' : 'Clair'}</span></span>
            </button>
          </div>
        </div>
      </div>
      {showMedia && <Media />}
      <Slide title="Écran" icon={<ISun size={17} />} value={st.brightness} min={30} onChange={(v) => set('brightness', v)} />
      <Slide title="Son" icon={<ISpeaker size={17} />} value={st.volume} onChange={(v) => set('volume', v)} />
      <Slide title="Verre" icon={<IGlass />} value={st.glass} onChange={(v) => set('glass', v)}>
        <div className="flex justify-between dim text-[11.5px] mt-1"><span>Transparent</span><span>Opaque</span></div>
      </Slide>
      <div className="chip rounded-2xl px-3 py-2.5">
        <Row k="sounds" on={st.sounds} label="Sons de l'interface" sub={st.sounds ? 'Activé' : 'Désactivé'} icon={<ISpeaker size={18} />} />
      </div>
    </>
  )
}
