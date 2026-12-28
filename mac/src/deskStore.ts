import { create } from 'zustand'

export type Pos = { r: number; y: number }
export interface Saved {
  pos: Record<string, Pos>
  custom: { key: string; name: string; img?: string }[]
  names: Record<string, string>
  trashed: { key: string; name: string; img?: string }[]
}

const KEY = 'mon-mac:desk'
const empty = (): Saved => ({ pos: {}, custom: [], names: {}, trashed: [] })
const load = (): Saved => { try { return { ...empty(), ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { return empty() } }
const save = (s: Saved) => { try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* ignore */ } }

interface DeskState {
  saved: Saved
  setSaved: (f: (s: Saved) => Saved) => void
  trash: (keys: string[]) => void
  restore: (key: string) => void
  empty: () => void
  reset: () => void
  addShot: (s: { key: string; name: string; img: string }) => void
}

export const useDesk = create<DeskState>((set, get) => {
  const commit = (saved: Saved) => { save(saved); set({ saved }) }
  return {
    saved: load(),
    setSaved: (f) => commit(f(get().saved)),
    trash: (keys) => {
      const s = get().saved
      const gone = s.custom.filter((c) => keys.includes(c.key)).map((c) => ({ key: c.key, name: s.names[c.key] ?? c.name, img: c.img }))
      if (!gone.length) return
      commit({ ...s, custom: s.custom.filter((c) => !keys.includes(c.key)), trashed: [...s.trashed, ...gone] })
    },
    restore: (key) => {
      const s = get().saved
      const it = s.trashed.find((t) => t.key === key)
      if (!it) return
      commit({ ...s, trashed: s.trashed.filter((t) => t.key !== key), custom: [...s.custom, { key: it.key, name: it.name, img: it.img }] })
    },
    reset: () => { try { localStorage.removeItem(KEY) } catch { /* ignore */ } set({ saved: empty() }) },
    addShot: (shot) => {
      const s = get().saved
      const imgs = s.custom.filter((c) => c.img)
      const drop = imgs.length >= 6 ? imgs[0].key : null
      commit({ ...s, custom: [...s.custom.filter((c) => c.key !== drop), shot] })
    },
    empty: () => {
      const s = get().saved
      const pos = { ...s.pos }
      for (const t of s.trashed) delete pos[t.key]
      commit({ ...s, pos, trashed: [] })
    },
  }
})
