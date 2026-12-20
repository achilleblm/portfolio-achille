import { useState } from 'react'
import { AppIcon } from '../icons'
import { useStore, type AppId } from '../store'
import { APPS } from '../apps/registry'
import type { AppDef } from '../apps/types'

const LIST: AppId[] = ['photos', 'safari', 'finder', 'notes', 'mail', 'terminal', 'code', 'assistant', 'music', 'settings', 'trash', 'about']
const CATS: AppDef['category'][] = ['Créativité', 'Productivité', 'Information et lecture', 'Utilitaires']

export default function AppsPanel() {
  const { open, setPanel } = useStore.getState()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState<AppDef['category'] | null>(null)
  const shown = LIST.filter((a) => (!cat || APPS[a].category === cat) && APPS[a].title.toLowerCase().includes(q.toLowerCase()))
  const label = (a: AppId) => (a === 'about' ? 'Réglages Système' : a === 'mail' ? 'Mail' : APPS[a].title)

  return (
    <div className="fixed inset-0 z-[955]" onPointerDown={(e) => { if (e.target === e.currentTarget) setPanel(null) }}>
      <div data-panel role="dialog" aria-label="Applications" className="glass glass-menu pop-in absolute left-1/2 -translate-x-1/2 bottom-[118px] w-[min(900px,calc(100vw-24px))] max-h-[calc(100vh-170px)] rounded-[28px] flex flex-col overflow-hidden" style={{ transformOrigin: 'bottom center' }}>
        <div className="flex items-center gap-3 px-6 pt-5">
          <span className="dim text-[22px] font-light">A</span>
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Applications" aria-label="Rechercher une application" className="flex-1 bg-transparent outline-none text-[24px] selectable" />
        </div>
        <div className="flex flex-wrap gap-2 px-6 py-4 border-b sep">
          {CATS.map((c) => (
            <button key={c} onClick={() => setCat(cat === c ? null : c)} className="rounded-full px-4 h-[34px] text-[13.5px]" style={{ background: cat === c ? 'var(--accent)' : 'var(--chip)', color: cat === c ? '#fff' : 'var(--text)' }}>{c}</button>
          ))}
        </div>
        <div className="scroll p-5 grid gap-x-2 gap-y-4" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(104px,1fr))' }}>
          {shown.map((a) => (
            <button key={a} onClick={() => open(a)} className="flex flex-col items-center gap-2 p-2 rounded-xl hoverable">
              <span className="block w-[72px] h-[72px]"><AppIcon id={a} /></span>
              <span className="text-[13px] truncate max-w-full">{label(a)}</span>
            </button>
          ))}
          {shown.length === 0 && <p className="dim col-span-full text-center py-8">Aucune application</p>}
        </div>
      </div>
    </div>
  )
}
