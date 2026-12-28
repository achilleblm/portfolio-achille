import { useEffect, useState } from 'react'
import { content } from './content'

export interface Wx {
  temp: number; feels: number; code: number; day: boolean; humidity: number; wind: number; windDir: number; pressure: number; uv: number; precip: number
  sunrise: string; sunset: string
  hours: { t: string; temp: number; code: number; day: boolean; pop: number }[]
  days: { d: string; code: number; max: number; min: number; pop: number }[]
}

export const wxLabel = (c: number, day: boolean): [string, string] =>
  c === 0 ? [day ? '☀️' : '🌙', day ? 'Ensoleillé' : 'Dégagé']
  : c <= 2 ? [day ? '🌤️' : '☁️', 'Peu nuageux']
  : c === 3 ? ['☁️', 'Couvert']
  : c <= 48 ? ['🌫️', 'Brouillard']
  : c <= 57 ? ['🌦️', 'Bruine']
  : c <= 67 ? ['🌧️', 'Pluie']
  : c <= 77 ? ['❄️', 'Neige']
  : c <= 82 ? ['🌦️', 'Averses']
  : c <= 86 ? ['🌨️', 'Averses de neige']
  : ['⛈️', 'Orage']

let cache: { at: number; wx: Wx } | null = null
let inflight: Promise<Wx> | null = null

function fetchWx(): Promise<Wx> {
  if (cache && Date.now() - cache.at < 5 * 60_000) return Promise.resolve(cache.wx)
  if (inflight) return inflight
  const { lat, lon } = content.location
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,weather_code,is_day,relative_humidity_2m,wind_speed_10m,wind_direction_10m,surface_pressure,precipitation&hourly=temperature_2m,weather_code,is_day,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset,uv_index_max&timezone=auto&forecast_days=7`
  inflight = fetch(url).then((r) => r.json()).then((j): Wx => {
    const now = new Date(j.current.time).getTime()
    const start = Math.max(0, (j.hourly.time as string[]).findIndex((t) => new Date(t).getTime() >= now - 30 * 60_000))
    const wx: Wx = {
      temp: Math.round(j.current.temperature_2m), feels: Math.round(j.current.apparent_temperature), code: j.current.weather_code, day: j.current.is_day === 1,
      humidity: Math.round(j.current.relative_humidity_2m), wind: Math.round(j.current.wind_speed_10m), windDir: j.current.wind_direction_10m, pressure: Math.round(j.current.surface_pressure), uv: Math.round(j.daily.uv_index_max[0]), precip: j.current.precipitation,
      sunrise: j.daily.sunrise[0], sunset: j.daily.sunset[0],
      hours: Array.from({ length: 24 }, (_, k) => start + k).filter((i) => i < j.hourly.time.length).map((i) => ({ t: j.hourly.time[i], temp: Math.round(j.hourly.temperature_2m[i]), code: j.hourly.weather_code[i], day: j.hourly.is_day[i] === 1, pop: j.hourly.precipitation_probability[i] ?? 0 })),
      days: (j.daily.time as string[]).map((d, i) => ({ d, code: j.daily.weather_code[i], max: Math.round(j.daily.temperature_2m_max[i]), min: Math.round(j.daily.temperature_2m_min[i]), pop: j.daily.precipitation_probability_max[i] ?? 0 })),
    }
    cache = { at: Date.now(), wx }
    return wx
  }).finally(() => { inflight = null })
  return inflight
}

/** Météo en direct (Open-Meteo), partagée entre le widget et l'app Météo. */
export function useWeather(): Wx | null | 'err' {
  const [wx, setWx] = useState<Wx | null | 'err'>(cache?.wx ?? null)
  useEffect(() => {
    let live = true
    const load = () => fetchWx().then((w) => live && setWx(w)).catch(() => live && setWx((w) => (w && w !== 'err' ? w : 'err')))
    load()
    const t = setInterval(load, 10 * 60_000)
    return () => { live = false; clearInterval(t) }
  }, [])
  return wx
}
