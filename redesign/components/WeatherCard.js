'use client'
import { useEffect, useState } from 'react'
import { weather } from '@/data/site'

// Live conditions at the cottages, shown on the home banner. Data from Open-Meteo (free, no key).
// Renders nothing until a reading arrives, and nothing at all if the request fails.

// WMO weather codes as returned by Open-Meteo: [words, icon].
function describe(code) {
  if (code === 0) return ['Clear', 'clear']
  if (code === 1) return ['Mostly clear', 'clear']
  if (code === 2) return ['Partly cloudy', 'partly']
  if (code === 3) return ['Overcast', 'cloud']
  if (code === 45 || code === 48) return ['Fog', 'fog']
  if (code >= 51 && code <= 57) return ['Drizzle', 'drizzle']
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return [code >= 80 ? 'Showers' : 'Rain', 'rain']
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return ['Snow', 'snow']
  if (code >= 95) return ['Thunderstorm', 'storm']
  return ['', 'cloud']
}

// Line icons in the style of the Feather set (MIT).
const cloud = 'M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25'
const icons = {
  clearDay: <><circle cx="12" cy="12" r="4.5" /><path d="M12 1.5v2.2M12 20.3v2.2M4.6 4.6l1.5 1.5M17.9 17.9l1.5 1.5M1.5 12h2.2M20.3 12h2.2M4.6 19.4l1.5-1.5M17.9 6.1l1.5-1.5" /></>,
  clearNight: <path d="M20.5 13.4A8.5 8.5 0 1 1 10.6 3.5a6.6 6.6 0 0 0 9.9 9.9z" />,
  partlyDay: <><path d="M8 2v1.6M2.6 7.9h1.6M3.9 3.8l1.1 1.1M12.1 3.8 11 4.9" /><path d="M5.6 10.4a3.6 3.6 0 1 1 6.3-3.2" /><path d="M18.5 21H9a4.5 4.5 0 1 1 1.1-8.9 5.5 5.5 0 0 1 10.4 2.4A3.3 3.3 0 0 1 18.5 21z" /></>,
  partlyNight: <><path d="M11.7 6.4A4.4 4.4 0 0 1 6 2.6a4.4 4.4 0 1 0 5.7 3.8z" /><path d="M18.5 21H9a4.5 4.5 0 1 1 1.1-8.9 5.5 5.5 0 0 1 10.4 2.4A3.3 3.3 0 0 1 18.5 21z" /></>,
  cloud: <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />,
  fog: <><path d="M17.5 9.5h-1A6.5 6.5 0 0 0 4 11.4" /><path d="M3 14.5h18M5 18h14M8 21.5h8" /></>,
  drizzle: <><path d={cloud} /><path d="M8 19v2M8 13v2M16 19v2M16 13v2M12 21v2M12 15v2" /></>,
  rain: <><path d={cloud} /><path d="M16 13v8M8 13v8M12 15v8" /></>,
  snow: <><path d={cloud} /><path d="M8 16h.01M8 20h.01M12 18h.01M12 22h.01M16 16h.01M16 20h.01" /></>,
  storm: <><path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 9" /><path d="m13 11-4 6h6l-4 6" /></>,
}

function iconFor(kind, day) {
  if (kind === 'clear') return day ? icons.clearDay : icons.clearNight
  if (kind === 'partly') return day ? icons.partlyDay : icons.partlyNight
  return icons[kind]
}

const round = n => Math.round(n)

export default function WeatherCard() {
  const [data, setData] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams({
      latitude: weather.lat,
      longitude: weather.lon,
      current: 'temperature_2m,apparent_temperature,weather_code,is_day',
      daily: 'temperature_2m_max,temperature_2m_min',
      forecast_days: '1',
      timezone: 'Asia/Kolkata',
    })
    const controller = new AbortController()
    let misses = 0
    let retry
    const load = () => fetch(`https://api.open-meteo.com/v1/forecast?${params}`, { signal: controller.signal })
      .then(res => (res.ok ? res.json() : null))
      .then(json => {
        if (!json?.current) throw new Error('No reading')
        misses = 0
        setData(json)
      })
      .catch(err => {
        if (err.name === 'AbortError') return
        // A dropped request gets one more try a few seconds later before the card gives up.
        if (++misses === 1) retry = setTimeout(load, 4000)
        else setFailed(true)
      })
    load()
    const timer = setInterval(load, 15 * 60 * 1000) // refresh every 15 minutes while the page is open
    return () => { controller.abort(); clearInterval(timer); clearTimeout(retry) }
  }, [])

  // Until the first reading arrives, a placeholder holds the space (it only shows on phones, where the
  // card sits under the photo). If the first request fails, the card goes away; a later failed refresh
  // keeps the last reading.
  if (!data && failed) return null
  const label = `Weather in ${weather.place} right now`
  const credit = <a className="weather-credit" href="https://open-meteo.com/" target="_blank" rel="noreferrer">Weather data by Open-Meteo</a>
  if (!data) {
    return (
      <aside className="weather-card" data-state="loading" aria-label={label}>
        <p className="weather-place">{weather.place}, right now</p>
        <div className="weather-now"><p className="weather-words">Checking the weather</p></div>
        {credit}
      </aside>
    )
  }

  const { current, daily } = data
  const [words, kind] = describe(current.weather_code)
  const high = daily?.temperature_2m_max?.[0]
  const low = daily?.temperature_2m_min?.[0]

  return (
    <aside className="weather-card" data-state="ready" aria-label={label}>
      <p className="weather-place">{weather.place}, right now</p>
      <div className="weather-now">
        <svg className="weather-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          {iconFor(kind, current.is_day === 1)}
        </svg>
        <p className="weather-temp">{round(current.temperature_2m)}<span>°C</span></p>
        <p className="weather-words">{words}</p>
      </div>
      <p className="weather-more">
        <span>Feels like {round(current.apparent_temperature)}°</span>
        {high != null && low != null && <span>High {round(high)}° Low {round(low)}°</span>}
      </p>
      {credit}
    </aside>
  )
}
