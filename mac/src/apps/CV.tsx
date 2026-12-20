import { memo, useEffect, useState } from 'react'
import { content } from '../content'
import type { AppProps } from './types'

const H = ({ children }: { children: string }) => <h3 className="text-[11px] font-bold tracking-[.16em] mt-6 mb-2" style={{ color: '#6b6e7a' }}>{children}</h3>
interface Item { when: string; what: string; where: string; points?: string[] }

function usePdf(url: string) {
  const [ok, setOk] = useState<boolean | null>(null)
  useEffect(() => {
    if (!url || (navigator as any).pdfViewerEnabled === false) { setOk(false); return }
    const c = new AbortController()
    fetch(url, { method: 'HEAD', signal: c.signal })
      .then((r) => setOk(r.ok && /pdf/i.test(r.headers.get('content-type') ?? '')))
      .catch(() => { if (!c.signal.aborted) setOk(false) })
    return () => c.abort()
  }, [url])
  return ok
}

function CV(_: AppProps) {
  const pdf = usePdf(content.cvUrl)
  if (pdf === null) return <div className="flex-1" style={{ background: 'var(--win2)' }} />
  if (pdf) {
    return (
      <div className="flex-1 min-h-0 flex flex-col" style={{ background: '#525659' }}>
        <div className="flex-none h-9 flex items-center justify-end gap-2 px-3 border-b sep" style={{ background: 'var(--win)' }} data-nodrag>
          <a href={content.cvUrl} target="_blank" rel="noopener" className="chip rounded-full px-3.5 h-[26px] grid place-items-center text-[12.5px] font-medium">Ouvrir dans un onglet</a>
          <a href={content.cvUrl} download className="rounded-full px-3.5 h-[26px] grid place-items-center text-[12.5px] font-medium text-white" style={{ background: 'var(--accent-strong)' }}>Télécharger</a>
        </div>
        <object data={`${content.cvUrl}#toolbar=0&navpanes=0&view=FitH`} type="application/pdf" aria-label="CV" className="flex-1 min-h-0 w-full" />
      </div>
    )
  }
  const cv = content.cv
  const contact = [content.email, content.phone].filter(Boolean).join('  ·  ')
  return (
    <div className="flex-1 min-h-0 scroll p-5 selectable" style={{ background: 'var(--win2)' }}>
      {content.cvUrl && (
        <div className="flex justify-center gap-2.5 mb-4" data-nodrag>
          <a href={content.cvUrl} target="_blank" rel="noopener" className="rounded-full px-5 py-2 text-white font-medium" style={{ background: 'var(--accent-strong)' }}>Ouvrir le PDF</a>
          <a href={content.cvUrl} download className="chip rounded-full px-5 py-2 font-medium">Télécharger</a>
        </div>
      )}
      <div className="mx-auto max-w-[520px] rounded-md p-9 shadow-xl" style={{ background: '#fff', color: '#1b1c20' }}>
        <h1 className="text-[28px] font-extrabold tracking-tight leading-none">{content.name}</h1>
        <p className="mt-1.5 text-[13px]" style={{ color: '#6b6e7a' }}>{content.tagline}</p>
        <p className="mt-1 text-[12.5px]" style={{ color: '#6b6e7a' }}>{contact}</p>
        <p className="mt-1 text-[12.5px]" style={{ color: '#6b6e7a' }}>{cv.facts.join('  ·  ')}</p>
        <H>PROFIL</H>
        <p className="text-[13.5px] leading-relaxed">{cv.summary}</p>
        <H>EXPÉRIENCE</H>
        {(cv.experience as Item[]).map((e) => <Row key={e.what} {...e} />)}
        <H>FORMATION</H>
        {(cv.education as Item[]).map((e) => <Row key={e.what} {...e} />)}
        <H>COMPÉTENCES</H>
        <div className="flex flex-wrap gap-1.5">{cv.skills.map((s) => <span key={s} className="rounded px-2 py-0.5 text-[12px]" style={{ background: '#eef0f5' }}>{s}</span>)}</div>
        <H>LANGUES</H>
        <p className="text-[13px]">{cv.languages.join('  ·  ')}</p>
        <H>CENTRES D'INTÉRÊT</H>
        <p className="text-[13px]">{cv.interests.join('  ·  ')}</p>
      </div>
    </div>
  )
}
const Row = ({ when, what, where, points }: Item) => (
  <div className="flex gap-4 text-[13px] mb-3"><span className="w-24 flex-none" style={{ color: '#6b6e7a' }}>{when}</span>
    <span><b className="font-semibold">{what}</b> · {where}
      {points && <ul className="mt-1 list-disc pl-4 text-[12.5px]" style={{ color: '#4a4d58' }}>{points.map((p) => <li key={p}>{p}</li>)}</ul>}
    </span></div>
)
export default memo(CV)
