import { useEffect } from 'react'
import { APPS } from '../apps/registry'
import { AppIcon } from '../icons'
import { useStore, type AppId } from '../store'
import { useUI } from '../uiStore'

export const openIds = (): AppId[] => Object.values(useStore.getState().windows).filter(Boolean).sort((a, b) => b!.z - a!.z).map((w) => w!.id)

/** Sélecteur d'apps (⌥Tab / ⌘Tab) : Tab avance, relâcher valide. */
export default function Switcher() {
  const sw = useUI((s) => s.switcher)!
  const ids = openIds()
  const done = (id?: AppId) => { useUI.getState().setSwitcher(null); if (id) useStore.getState().open(id) }
  useEffect(() => {
    const up = (e: KeyboardEvent) => { if (e.key === 'Alt' || e.key === 'Meta' || e.key === 'Control') { const i = useUI.getState().switcher?.idx ?? 0; done(openIds()[i % Math.max(1, openIds().length)]) } }
    window.addEventListener('keyup', up)
    return () => window.removeEventListener('keyup', up)
  }, [])
  const cur = sw.idx % Math.max(1, ids.length)
  return (
    <div className="fixed inset-0 z-[980] grid place-items-center pointer-events-none">
      <div data-panel className="glass glass-menu pop-in rounded-[26px] p-3 flex gap-2 pointer-events-auto">
        {ids.map((id, i) => (
          <button key={id} onClick={() => done(id)} className="w-[96px] h-[104px] rounded-[16px] flex flex-col items-center justify-center gap-1.5" style={i === cur ? { background: 'rgba(255,255,255,.22)' } : undefined}>
            <span className="w-[60px] h-[60px]"><AppIcon id={id} /></span>
            <span className="text-[11.5px] truncate max-w-[88px]">{APPS[id].menu}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
