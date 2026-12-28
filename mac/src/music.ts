import { create } from 'zustand'
import { useStore } from './store'

/** Musique 100 % générée dans le navigateur (WebAudio) : aucune piste, aucun droit d'auteur, aucun serveur. */
export interface Track { id: string; title: string; mood: string; bpm: number; root: number; chords: number[][]; scale: number[]; color: [string, string]; seed: number; bars: number }

const MAJ7 = [0, 4, 7, 11], MIN7 = [0, 3, 7, 10], DOM9 = [0, 4, 7, 10, 14], MIN9 = [0, 3, 7, 10, 14]
const penta = [0, 2, 4, 7, 9], minPenta = [0, 3, 5, 7, 10]
const ch = (r: number, q: number[]) => q.map((x) => x + r)

export const TRACKS: Track[] = [
  { id: 'vevey', title: 'Vevey, 6 h du matin', mood: 'Lo-fi · calme', bpm: 74, root: 60, scale: penta, color: ['#ff9a6b', '#ff4f9a'], seed: 7, bars: 32,
    chords: [ch(0, MAJ7), ch(-3, MIN7), ch(5, MAJ7), ch(-5, DOM9)] },
  { id: 'leman', title: 'Nuit sur le Léman', mood: 'Ambient · nocturne', bpm: 62, root: 57, scale: minPenta, color: ['#5b7bff', '#9d4dff'], seed: 21, bars: 32,
    chords: [ch(0, MIN9), ch(-4, MAJ7), ch(-2, MIN7), ch(-7, DOM9)] },
  { id: 'ter', title: 'Dernier TER', mood: 'Chill · groove', bpm: 88, root: 62, scale: penta, color: ['#28c8a0', '#2a7fff'], seed: 42, bars: 32,
    chords: [ch(0, MIN7), ch(5, MAJ7), ch(3, MAJ7), ch(7, DOM9)] },
]

/** Morceau affichable (créations locales ou catalogue en ligne). */
export interface Song { id: string; title: string; artist: string; art?: string; duration: number; color: [string, string]; src?: string; /** extrait de 30 s d'un titre connu */ preview?: boolean; /** page du titre complet (Apple Music) */ link?: string }
interface M {
  playing: boolean; idx: number; elapsed: number
  /** 'synth' : créations générées localement ; 'stream' : file d'attente du catalogue en ligne */
  mode: 'synth' | 'stream'; queue: Song[]; qi: number; duration: number
  toggle: () => void; play: (i?: number) => void; pause: () => void; next: () => void; prev: () => void
  playList: (list: Song[], i: number) => void; seek: (s: number) => void
}
let audio: HTMLAudioElement | null = null
let fails = 0
const avol = () => (useStore.getState().settings.volume / 100) ** 1.5

let ctx: AudioContext | null = null
let master: GainNode, delay: DelayNode, noiseBuf: AudioBuffer
let analyser: AnalyserNode | null = null
let timer: ReturnType<typeof setInterval> | undefined
let nextT = 0, step = 0, t0 = 0

export const getAnalyser = () => analyser
const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12)
const rnd = (seed: number) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296) }
const vol = () => 0.55 * (useStore.getState().settings.volume / 100) ** 1.5

function init() {
  if (ctx) return
  const AC = window.AudioContext || (window as any).webkitAudioContext
  ctx = new AC()
  master = ctx.createGain(); master.gain.value = vol()
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 4200
  analyser = ctx.createAnalyser(); analyser.fftSize = 128; analyser.smoothingTimeConstant = 0.8
  delay = ctx.createDelay(1); delay.delayTime.value = 0.375
  const fb = ctx.createGain(); fb.gain.value = 0.32
  delay.connect(fb); fb.connect(delay)
  const dl = ctx.createGain(); dl.gain.value = 0.35; delay.connect(dl); dl.connect(lp)
  lp.connect(master); master.connect(analyser); analyser.connect(ctx.destination)
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
  const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  ;(ctx as any)._in = lp
  useStore.subscribe((s, p) => { if (s.settings.volume !== p.settings.volume && ctx) master.gain.setTargetAtTime(vol(), ctx.currentTime, 0.05) })
}

function tone(type: OscillatorType, f: number, t: number, dur: number, peak: number, attack = 0.01, send = 0) {
  const o = ctx!.createOscillator(), g = ctx!.createGain()
  o.type = type; o.frequency.value = f
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g); g.connect((ctx as any)._in); if (send) { const s = ctx!.createGain(); s.gain.value = send; g.connect(s); s.connect(delay) }
  o.start(t); o.stop(t + dur + 0.05)
}
function noise(t: number, dur: number, peak: number, hp: number) {
  const n = ctx!.createBufferSource(); n.buffer = noiseBuf
  const f = ctx!.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp
  const g = ctx!.createGain(); g.gain.setValueAtTime(peak, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  n.connect(f); f.connect(g); g.connect((ctx as any)._in); n.start(t, Math.random() * 0.5); n.stop(t + dur + 0.02)
}

function schedule(tr: Track, st: number, t: number) {
  const r = rnd(tr.seed * 977 + st * 31)
  const s = st % 16, bar = Math.floor(st / 16) % tr.chords.length, chord = tr.chords[bar]
  const beat = 60 / tr.bpm
  const swing = s % 2 ? beat * 0.06 : 0
  const T = t + swing
  if (s === 0) chord.forEach((n, i) => tone('triangle', mtof(tr.root + n), t + i * 0.012, beat * 4.2, 0.055, 0.12, 0.25))
  if (s === 0 || s === 10) tone('sine', mtof(tr.root + chord[0] - 24), T, beat * 1.6, 0.22, 0.01)
  if (s === 0 || s === 8 || (s === 10 && r() > 0.5)) { const o = ctx!.createOscillator(), g = ctx!.createGain(); o.frequency.setValueAtTime(130, T); o.frequency.exponentialRampToValueAtTime(42, T + 0.14); g.gain.setValueAtTime(0.4, T); g.gain.exponentialRampToValueAtTime(0.0001, T + 0.2); o.connect(g); g.connect((ctx as any)._in); o.start(T); o.stop(T + 0.22) }
  if (s === 4 || s === 12) noise(T, 0.16, 0.11, 1800)
  if (s % 2 === 0) noise(T, 0.04, 0.025 + r() * 0.03, 7000)
  if ([2, 3, 6, 7, 11, 14, 15].includes(s) && r() > 0.55) {
    const deg = tr.scale[Math.floor(r() * tr.scale.length)] + (r() > 0.6 ? 12 : 0)
    tone('triangle', mtof(tr.root + 12 + deg), T, beat * 0.9, 0.06, 0.005, 0.5)
  }
}

export const trackDuration = (t: Track) => t.bars * 4 * 60 / t.bpm
export const useMusic = create<M>((set, get) => {
  const stopTimer = () => { if (timer) clearInterval(timer); timer = undefined }
  const startTimer = () => {
    stopTimer()
    timer = setInterval(() => {
      if (!ctx) return
      const tr = TRACKS[get().idx]
      const stepDur = 60 / tr.bpm / 4
      while (nextT < ctx.currentTime + 0.25) { schedule(tr, step, nextT); nextT += stepDur; step++ }
      const total = tr.bars * 16
      if (step >= total + 16) { get().next(); return }
      set({ elapsed: Math.min(step * stepDur, total * stepDur) })
    }, 60)
  }
  const stopAudio = () => { if (audio) { audio.pause() } }
  const ensureAudio = () => {
    if (audio) return audio
    audio = new Audio(); audio.preload = 'auto'; audio.volume = avol()
    audio.addEventListener('timeupdate', () => { if (get().mode === 'stream') set({ elapsed: audio!.currentTime, duration: isFinite(audio!.duration) ? audio!.duration : get().duration }) })
    audio.addEventListener('playing', () => { fails = 0 })
    audio.addEventListener('ended', () => { if (get().mode === 'stream') get().next() })
    audio.addEventListener('error', () => { if (get().mode !== 'stream') return; if (++fails < 4) get().next(); else { fails = 0; set({ playing: false }) } })
    useStore.subscribe((s, p) => { if (s.settings.volume !== p.settings.volume && audio) audio.volume = avol() })
    return audio
  }
  const startStream = (list: Song[], i: number) => {
    const a = ensureAudio(); const song = list[i]
    if (!song?.src) return
    stopTimer()
    a.src = song.src; a.currentTime = 0
    set({ mode: 'stream', queue: list, qi: i, playing: true, elapsed: 0, duration: song.duration })
    void a.play().catch(() => set({ playing: false }))
  }
  return {
    playing: false, idx: 0, elapsed: 0, mode: 'synth', queue: [], qi: 0, duration: trackDuration(TRACKS[0]),
    play: (i) => {
      if (get().mode === 'stream' && i === undefined) { const a = ensureAudio(); set({ playing: true }); void a.play().catch(() => set({ playing: false })); return }
      stopAudio()
      init(); void ctx!.resume()
      const wasStream = get().mode === 'stream'
      const idx = i ?? get().idx
      if (wasStream || (i !== undefined && i !== get().idx) || (!get().playing && get().elapsed === 0)) { step = 0; nextT = ctx!.currentTime + 0.1; t0 = nextT }
      else if (!get().playing) nextT = Math.max(nextT, ctx!.currentTime + 0.05)
      set({ mode: 'synth', playing: true, idx, duration: trackDuration(TRACKS[idx]), elapsed: wasStream || (i !== undefined && i !== get().idx) ? 0 : get().elapsed })
      startTimer()
    },
    pause: () => { stopTimer(); stopAudio(); set({ playing: false }) },
    toggle: () => (get().playing ? get().pause() : get().play()),
    next: () => {
      if (get().mode === 'stream') { const { queue, qi } = get(); if (queue.length) startStream(queue, (qi + 1) % queue.length); return }
      const n = (get().idx + 1) % TRACKS.length; set({ elapsed: 0 }); get().play(n)
    },
    prev: () => {
      if (get().mode === 'stream') { const { queue, qi } = get(); if (audio && audio.currentTime > 3) { audio.currentTime = 0; return } if (queue.length) startStream(queue, (qi + queue.length - 1) % queue.length); return }
      const n = (get().idx + TRACKS.length - 1) % TRACKS.length; set({ elapsed: 0 }); get().play(n)
    },
    playList: (list, i) => startStream(list, i),
    seek: (sec) => { if (get().mode === 'stream' && audio) { audio.currentTime = sec; set({ elapsed: sec }) } },
  }
})
void t0
export const fmtT = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

/** Créations locales présentées comme des morceaux. */
export const SYNTH_SONGS: Song[] = TRACKS.map((t) => ({ id: t.id, title: t.title, artist: `Créations originales · ${t.mood}`, duration: trackDuration(t), color: t.color }))
/** Morceau en cours, quelle que soit la source. */
export const useNow = (): Song => useMusic((m) => (m.mode === 'stream' && m.queue[m.qi]) ? m.queue[m.qi] : SYNTH_SONGS[m.idx])

// Fermer l'app Musique coupe la lecture (comme sur macOS). La réduire dans le Dock la laisse jouer.
// Sur mobile, revenir à l'écran d'accueil ferme la fenêtre : la musique continue, comme sur iPhone.
useStore.subscribe((s, p) => {
  if (p.windows.music && !s.windows.music && window.innerWidth >= 760 && useMusic.getState().playing) useMusic.getState().pause()
})
