import { memo, useState } from 'react'
import { categories, content, type Category } from '../content'
import { IChevL, IFilm, IGlobe, IImage, IPen } from '../icons'
import type { AppProps } from './types'

const icon = { Photo: IImage, 'Vidéo & motion': IFilm, Web: IGlobe, Design: IPen }

function Photos(_: AppProps) {
  const [cat, setCat] = useState<Category | null>(null)
  const [big, setBig] = useState<number | null>(null)
  const list = content.projects.filter((p) => !cat || p.category === cat)
  const tile = (i: number) => list[i]

  return (
    <div className="flex flex-1 min-h-0 relative">
      <aside className="sidebar-glass hidden sm:flex w-[190px] flex-none pt-[52px] px-2.5 border-r sep flex-col gap-0.5" data-drag>
        <div className="dim text-[11.5px] font-semibold px-2.5 pb-1">Photothèque</div>
        <button onClick={() => setCat(null)} className={`flex items-center gap-2.5 px-2.5 h-[30px] rounded-lg ${!cat ? 'chip' : 'hoverable'}`}><IImage size={17} className="text-[var(--accent)]" />Tout</button>
        <div className="dim text-[11.5px] font-semibold px-2.5 pt-4 pb-1">Albums</div>
        {categories.map((c) => { const I = icon[c]; return (
          <button key={c} onClick={() => setCat(c)} className={`flex items-center gap-2.5 px-2.5 h-[30px] rounded-lg ${cat === c ? 'chip' : 'hoverable'}`}><I size={17} className="text-[var(--accent)]" />{c}</button>
        ) })}
      </aside>
      <section className="flex-1 min-w-0 flex flex-col" style={{ background: 'var(--win)' }}>
        <div className="h-[56px] flex-none flex items-center pl-[88px] pr-5 sm:pl-5" data-drag><h2 className="text-[17px] font-bold pointer-events-none">{cat ?? 'Tout'}</h2></div>
        <div className="flex-1 min-h-0 scroll px-3 pb-3 grid gap-1 content-start" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(130px,1fr))' }}>
          {list.flatMap((p, i) => [0, 1].map((k) => (
            <button key={p.id + k} onClick={() => setBig(i)} className="aspect-square rounded-md hover:brightness-110" aria-label={p.title}
              style={{ background: p.cover ? `url(${p.cover}) center/cover` : p.gradient, filter: `hue-rotate(${k * 24}deg) brightness(${1 - k * 0.12})` }} />
          )))}
        </div>
      </section>
      {big !== null && tile(big) && (
        <div className="absolute inset-0 z-30 flex flex-col" style={{ background: 'rgba(0,0,0,.92)' }} onClick={() => setBig(null)}>
          <button className="m-4 ml-[88px] flex items-center gap-1 text-white/80 self-start" onClick={() => setBig(null)}><IChevL size={16} />Retour</button>
          <div className="flex-1 m-6 mt-0 rounded-xl" style={{ background: tile(big).cover ? `url(${tile(big).cover}) center/contain no-repeat` : tile(big).gradient }} />
          <div className="text-white text-center pb-4 font-medium">{tile(big).title}</div>
        </div>
      )}
    </div>
  )
}
export default memo(Photos)
