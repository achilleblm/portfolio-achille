import { create } from 'zustand'
import type { DockId } from './icons'

export interface Notif { id: number; title: string; body: string; icon?: DockId; app?: string; run?: () => void }
export interface QL { key: string; label: string; kind: string; lines: string[]; img?: string; run?: () => void }

interface UI {
  notifs: Notif[]
  notify: (n: Omit<Notif, 'id'>) => void
  dismiss: (id: number) => void
  ql: QL | null
  setQL: (q: QL | null) => void
  mc: boolean
  setMC: (v: boolean) => void
  switcher: { idx: number } | null
  setSwitcher: (s: { idx: number } | null) => void
  shot: boolean
  setShot: (v: boolean) => void
}

let nid = 1
export const useUI = create<UI>((set, get) => ({
  notifs: [],
  notify: (n) => {
    const id = nid++
    set({ notifs: [...get().notifs.slice(-2), { ...n, id }] })
    setTimeout(() => get().dismiss(id), 6000)
  },
  dismiss: (id) => set({ notifs: get().notifs.filter((x) => x.id !== id) }),
  ql: null,
  setQL: (ql) => set({ ql }),
  mc: false,
  setMC: (mc) => set({ mc }),
  switcher: null,
  setSwitcher: (switcher) => set({ switcher }),
  shot: false,
  setShot: (shot) => set({ shot }),
}))
export const notify = (n: Omit<Notif, 'id'>) => useUI.getState().notify(n)
