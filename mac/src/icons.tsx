import { useId, type CSSProperties, type ReactNode } from 'react'
import { useStore, type AppId } from './store'

/** Icônes dessinées en SVG (originales : dans l'esprit macOS, sans reprendre les visuels d'Apple). */
export type DockId = AppId | 'apps' | 'trashfull' | 'settings'

const Squircle = ({ id: name, from, to, children }: { id: string; from: string; to: string; children?: ReactNode }) => {
  const id = name + useId().replace(/:/g, '')
  return (
  <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden>
    <defs>
      <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={from} /><stop offset="1" stopColor={to} /></linearGradient>
      <linearGradient id={`${id}-sh`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /></linearGradient>
    </defs>
    <rect x="3" y="3" width="94" height="94" rx="22" fill={`url(#${id}-bg)`} />
    <rect x="3.5" y="3.5" width="93" height="93" rx="21.5" fill="none" stroke={`url(#${id}-sh)`} strokeWidth="1.4" />
    <rect x="3" y="3" width="94" height="94" rx="22" fill="none" stroke="#000" strokeOpacity=".22" strokeWidth=".8" />
    {children}
  </svg>
  )
}

const PACKED = import.meta.glob('./assets/icons/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const packedSrc = (id: string, dark: boolean) => (dark ? PACKED[`./assets/icons/${id}-dark.webp`] : undefined) ?? PACKED[`./assets/icons/${id}.webp`]

export function AppIcon({ id, style }: { id: DockId; style?: CSSProperties }) {
  const dark = useStore((s) => s.settings.dark)
  const src = packedSrc(id, dark)
  return (
    <div style={{ width: '100%', height: '100%', ...style }}>
      {src ? <img src={src} alt="" draggable={false} style={{ width: '100%', height: '100%', objectFit: 'contain' }} /> : glyph(id, dark)}
    </div>
  )
}

function glyph(id: DockId, dark = false): ReactNode {
  switch (id) {
    case 'settings':
      return (
        <Squircle id="se" from={dark ? '#3b3e48' : '#e3e6ee'} to={dark ? '#1b1c21' : '#98a0b1'}>
          <circle cx="50" cy="50" r="31" fill="none" stroke={dark ? '#c9ceda' : '#4b505e'} strokeWidth="11" strokeDasharray="8.2 8.1" strokeDashoffset="4" />
          <circle cx="50" cy="50" r="25" fill={dark ? '#c9ceda' : '#4b505e'} />
          <circle cx="50" cy="50" r="11" fill={dark ? '#26272d' : '#c3c8d4'} />
        </Squircle>
      )
    case 'code':
      return (
        <Squircle id="co" from={dark ? '#18283f' : '#3fa4ff'} to={dark ? '#0a1220' : '#0a5fd0'}>
          <g fill="none" stroke={dark ? '#4cc2ff' : '#fff'} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" style={dark ? { filter: 'drop-shadow(0 0 3px #4cc2ff99)' } : undefined}>
            <path d="M37 33L20 50l17 17" /><path d="M63 33l17 17-17 17" /><path d="M55 28L45 72" />
          </g>
        </Squircle>
      )
    case 'music':
      return (
        <Squircle id="mu" from={dark ? '#2a1d47' : '#b07bff'} to={dark ? '#130c25' : '#ff4f9a'}>
          {[28, 40, 52, 64].map((x, i) => {
            const h = [26, 44, 34, 52][i]
            return <rect key={x} x={x - 4} y={72 - h} width="8" height={h} rx="4" fill={dark ? (i % 2 ? '#ff6bb0' : '#9d7bff') : '#fff'} fillOpacity={dark ? 1 : 0.95} />
          })}
        </Squircle>
      )
    case 'assistant':
      return (
        <Squircle id="as" from={dark ? '#3a2118' : '#ffb27a'} to={dark ? '#170d08' : '#e5603a'}>
          <path d="M50 20C52 40 60 48 80 50 60 52 52 60 50 80 48 60 40 52 20 50 40 48 48 40 50 20z" fill={dark ? '#ff9468' : '#fff'} style={dark ? { filter: 'drop-shadow(0 0 4px #ff946888)' } : undefined} />
          <path d="M74 20c.6 5 2.4 6.8 7.4 7.4-5 .6-6.8 2.4-7.4 7.4-.6-5-2.4-6.8-7.4-7.4 5-.6 6.8-2.4 7.4-7.4z" fill={dark ? '#ffd0b4' : '#fff'} fillOpacity=".9" />
        </Squircle>
      )
    case 'finder':
      return (
        <Squircle id="fi" from="#74c8ff" to="#1b72ea">
          <path d="M22 36a5 5 0 015-5h14l6 7h26a5 5 0 015 5v27a5 5 0 01-5 5H27a5 5 0 01-5-5z" fill="#fff" fillOpacity=".96" />
          <path d="M22 45h56v22a5 5 0 01-5 5H27a5 5 0 01-5-5z" fill="#cfe8ff" />
        </Squircle>
      )
    case 'apps': {
      const c = ['#ff5f57', '#febc2e', '#28c840', '#3a9bff', '#af52de', '#ff9f0a', '#5ac8fa', '#ff375f', '#30d158']
      return (
        <Squircle id="ap" from="#b9bfcd" to="#6e7588">
          {c.map((col, i) => (
            <rect key={i} x={20 + (i % 3) * 22} y={20 + Math.floor(i / 3) * 22} width="17" height="17" rx="4.5" fill={col} />
          ))}
        </Squircle>
      )
    }
    case 'safari':
      return (
        <Squircle id="sa" from="#62c6ff" to="#1769e0">
          <circle cx="50" cy="50" r="31" fill="#fff" fillOpacity=".14" stroke="#fff" strokeWidth="3" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1="50" y1="21" x2="50" y2={i % 3 === 0 ? 27 : 24} stroke="#fff" strokeWidth={i % 3 === 0 ? 2.2 : 1.2} transform={`rotate(${i * 30} 50 50)`} />
          ))}
          <g transform="rotate(45 50 50)"><path d="M50 26l7 24-7 24-7-24z" fill="#fff" /><path d="M50 26l7 24H43z" fill="#ff453a" /></g>
        </Squircle>
      )
    case 'photos': {
      const cols = ['#ff5f57', '#ff9f0a', '#ffd60a', '#32d74b', '#40c8e0', '#3a82f7', '#af52de', '#ff375f']
      return (
        <Squircle id="ph" from="#ffffff" to="#e4e5ec">
          <g style={{ mixBlendMode: 'multiply' }}>
            {cols.map((c, i) => (
              <ellipse key={i} cx="50" cy="32" rx="9.5" ry="14.5" fill={c} fillOpacity=".92" transform={`rotate(${i * 45} 50 50)`} />
            ))}
          </g>
        </Squircle>
      )
    }
    case 'notes':
      return (
        <Squircle id="no" from="#fffef6" to="#f4f2e4">
          <path d="M3 25a22 22 0 0122-22h50a22 22 0 0122 22v6H3z" fill="#ffd33d" />
          <path d="M20 47h60M20 60h60M20 73h38" stroke="#d6d1b6" strokeWidth="2.4" strokeLinecap="round" />
        </Squircle>
      )
    case 'mail':
      return (
        <Squircle id="ma" from="#6bbcff" to="#2466e0">
          <rect x="18" y="27" width="64" height="46" rx="8" fill="#fff" />
          <path d="M20 31l30 24 30-24" fill="none" stroke="#2f7bf0" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
        </Squircle>
      )
    case 'terminal':
      return (
        <Squircle id="te" from="#3a3b40" to="#0b0b0d">
          <path d="M26 36l16 14-16 14" fill="none" stroke="#fff" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M50 66h24" stroke="#fff" strokeWidth="5.5" strokeLinecap="round" />
        </Squircle>
      )
    case 'weather':
      return (
        <Squircle id="we" from="#3b8df0" to="#7cc4f7">
          <circle cx="38" cy="38" r="13" fill="#ffd54a" />
          <path d="M34 72a12 12 0 011-24 17 17 0 0132 4 10 10 0 01-1 20z" fill="#fff" fillOpacity=".96" />
        </Squircle>
      )
    case 'trash':
      return <TrashGlyph />
    case 'readme':
    case 'cv':
      return <DocGlyph />
    case 'about':
      return (
        <Squircle id="ab" from="#4b4f5c" to="#1c1e25">
          <text x="50" y="62" textAnchor="middle" fontSize="34" fontWeight="700" fill="#fff" fontFamily="system-ui">i</text>
        </Squircle>
      )
  }
}

function TrashGlyph() {
  const u = 'tr' + useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden>
      <defs>
        <linearGradient id={u} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f1f2f6" stopOpacity=".95" /><stop offset="1" stopColor="#aab0be" stopOpacity=".85" /></linearGradient>
      </defs>
      <path d="M24 28h52l-4.5 58a6 6 0 01-6 5.5H34.5a6 6 0 01-6-5.5z" fill={`url(#${u})`} stroke="#fff" strokeOpacity=".5" />
      {[38, 50, 62].map((x) => <path key={x} d={`M${x} 38v42`} stroke="#6b7284" strokeOpacity=".45" strokeWidth="2.4" strokeLinecap="round" />)}
      <rect x="18" y="19" width="64" height="9" rx="4.5" fill="#d9dce5" />
      <rect x="40" y="13" width="20" height="7" rx="3.5" fill="#c3c8d4" />
    </svg>
  )
}

function DocGlyph() {
  const u = 'dg' + useId().replace(/:/g, '')
  return (
  <svg viewBox="0 0 80 100" width="100%" height="100%" aria-hidden>
    <defs><linearGradient id={u} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbfbfd" /><stop offset="1" stopColor="#dfe0e6" /></linearGradient></defs>
    <path d="M10 4h42l20 20v68a4 4 0 01-4 4H10a4 4 0 01-4-4V8a4 4 0 014-4z" fill={`url(#${u})`} stroke="#000" strokeOpacity=".15" />
    <path d="M52 4v16a4 4 0 004 4h16z" fill="#c5c7cf" />
    <path d="M18 44h44M18 54h44M18 64h44M18 74h28" stroke="#9a9ca6" strokeWidth="3" strokeLinecap="round" />
  </svg>
  )
}

export function DocIcon({ size = 56, label }: { size?: number; label?: string }) {
  const w = size * 0.78
  return (
    <div className="relative" style={{ width: w, height: size }}>
      <div className="absolute inset-0 overflow-hidden bg-white" style={{ borderRadius: size * 0.055, clipPath: 'polygon(0 0, 72% 0, 100% 22%, 100% 100%, 0 100%)', boxShadow: '0 0 0 .5px rgba(0,0,0,.14)' }}>
        <span className="absolute right-0 top-0" style={{ width: w * 0.28, height: w * 0.28, background: 'linear-gradient(225deg,#c9cad2 50%,#f1f1f4 50%)' }} />
        <span className="absolute flex flex-col" style={{ left: w * 0.17, right: w * 0.17, top: size * 0.3, gap: size * 0.07 }}>
          <i className="block rounded-full" style={{ height: Math.max(2, size * 0.055), width: '75%', background: 'rgba(0,0,0,.7)' }} />
          <i className="block rounded-full" style={{ height: Math.max(1.5, size * 0.035), background: 'rgba(0,0,0,.2)' }} />
          <i className="block rounded-full" style={{ height: Math.max(1.5, size * 0.035), background: 'rgba(0,0,0,.2)' }} />
          <i className="block rounded-full" style={{ height: Math.max(1.5, size * 0.035), width: '66%', background: 'rgba(0,0,0,.2)' }} />
        </span>
        {label && <span className="absolute left-0 right-0 text-center font-bold uppercase tracking-wide" style={{ bottom: size * 0.07, fontSize: Math.max(7, size * 0.12), color: '#8a8d98' }}>{label}</span>}
      </div>
      <span className="absolute inset-0 pointer-events-none" style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,.3))' }} />
    </div>
  )
}

/** Dossier bleu avec, si fourni, une vignette de couverture sur le devant. */
export function FolderIcon({ size = 80, cover }: { size?: number; cover?: string }) {
  const dark = useStore((st) => st.settings.dark)
  const src = packedSrc('folder', dark)
  const w = size * (256 / 210)
  return (
    <div className="relative" style={{ width: w, height: size }}>
      <img src={src} alt="" draggable={false} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      {cover && (
        <div className="absolute rounded-[4px]" style={{ left: '17%', top: '46%', width: '66%', height: '38%', background: cover, backgroundSize: 'cover', backgroundPosition: 'center', boxShadow: '0 1px 3px rgba(0,0,0,.35), inset 0 0 0 .5px rgba(255,255,255,.35)' }} />
      )}
    </div>
  )
}

/* ─── Petites icônes de l'interface (trait fin, style SF Symbols) ─── */
const S = (p: { d: ReactNode; size?: number; fill?: boolean; className?: string }) => (
  <svg viewBox="0 0 24 24" width={p.size ?? 16} height={p.size ?? 16} fill={p.fill ? 'currentColor' : 'none'} stroke={p.fill ? 'none' : 'currentColor'} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={p.className} aria-hidden>{p.d}</svg>
)
type P = { size?: number; className?: string }
export const IWifi = (p: P) => <S {...p} d={<><path d="M2.5 9a14 14 0 0119 0" /><path d="M5.7 12.4a9.5 9.5 0 0112.6 0" /><path d="M9 15.8a5 5 0 016 0" /><circle cx="12" cy="19" r="1.1" fill="currentColor" /></>} />
export const IBluetooth = (p: P) => <S {...p} d={<path d="M7 7l10 10-5 4V3l5 4L7 17" />} />
export const IAirdrop = (p: P) => <S {...p} d={<><circle cx="12" cy="13" r="1.6" fill="currentColor" /><path d="M8.7 9.8a4.7 4.7 0 016.6 0M6 7.2a8.5 8.5 0 0112 0M8.5 16.5a5 5 0 007 0" /></>} />
export const IMoon = (p: P) => <S {...p} fill d={<path transform="translate(1.1 -1.1)" d="M20.5 14.2A8.5 8.5 0 019.8 3.5a8.5 8.5 0 1010.7 10.7z" />} />
export const ISun = (p: P) => <S {...p} d={<><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" /></>} />
export const ISpeaker = (p: P) => <S {...p} d={<><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" /><path d="M15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11" /></>} />
export const ISearch = (p: P) => <S {...p} d={<><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></>} />
export const IToggles = (p: P) => <S {...p} d={<><rect x="3" y="4" width="18" height="6.5" rx="3.25" /><circle cx="17.5" cy="7.25" r="1.6" fill="currentColor" /><rect x="3" y="13.5" width="18" height="6.5" rx="3.25" opacity=".7" /><circle cx="6.5" cy="16.75" r="1.6" fill="currentColor" /></>} />
export const IChevL = (p: P) => <S {...p} d={<path d="M15 5l-7 7 7 7" />} />
export const IChevR = (p: P) => <S {...p} d={<path d="M9 5l7 7-7 7" />} />
export const IGrid = (p: P) => <S {...p} d={<><rect x="4" y="4" width="6.5" height="6.5" rx="1.5" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" /></>} />
export const IList = (p: P) => <S {...p} d={<><path d="M8.5 6.5H20M8.5 12H20M8.5 17.5H20" /><circle cx="4.5" cy="6.5" r=".9" fill="currentColor" /><circle cx="4.5" cy="12" r=".9" fill="currentColor" /><circle cx="4.5" cy="17.5" r=".9" fill="currentColor" /></>} />
export const IGallery = (p: P) => <S {...p} d={<><rect x="3.5" y="4.5" width="17" height="11" rx="2" /><path d="M7 19.5h10" /></>} />
export const IClock = (p: P) => <S {...p} d={<><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>} />
export const IStar = (p: P) => <S {...p} d={<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8 6.8 19.6l1-5.8L3.5 9.7l5.9-.8z" />} />
export const IFolder = (p: P) => <S {...p} d={<path d="M3.5 7.5a2 2 0 012-2h4l2 2.5h7a2 2 0 012 2v7.5a2 2 0 01-2 2h-13a2 2 0 01-2-2z" />} />
export const IImage = (p: P) => <S {...p} d={<><rect x="3.5" y="4.5" width="17" height="15" rx="2.5" /><circle cx="9" cy="10" r="1.6" /><path d="M4 17l5-4.5 4 3.5 3-2.5 4.5 3.5" /></>} />
export const IFilm = (p: P) => <S {...p} d={<><rect x="3.5" y="4.5" width="17" height="15" rx="2" /><path d="M8 4.5v15M16 4.5v15M3.5 9h4.5M3.5 15h4.5M16 9h4.5M16 15h4.5" /></>} />
export const IGlobe = (p: P) => <S {...p} d={<><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5z" /></>} />
export const IPen = (p: P) => <S {...p} d={<path d="M4 20l1-4L16.5 4.5a2 2 0 013 3L8 19z" />} />
export const IDesktop = (p: P) => <S {...p} d={<><rect x="3.5" y="4.5" width="17" height="11.5" rx="2" /><path d="M9 20h6M12 16v4" /></>} />
export const ILock = (p: P) => <S {...p} d={<><rect x="5.5" y="10.5" width="13" height="9" rx="2" /><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5" /></>} />
export const IShare = (p: P) => <S {...p} d={<><path d="M12 15V4M8 8l4-4 4 4" /><path d="M6 12v6.5a1.5 1.5 0 001.5 1.5h9a1.5 1.5 0 001.5-1.5V12" /></>} />
export const ISidebar = (p: P) => <S {...p} d={<><rect x="3.5" y="5" width="17" height="14" rx="2.5" /><path d="M9.5 5v14" /></>} />
export const IPlus = (p: P) => <S {...p} d={<path d="M12 5v14M5 12h14" />} />
export const ITrash = (p: P) => <S {...p} d={<><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" /></>} />
export const IBattery = ({ level = 0.5 }: { level?: number }) => (
  <svg viewBox="0 0 28 14" width="27" height="14" aria-hidden>
    <rect x="1" y="1.5" width="23" height="11" rx="3.4" fill="none" stroke="currentColor" strokeOpacity=".55" />
    <rect x="3" y="3.5" width={19 * level} height="7" rx="1.8" fill="currentColor" />
    <path d="M25.5 5.2v3.6" stroke="currentColor" strokeOpacity=".55" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)
export const IGlass = (p: P) => <S {...p} d={<><rect x="4" y="4" width="16" height="16" rx="4.5" /><path d="M4 12h16" opacity=".5" /><path d="M12 4v16" opacity=".5" /></>} />

export const IShield = (p: P) => <S {...p} d={<><path d="M12 3l7.5 2.8v5.6c0 4.6-3.1 8.2-7.5 9.6-4.4-1.4-7.5-5-7.5-9.6V5.8z" /><path d="M9 12l2.2 2.2L15.2 10" /></>} />
export const IPlay = (p: P) => <S {...p} d={<path d="M8 5.5v13l11-6.5z" fill="currentColor" />} />
export const IPause = (p: P) => <S {...p} d={<><rect x="6.5" y="5" width="3.8" height="14" rx="1" fill="currentColor" /><rect x="13.7" y="5" width="3.8" height="14" rx="1" fill="currentColor" /></>} />
export const INext = (p: P) => <S {...p} d={<><path d="M6 6v12l9-6z" fill="currentColor" /><path d="M18 6v12" /></>} />
export const IPrev = (p: P) => <S {...p} d={<><path d="M18 6v12l-9-6z" fill="currentColor" /><path d="M6 6v12" /></>} />
