import { useRef } from 'react'
import { useStore } from '../store'
import { play } from '../sound'

// Indicateur d'accueil façon iOS : toucher ou glisser vers le haut ferme l'app au premier plan.
export default function HomeBar() {
  const top = useStore((s) => Object.values(s.windows).filter((w) => !w.minimized).sort((a, b) => b.z - a.z)[0])
  const y0 = useRef<number | null>(null)
  if (!top) return null
  const go = () => { play('close'); useStore.getState().close(top.id) }
  return (
    <div className="fixed bottom-0 inset-x-0 z-[945] h-[30px] grid place-items-center" data-panel
      style={{ paddingBottom: 'env(safe-area-inset-bottom)', touchAction: 'none' }}
      onPointerDown={(e) => { y0.current = e.clientY }}
      onPointerUp={(e) => { if (y0.current !== null && (y0.current - e.clientY > 18 || Math.abs(y0.current - e.clientY) < 6)) go(); y0.current = null }}
      role="button" aria-label="Retour à l’accueil">
      <span className="block w-[134px] h-[5px] rounded-full" style={{ background: 'var(--text)', opacity: 0.55 }} />
    </div>
  )
}
