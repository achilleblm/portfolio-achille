import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { content } from './content'
import { activeId, useStore } from './store'
import Login from './components/Login'
import MenuBar from './components/MenuBar'
import Dock from './components/Dock'
import Desktop from './components/Desktop'
import WindowLayer from './components/WindowLayer'
import ControlCenter from './components/ControlCenter'
import Spotlight from './components/Spotlight'
import AppsPanel from './components/AppsPanel'
import MobileHome from './components/MobileHome'
import HomeBar from './components/HomeBar'
import StatusMenus from './components/StatusMenus'
import DynamicIsland from './components/DynamicIsland'
import MobileLock from './components/MobileLock'
import Notifications from './components/Notifications'
import QuickLook from './components/QuickLook'
import MissionControl from './components/MissionControl'
import Switcher, { openIds } from './components/Switcher'
import Screenshot from './components/Screenshot'
import { notify, useUI } from './uiStore'
import { useViewport } from './hooks'

export default function App() {
  const phase = useStore((s) => s.phase)
  const classic = useStore((s) => s.classic)
  const { w: vw } = useViewport()
  const mobile = vw < 720 && !classic
  const power = useStore((s) => s.power)
  const panel = useStore((s) => s.panel)
  const mc = useUI((s) => s.mc)
  const ql = useUI((s) => s.ql)
  const sw = useUI((s) => s.switcher)
  const shot = useUI((s) => s.shot)
  const welcomed = useRef(false)
  const { dark, brightness, glass, wall } = useStore((s) => s.settings)

  useEffect(() => {
    const r = document.documentElement
    r.dataset.theme = dark ? 'dark' : 'light'
    document.title = `${content.name} · Portfolio`
    r.style.setProperty('--glass-a', String(0.1 + (glass / 100) * 0.9))
    r.style.setProperty('--blur', `${9 + (glass / 100) * 15}px`)
  }, [dark, glass])

  useEffect(() => {
    const down = (e: PointerEvent) => { if (!(e.target as Element | null)?.closest?.('[data-panel]')) useStore.getState().setPanel(null) }
    const key = (e: KeyboardEvent) => {
      if (useStore.getState().power === 'sleep' || useStore.getState().power === 'off') { useStore.getState().wake(); return }
      const st = useStore.getState()
      if (st.phase !== 'desktop') return
      const ui = useUI.getState()
      const mod = e.metaKey || e.ctrlKey
      const k = e.key.toLowerCase()
      if (e.key === 'Escape') st.setPanel(null)
      if (e.key === ' ' && mod) { e.preventDefault(); st.togglePanel('spotlight') }
      else if (e.key === 'F3' || (e.ctrlKey && e.key === 'ArrowUp')) { e.preventDefault(); ui.setMC(!ui.mc) }
      else if (mod && e.shiftKey && (k === '4' || e.key === '$')) { e.preventDefault(); ui.setShot(true) }
      else if (e.altKey && e.key === 'Tab') {
        e.preventDefault()
        if (openIds().length > 1) ui.setSwitcher({ idx: (ui.switcher?.idx ?? 0) + (e.shiftKey ? openIds().length - 1 : 1) })
      } else if (e.altKey && ['w', 'm', 'q', 'h'].includes(e.code.replace('Key', '').toLowerCase())) {
        const id = activeId(st.windows)
        if (!id) return
        e.preventDefault()
        const c = e.code.replace('Key', '').toLowerCase()
        if (c === 'm' || c === 'h') void st.minimize(id); else st.close(id)
      } else if (mod && k === ',') { e.preventDefault(); st.open('settings') }
    }
    document.addEventListener('pointerdown', down)
    window.addEventListener('keydown', key)
    return () => { document.removeEventListener('pointerdown', down); window.removeEventListener('keydown', key) }
  }, [])

  const embed = /[?&]embed\b/.test(location.search)
  useEffect(() => { if (embed && !mobile) { const t = setTimeout(() => useStore.getState().open('readme'), 900); return () => clearTimeout(t) } }, []) // eslint-disable-line
  useEffect(() => {
    if (embed) return
    if (phase === 'login') welcomed.current = false
    if (phase !== 'desktop' || welcomed.current || mobile) return
    welcomed.current = true
    const t1 = setTimeout(() => notify({ title: 'Bienvenue sur mon Mac', body: 'Double-clique sur un dossier, ou essaie ⌘ Espace pour chercher ou me poser une question.', icon: 'finder', app: 'Finder' }), 2600)
    return () => clearTimeout(t1)
  }, [phase, mobile])

  return (
    <div className="fixed inset-0 overflow-hidden">
      <div className="wallpaper" data-wall={wall} />
      <div className="grain" />
      {phase === 'desktop' && (
        <motion.div className="absolute inset-0" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}>
          {mobile ? <MobileHome /> : <Desktop />}
          <WindowLayer />
          <MenuBar />
          {!mobile && <Dock />}
          {mobile && <HomeBar />}
          {panel === 'cc' && <ControlCenter />}
          {(panel === 'wifi' || panel === 'battery') && <StatusMenus kind={panel} />}
          {panel === 'spotlight' && <Spotlight />}
          {panel === 'apps' && <AppsPanel />}
          <AnimatePresence>{mc && <MissionControl key="mc" />}</AnimatePresence>
          {ql && <QuickLook key={ql.key} />}
          {sw && <Switcher />}
          {shot && <Screenshot />}
          {!mobile && <Notifications />}
          {!mobile && <HotCorners />}
        </motion.div>
      )}
      {mobile && <DynamicIsland />}
      <AnimatePresence>{phase === 'login' && (mobile ? <MobileLock key="lock" /> : <Login key="login" />)}</AnimatePresence>
      {power !== 'on' && (
        <div className="fixed inset-0 z-[3000] bg-black grid place-items-center text-white select-none" style={{ cursor: power === 'restart' ? 'wait' : 'pointer' }} onClick={() => power !== 'restart' && useStore.getState().wake()}>
          {power === 'restart' && (
            <div className="flex flex-col items-center gap-7">
              <span className="text-[44px] font-extrabold tracking-tight">{content.initials}</span>
              <span className="block w-[170px] h-[4px] rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,.2)' }}><span className="block h-full rounded-full bg-white" style={{ animation: 'boot 1.6s ease-in-out forwards' }} /></span>
            </div>
          )}
        </div>
      )}
      <div className="fixed inset-0 pointer-events-none z-[2000] bg-black" style={{ opacity: ((100 - brightness) / 100) * 0.8 }} />
    </div>
  )
}

/** Coins actifs : bas-gauche = Mission Control, bas-droite = Afficher le bureau (après une courte pause). */
function HotCorners() {
  const timer = useRef<number | null>(null)
  const arm = (fn: () => void) => (e: React.MouseEvent) => { if (e.buttons) return; timer.current = window.setTimeout(fn, 380) }
  const off = () => { if (timer.current) clearTimeout(timer.current) }
  const cls = 'fixed bottom-0 w-[10px] h-[10px] z-[940]'
  return (
    <>
      <div className={`${cls} left-0`} onMouseEnter={arm(() => useUI.getState().setMC(true))} onMouseLeave={off} />
      <div className={`${cls} right-0`} onMouseEnter={arm(() => void useStore.getState().minimizeAll())} onMouseLeave={off} />
    </>
  )
}
