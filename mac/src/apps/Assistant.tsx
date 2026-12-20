import { useEffect, useRef, useState } from 'react'
import { ask, type Answer } from '../ask'
import { notify } from '../uiStore'
import { useStore, type AppId } from '../store'
import { content } from '../content'

/* Assistant du portfolio, dans l'esprit d'une interface de chat moderne : tons chauds, accueil en serif,
   zone de saisie centrée, réponses qui s'écrivent progressivement. Moteur 100 % local (ask.ts). */

type Msg = { id: number; from: 'me' | 'bot'; text: string; shown?: number; actions?: Answer['actions'] }
const SUGG: { icon: string; label: string; q: string }[] = [
  { icon: '✦', label: 'Disponibilité', q: 'Es-tu disponible ?' },
  { icon: '⌘', label: 'Compétences', q: 'Quelles sont ses compétences ?' },
  { icon: '◐', label: 'Projets', q: 'Montre-moi ses projets' },
  { icon: '✉', label: 'Contact', q: 'Comment le contacter ?' },
]
const FALLBACK = 'Là, je sèche : je ne connais que ce qui figure dans ce portfolio. Essaie de me demander sa disponibilité, ses compétences, ses projets ou comment le contacter.'

const T = {
  dark: { bg: '#262624', side: '#1f1e1d', text: '#f5f4ee', dim: '#a6a39b', faint: '#6f6c64', card: '#30302e', border: 'rgba(255,255,255,.09)', me: '#141413', chip: 'rgba(255,255,255,.04)' },
  light: { bg: '#faf9f5', side: '#f0eee6', text: '#2b2a26', dim: '#6f6b62', faint: '#a3a095', card: '#ffffff', border: 'rgba(31,30,29,.13)', me: '#f0eee6', chip: 'rgba(0,0,0,.02)' },
}
const ACCENT = '#d97757', ACCENT_D = '#c6613f'
const SERIF = '"Iowan Old Style", "Charter", "Palatino", Georgia, "Times New Roman", serif'

const Spark = ({ size = 22, spin = false }: { size?: number; spin?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden style={spin ? { animation: 'spin 2.4s linear infinite' } : undefined}>
    <path fill={ACCENT} d="M12 2.5c.5 4.7 1.9 7.2 4.6 8.4 1.4.6 3 .9 4.9 1.1-4.7.5-7.2 1.9-8.4 4.6-.6 1.4-.9 3-1.1 4.9-.5-4.7-1.9-7.2-4.6-8.4-1.4-.6-3-.9-4.9-1.1 4.7-.5 7.2-1.9 8.4-4.6.6-1.4.9-3 1.1-4.9z" />
  </svg>
)

export default function Assistant() {
  const dark = useStore((s) => s.settings.dark)
  const c = dark ? T.dark : T.light
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [val, setVal] = useState(''); const [thinking, setThinking] = useState(false)
  const scroller = useRef<HTMLDivElement>(null)
  const ta = useRef<HTMLTextAreaElement>(null)
  const nid = useRef(1)
  const open = useStore.getState().open
  const busy = thinking || msgs.some((m) => m.from === 'bot' && (m.shown ?? m.text.length) < m.text.length)

  useEffect(() => { scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' }) }, [msgs.length, thinking])
  // Écriture progressive de la dernière réponse
  useEffect(() => {
    const last = msgs[msgs.length - 1]
    if (!last || last.from !== 'bot' || (last.shown ?? last.text.length) >= last.text.length) return
    const t = setTimeout(() => {
      setMsgs((ms) => ms.map((m) => m.id === last.id ? { ...m, shown: Math.min(m.text.length, (m.shown ?? 0) + 3) } : m))
      const el = scroller.current; if (el && el.scrollHeight - el.scrollTop - el.clientHeight < 120) el.scrollTop = el.scrollHeight
    }, 14)
    return () => clearTimeout(t)
  }, [msgs])
  useEffect(() => { if (ta.current) { ta.current.style.height = 'auto'; ta.current.style.height = `${Math.min(160, ta.current.scrollHeight)}px` } }, [val])

  const send = (t: string) => {
    const q = t.trim(); if (!q || busy) return
    setMsgs((m) => [...m, { id: nid.current++, from: 'me', text: q }]); setVal(''); setThinking(true)
    const a = ask(q)
    setTimeout(() => {
      setThinking(false)
      setMsgs((m) => [...m, { id: nid.current++, from: 'bot', text: a?.text ?? FALLBACK, shown: 0, actions: a?.actions }])
    }, 700 + Math.random() * 500)
  }
  const act = (a: NonNullable<Msg['actions']>[number]) => {
    if (a.do === 'open') open(a.app as AppId, a.payload)
    else if (a.do === 'link') window.open(a.url, '_blank', 'noopener')
    else { void navigator.clipboard?.writeText(a.url ?? ''); notify({ title: 'Adresse copiée', body: a.url ?? '', icon: 'mail', app: 'Presse-papiers' }) }
  }
  const reset = () => { setMsgs([]); setThinking(false); setVal(''); setTimeout(() => ta.current?.focus(), 0) }

  const hour = new Date().getHours()
  const hello = hour < 5 ? 'Bonne nuit' : hour < 18 ? 'Bonjour' : 'Bonsoir'
  const empty = msgs.length === 0 && !thinking

  const Composer = (
    <form onSubmit={(e) => { e.preventDefault(); send(val) }} className="w-full rounded-[20px] transition focus-within:shadow-[0_4px_24px_rgba(0,0,0,.12)]" style={{ background: c.card, boxShadow: `0 0 0 1px ${c.border}, 0 2px 10px rgba(0,0,0,${dark ? 0.25 : 0.04})` }}>
      <textarea ref={ta} value={val} rows={1} onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(val) } }}
        placeholder={empty ? `Pose une question sur ${content.firstName}…` : 'Réponds à l’assistant…'} aria-label="Ta question"
        className="w-full resize-none bg-transparent outline-none px-4 pt-3.5 pb-1 text-[15px] leading-[1.45] selectable" style={{ color: c.text }} />
      <div className="flex items-center justify-between px-2.5 pb-2.5">
        <span className="text-[12px] px-1.5" style={{ color: c.faint }}>Assistant du portfolio</span>
        <button type="submit" aria-label="Envoyer" disabled={!val.trim() || busy} className="w-8 h-8 rounded-lg grid place-items-center text-white transition disabled:opacity-40" style={{ background: val.trim() && !busy ? ACCENT_D : c.faint }}>
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" /></svg>
        </button>
      </div>
    </form>
  )

  return (
    <div className="h-full flex flex-col" style={{ background: c.bg, color: c.text }}>
      <style>{'@keyframes spin{to{transform:rotate(360deg)}}'}</style>
      {/* Barre du haut */}
      <div className="h-[48px] flex-none flex items-center justify-center relative" data-drag>
        <span className="text-[13px] font-medium truncate max-w-[50%]" style={{ color: empty ? c.faint : c.dim }}>{empty ? 'Nouvelle conversation' : (msgs[0]?.text ?? '')}</span>
        {!empty && (
          <button onClick={reset} aria-label="Nouvelle conversation" title="Nouvelle conversation" className="absolute right-3 w-8 h-8 rounded-lg grid place-items-center hover:bg-black/5 dark:hover:bg-white/5" style={{ color: c.dim }}>
            <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 4H5a1.5 1.5 0 0 0-1.5 1.5v9A1.5 1.5 0 0 0 5 16h9a1.5 1.5 0 0 0 1.5-1.5V11" /><path d="M14.2 3.3a1.4 1.4 0 0 1 2 2L10 11.5l-2.6.6.6-2.6z" /></svg>
          </button>
        )}
      </div>

      {empty ? (
        <div className="flex-1 min-h-0 scroll flex flex-col items-center justify-center px-5 pb-10">
          <div className="flex items-center gap-3 mb-7">
            <Spark size={30} />
            <h1 className="text-[30px] sm:text-[34px] tracking-[-0.01em] leading-tight text-center" style={{ fontFamily: SERIF, fontWeight: 400 }}>{hello}, que veux-tu savoir ?</h1>
          </div>
          <div className="w-full max-w-[640px]">{Composer}</div>
          <div className="flex flex-wrap justify-center gap-2 mt-4 max-w-[640px]">
            {SUGG.map((s) => (
              <button key={s.label} onClick={() => send(s.q)} className="flex items-center gap-1.5 rounded-lg px-3 h-8 text-[13.5px] transition hover:brightness-95" style={{ background: c.chip, boxShadow: `inset 0 0 0 1px ${c.border}`, color: c.dim }}>
                <span style={{ color: c.faint }}>{s.icon}</span>{s.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div ref={scroller} className="flex-1 min-h-0 scroll selectable">
            <div className="max-w-[680px] mx-auto px-5 pt-4 pb-8 flex flex-col gap-6">
              {msgs.map((m) => m.from === 'me' ? (
                <div key={m.id} className="self-end max-w-[82%] rounded-2xl px-4 py-2.5 text-[15px] leading-[1.5] whitespace-pre-line" style={{ background: c.me }}>{m.text}</div>
              ) : (
                <div key={m.id} className="self-stretch">
                  <div className="text-[16px] leading-[1.65] whitespace-pre-line" style={{ fontFamily: SERIF }}>{m.text.slice(0, m.shown ?? m.text.length)}</div>
                  {m.actions && m.actions.length > 0 && (m.shown ?? m.text.length) >= m.text.length && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {m.actions.map((a) => (
                        <button key={a.label} onClick={() => act(a)} className="flex items-center gap-1.5 rounded-lg px-3 h-8 text-[13.5px] font-medium transition hover:brightness-95" style={{ background: c.card, boxShadow: `0 0 0 1px ${c.border}` }}>
                          {a.label}<span style={{ color: c.faint }}>{a.do === 'link' ? '↗' : '→'}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {thinking && <div className="flex items-center gap-2.5 text-[14px]" style={{ color: c.dim }}><Spark size={20} spin /><span style={{ fontFamily: SERIF, fontStyle: 'italic' }}>Réflexion…</span></div>}
              {!thinking && !busy && msgs[msgs.length - 1]?.from === 'bot' && <Spark size={20} />}
            </div>
          </div>
          <div className="flex-none px-5 pb-2">
            <div className="max-w-[680px] mx-auto">{Composer}</div>
          </div>
        </>
      )}
      <p className="text-[11px] text-center pb-2.5 px-4 flex-none" style={{ color: c.faint }}>Assistant local, fondé uniquement sur le contenu de ce portfolio · pas une IA générative</p>
    </div>
  )
}
