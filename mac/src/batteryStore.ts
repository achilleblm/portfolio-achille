import { useSyncExternalStore } from 'react'

export interface BatteryState { level: number; charging: boolean; real: boolean }
type BM = EventTarget & { level: number; charging: boolean }

let state: BatteryState = { level: 0.87, charging: false, real: false }
const subs = new Set<() => void>()
let started = false
const emit = (s: BatteryState) => { state = s; subs.forEach((f) => f()) }

// Vraie batterie de l'appareil quand le navigateur l'expose (Chrome, Edge, Android),
// sinon une batterie simulée qui se vide doucement et se recharge. Une seule instance partagée.
function start() {
  if (started) return
  started = true
  const nav = navigator as Navigator & { getBattery?: () => Promise<BM> }
  const simulate = () => setInterval(() => {
    let level = state.level + (state.charging ? 0.01 : -0.01)
    let charging = state.charging
    if (level <= 0.2) charging = true
    if (level >= 1) { level = 1; charging = false }
    emit({ level, charging, real: false })
  }, 20000)
  if (nav.getBattery) {
    nav.getBattery().then((b) => {
      const f = () => emit({ level: b.level, charging: b.charging, real: true })
      f(); b.addEventListener('levelchange', f); b.addEventListener('chargingchange', f)
    }).catch(simulate)
  } else simulate()
}

export function useBatteryState(): BatteryState {
  start()
  return useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f) } }, () => state)
}
