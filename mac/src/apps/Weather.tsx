import { memo } from 'react'
import { content } from '../content'
import { useWeather, wxLabel, type Wx } from '../weather'
import type { AppProps } from './types'

const hh = (t: string) => t.slice(11, 13) + ' h'
const dayName = (d: string, i: number) => (i === 0 ? 'Auj.' : new Intl.DateTimeFormat('fr-CH', { weekday: 'short' }).format(new Date(d + 'T12:00')).replace('.', ''))
const dir = (d: number) => ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'][Math.round(d / 45) % 8]
const uvLabel = (u: number) => (u <= 2 ? 'Faible' : u <= 5 ? 'Modéré' : u <= 7 ? 'Élevé' : 'Très élevé')

const sky = (code: number, day: boolean) =>
  !day ? 'linear-gradient(#0b1230,#26346b)'
  : code === 0 || code <= 2 ? 'linear-gradient(#2f7fe0,#7fc0f5)'
  : code === 3 || code <= 48 ? 'linear-gradient(#5d6b80,#9aa6b8)'
  : code <= 82 ? 'linear-gradient(#3d4a62,#6f7f99)' : 'linear-gradient(#2c3347,#59607a)'

function Tile({ title, children, sub }: { title: string; children: React.ReactNode; sub?: string }) {
  return (
    <div className="rounded-[18px] p-3.5 flex flex-col gap-1 min-h-[108px]" style={{ background: 'rgba(255,255,255,.14)', backdropFilter: 'blur(14px)' }}>
      <div className="text-[11px] font-semibold tracking-wide opacity-70 uppercase">{title}</div>
      <div className="text-[26px] font-light leading-tight">{children}</div>
      {sub && <div className="text-[12px] opacity-75 mt-auto leading-snug">{sub}</div>}
    </div>
  )
}

function Body({ w }: { w: Wx }) {
  const [icon, label] = wxLabel(w.code, w.day)
  const lo = Math.min(...w.days.map((d) => d.min)), hi = Math.max(...w.days.map((d) => d.max))
  return (
    <>
      <div className="text-center pt-1 pb-3">
        <div className="text-[19px] font-medium">{content.location.city}</div>
        <div className="text-[76px] font-extralight leading-none tracking-tight mt-1">{w.temp}°</div>
        <div className="text-[16px] opacity-90">{icon} {label}</div>
        <div className="text-[14px] opacity-80">Max {w.days[0].max}° · Min {w.days[0].min}°</div>
      </div>
      <div className="rounded-[18px] p-3.5 mb-3" style={{ background: 'rgba(255,255,255,.14)' }}>
        <div className="text-[11px] font-semibold tracking-wide opacity-70 uppercase mb-2.5">Prévisions heure par heure</div>
        <div className="flex gap-5 overflow-x-auto scroll pb-1">
          {w.hours.map((h, i) => {
            const [ic] = wxLabel(h.code, h.day)
            return (
              <div key={h.t} className="flex flex-col items-center gap-1 flex-none w-[44px]">
                <span className="text-[12.5px] font-medium">{i === 0 ? 'Maint.' : hh(h.t)}</span>
                <span className="text-[20px]">{ic}</span>
                <span className="text-[10.5px] h-[12px]" style={{ color: '#8fd0ff' }}>{h.pop >= 20 ? `${h.pop}%` : ''}</span>
                <span className="text-[15px]">{h.temp}°</span>
              </div>
            )
          })}
        </div>
      </div>
      <div className="rounded-[18px] p-3.5 mb-3" style={{ background: 'rgba(255,255,255,.14)' }}>
        <div className="text-[11px] font-semibold tracking-wide opacity-70 uppercase mb-1.5">Prévisions sur 7 jours</div>
        {w.days.map((d, i) => {
          const [ic] = wxLabel(d.code, true)
          const l = ((d.min - lo) / Math.max(1, hi - lo)) * 100, r = ((d.max - lo) / Math.max(1, hi - lo)) * 100
          return (
            <div key={d.d} className="flex items-center gap-3 py-[7px] border-t first:border-t-0" style={{ borderColor: 'rgba(255,255,255,.16)' }}>
              <span className="w-[44px] text-[14.5px] font-medium capitalize">{dayName(d.d, i)}</span>
              <span className="w-[26px] text-[18px] text-center">{ic}</span>
              <span className="w-[32px] text-[10.5px]" style={{ color: '#8fd0ff' }}>{d.pop >= 20 ? `${d.pop}%` : ''}</span>
              <span className="w-[30px] text-right text-[14px] opacity-70">{d.min}°</span>
              <span className="flex-1 h-[5px] rounded-full relative" style={{ background: 'rgba(255,255,255,.2)' }}>
                <span className="absolute h-full rounded-full" style={{ left: `${l}%`, width: `${Math.max(8, r - l)}%`, background: 'linear-gradient(90deg,#7fd1ff,#ffd66b)' }} />
              </span>
              <span className="w-[30px] text-[14px]">{d.max}°</span>
            </div>
          )
        })}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <Tile title="Ressenti" sub={w.feels < w.temp ? 'Plus frais à cause du vent.' : 'Proche de la température réelle.'}>{w.feels}°</Tile>
        <Tile title="Humidité" sub="Taux d’humidité relative.">{w.humidity}%</Tile>
        <Tile title="Vent" sub={`Direction ${dir(w.windDir)}`}>{w.wind} <span className="text-[14px]">km/h</span></Tile>
        <Tile title="Indice UV" sub={uvLabel(w.uv)}>{w.uv}</Tile>
        <Tile title="Lever · Coucher" sub={`Coucher ${w.sunset.slice(11, 16)}`}>{w.sunrise.slice(11, 16)}</Tile>
        <Tile title="Pression" sub="À la surface.">{w.pressure} <span className="text-[14px]">hPa</span></Tile>
      </div>
      <p className="text-center text-[11px] opacity-60 mt-4">Données Open-Meteo · mises à jour toutes les 10 minutes</p>
    </>
  )
}

function Weather(_: AppProps) {
  const wx = useWeather()
  const ok = wx && wx !== 'err'
  return (
    <div className="flex-1 min-h-0 flex flex-col text-white" style={{ background: ok ? sky(wx.code, wx.day) : 'linear-gradient(#2f7fe0,#7fc0f5)' }}>
      <div className="h-[44px] flex-none" data-drag />
      <div className="flex-1 min-h-0 scroll px-5 pb-5 selectable">
        {ok ? <Body w={wx} /> : (
          <div className="h-full grid place-items-center text-center">
            <div><div className="text-[44px]">{wx === 'err' ? '🌡️' : '⏳'}</div><p className="mt-2 text-[15px]">{wx === 'err' ? 'Météo indisponible pour le moment.' : 'Chargement de la météo…'}</p></div>
          </div>
        )}
      </div>
    </div>
  )
}
export default memo(Weather)
