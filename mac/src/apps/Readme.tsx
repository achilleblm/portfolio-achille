import { memo } from 'react'
import { content } from '../content'
import { IFolder, IGlobe, IPen, IStar } from '../icons'
import { useStore } from '../store'
import type { AppProps } from './types'

export const Avatar = ({ size = 64 }: { size?: number }) => (
  <div className="rounded-full grid place-items-center overflow-hidden flex-none font-bold text-white" style={{ width: size, height: size, fontSize: size * 0.36, background: content.avatar ? `url(${content.avatar}) center/cover` : 'linear-gradient(135deg,#8ab4ff,#b58bff)', boxShadow: '0 0 0 1px var(--ring)' }}>
    {!content.avatar && content.initials}
  </div>
)

function Readme(_: AppProps) {
  const { open, minimize } = useStore.getState()
  const tips: [typeof IFolder, string][] = [
    [IFolder, 'Double-clique sur un dossier pour l\'ouvrir, comme sur un vrai Mac.'],
    [IGlobe, 'Chaque projet s\'ouvre dans Safari, avec sa page complète : contexte, chiffres, images.'],
    [IStar, 'Dans le Finder, certains projets montrent leurs coulisses : fichiers de travail, calques, montage.'],
    [IPen, 'Le centre de contrôle (en haut à droite) change l\'apparence, la luminosité et la transparence.'],
  ]
  return (
    <div className="flex-1 min-h-0 scroll selectable px-8 pt-12 pb-6 flex flex-col" data-drag>
      <div className="flex items-center gap-4">
        <Avatar size={72} />
        <div>
          <h1 className="text-[25px] font-semibold tracking-[-0.022em] leading-tight">Salut, moi c'est {content.firstName}</h1>
          <p className="dim text-[14px]">{content.tagline}</p>
        </div>
      </div>
      <p className="mt-5 text-[15.5px] leading-relaxed">{content.bio}</p>
      <p className="dim mt-3 text-[15px] leading-relaxed">{content.goal}</p>
      <div className="flex flex-wrap gap-2.5 mt-5" data-nodrag>
        <button onClick={() => open('finder', { loc: 'projects' })} className="rounded-full px-5 py-2.5 text-white font-medium" style={{ background: 'var(--accent-strong)' }}>Mes projets</button>
        <button onClick={() => open('cv')} className="chip rounded-full px-5 py-2.5 font-medium">Mon CV</button>
        <button onClick={() => open('mail')} className="chip rounded-full px-5 py-2.5 font-medium">M'écrire</button>
      </div>
      <h2 className="font-semibold text-[15px] mt-7 mb-2.5">Comment explorer ce Mac</h2>
      <ul className="flex flex-col gap-2.5 dim text-[13.5px]">
        {tips.map(([I, t], i) => <li key={i} className="flex gap-3 items-start"><span className="mt-0.5" style={{ color: 'var(--accent)' }}><I size={17} /></span><span>{t}</span></li>)}
      </ul>
      <div className="mt-auto pt-5 flex items-center justify-between border-t sep text-[12.5px] dim" style={{ marginTop: 20 }} data-nodrag>
        <span>Cette fenêtre reste sur le bureau : « Lisez-moi ».</span>
        <button onClick={() => minimize('readme')} className="chip rounded-full px-5 py-2 text-[var(--text)] text-[13.5px] font-medium whitespace-nowrap">Explorer le Mac</button>
      </div>
    </div>
  )
}
export default memo(Readme)
