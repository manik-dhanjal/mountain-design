'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import useOffscreen from './useOffscreen'
import { fallback, webpSet } from '@/lib/srcset'

// Photographs drifting down through a navy field like loose sheets of paper, turning a little as they fall.
// Hovering or focusing one holds it still and turns it to face you; clicking opens its project.
// cards: [{ href, label, photo }], photo from lib/photo-data.js. With "reduce motion" nothing moves.

// Repeatable pseudo-random numbers, so the page and the browser lay the cards out the same way.
const rand = n => {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

function layout(count) {
  return Array.from({ length: count }, (_, i) => {
    const r = k => rand(i * 13 + k)
    return {
      x: ((i * 0.618 + 0.11) % 1) * 0.84 + 0.08, // across the field, in golden-ratio steps
      pos: (i + 0.5) / count, // down the field, 0 to 1
      size: 0.78 + r(1) * 0.44,
      z: Math.round((r(2) - 0.5) * 240), // depth, px
      v: 14 + r(3) * 14, // fall speed, px a second
      tilt: (r(4) - 0.5) * 28,
      phase: [r(5), r(6), r(7), r(8)].map(v => v * Math.PI * 2),
      speed: [0.3 + r(9) * 0.3, 0.22 + r(10) * 0.22, 0.25 + r(11) * 0.3, 0.18 + r(12) * 0.2],
    }
  })
}

// The turn and sway of a card at time t (seconds), eased flat by k (0 to 1) while it is held.
function pose(c, t, k = 0) {
  const f = 1 - k
  return {
    sway: Math.sin(t * c.speed[3] + c.phase[3]) * 26 * f,
    rx: Math.sin(t * c.speed[0] + c.phase[0]) * 24 * f,
    ry: Math.sin(t * c.speed[1] + c.phase[1]) * 46 * f,
    rz: (c.tilt + Math.sin(t * c.speed[2] + c.phase[2]) * 9) * f,
  }
}

const turn = (c, p, k = 0) =>
  `translate(-50%, -50%) perspective(1300px) translate3d(${p.sway.toFixed(1)}px, 0, ${(c.z * (1 - k)).toFixed(1)}px) ` +
  `rotateX(${p.rx.toFixed(2)}deg) rotateY(${p.ry.toFixed(2)}deg) rotateZ(${p.rz.toFixed(2)}deg) scale(${(1 + k * 0.16).toFixed(3)})`

export default function Drift({ cards, label = 'Photographs from our projects' }) {
  const field = useRef(null)
  const els = useRef([])
  const held = useRef(-1)
  const state = useRef(null)
  const [paused, setPaused] = useState(false)
  const offscreen = useOffscreen(field)
  const [plan] = useState(() => layout(cards.length))

  useEffect(() => {
    const box = field.current
    if (!box || offscreen) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!state.current) {
      state.current = plan.map(c => ({ ...c, t: 0, k: 0 }))
      els.current.forEach(el => el && Object.assign(el.style, { left: '0', top: '0' }))
    }
    let W = box.clientWidth
    let H = box.clientHeight
    const ro = new ResizeObserver(() => { W = box.clientWidth; H = box.clientHeight })
    ro.observe(box)

    let raf = 0
    let last = performance.now()
    const draw = now => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      state.current.forEach((c, i) => {
        const el = els.current[i]
        if (!el) return
        const isHeld = held.current === i
        if (!paused && !still && !isHeld) {
          c.t += dt
          c.pos += (c.v * dt) / Math.max(H, 1)
          if (c.pos > 1.1) c.pos = -0.1
        }
        c.k += ((isHeld ? 1 : 0) - c.k) * Math.min(1, dt * 7)
        const fade = Math.max(0, Math.min(1, Math.min(c.pos + 0.1, 1.1 - c.pos) / 0.18))
        el.style.transform = `translate3d(${(c.x * W).toFixed(1)}px, ${(c.pos * H).toFixed(1)}px, 0) ${turn(c, pose(c, c.t, c.k), c.k)}`
        el.style.opacity = isHeld ? '1' : fade.toFixed(3)
        el.style.zIndex = isHeld ? '5' : ''
      })
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [offscreen, paused, plan])

  const hold = i => () => { held.current = i }
  const free = i => () => { if (held.current === i) held.current = -1 }

  return (
    <div className="drift-field" ref={field}>
      <ul className="drift-cards" aria-label={label}>
        {cards.map((card, i) => {
          const c = plan[i]
          const { photo } = card
          return (
            <li key={i}>
              <Link href={card.href} className="drift-card" ref={el => { els.current[i] = el }}
                style={{
                  left: `${(c.x * 100).toFixed(2)}%`, top: `${(c.pos * 100).toFixed(2)}%`,
                  transform: turn(c, pose(c, 0)), '--s': c.size, '--ratio': (photo.w / photo.h).toFixed(3),
                  '--placeholder': photo.color,
                }}
                onPointerEnter={hold(i)} onPointerLeave={free(i)} onFocus={hold(i)} onBlur={free(i)}>
                <picture>
                  <source type="image/webp" srcSet={webpSet(photo)} sizes="(min-width: 900px) 18vw, 40vw" />
                  <img src={fallback(photo)} width={photo.w} height={photo.h} alt={photo.alt} loading="lazy" decoding="async" />
                </picture>
                <span className="drift-label">{card.label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
      <button type="button" className="drift-pause" aria-pressed={paused} onClick={() => setPaused(p => !p)}>
        {paused ? 'Let them drift' : 'Hold still'}
      </button>
    </div>
  )
}
