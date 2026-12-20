import { memo, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useBatteryState } from '../batteryStore'
import Switch from '../components/Switch'
import { setLowPower } from '../components/StatusMenus'
import { content } from '../content'
import { IBattery, IBluetooth, IChevL, IChevR, IDesktop, IGlass, IImage, IMoon, ISearch, ISpeaker, ISun, IShield, IWifi } from '../icons'
import { setDark, useStore } from '../store'
import type { AppProps } from './types'

type PaneId = 'general' | 'wifi' | 'bluetooth' | 'vpn' | 'battery' | 'sound' | 'appearance' | 'wallpaper'
const PANES: { id: PaneId; label: string; color: string; icon: ReactNode }[] = [
  { id: 'wifi', label: 'Wi-Fi', color: '#0a84ff', icon: <IWifi size={14} /> },
  { id: 'bluetooth', label: 'Bluetooth', color: '#0a84ff', icon: <IBluetooth size={14} /> },
  { id: 'vpn', label: 'VPN', color: '#30a46c', icon: <IShield size={14} /> },
  { id: 'battery', label: 'Batterie', color: '#34c759', icon: <IBattery level={0.8} /> },
  { id: 'sound', label: 'Son', color: '#ff375f', icon: <ISpeaker size={14} /> },
  { id: 'appearance', label: 'Apparence', color: '#5e5ce6', icon: <IMoon size={14} /> },
  { id: 'wallpaper', label: 'Fond d’écran', color: '#32ade6', icon: <IImage size={14} /> },
  { id: 'general', label: 'Général', color: '#8e8e93', icon: <IDesktop size={14} /> },
]

const Ico = ({ p }: { p: (typeof PANES)[number] }) => (
  <span className="w-[24px] h-[24px] rounded-[7px] grid place-items-center text-white flex-none" style={{ background: p.color, boxShadow: 'inset 0 0 0 .5px rgba(255,255,255,.25)' }}>{p.icon}</span>
)
const Group = ({ children, title }: { children: ReactNode; title?: string }) => (
  <section className="mb-5">
    {title && <h3 className="dim text-[12px] font-semibold px-1 mb-1.5">{title}</h3>}
    <div className="rounded-xl overflow-hidden" style={{ background: 'var(--win2)', boxShadow: 'inset 0 0 0 .5px var(--ring)' }}>{children}</div>
  </section>
)
const Row = ({ label, sub, children, last }: { label: ReactNode; sub?: ReactNode; children?: ReactNode; last?: boolean }) => (
  <div className="flex items-center gap-3 px-3.5 min-h-[44px] py-2" style={last ? undefined : { borderBottom: '.5px solid var(--sep)' }}>
    <div className="flex-1 min-w-0"><div className="text-[13px]">{label}</div>{sub && <div className="dim text-[11.5px] leading-snug mt-0.5">{sub}</div>}</div>
    {children}
  </div>
)
const Range = ({ value, onChange, label }: { value: number; onChange: (v: number) => void; label: string }) => (
  <input aria-label={label} type="range" min={0} max={100} value={value} onChange={(e) => onChange(+e.target.value)} className="slider w-[190px] max-w-full" style={{ ['--v' as string]: `${value}%`, height: 22 } as CSSProperties} />
)
const Bars = ({ n }: { n: number }) => (
  <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor" aria-hidden>{[0, 1, 2, 3].map((i) => <rect key={i} x={i * 4.2} y={9 - i * 3} width="2.6" height={3 + i * 3} rx=".8" opacity={i < n ? 1 : 0.28} />)}</svg>
)

function PaneBody({ id }: { id: PaneId }) {
  const s = useStore((st) => st.settings)
  const set = useStore((st) => st.setSetting)
  const bat = useBatteryState()
  const pct = Math.round(bat.level * 100)

  if (id === 'wifi') return (
    <>
      <Group><Row label="Wi-Fi"><Switch on={s.wifi} onChange={(v) => set('wifi', v)} label="Wi-Fi" /></Row></Group>
      {s.wifi ? (
        <>
          <Group title="Réseau préféré">
            <Row last label={<span className="flex items-center gap-2">Mon réseau</span>} sub="Connecté · sécurité WPA3"><span className="dim flex items-center gap-2"><Bars n={4} /><span style={{ color: 'var(--accent)' }}>✓</span></span></Row>
          </Group>
          <Group title="Autres réseaux">
            {[['Salon-5G', 3], ['Invités', 2], ['Voisin-2.4', 1]].map(([n, b], i, a) => (
              <Row key={n as string} last={i === a.length - 1} label={n}><span className="dim flex items-center gap-2"><Bars n={b as number} />🔒</span></Row>
            ))}
          </Group>
        </>
      ) : <p className="dim text-[12.5px] px-1">Active le Wi-Fi pour voir les réseaux à proximité.</p>}
    </>
  )
  if (id === 'bluetooth') return (
    <>
      <Group><Row label="Bluetooth" sub="Ce Mac est détectable en tant que « Mon Mac »."><Switch on={s.bt} onChange={(v) => set('bt', v)} label="Bluetooth" /></Row></Group>
      {s.bt && <Group title="Mes appareils">
        <Row label="AirPods Pro" sub="Connecté · batterie 82 %"><span className="dim text-[12px]">Connecté</span></Row>
        <Row last label="Magic Keyboard"><span className="dim text-[12px]">Connecté</span></Row>
      </Group>}
    </>
  )
  if (id === 'vpn') return (
    <>
      <Group><Row label="VPN" sub={s.vpn ? 'Connecté · Zurich, Suisse' : 'Désactivé'}><Switch on={s.vpn} onChange={(v) => set('vpn', v)} label="VPN" /></Row></Group>
      <p className="dim text-[12px] px-1">Une simulation : aucune connexion réelle n’est établie.</p>
    </>
  )
  if (id === 'battery') return (
    <>
      <Group>
        <Row label={<span className="text-[22px] font-semibold tabular-nums">{pct} %</span>} sub={bat.charging ? 'En charge · adaptateur secteur' : 'Sur batterie'}>
          <div className="w-[120px] h-[10px] rounded-full overflow-hidden" style={{ background: 'var(--chip)' }}><div className="h-full rounded-full" style={{ width: `${pct}%`, background: bat.charging ? '#30d158' : s.lowPower ? '#ffd60a' : '#30d158', transition: 'width .6s' }} /></div>
        </Row>
        <Row last label="Mode économie d’énergie" sub="Réduit la luminosité de l’écran et limite l’activité en arrière-plan."><Switch on={s.lowPower} onChange={setLowPower} label="Mode économie d’énergie" /></Row>
      </Group>
      <p className="dim text-[12px] px-1">{bat.real ? 'Niveau lu sur la batterie de ton appareil.' : 'Niveau simulé : ton navigateur n’expose pas la batterie.'}</p>
    </>
  )
  if (id === 'sound') return (
    <Group>
      <Row label="Volume de sortie"><span className="flex items-center gap-2 dim"><ISpeaker size={15} /><Range label="Volume" value={s.volume} onChange={(v) => set('volume', v)} /></span></Row>
      <Row last label="Sons de l’interface" sub="Clics, ouverture et fermeture des fenêtres."><Switch on={s.sounds} onChange={(v) => set('sounds', v)} label="Sons de l’interface" /></Row>
    </Group>
  )
  if (id === 'appearance') return (
    <>
      <Group title="Apparence">
        <div className="flex gap-5 justify-center py-4">
          {([['Clair', false], ['Sombre', true]] as const).map(([name, dark]) => (
            <button key={name} onClick={() => setDark(dark)} aria-pressed={s.dark === dark} className="flex flex-col items-center gap-1.5">
              <span className="block w-[104px] h-[68px] rounded-lg overflow-hidden relative" style={{ background: dark ? '#1c1d22' : '#f2f2f7', boxShadow: s.dark === dark ? '0 0 0 2.5px var(--accent)' : '0 0 0 .5px var(--ring)' }}>
                <span className="absolute inset-x-0 top-0 h-[7px]" style={{ background: dark ? '#2b2c33' : '#dcdce3' }} />
                <span className="absolute left-2 top-[16px] w-[52px] h-[36px] rounded-[5px]" style={{ background: dark ? '#2c2d35' : '#fff', boxShadow: '0 1px 4px rgba(0,0,0,.25)' }} />
                <span className="absolute left-[18px] bottom-[7px] right-[18px] h-[7px] rounded-full" style={{ background: dark ? '#ffffff22' : '#00000018' }} />
              </span>
              <span className="text-[12px]">{name}</span>
            </button>
          ))}
        </div>
      </Group>
      <Group>
        <Row label="Transparence" sub="Plus ou moins de verre dépoli sur le Dock, les menus et le centre de contrôle."><span className="flex items-center gap-2 dim"><IGlass size={15} /><Range label="Transparence" value={s.glass} onChange={(v) => set('glass', v)} /></span></Row>
        <Row last label="Luminosité"><span className="flex items-center gap-2 dim"><ISun size={15} /><Range label="Luminosité" value={s.brightness} onChange={(v) => set('brightness', v)} /></span></Row>
      </Group>
    </>
  )
  if (id === 'wallpaper') return (
    <Group title="Fonds d’écran">
      <div className="grid grid-cols-2 gap-3 p-3">
        {[0, 1, 2, 3].map((i) => (
          <button key={i} onClick={() => set('wall', i)} aria-pressed={s.wall === i} aria-label={`Fond d’écran ${i + 1}`} className="relative aspect-[16/10] rounded-lg overflow-hidden" style={{ boxShadow: s.wall === i ? '0 0 0 2.5px var(--accent)' : '0 0 0 .5px var(--ring)' }}>
            <span className="wallpaper" data-wall={i || undefined} />
          </button>
        ))}
      </div>
    </Group>
  )
  return (
    <>
      <Group>
        <div className="flex items-center gap-3.5 p-4">
          <span className="w-[54px] h-[54px] rounded-full grid place-items-center text-[20px] font-bold text-white" style={{ background: 'linear-gradient(145deg,#7c8cff,#b27cff)' }}>{content.initials}</span>
          <div><div className="text-[16px] font-semibold">{content.name}</div><div className="dim text-[12px]">{content.tagline.split(' · ').slice(0, 2).join(' · ')}</div></div>
        </div>
      </Group>
      <Group title="À propos">
        {content.about.map(([k, v], i, a) => <Row key={k} last={i === a.length - 1} label={k}><span className="dim text-[12.5px] text-right selectable">{v}</span></Row>)}
      </Group>
    </>
  )
}

function Settings({ payload, nonce }: AppProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [narrow, setNarrow] = useState(false)
  const [pane, setPane] = useState<PaneId | null>('wifi')
  const [q, setQ] = useState('')

  useEffect(() => {
    const el = ref.current; if (!el) return
    const ro = new ResizeObserver(() => setNarrow(el.clientWidth < 560))
    ro.observe(el)
    const n = el.clientWidth < 560; setNarrow(n)
    if (n && !payload?.pane) setPane(null)
    return () => ro.disconnect()
  }, [])
  useEffect(() => { const w = payload?.pane as PaneId | undefined; if (w) setPane(w) }, [nonce]) // eslint-disable-line

  const list = PANES.filter((p) => p.label.toLowerCase().includes(q.toLowerCase()))
  const cur = PANES.find((p) => p.id === pane)
  const Sidebar = (
    <div className="flex flex-col gap-0.5">
      <div className="relative mb-2.5">
        <span className="absolute left-2.5 top-1/2 -translate-y-1/2 dim"><ISearch size={13} /></span>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher" aria-label="Rechercher dans les réglages" className="w-full h-[28px] rounded-lg pl-8 pr-2 text-[13px] outline-none chip" />
      </div>
      {!q && (
        <button onClick={() => setPane('general')} className="flex items-center gap-2.5 rounded-lg px-2 py-2 mb-1.5 hoverable text-left">
          <span className="w-[34px] h-[34px] rounded-full grid place-items-center text-[13px] font-bold text-white flex-none" style={{ background: 'linear-gradient(145deg,#7c8cff,#b27cff)' }}>{content.initials}</span>
          <span className="min-w-0"><span className="block text-[13px] font-semibold truncate">{content.name}</span><span className="dim block text-[11.5px]">Portfolio</span></span>
        </button>
      )}
      {list.map((p) => (
        <button key={p.id} onClick={() => setPane(p.id)} className={`flex items-center gap-2.5 rounded-lg px-2 h-[34px] text-left text-[13px] ${pane === p.id && !narrow ? '' : 'hoverable'}`} style={pane === p.id && !narrow ? { background: 'var(--accent)', color: '#fff' } : undefined}>
          <Ico p={p} /><span className="flex-1">{p.label}</span>{narrow && <span className="dim"><IChevR size={14} /></span>}
        </button>
      ))}
      {!list.length && <p className="dim text-[12px] px-2">Aucun résultat</p>}
    </div>
  )

  if (narrow) return (
    <div ref={ref} className="flex-1 min-h-0 flex flex-col" data-drag>
      {pane === null || q ? (
        <div className="scroll flex-1 p-3 pt-[48px]">{Sidebar}</div>
      ) : (
        <div className="scroll flex-1 px-3 pt-[48px] pb-6">
          <button onClick={() => setPane(null)} className="flex items-center gap-0.5 mb-2 -ml-1 text-[14px]" style={{ color: 'var(--accent)' }}><IChevL size={16} />Réglages</button>
          <h2 className="text-[22px] font-semibold tracking-[-0.02em] mb-3">{cur?.label ?? 'Général'}</h2>
          <PaneBody id={pane} />
        </div>
      )}
    </div>
  )

  return (
    <div ref={ref} className="flex flex-1 min-h-0">
      <aside className="sidebar-glass w-[230px] flex-none pt-[50px] border-r sep scroll px-3 pb-3" data-drag>{Sidebar}</aside>
      <main className="flex-1 min-w-0 flex flex-col">
        <h2 className="h-[50px] flex-none flex items-center px-6 text-[17px] font-semibold tracking-[-0.015em]" data-drag>{(cur?.label ?? 'Général')}</h2>
        <div className="scroll flex-1 px-6 pb-6 pt-1"><PaneBody id={pane ?? 'general'} /></div>
      </main>
    </div>
  )
}
export default memo(Settings)
