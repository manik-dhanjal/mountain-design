'use client'
import { useState } from 'react'
import Lightbox from './Lightbox'
import { fallback, webpSet } from '@/lib/srcset'

// A project's photographs in rows that share a height: a wide photograph on its own, then pairs.
// Each opens full screen. photos: photo data from lib/photo-data.js.
function rows(photos) {
  const out = []
  let i = 0
  while (i < photos.length) {
    const p = photos[i]
    const wide = p.w / p.h >= 1.3
    if (wide && out.length % 3 === 0) { out.push([i]); i += 1 }
    else if (i + 1 < photos.length) { out.push([i, i + 1]); i += 2 }
    else { out.push([i]); i += 1 }
  }
  return out
}

export default function Mosaic({ photos, label = 'Photographs' }) {
  const [open, setOpen] = useState(null)
  return (
    <>
      <div className="mosaic">
        {rows(photos).map((row, r) => (
          <div key={r} className={`mosaic-row${row.length === 1 ? ' is-single' : ''}`}>
            {row.map(i => {
              const p = photos[i]
              const ratio = p.w / p.h
              return (
                <button key={p.name} type="button" className="mosaic-tile" style={{ '--r': ratio.toFixed(3), '--placeholder': p.color }}
                  onClick={() => setOpen(i)} aria-label={`${p.alt}. Open full screen`}>
                  <picture>
                    <source type="image/webp" srcSet={webpSet(p)}
                      sizes={row.length === 1 ? '100vw' : `(min-width: 600px) ${Math.round(Math.min(ratio, 1.8) * 34)}vw, 100vw`} />
                    <img src={fallback(p)} width={p.w} height={p.h} alt="" loading="lazy" decoding="async" />
                  </picture>
                </button>
              )
            })}
          </div>
        ))}
      </div>
      <Lightbox items={photos} index={open} onChange={setOpen} label={label} />
    </>
  )
}
