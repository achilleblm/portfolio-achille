import { memo, useEffect, useRef, useState } from 'react'
import { allProjects, bestProjects, content, persoProjects, projectById } from '../content'
import { setDark, useStore, type AppId } from '../store'
import type { AppProps } from './types'

type Line = { t: 'cmd' | 'out' | 'sys'; s: string; cwd?: string }
const OPENABLE: Record<string, AppId> = { finder: 'finder', safari: 'safari', photos: 'photos', notes: 'notes', mail: 'mail', terminal: 'terminal', cv: 'cv', lisezmoi: 'readme', readme: 'readme', corbeille: 'trash', trash: 'trash' }
const FORTUNES = [
  'Un bon développeur commente son code. Un très bon développeur sait pourquoi ça marche.',
  'Ça marche sur ma machine. (Livrons donc ma machine.)',
  'Il y a 10 types de personnes : celles qui comprennent le binaire et les autres.',
  'Le meilleur code est celui qu\'on n\'a pas eu à écrire.',
  'git commit -m "correction finale (vraiment)"',
  'Toujours tester en production, disaient-ils. Non, ne le faites pas.',
]

const user = content.firstName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'moi'
const projectsAll = () => [...allProjects(), ...persoProjects()]

/** Arborescence virtuelle : ~ / projets / notes. */
const NOTES: Record<string, () => string[]> = {
  'about.txt': () => [content.bio, content.goal],
  'skills.txt': () => [content.cv.skills.join(', ')],
  'contact.txt': () => [`E-mail   : ${content.email}`, `Lieu     : ${content.location.city}`, ...(content.linkedin ? [`LinkedIn : ${content.linkedin}`] : []), ...(content.github ? [`GitHub   : ${content.github}`] : [])],
}
const ROOT_FILES = ['cv.pdf', 'lisez-moi.txt']
const listDir = (cwd: string): string[] | null =>
  cwd === '~' ? ['projets/', 'notes/', ...ROOT_FILES]
  : cwd === '~/projets' ? projectsAll().map((p) => p.id + '/')
  : cwd === '~/notes' ? Object.keys(NOTES)
  : null
const resolve = (cwd: string, arg = ''): string => {
  let parts = (arg.startsWith('~') || arg.startsWith('/') ? [] : cwd.split('/')).filter(Boolean)
  if (parts[0] !== '~') parts = ['~', ...parts.filter((x) => x !== '~')]
  for (const seg of arg.replace(/^~\/?/, '').replace(/^\//, '').split('/')) {
    if (!seg || seg === '.') continue
    if (seg === '..') { if (parts.length > 1) parts.pop() } else parts.push(seg)
  }
  return parts.join('/')
}

function run(raw: string, cwd: string): { out: string[]; cwd?: string; clear?: boolean; exit?: boolean } {
  const [c, ...a] = raw.trim().split(/\s+/)
  const st = useStore.getState()
  const ok = (out: string[]) => ({ out })
  switch (c) {
    case '': return ok([])
    case 'help': return ok([
      'Commandes disponibles :',
      '  whoami                 qui je suis',
      '  ls [dossier]           lister (projets, notes…)',
      '  cd <dossier>           changer de dossier',
      '  cat <fichier>          lire une note ou un projet',
      '  open <projet|app|cv>   ouvrir un projet ou une app',
      '  neofetch               infos système',
      '  theme dark|light       changer l\'apparence',
      '  fortune, sudo hire…    quelques surprises',
      '  date, pwd, echo, history, clear, exit',
    ])
    case 'whoami': return ok([content.name])
    case 'pwd': return ok([cwd === '~' ? `/Users/${user}` : `/Users/${user}/${cwd.slice(2)}`])
    case 'date': return ok([new Date().toLocaleString('fr-CH', { dateStyle: 'full', timeStyle: 'medium' })])
    case 'echo': return ok([a.join(' ')])
    case 'clear': return { out: [], clear: true }
    case 'exit': return { out: [], exit: true }
    case 'ls': {
      const target = a.find((x) => !x.startsWith('-')) ? resolve(cwd, a.find((x) => !x.startsWith('-'))) : cwd
      const l = listDir(target)
      return ok(l ? [l.join('   ')] : [`ls : ${a[0]} : Aucun fichier ou dossier de ce type`])
    }
    case 'cd': {
      const t = a[0] ? resolve(cwd, a[0]) : '~'
      if (listDir(t) || /^~\/projets\/[^/]+$/.test(t) && projectById(t.split('/')[2])) return { out: [], cwd: t }
      return ok([`cd : aucun dossier de ce type : ${a[0]}`])
    }
    case 'cat': {
      if (!a[0]) return ok(['Usage : cat <fichier>'])
      const f = resolve(cwd, a[0]); const name = f.split('/').pop() as string; const dir = f.slice(0, f.lastIndexOf('/'))
      if (dir === '~/notes' && NOTES[name]) return ok(NOTES[name]())
      if (f === '~/lisez-moi.txt') return ok([`Salut, moi c'est ${content.firstName}.`, content.bio, content.goal])
      if (f === '~/cv.pdf') return ok(['Fichier binaire. Essaie plutôt : open cv'])
      const p = projectById(name)
      if (p && (dir === '~/projets' || f.startsWith('~/projets/'))) return ok([`${p.title} — ${p.subtitle} (${p.year})`, p.context, `Outils : ${p.tools.join(', ')}`])
      return ok([`cat : ${a[0]} : Aucun fichier ou dossier de ce type`])
    }
    case 'open': {
      const key = (a[0] ?? '').toLowerCase().replace(/\.pdf$/, '').replace(/[-\s]/g, '')
      const here = cwd.startsWith('~/projets/') ? cwd.split('/')[2] : undefined
      const proj = projectById((a[0] ?? '').replace(/\/$/, '')) ?? (!a[0] ? projectById(here) : undefined)
      if (proj) { st.open('safari', { projectId: proj.id }); return ok([`Ouverture de ${proj.title}…`]) }
      const id = OPENABLE[key]
      if (!id) return ok([`open : introuvable « ${a[0] ?? ''} »`])
      st.open(id); return ok([`Ouverture de ${a[0]}…`])
    }
    case 'theme': {
      if (a[0] === 'dark' || a[0] === 'light') { setDark(a[0] === 'dark'); return ok([`Apparence : ${a[0] === 'dark' ? 'sombre' : 'clair'}`]) }
      return ok(['Usage : theme dark | theme light'])
    }
    case 'fortune': return ok([FORTUNES[Math.floor(Math.random() * FORTUNES.length)]])
    case 'sudo': {
      const rest = a.join(' ').toLowerCase()
      if (rest.startsWith('hire')) { setTimeout(() => st.open('mail'), 600); return ok(['[sudo] mot de passe pour ' + user + ' : ••••••••', 'Autorisation accordée. Excellent choix. Ouverture d\'un nouveau message…']) }
      if (rest.includes('rm')) return ok(['Bien tenté. Ce Mac est protégé par une corbeille très vigilante.'])
      return ok([`${user} n'est pas dans le fichier sudoers. Cet incident sera signalé. (Non, pas vraiment.)`])
    }
    case 'neofetch': return ok([
      `${user}@MacBook-Pro`,
      '------------------------',
      `OS        : ${content.about.find((r) => r[0] === 'Système')?.[1] ?? 'Portfolio OS'}`,
      `Profil    : ${content.tagline}`,
      `Projets   : ${projectsAll().length} (dont ${bestProjects().length} favoris)`,
      `Lieu      : ${content.location.city}`,
      `Contact   : ${content.email}`,
    ])
    default: return ok([`zsh: commande introuvable : ${c}`])
  }
}

function Terminal(_: AppProps) {
  const [lines, setLines] = useState<Line[]>(() => [
    { t: 'sys', s: `Last login: ${new Date().toLocaleString('fr-CH', { dateStyle: 'short', timeStyle: 'medium' })} on ttys000` },
    { t: 'sys', s: 'Tape « help » pour voir les commandes.' },
  ])
  const [cwd, setCwd] = useState('~')
  const [val, setVal] = useState('')
  const hist = useRef<string[]>([]); const hi = useRef(-1)
  const end = useRef<HTMLDivElement>(null); const inp = useRef<HTMLInputElement>(null)
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }) }, [lines])
  useEffect(() => { inp.current?.focus() }, [])
  const prompt = (d: string) => <span><span style={{ color: '#8fd18f' }}>{user}@MacBook-Pro</span> <span style={{ color: '#8fd18f' }}>{d.startsWith('~/') ? d.split('/').pop() : d}</span> %</span>

  const submit = () => {
    const cmd = val
    if (cmd.trim()) { hist.current.unshift(cmd); hi.current = -1 }
    const r = cmd.trim() === 'history' ? { out: [...hist.current].reverse().map((h, n) => `${String(n + 1).padStart(4)}  ${h}`) } : run(cmd, cwd)
    setVal('')
    if (r.exit) { useStore.getState().close('terminal'); return }
    if (r.clear) { setLines([]); return }
    setLines((l) => [...l, { t: 'cmd', s: cmd, cwd }, ...r.out.map((s): Line => ({ t: 'out', s }))])
    if (r.cwd) setCwd(r.cwd)
  }
  const complete = () => {
    const parts = val.split(/\s+/)
    const last = parts[parts.length - 1]
    const cmds = ['help', 'whoami', 'ls', 'cd', 'cat', 'open', 'neofetch', 'theme', 'fortune', 'sudo', 'date', 'pwd', 'echo', 'history', 'clear', 'exit']
    let pool: string[]
    if (parts.length === 1) pool = cmds
    else {
      const slash = last.lastIndexOf('/')
      const base = slash >= 0 ? last.slice(0, slash + 1) : ''
      const dir = base ? resolve(cwd, base) : cwd
      pool = (listDir(dir) ?? []).map((x) => base + x)
      if (parts[0] === 'open') pool = [...pool, ...Object.keys(OPENABLE)]
    }
    const m = pool.filter((x) => x.startsWith(last))
    if (m.length === 1) setVal([...parts.slice(0, -1), m[0]].join(' '))
    else if (m.length > 1) setLines((l) => [...l, { t: 'cmd', s: val, cwd }, { t: 'out', s: m.join('   ') }])
  }

  return (
    <div className="flex-1 min-h-0 scroll selectable p-3.5 cursor-text" style={{ background: '#1c1c1e', color: '#ececee', fontFamily: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace', fontSize: 12.5, lineHeight: 1.55 }} onClick={() => inp.current?.focus()}>
      {lines.map((l, i) => l.t === 'cmd'
        ? <div key={i}>{prompt(l.cwd ?? '~')} {l.s}</div>
        : <div key={i} className="whitespace-pre-wrap" style={{ color: l.t === 'sys' ? '#8fd18f' : '#d6d6da' }}>{l.s}</div>)}
      <div className="flex gap-2"><span className="flex-none">{prompt(cwd)}</span>
        <input ref={inp} value={val} onChange={(e) => setVal(e.target.value)} spellCheck={false} autoCapitalize="off" autoComplete="off" aria-label="Commande"
          onKeyDown={(e) => {
            if (e.key === 'Enter') submit()
            else if (e.key === 'Tab') { e.preventDefault(); complete() }
            else if (e.key === 'ArrowUp') { e.preventDefault(); hi.current = Math.min(hi.current + 1, hist.current.length - 1); setVal(hist.current[hi.current] ?? '') }
            else if (e.key === 'ArrowDown') { e.preventDefault(); hi.current = Math.max(hi.current - 1, -1); setVal(hist.current[hi.current] ?? '') }
            else if (e.key === 'l' && e.ctrlKey) { e.preventDefault(); setLines([]) }
          }}
          className="flex-1 min-w-0 bg-transparent outline-none" /></div>
      <div ref={end} />
    </div>
  )
}
export default memo(Terminal)
