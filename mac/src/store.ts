import { captureThumb } from './thumbs'
import { create } from 'zustand'
import { useDesk } from './deskStore'
import { play } from './sound'

export type AppId = 'finder' | 'safari' | 'photos' | 'notes' | 'mail' | 'terminal' | 'trash' | 'readme' | 'cv' | 'about' | 'weather' | 'code' | 'music' | 'assistant' | 'settings'
export type PanelId = null | 'apple' | 'name' | 'projects' | 'about' | 'contact' | 'app' | 'window' | 'help' | 'cc' | 'spotlight' | 'apps' | 'wifi' | 'battery'
export type Power = 'on' | 'sleep' | 'off' | 'restart'

/** Adresse du site classique : on revient dans la langue d'où l'on vient (paramètre ?from=en ou page précédente). */
export function backUrl() {
  let en = false
  try {
    const q = new URLSearchParams(location.search).get('from')
    if (q) sessionStorage.setItem('mon-mac:from', q)
    en = (sessionStorage.getItem('mon-mac:from') ?? (/\/en(\/|$)/.test(new URL(document.referrer || location.origin).pathname) ? 'en' : 'fr')) === 'en'
  } catch { /* ignore */ }
  return en ? '/en' : '/'
}
export const isEmbed = () => /[?&]embed\b/.test(location.search)

export const MENUBAR_H = 32
export const DOCK_ZONE = 96

export interface Win {
  id: AppId
  x: number; y: number; w: number; h: number
  z: number
  minimized: boolean
  thumb?: string
  maximized: boolean
  prev?: { x: number; y: number; w: number; h: number }
  payload?: Record<string, any>
  nonce: number // s'incrémente à chaque ouverture avec un nouveau payload
  anim: boolean // true pendant un agrandissement/restauration (transition CSS)
}

export interface Settings {
  dark: boolean; brightness: number; volume: number; glass: number
  sounds: boolean; vpn: boolean; wifi: boolean; bt: boolean; air: boolean; focus: boolean; wall: number; lowPower: boolean
}

export const SIZES: Record<AppId, { w: number; h: number; min?: [number, number] }> = {
  finder: { w: 860, h: 540, min: [520, 340] },
  safari: { w: 940, h: 600, min: [480, 360] },
  photos: { w: 820, h: 520, min: [480, 320] },
  notes: { w: 640, h: 440, min: [420, 280] },
  mail: { w: 560, h: 460, min: [420, 360] },
  terminal: { w: 640, h: 400, min: [380, 220] },
  trash: { w: 480, h: 320, min: [340, 220] },
  readme: { w: 620, h: 680, min: [440, 420] },
  cv: { w: 640, h: 740, min: [420, 360] },
  about: { w: 300, h: 420, min: [300, 420] },
  weather: { w: 460, h: 640, min: [380, 420] },
  code: { w: 920, h: 580, min: [560, 360] },
  music: { w: 1040, h: 660, min: [380, 480] },
  assistant: { w: 760, h: 620, min: [360, 440] },
  settings: { w: 820, h: 560, min: [620, 400] },
}

const SKEY = 'mon-mac:settings'
const defaults: Settings = { dark: true, brightness: 100, volume: 60, glass: 38, sounds: true, vpn: true, wifi: true, bt: true, air: false, focus: false, wall: 0, lowPower: false }

function loadSettings(): Settings {
  try { return { ...defaults, ...JSON.parse(localStorage.getItem(SKEY) || '{}') } } catch { return defaults }
}
function saveSettings(s: Settings) { try { localStorage.setItem(SKEY, JSON.stringify(s)) } catch { /* ignore */ } }

const vw = () => (typeof window === 'undefined' ? 1280 : window.innerWidth)
const vh = () => (typeof window === 'undefined' ? 800 : window.innerHeight)
export const isSmall = () => vw() < 720

export function maxRect() {
  return { x: 0, y: MENUBAR_H, w: vw(), h: vh() - MENUBAR_H - (isSmall() ? 30 : DOCK_ZONE - 6) }
}

interface State {
  phase: 'login' | 'desktop'
  classic: boolean
  power: Power
  factoryReset: () => void
  sleep: () => void
  shutdown: () => void
  restart: () => void
  wake: () => void
  quit: () => void
  closeAll: () => void
  minimizeAll: () => Promise<void>
  setClassic: (v: boolean) => void
  windows: Partial<Record<AppId, Win>>
  zTop: number
  launch: Partial<Record<AppId, number>>
  settings: Settings
  panel: PanelId
  selectedIcon: string | null
  enter: () => void
  lock: () => void
  setPanel: (p: PanelId) => void
  togglePanel: (p: Exclude<PanelId, null>) => void
  open: (id: AppId, payload?: Record<string, any>) => void
  close: (id: AppId) => void
  minimize: (id: AppId) => Promise<void>
  toggleMax: (id: AppId) => void
  focus: (id: AppId) => void
  setRect: (id: AppId, r: Partial<Pick<Win, 'x' | 'y' | 'w' | 'h'>>) => void
  setSetting: <K extends keyof Settings>(k: K, v: Settings[K]) => void
  selectIcon: (id: string | null) => void
}

export const useStore = create<State>((set, get) => ({
  phase: /[?&]embed\b/.test(location.search) ? 'desktop' : 'login',
  classic: false,
  power: 'on',
  factoryReset: () => {
    try { Object.keys(localStorage).filter((k) => k.startsWith('mon-mac')).forEach((k) => localStorage.removeItem(k)) } catch { /* ignore */ }
    useDesk.getState().reset()
    set({ settings: { ...defaults }, windows: {}, launch: {}, classic: false, selectedIcon: null, panel: null })
    document.documentElement.dataset.theme = 'dark'
  },
  sleep: () => set({ power: 'sleep', panel: null }),
  shutdown: () => set({ power: 'off', panel: null }),
  restart: () => {
    set({ power: 'restart', panel: null })
    setTimeout(() => { get().factoryReset(); set({ power: 'on', phase: 'login' }) }, 1800)
  },
  wake: () => {
    if (get().power === 'off') {
      set({ power: 'restart' })
      setTimeout(() => { get().factoryReset(); set({ power: 'on', phase: 'login' }) }, 1500)
    } else set({ power: 'on', phase: 'login', panel: null })
  },
  quit: () => { if (isEmbed()) set({ phase: 'login', windows: {}, panel: null }); else window.location.assign(backUrl()) },
  closeAll: () => set({ windows: {}, panel: null }),
  minimizeAll: async () => {
    set({ panel: null })
    const ids = Object.values(get().windows).filter((w) => w && !w.minimized).map((w) => w!.id)
    const thumbs = await Promise.all(ids.map((id) => captureThumb(id)))
    set({ windows: Object.fromEntries(Object.entries(get().windows).map(([k, w]) => { const i = w ? ids.indexOf(w.id) : -1; return [k, w && i >= 0 ? { ...w, minimized: true, thumb: thumbs[i] } : w] })) })
  },
  setClassic: (v) => set(v ? { classic: true, phase: 'login', windows: {}, panel: null } : { classic: false, phase: 'desktop', windows: {}, panel: null }),
  windows: {},
  zTop: 10,
  launch: {},
  settings: loadSettings(),
  panel: null,
  selectedIcon: null,

  enter: () => {
    set({ phase: 'desktop' })
    if (!isSmall() || get().classic) setTimeout(() => get().open('readme'), 450)
  },
  lock: () => set({ phase: 'login', panel: null }),
  setPanel: (p) => set({ panel: p }),
  togglePanel: (p) => set((s) => ({ panel: s.panel === p ? null : p })),
  selectIcon: (id) => set({ selectedIcon: id }),

  open: (id, payload) => {
    const { windows, zTop, launch } = get()
    const existing = windows[id]
    const z = zTop + 1
    if (existing) {
      set({
        zTop: z, panel: null,
        windows: { ...windows, [id]: { ...existing, z, minimized: false, payload: payload ?? existing.payload, nonce: payload ? existing.nonce + 1 : existing.nonce } },
      })
      return
    }
    const size = SIZES[id]
    const small = isSmall()
    const count = Object.keys(windows).length
    const w = Math.min(size.w, vw() - 24)
    const h = Math.min(size.h, vh() - MENUBAR_H - DOCK_ZONE - 12)
    const m = maxRect()
    const step = count % 6
    const x = small ? m.x : Math.max(12, Math.round((vw() - w) / 2) + step * 26)
    const y = small ? m.y : Math.max(MENUBAR_H + 8, Math.round((MENUBAR_H + vh() - DOCK_ZONE - h) / 2) + step * 22)
    const win: Win = { id, x: small ? m.x : x, y: small ? m.y : y, w: small ? m.w : w, h: small ? m.h : h, z, minimized: false, maximized: small, payload, nonce: 0, anim: false }
    play('open')
    set({ zTop: z, panel: null, windows: { ...windows, [id]: win }, launch: { ...launch, [id]: (launch[id] ?? 0) + 1 } })
  },

  close: (id) => {
    const { [id]: _gone, ...rest } = get().windows
    set({ windows: rest })
  },

  minimize: async (id) => {
    const thumb = await captureThumb(id)
    const w = get().windows[id]
    if (w) set({ windows: { ...get().windows, [id]: { ...w, minimized: true, thumb } } })
  },


  toggleMax: (id) => {
    const w = get().windows[id]
    if (!w) return
    const m = maxRect()
    const next: Win = w.maximized
      ? { ...w, ...(w.prev ?? {}), maximized: false, anim: true }
      : { ...w, prev: { x: w.x, y: w.y, w: w.w, h: w.h }, x: m.x, y: m.y, w: m.w, h: m.h, maximized: true, anim: true }
    set({ windows: { ...get().windows, [id]: next } })
    setTimeout(() => {
      const cur = get().windows[id]
      if (cur) set({ windows: { ...get().windows, [id]: { ...cur, anim: false } } })
    }, 320)
  },

  focus: (id) => {
    const { windows, zTop } = get()
    const w = windows[id]
    if (!w) return
    const top = Object.values(windows).every((o) => !o || o.id === id || o.z < w.z)
    if (top && !w.minimized) return
    set({ zTop: zTop + 1, windows: { ...windows, [id]: { ...w, z: zTop + 1, minimized: false } } })
  },

  setRect: (id, r) => {
    const w = get().windows[id]
    if (w) set({ windows: { ...get().windows, [id]: { ...w, ...r, maximized: false } } })
  },

  setSetting: (k, v) => {
    const settings = { ...get().settings, [k]: v }
    saveSettings(settings)
    set({ settings })
  },
}))

/** Id de la fenêtre active (la plus haute non réduite). */
export function activeId(windows: State['windows']): AppId | null {
  let best: Win | null = null
  for (const w of Object.values(windows)) if (w && !w.minimized && (!best || w.z > best.z)) best = w
  return best ? best.id : null
}

/** Bascule clair/sombre avec la View Transitions API quand le navigateur la gère. */
export function setDark(v: boolean) {
  const apply = () => {
    document.documentElement.dataset.theme = v ? 'dark' : 'light'
    useStore.getState().setSetting('dark', v)
  }
  const d = document as Document & { startViewTransition?: (cb: () => void) => unknown }
  if (d.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) d.startViewTransition(apply)
  else apply()
}
