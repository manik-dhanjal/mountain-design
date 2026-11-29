'use client'
import { useRef, useState } from 'react'
import Bars from './Bars'
import useOffscreen from './useOffscreen'
import { fallback, webpSet } from '@/lib/srcset'

// A walk through a cottage: one photograph at a time with its caption. slides: photo data plus label and caption.
export default function RoomSlider({ slides }) {
  const [cur, setCur] = useState(0)
  const [paused, setPaused] = useState(false)
  const root = useRef(null)
  const offscreen = useOffscreen(root)
  const s = slides[cur]
  return (
    <div className="slider" ref={root} data-offscreen={offscreen || undefined} aria-roledescription="carousel" aria-label="Inside a cottage" data-paused={paused || undefined}>
      <div className="slider-frame">
        {slides.map((p, i) => (
          <picture key={p.name} className="slider-slide" data-on={i === cur || undefined} aria-hidden={i !== cur}
            style={{ '--placeholder': p.color }}>
            <source type="image/webp" srcSet={webpSet(p)} sizes="(min-width: 900px) 48vw, 100vw" />
            <img src={fallback(p)} width={p.w} height={p.h} alt={p.alt} loading="lazy" decoding="async" />
          </picture>
        ))}
      </div>
      <Bars slides={slides} cur={cur} onPick={setCur} onDone={() => setCur(c => (c + 1) % slides.length)}
        label="Choose a room" paused={paused} onPause={() => setPaused(p => !p)} />
      <div className="slider-text" aria-live={paused ? 'polite' : 'off'}>
        <p className="slider-caption">{s.caption}</p>
        <p className="slider-label">{s.label}</p>
      </div>
    </div>
  )
}
