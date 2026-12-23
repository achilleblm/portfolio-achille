import { useBatteryState } from '../batteryStore'
import { useStore } from '../store'

export default function Battery({ small }: { small?: boolean }) {
  const { level, charging, real } = useBatteryState()
  const lowPower = useStore((st) => st.settings.lowPower)
  const pct = Math.round(level * 100)
  const low = pct <= 20 && !charging
  const fill = charging ? '#30d158' : low ? '#ff453a' : lowPower ? '#ffd60a' : 'currentColor'
  const title = `Batterie : ${pct} %${charging ? ' · en charge' : ''}${real ? '' : ' (simulée)'}`
  return (
    <span className="px-1.5 flex items-center gap-1.5 whitespace-nowrap" title={title} role="img" aria-label={title}>
      {!small && <span className="tabular-nums text-[12.5px] opacity-90">{pct} %</span>}
      <svg width="26" height="13" viewBox="0 0 26 13" fill="none" aria-hidden>
        <rect x=".5" y=".5" width="22" height="12" rx="3.5" stroke="currentColor" opacity=".45" />
        <rect x="2" y="2" width={Math.max(1.5, 19 * level)} height="9" rx="2" fill={fill} style={{ transition: 'width .6s ease' }} />
        <path d="M24 4.5v4c.9-.3 1.5-1.1 1.5-2s-.6-1.7-1.5-2z" fill="currentColor" opacity=".5" />
        {charging && <path d="M12.6 2.5L8.8 7h2.8l-.6 3.5L14.800 6h-2.800z" fill="#fff" stroke="#00000055" strokeWidth=".4" />}
      </svg>
    </span>
  )
}
