import { useWeather, wxLabel } from '../weather'
import { content, projectById } from '../content'
import { useStore } from '../store'
import { AppIcon } from '../icons'

function Weather() {
  const wx = useWeather()
  const open = useStore((s) => s.open)
  const ok = wx && wx !== 'err'
  const [icon, label] = ok ? wxLabel(wx.code, wx.day) : ['🌡️', wx === 'err' ? 'Météo indisponible' : 'Chargement…']
  return (
    <button onClick={() => open('weather')} aria-label="Ouvrir Météo" className="glass rounded-[26px] px-4 py-3.5 flex items-center justify-between w-full text-left transition-transform active:scale-[.98]">
      <div>
        <div className="font-semibold text-[14px]">{content.location.city}</div>
        <div className="text-[34px] font-light leading-none mt-1">{ok ? `${wx.temp}°` : '—'}</div>
      </div>
      <div className="text-right">
        <div className="text-[26px] leading-none">{icon}</div>
        <div className="text-[12.5px] mt-1">{label}</div>
        {ok && <div className="dim text-[12px]">Max {wx.days[0].max}° · Min {wx.days[0].min}°</div>}
      </div>
    </button>
  )
}

export default function Widgets() {
  const open = useStore((s) => s.open)
  const p = projectById(content.featuredId) ?? content.projects[0]
  return (
    <div className="hidden md:flex absolute left-3.5 top-[44px] w-[272px] flex-col gap-3">
      <Weather />
      <button onClick={() => open('safari', { projectId: p.id })} className="relative h-[134px] rounded-[26px] overflow-hidden text-left text-white" style={{ background: p.cover ? `url(${p.cover}) center/cover` : p.gradient, boxShadow: '0 0 0 .5px var(--ring), 0 10px 30px rgba(0,0,0,.25)' }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,.68), transparent 62%)' }} />
        <div className="absolute left-4 bottom-3.5">
          <div className="text-[10.5px] tracking-[.16em] font-semibold opacity-80">À LA UNE</div>
          <div className="text-[19px] font-extrabold leading-tight tracking-tight">{p.title}</div>
        </div>
      </button>
      <div className="flex gap-3">
        <button onClick={() => open('cv')} className="flex-1 aspect-square rounded-[26px] p-3.5 flex flex-col justify-between text-left" style={{ background: 'linear-gradient(#f4f4f6,#dcdce1)', color: '#1d1d1f', boxShadow: '0 10px 30px rgba(0,0,0,.25)' }}>
          <span className="text-[12.5px] font-semibold" style={{ color: 'var(--accent)' }}>CV.pdf</span>
          <span className="flex flex-col gap-1.5"><i className="block h-[5px] w-[62%] rounded bg-[#222]" /><i className="block h-[3px] rounded bg-[#aaa]" /><i className="block h-[3px] w-[80%] rounded bg-[#aaa]" /></span>
          <span className="font-semibold text-[15px]">Mon CV</span>
        </button>
        <button onClick={() => open('mail')} className="flex-1 aspect-square rounded-[26px] flex flex-col items-center justify-center gap-2 text-white" style={{ background: 'linear-gradient(#3b8cf0,#1f4fc4)', boxShadow: '0 10px 30px rgba(0,0,0,.25)' }}>
          <span className="block w-[58px] h-[58px]" style={{ filter: 'drop-shadow(0 3px 6px rgba(0,0,0,.3))' }}><AppIcon id="mail" /></span>
          <span className="font-semibold text-[15px] -mt-0.5">Mail</span>
        </button>
      </div>
    </div>
  )
}
