import { memo, useEffect, useState } from 'react'
import { content } from '../content'
import { IPlus, ITrash } from '../icons'
import type { AppProps } from './types'

interface Note { id: string; body: string }
const KEY = 'mon-mac:notes'
const load = (): Note[] => {
  try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); if (Array.isArray(v) && v.length) return v } catch { /* ignore */ }
  return content.notes.map((n) => ({ id: n.id, body: `${n.title}\n${n.body}` }))
}
const titleOf = (n: Note) => n.body.split('\n')[0].trim() || 'Nouvelle note'
const previewOf = (n: Note) => n.body.split('\n').slice(1).join(' ').trim().slice(0, 48) || 'Pas de texte supplémentaire'

function Notes({ payload, nonce }: AppProps) {
  const [notes, setNotes] = useState<Note[]>(load)
  const [id, setId] = useState(notes[0].id)
  useEffect(() => {
    const want = payload?.noteId as string | undefined
    if (!want) return
    const def = content.notes.find((n) => n.id === want)
    setNotes((l) => (l.some((n) => n.id === want) || !def ? l : [...l, { id: def.id, body: `${def.title}\n${def.body}` }]))
    setId(want)
  }, [nonce]) // eslint-disable-line
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(notes)) } catch { /* ignore */ } }, [notes])
  const cur = notes.find((n) => n.id === id) ?? notes[0]

  const add = () => { const n = { id: 'n' + Date.now(), body: '' }; setNotes((l) => [n, ...l]); setId(n.id) }
  const del = () => {
    if (notes.length === 1) { setNotes([{ id: 'n' + Date.now(), body: '' }]); return }
    const rest = notes.filter((n) => n.id !== cur.id); setNotes(rest); setId(rest[0].id)
  }

  return (
    <div className="flex flex-1 min-h-0">
      <aside className="sidebar-glass hidden sm:flex w-[210px] flex-none pt-[52px] border-r sep flex-col" data-drag>
        <div className="scroll flex-1 px-2.5 flex flex-col gap-1">
          {notes.map((n) => (
            <button key={n.id} onClick={() => setId(n.id)} className={`text-left rounded-lg px-3 py-2 ${n.id === cur.id ? '' : 'hoverable'}`} style={n.id === cur.id ? { background: '#e8b73a', color: '#2b2400' } : undefined}>
              <div className="font-semibold truncate">{titleOf(n)}</div>
              <div className="text-[12px] truncate" style={{ opacity: .7 }}>{previewOf(n)}</div>
            </button>
          ))}
        </div>
      </aside>
      <section className="flex-1 min-w-0 flex flex-col" style={{ background: 'var(--win)' }}>
        <div className="h-[48px] flex-none flex items-center justify-end gap-4 pl-[88px] pr-4 sm:pl-4 dim" data-drag>
          <button aria-label="Supprimer la note" onClick={del} className="hover:text-[var(--text)]"><ITrash size={18} /></button>
          <button aria-label="Nouvelle note" onClick={add} className="hover:text-[var(--text)]"><IPlus size={19} /></button>
        </div>
        <textarea
          value={cur.body} placeholder="Écris quelque chose…" spellCheck={false}
          onChange={(e) => setNotes((l) => l.map((n) => (n.id === cur.id ? { ...n, body: e.target.value } : n)))}
          className="selectable flex-1 min-h-0 resize-none bg-transparent outline-none px-6 pb-5 text-[15px] leading-relaxed"
        />
      </section>
    </div>
  )
}
export default memo(Notes)
