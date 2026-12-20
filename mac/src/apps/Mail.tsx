import { memo, useState } from 'react'
import { content } from '../content'
import type { AppProps } from './types'

function Mail(_: AppProps) {
  const [subject, setSubject] = useState('')
  const [body, setBody] = useState('')
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)
  const copy = async () => { try { await navigator.clipboard.writeText(content.email); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* ignoré */ } }

  const send = () => {
    const url = `mailto:${content.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = url
    setSent(true)
  }

  return (
    <div className="flex-1 min-h-0 flex flex-col selectable" style={{ background: 'var(--win)' }}>
      <div className="px-5 pt-2 pb-1">
        <div className="flex items-center gap-3 h-10 border-b sep"><span className="dim w-12">À :</span><span className="chip rounded-full px-2.5 py-0.5 text-[12.5px]">{content.email}</span></div>
        <div className="flex items-center gap-3 h-10 border-b sep"><span className="dim w-12">Objet :</span>
          <input value={subject} onChange={(e) => setSubject(e.target.value)} className="flex-1 bg-transparent outline-none" placeholder="Bonjour !" /></div>
      </div>
      <textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="Écris-moi un message…" className="flex-1 resize-none bg-transparent outline-none px-5 py-3 text-[14px] leading-relaxed" />
      <div className="flex items-center justify-between px-5 py-3 border-t sep">
        <span className="dim text-[12.5px]">{sent ? 'Brouillon ouvert dans ton application mail.' : 'Le message s\'ouvre dans ton application mail.'}</span>
        <div className="flex gap-2"><button onClick={copy} className="chip rounded-full px-4 py-1.5 font-medium">{copied ? 'Copiée ✓' : 'Copier l\'adresse'}</button><button onClick={send} className="rounded-full px-5 py-1.5 text-white font-medium" style={{ background: 'var(--accent-strong)' }}>Envoyer</button></div>
      </div>
    </div>
  )
}
export default memo(Mail)
