'use client'
import { useEffect, useRef, useState } from 'react'
import Bars from './Bars'
import useOffscreen from './useOffscreen'
import Button from './Button'
import { fallback, webpSet } from '@/lib/srcset'

// The opening photos on the home page. slides: photo data (lib/photo-data.js) plus label, pos and posNarrow
// (object-position on wide and on narrow screens, chosen so the building stays in view).
// Only the first photo loads with the page; the rest follow a moment later.
export default function HeroSlides({ slides, lead }) {
  const [cur, setCur] = useState(0)
  const [paused, setPaused] = useState(false)
  const root = useRef(null)
  const offscreen = useOffscreen(root)
  const [warm, setWarm] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setWarm(true), 1200)
    return () => clearTimeout(t)
  }, [])

  const pick = i => { setWarm(true); setCur(i) }

  return (
    <section className="hero" ref={root} data-offscreen={offscreen || undefined} aria-roledescription="carousel" aria-label="Photographs of our work" data-paused={paused || undefined}>
      <div className="hero-media">
        {slides.map((s, i) => (
          <div key={s.name} className="hero-slide" data-on={i === cur || undefined} aria-hidden={i !== cur}
            style={{ '--pos': s.pos, '--pos-narrow': s.posNarrow, '--placeholder': s.color }}>
            {(i === 0 || warm) && (
              <picture>
                <source type="image/webp" srcSet={webpSet(s)} sizes="100vw" />
                <img src={fallback(s)} width={s.w} height={s.h} alt={s.alt}
                  fetchPriority={i === 0 ? 'high' : 'low'} decoding={i === 0 ? 'sync' : 'async'} />
              </picture>
            )}
          </div>
        ))}
      </div>
      <div className="hero-copy">
        <p className="hero-place" aria-live={paused ? 'polite' : 'off'}>{slides[cur].label}</p>
        <Bars slides={slides} cur={cur} onPick={pick} onDone={() => setCur(c => (c + 1) % slides.length)}
          label="Choose a photograph" paused={paused} onPause={() => setPaused(p => !p)} />
        <p className="hero-lead">{lead}</p>
        <Button href="/projects/" tone="paper" className="hero-btn">View projects</Button>
      </div>
    </section>
  )
}
