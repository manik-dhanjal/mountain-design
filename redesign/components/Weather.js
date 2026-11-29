'use client'
import { useEffect, useState } from 'react'
import { weather } from '@/data/site'

// WMO weather codes, as returned by Open-Meteo, in plain words.
function describe(code) {
  if (code === 0) return 'clear skies'
  if (code <= 2) return 'a few clouds'
  if (code === 3) return 'overcast'
  if (code === 45 || code === 48) return 'fog'
  if (code >= 51 && code <= 57) return 'drizzle'
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return 'rain'
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow'
  if (code >= 95) return 'a thunderstorm'
  return null
}

// "Right now in Mauna it is 11°C, with clear skies." Renders nothing until the reading arrives.
export default function Weather() {
  const [now, setNow] = useState(null)

  useEffect(() => {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${weather.lat}&longitude=${weather.lon}&current=temperature_2m,weather_code&timezone=Asia%2FKolkata`
    const controller = new AbortController()
    fetch(url, { signal: controller.signal })
      .then(res => (res.ok ? res.json() : null))
      .then(data => data?.current && setNow(data.current))
      .catch(() => {})
    return () => controller.abort()
  }, [])

  if (!now) return null
  const sky = describe(now.weather_code)
  return (
    <p className="weather">
      Right now in {weather.place} it is <strong>{Math.round(now.temperature_2m)}°C</strong>{sky ? `, with ${sky}` : ''}.
      <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Weather data by Open-Meteo</a>
    </p>
  )
}
