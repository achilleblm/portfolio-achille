import { memo } from 'react'
import { useDesk } from '../deskStore'
import { AppIcon, FolderIcon } from '../icons'
import { play } from '../sound'
import type { AppProps } from './types'

function Trash(_: AppProps) {
  const items = useDesk((s) => s.saved.trashed)
  const { restore, empty } = useDesk.getState()
  if (!items.length) {
    return (
      <div className="flex-1 grid place-items-center text-center p-6" style={{ background: 'var(--win)' }}>
        <div>
          <div className="w-16 h-16 mx-auto opacity-80"><AppIcon id="trash" /></div>
          <p className="mt-3 font-semibold">La corbeille est vide</p>
          <p className="dim text-[12.5px]">Glisse un dossier créé sur le bureau vers la corbeille du Dock.</p>
        </div>
      </div>
    )
  }
  return (
    <div className="flex-1 min-h-0 flex flex-col" style={{ background: 'var(--win)' }}>
      <div className="h-[56px] flex-none flex items-center justify-between pl-[88px] pr-4" data-drag>
        <h2 className="text-[15px] font-bold">Corbeille</h2>
        <button data-nodrag onClick={() => { play('close'); empty() }} className="chip rounded-full px-4 h-[32px] text-[13px] font-medium">Vider</button>
      </div>
      <div className="flex-1 min-h-0 scroll p-5 flex flex-wrap gap-x-3 gap-y-4 content-start">
        {items.map((it) => (
          <div key={it.key} className="w-[128px] flex flex-col items-center gap-1.5 p-2 rounded-xl text-center">
            {it.img ? <img src={it.img} alt="" className="h-[64px] w-[88px] object-cover rounded-[4px]" style={{ border: '2px solid #fff', boxShadow: '0 2px 8px rgba(0,0,0,.4)' }} /> : <FolderIcon size={64} />}
            <span className="text-[12.5px] leading-tight line-clamp-2">{it.name}</span>
            <button onClick={() => { play('click'); restore(it.key) }} className="chip rounded-full px-3 h-[26px] text-[12px]">Remettre</button>
          </div>
        ))}
      </div>
      <div className="h-[34px] flex-none border-t sep dim text-[12px] flex items-center px-4">{items.length} {items.length > 1 ? 'éléments' : 'élément'}</div>
    </div>
  )
}
export default memo(Trash)
