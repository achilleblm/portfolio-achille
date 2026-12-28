import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { content } from '../content'

const KEY = 'mon-mac:code'
type F = { name: string; lang: 'ts' | 'json' | 'md'; text: string }

const q = (s: string) => JSON.stringify(s)
const seed = (): F[] => [
  { name: 'README.md', lang: 'md', text: `# ${content.name}\n\n${content.tagline}\n\n## À propos\n${content.bio}\n\n## Contact\n${content.goal}\n\n## Ce « Mac »\nUn portfolio sous forme de bureau macOS, écrit en React + TypeScript.\nFenêtres, Dock, Spotlight, Mission Control : tout est codé à la main.\n\n> Essaie de modifier ce fichier : c'est ton éditeur !\n` },
  { name: 'achille.ts', lang: 'ts', text: `// Profil — ${content.name}\nexport const achille = {\n  role: ${q('Développeur full stack')},\n  diplome: ${q('CFC Informaticien, 2025')},\n  city: ${q(content.location.city)},\n  experience: ${q('5 ans chez Jaeger-LeCoultre')},\n  stack: [${content.cv.skills.slice(0, 8).map(q).join(', ')}],\n}\n\nexport function hello(name = 'toi') {\n  return \`Salut \${name} ! Moi c'est \${achille.role.toLowerCase()} à \${achille.city}.\`\n}\n\nconsole.log(hello())\n` },
  { name: 'competences.json', lang: 'json', text: JSON.stringify({ competences: content.cv.skills, langues: content.cv.languages }, null, 2) + '\n' },
  { name: 'contact.ts', lang: 'ts', text: `export const contact = {\n  email: ${q(content.email)},\n  linkedin: ${q(content.linkedin)},\n  github: ${q(content.github)},\n}\n\n// Un projet, une question, un café ?\n// Écris-moi : je réponds vite.\n` },
]

const KW = /\b(export|const|let|var|function|return|import|from|if|else|true|false|null|new|async|await|type|interface)\b/g
function highlight(t: string, lang: F['lang']): ReactNode[] {
  return t.split('\n').map((line, i) => {
    const out: ReactNode[] = []
    if (lang === 'md') {
      const c = /^#{1,6} /.test(line) ? '#e5c07b' : /^>/.test(line) ? '#7f8c98' : /^\s*[-*] /.test(line) ? '#56b6c2' : undefined
      out.push(<span key="m" style={{ color: c, fontWeight: /^#/.test(line) ? 700 : undefined }}>{line || '\u200b'}</span>)
    } else {
      const re = /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)(?=\()|(\bexport\b|\bconst\b|\blet\b|\bvar\b|\bfunction\b|\breturn\b|\bimport\b|\bfrom\b|\bif\b|\belse\b|\btrue\b|\bfalse\b|\bnull\b|\bnew\b|\basync\b|\bawait\b|\btype\b|\binterface\b)/g
      let last = 0, m: RegExpExecArray | null
      while ((m = re.exec(line))) {
        if (m.index > last) out.push(line.slice(last, m.index))
        const col = m[1] ? '#7f8c98' : m[2] ? (lang === 'json' && line.slice(m.index + m[0].length).trimStart().startsWith(':') ? '#9cdcfe' : '#98c379') : m[3] ? '#d19a66' : m[4] ? '#61afef' : '#c678dd'
        out.push(<span key={m.index} style={{ color: col, fontStyle: m[1] ? 'italic' : undefined }}>{m[0]}</span>)
        last = m.index + m[0].length
      }
      if (last < line.length) out.push(line.slice(last))
    }
    return <div key={i}>{out.length ? out : '\u200b'}</div>
  })
}
void KW

function load(): F[] {
  const base = seed()
  try { const s = JSON.parse(localStorage.getItem(KEY) || '{}') as Record<string, string>; return base.map((f) => (s[f.name] !== undefined ? { ...f, text: s[f.name] } : f)) } catch { return base }
}

export default function Code() {
  const [files, setFiles] = useState<F[]>(load)
  const [tabs, setTabs] = useState<string[]>(['README.md'])
  const [cur, setCur] = useState('README.md')
  const [pos, setPos] = useState({ ln: 1, col: 1 })
  const [saved, setSaved] = useState(true)
  const ta = useRef<HTMLTextAreaElement>(null); const pre = useRef<HTMLDivElement>(null); const gut = useRef<HTMLDivElement>(null)
  const f = files.find((x) => x.name === cur)!
  const lines = f.text.split('\n').length
  const hl = useMemo(() => highlight(f.text, f.lang), [f.text, f.lang])

  const persist = (list: F[]) => { try { localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(list.map((x) => [x.name, x.text])))) } catch { /* ignore */ } setSaved(true) }
  const edit = (text: string) => { setFiles((l) => l.map((x) => (x.name === cur ? { ...x, text } : x))); setSaved(false) }
  const sync = () => { if (pre.current && ta.current) { pre.current.scrollTop = ta.current.scrollTop; pre.current.scrollLeft = ta.current.scrollLeft } if (gut.current && ta.current) gut.current.scrollTop = ta.current.scrollTop }
  const cursor = () => { const t = ta.current; if (!t) return; const b = t.value.slice(0, t.selectionStart); setPos({ ln: b.split('\n').length, col: b.length - b.lastIndexOf('\n') }) }
  useEffect(() => { cursor() }, [cur])
  const openFile = (n: string) => { if (!tabs.includes(n)) setTabs([...tabs, n]); setCur(n) }
  const closeTab = (n: string) => { const t = tabs.filter((x) => x !== n); if (!t.length) return; setTabs(t); if (cur === n) setCur(t[t.length - 1]) }
  const onKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') { e.preventDefault(); const t = e.currentTarget, s = t.selectionStart; edit(t.value.slice(0, s) + '  ' + t.value.slice(t.selectionEnd)); requestAnimationFrame(() => { t.selectionStart = t.selectionEnd = s + 2 }) }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') { e.preventDefault(); persist(files) }
  }
  const ico = (n: string) => (n.endsWith('.ts') ? '#3fa4ff' : n.endsWith('.json') ? '#e5c07b' : '#9aa5b1')
  const font = '13px/20px ui-monospace, "SF Mono", Menlo, Consolas, monospace'

  return (
    <div className="h-full flex flex-col text-[13px]" style={{ background: '#1e1f24', color: '#d4d7de' }}>
      <div className="flex-1 flex min-h-0">
        <div className="w-11 flex-none flex flex-col items-center gap-4 pt-3" style={{ background: '#17181c' }} aria-hidden>
          {['M4 5h10l4 4v10H4z', 'M11 5a6 6 0 100 12 6 6 0 000-12zM16 16l4 4', 'M6 4v8a3 3 0 003 3h6M6 4a2 2 0 100 .01M18 15a2 2 0 100 .01'].map((d, i) => (
            <svg key={i} width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={i === 0 ? '#e8eaf0' : '#7d8290'} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
          ))}
        </div>
        <div className="w-[190px] flex-none hidden sm:flex flex-col" style={{ background: '#1b1c21', borderRight: '1px solid #2b2d34' }}>
          <div className="px-4 py-2.5 text-[11px] tracking-widest" style={{ color: '#8a8f9c' }}>EXPLORATEUR</div>
          <div className="px-3 pb-1 text-[11.5px] font-bold" style={{ color: '#c4c8d2' }}>⌄ PORTFOLIO</div>
          {files.map((x) => (
            <button key={x.name} onClick={() => openFile(x.name)} className="text-left px-6 py-[3px] flex items-center gap-2" style={{ background: cur === x.name ? '#2a2d36' : undefined, color: cur === x.name ? '#fff' : '#b6bac6' }}>
              <i className="block w-2 h-2 rounded-sm flex-none" style={{ background: ico(x.name) }} />{x.name}
            </button>
          ))}
        </div>
        <div className="flex-1 min-w-0 flex flex-col">
          <div className="flex overflow-x-auto flex-none" style={{ background: '#17181c' }}>
            {tabs.map((n) => (
              <div key={n} className="flex items-center gap-2 pl-3 pr-2 h-9 flex-none cursor-pointer" onClick={() => setCur(n)} style={{ background: cur === n ? '#1e1f24' : undefined, color: cur === n ? '#fff' : '#8a8f9c', borderTop: cur === n ? '1px solid #3fa4ff' : '1px solid transparent' }}>
                <i className="block w-2 h-2 rounded-sm" style={{ background: ico(n) }} />{n}{cur === n && !saved ? <span className="text-[16px] leading-none">●</span> : null}
                <button aria-label={`Fermer ${n}`} onClick={(e) => { e.stopPropagation(); closeTab(n) }} className="w-5 h-5 rounded grid place-items-center hover:bg-white/10">×</button>
              </div>
            ))}
          </div>
          <div className="flex-1 min-h-0 flex relative">
            <div ref={gut} className="w-12 flex-none overflow-hidden text-right pr-3 pt-3 select-none" style={{ font, color: '#5d6270' }} aria-hidden>{Array.from({ length: lines }, (_, i) => <div key={i}>{i + 1}</div>)}</div>
            <div className="flex-1 relative min-w-0">
              <div ref={pre} className="absolute inset-0 overflow-hidden p-3 pl-1 whitespace-pre pointer-events-none" style={{ font }} aria-hidden>{hl}</div>
              <textarea ref={ta} value={f.text} spellCheck={false} aria-label={`Éditeur ${cur}`} onChange={(e) => edit(e.target.value)} onScroll={sync} onKeyDown={onKey} onKeyUp={cursor} onClick={cursor}
                className="absolute inset-0 w-full h-full resize-none outline-none p-3 pl-1 whitespace-pre overflow-auto bg-transparent selectable" style={{ font, color: 'transparent', caretColor: '#fff', WebkitTextFillColor: 'transparent' }} wrap="off" />
            </div>
          </div>
        </div>
      </div>
      <div className="h-6 flex-none flex items-center gap-4 px-3 text-[11.5px] text-white" style={{ background: '#0a62d6' }}>
        <span>⎇ main</span><span>{saved ? '✓ Enregistré' : '● Non enregistré (⌘S)'}</span><span className="flex-1" />
        <span>Ln {pos.ln}, Col {pos.col}</span><span>Espaces : 2</span><span>UTF-8</span><span>{f.lang === 'ts' ? 'TypeScript' : f.lang === 'json' ? 'JSON' : 'Markdown'}</span>
      </div>
    </div>
  )
}
