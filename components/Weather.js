'use client'
import { useEffect, useState } from 'react'
import { weather } from '@/data/site'

// Current temperature at the cottages. Stays hidden if the request fails.
export default function Weather() {
  const [now, setNow] = useState(null)

  useEffect(() => {
    const { lat, lon, apiKey } = weather
    fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`)
      .then(res => (res.ok ? res.json() : null))
      .then(setNow)
      .catch(() => {})
  }, [])

  if (!now) return null
  const { icon, description } = now.weather[0]

  return (
    <div className={`weather ${icon.endsWith('d') ? 'day' : ''}`}>
      <img src={`https://openweathermap.org/img/wn/${icon}@2x.png`} alt={description} width="60" height="60" />
      <div>
        <strong>{now.main.temp.toFixed(1)}°</strong>
        {weather.place}
      </div>
    </div>
  )
}
