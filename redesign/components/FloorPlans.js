'use client'
import { useState } from 'react'
import Icon from './Icon'
import Lightbox from './Lightbox'
import { fallback, webpSet } from '@/lib/srcset'

// The two floor plans with their room sizes. Tapping a plan opens it full screen.
// floors: [{ name, summary, rooms: [[room, size]], plan: { compact photo data } }]
export default function FloorPlans({ floors }) {
  const [open, setOpen] = useState(null)
  const plans = floors.map(f => ({ ...f.plan, alt: `${f.name} plan` }))

  return (
    <div className="plans">
      {floors.map((floor, i) => (
        <section className="plan" key={floor.name} aria-labelledby={`plan-${i}`}>
          <button type="button" className="plan-image" onClick={() => setOpen(i)} style={{ '--placeholder': '#fff' }}>
            <picture>
              <source type="image/webp" srcSet={webpSet(floor.plan)} sizes="(min-width: 900px) 46vw, 100vw" />
              <img src={fallback(floor.plan)} width={floor.plan.w} height={floor.plan.h} alt={`${floor.name} plan`} loading="lazy" decoding="async" />
            </picture>
            <span className="plan-zoom"><Icon name="zoom" size={18} /> Enlarge</span>
          </button>
          <h3 id={`plan-${i}`} className="plan-name">{floor.name}</h3>
          <p className="plan-summary">{floor.summary}</p>
          <dl className="plan-rooms">
            {floor.rooms.map(([room, size]) => <div key={room}><dt>{room}</dt><dd>{size}</dd></div>)}
          </dl>
        </section>
      ))}
      <Lightbox items={plans} index={open} onChange={setOpen} label="Floor plans" />
    </div>
  )
}
