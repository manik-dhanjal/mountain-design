'use client'
import { useEffect, useState } from 'react'
import Icon from './Icon'
import Lightbox from './Lightbox'
import { fallback, webpSet } from '@/lib/srcset'

// Roughly how wide a tile shows in the justified rows (see .justified in globals.css).
const tileSizes = r => `(min-width: 1200px) ${Math.round(r * 320)}px, (min-width: 600px) ${Math.round(r * 250)}px, ${Math.round(r * 170)}px`

// Old links used #dak; they now open the first set.
const aliases = { dak: 'cottages' }

// Tabs of photo sets, each a masonry grid; a photo opens in the lightbox.
// sets: [{ id, label, items: [{ name, alt, w, h, color, widths, jpg, video? }] }]
export default function Gallery({ sets }) {
  const [tab, setTab] = useState(sets[0].id)
  const [open, setOpen] = useState(null)
  const set = sets.find(s => s.id === tab)

  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1)
      const match = sets.find(s => s.id === (aliases[id] ?? id))
      if (match) setTab(match.id)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [sets])

  const choose = id => {
    setTab(id)
    setOpen(null)
    history.replaceState(null, '', `#${id}`)
  }

  const onTabKey = e => {
    const i = sets.findIndex(s => s.id === tab)
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    const next = sets[(i + step + sets.length) % sets.length]
    choose(next.id)
    document.getElementById(`tab-${next.id}`)?.focus()
  }

  return (
    <div className="gallery">
      <div className="tabs" role="tablist" aria-label="Photo sets" onKeyDown={onTabKey}>
        {sets.map(s => (
          <button key={s.id} id={`tab-${s.id}`} role="tab" type="button" aria-selected={s.id === tab} aria-controls={`panel-${s.id}`}
            tabIndex={s.id === tab ? 0 : -1} onClick={() => choose(s.id)}>
            {s.label} <span className="tab-count">{s.items.length}</span>
          </button>
        ))}
      </div>

      <div className="justified" id={`panel-${set.id}`} role="tabpanel" aria-labelledby={`tab-${set.id}`}>
        {set.items.map((item, i) => (
          <button key={item.name} type="button" className="tile" style={{ '--placeholder': item.color, '--r': (item.w / item.h).toFixed(3) }}
            onClick={() => setOpen(i)}>
            <picture>
              <source type="image/webp" srcSet={webpSet(item)} sizes={tileSizes(item.w / item.h)} />
              <img src={fallback(item)} width={item.w} height={item.h} alt={item.alt} loading={i < 6 ? 'eager' : 'lazy'} decoding="async" />
            </picture>
            {item.video && <span className="tile-play"><Icon name="play" size={22} /><span className="visually-hidden">Play video</span></span>}
          </button>
        ))}
      </div>

      <Lightbox items={set.items} index={open} onChange={setOpen} label={set.label} />
    </div>
  )
}
