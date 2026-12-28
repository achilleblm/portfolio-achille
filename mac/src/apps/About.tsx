import { memo } from 'react'
import { content } from '../content'
import type { AppProps } from './types'

function About(_: AppProps) {
  return (
    <div className="flex-1 min-h-0 flex flex-col items-center px-6 pt-12 pb-5 text-center selectable" data-drag>
      <div className="w-[92px] h-[62px] rounded-2xl grid place-items-center text-[30px] font-extrabold tracking-tight" style={{ background: 'var(--chip)', boxShadow: 'inset 0 0 0 .5px var(--ring)' }}>{content.initials}</div>
      <h2 className="text-[20px] font-bold mt-4">{content.name}</h2>
      <p className="dim text-[12.5px]">{content.tagline.split(' · ').slice(0, 2).join(' · ')}</p>
      <dl className="mt-5 grid gap-x-3 gap-y-1.5 text-left text-[12px]" style={{ gridTemplateColumns: 'auto 1fr' }}>
        {content.about.map(([k, v]) => (<div key={k} className="contents"><dt className="font-semibold text-right">{k}</dt><dd className="dim">{v}</dd></div>))}
      </dl>
      <p className="dim text-[10.5px] mt-auto pt-4">™ et © {new Date().getFullYear()} {content.name}</p>
    </div>
  )
}
export default memo(About)
