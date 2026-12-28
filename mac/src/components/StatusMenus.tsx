import { useBatteryState } from '../batteryStore'
import { IWifi } from '../icons'
import { useMusic } from '../music'
import { useStore } from '../store'
import Switch from './Switch'

// Position horizontale de l'icône cliquée dans la barre de menu (pour ancrer le menu dessous).
const anchors: Record<string, number> = {}
export function setAnchor(k: 'wifi' | 'battery', el: Element) { anchors[k] = el.getBoundingClientRect().right }

const W = 300
const Sep = () => <div className="h-px my-1.5 mx-2" style={{ background: 'var(--sep)' }} />
const Item = ({ children, onClick, disabled }: { children: React.ReactNode; onClick?: () => void; disabled?: boolean }) => (
  <button disabled={disabled} onClick={onClick} className="w-full text-left rounded-md px-2 h-[26px] flex items-center gap-2 text-[13px] hover:bg-[var(--accent)] hover:text-white disabled:opacity-45 disabled:hover:bg-transparent disabled:hover:text-inherit">{children}</button>
)

// Mode économie d'énergie : sans aucun effet réel, sauf qu'il baisse un peu la luminosité (pour le fun).
let prevBrightness = 100
export function setLowPower(on: boolean) {
  const st = useStore.getState()
  if (on) { prevBrightness = st.settings.brightness; st.setSetting('brightness', Math.min(st.settings.brightness, 68)) }
  else if (st.settings.brightness <= 68) st.setSetting('brightness', prevBrightness)
  st.setSetting('lowPower', on)
}

export default function StatusMenus({ kind }: { kind: 'wifi' | 'battery' }) {
  const s = useStore((st) => st.settings)
  const setSetting = useStore((st) => st.setSetting)
  const open = useStore((st) => st.open)
  const setPanel = useStore((st) => st.setPanel)
  const bat = useBatteryState()
  const playing = useMusic((m) => m.playing)
  const left = Math.max(8, Math.min(window.innerWidth - W - 8, (anchors[kind] ?? window.innerWidth - 120) - W + 24))
  const pct = Math.round(bat.level * 100)
  const goto = (pane: string) => { setPanel(null); open('settings', { pane }) }

  return (
    <div data-panel role="menu" aria-label={kind === 'wifi' ? 'Wi-Fi' : 'Batterie'} className="glass glass-menu pop-in fixed top-[36px] z-[960] rounded-[14px] p-2" style={{ left, width: W, transformOrigin: 'top right' }}>
      {kind === 'wifi' ? (
        <>
          <div className="flex items-center justify-between px-2 h-9">
            <span className="font-semibold text-[13.5px]">Wi-Fi</span>
            <Switch on={s.wifi} onChange={(v) => setSetting('wifi', v)} label="Wi-Fi" />
          </div>
          <Sep />
          {s.wifi ? (
            <>
              <div className="px-2 pt-0.5 pb-1 text-[11.5px] dim font-semibold">Réseau préféré</div>
              <div className="px-2 h-[30px] flex items-center gap-2 text-[13px]">
                <span className="w-[22px] h-[22px] rounded-full grid place-items-center text-white flex-none" style={{ background: 'var(--accent-strong)' }}><IWifi size={13} /></span>
                <span className="flex-1">Mon réseau</span>
                <span className="dim text-[12px]">✓</span>
              </div>
            </>
          ) : (
            <div className="px-2 h-[30px] flex items-center text-[13px] dim">Aucun réseau</div>
          )}
          <Sep />
          <Item disabled={!s.wifi} onClick={() => goto('wifi')}>Autres réseaux…</Item>
          <Item onClick={() => goto('wifi')}>Réglages Wi-Fi…</Item>
        </>
      ) : (
        <>
          <div className="px-2 pt-1 pb-0.5 flex items-baseline justify-between">
            <span className="font-semibold text-[13.5px]">Batterie</span>
            <span className="tabular-nums text-[13px] dim">{pct} %</span>
          </div>
          <div className="px-2 pb-1 text-[12px] dim">Source d’alimentation : {bat.charging ? 'Adaptateur secteur' : 'Batterie'}{bat.real ? '' : ' (simulée)'}</div>
          <Sep />
          <div className="px-2 flex items-center justify-between h-9">
            <span className="text-[13px]">Mode économie d’énergie</span>
            <Switch on={s.lowPower} onChange={setLowPower} label="Mode économie d’énergie" />
          </div>
          <div className="px-2 pb-1 text-[11.5px] dim leading-snug">Réduit la luminosité de l’écran et limite l’activité en arrière-plan.</div>
          {playing && (<><Sep /><div className="px-2 text-[11.5px] dim font-semibold pb-1">Consommation d’énergie importante</div><div className="px-2 text-[13px] pb-1">Musique</div></>)}
          <Sep />
          <Item onClick={() => goto('battery')}>Réglages de la batterie…</Item>
        </>
      )}
    </div>
  )
}
