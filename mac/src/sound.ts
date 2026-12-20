import { useStore } from './store'

let ctx: AudioContext | null = null

/** Petits sons d'interface synthétisés (aucun fichier audio). */
export function play(kind: 'open' | 'close' | 'click' | 'toggle' | 'login' | 'shot') {
  const { sounds, volume } = useStore.getState().settings
  if (!sounds || volume === 0) return
  try {
    const AC = window.AudioContext || (window as any).webkitAudioContext
    ctx = ctx ?? new AC()
    if (ctx.state === 'suspended') void ctx.resume()
    const notes: Record<string, number[]> = { open: [520, 780], close: [620, 400], click: [700], toggle: [560], login: [392, 523, 659], shot: [1500, 900, 1300] }
    const t0 = ctx.currentTime
    notes[kind].forEach((f, i) => {
      const o = ctx!.createOscillator(); const g = ctx!.createGain()
      o.type = 'sine'; o.frequency.value = f
      const t = t0 + i * 0.07
      const peak = 0.06 * (volume / 100)
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(peak, t + 0.01)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16)
      o.connect(g); g.connect(ctx!.destination); o.start(t); o.stop(t + 0.18)
    })
  } catch { /* audio indisponible */ }
}
