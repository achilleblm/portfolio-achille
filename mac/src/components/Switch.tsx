/** Interrupteur façon macOS. */
export default function Switch({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)}
      className="relative flex-none w-[38px] h-[22px] rounded-full transition-colors duration-200"
      style={{ background: on ? 'var(--accent)' : 'var(--chip)', boxShadow: on ? 'none' : 'inset 0 0 0 .5px var(--ring)' }}>
      <span className="absolute top-[2px] w-[18px] h-[18px] rounded-full bg-white transition-all duration-200" style={{ left: on ? 18 : 2, boxShadow: '0 1px 3px rgba(0,0,0,.35)' }} />
    </button>
  )
}
