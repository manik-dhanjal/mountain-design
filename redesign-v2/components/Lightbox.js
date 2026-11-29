'use client'
import { useEffect, useRef } from 'react'
import Icon from './Icon'
import { fallback, webpSet } from '@/lib/srcset'

// Full-screen viewer for a list of photos (and YouTube videos).
// index: which item is open, or null. onChange(i) moves to another item; onChange(null) closes.
export default function Lightbox({ items, index, onChange, label = 'Photo viewer' }) {
  const dialog = useRef(null)
  const touch = useRef(null)
  const item = index == null ? null : items[index]
  const count = items.length

  useEffect(() => {
    const d = dialog.current
    if (item && !d.open) d.showModal()
    if (!item && d.open) d.close()
  }, [item])

  const go = step => onChange((index + step + count) % count)

  const onKeyDown = e => {
    if (e.key === 'ArrowLeft') go(-1)
    if (e.key === 'ArrowRight') go(1)
  }
  const onTouchStart = e => { touch.current = e.touches[0].clientX }
  const onTouchEnd = e => {
    if (touch.current == null) return
    const dx = e.changedTouches[0].clientX - touch.current
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
    touch.current = null
  }

  return (
    <dialog ref={dialog} className="lightbox" aria-label={label} onClose={() => onChange(null)} onKeyDown={onKeyDown}
      onClick={e => e.target === dialog.current && onChange(null)} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      {item && (
        <figure className="lightbox-figure">
          {item.video
            ? <iframe src={`https://www.youtube-nocookie.com/embed/${item.video}?autoplay=1&rel=0`} title={item.alt || 'Video'}
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
            : <picture key={item.name}>
                <source type="image/webp" srcSet={webpSet(item)} sizes="100vw" />
                <img src={fallback(item)} width={item.w} height={item.h} alt={item.alt} />
              </picture>}
          <figcaption>
            <span>{item.alt}</span>
            {count > 1 && <span className="lightbox-count">{index + 1} of {count}</span>}
          </figcaption>
        </figure>
      )}
      <button className="lightbox-close" type="button" onClick={() => onChange(null)}><Icon name="close" size={28} /><span className="visually-hidden">Close</span></button>
      {count > 1 && <>
        <button className="lightbox-prev" type="button" onClick={() => go(-1)}><Icon name="prev" size={32} /><span className="visually-hidden">Previous</span></button>
        <button className="lightbox-next" type="button" onClick={() => go(1)}><Icon name="next" size={32} /><span className="visually-hidden">Next</span></button>
      </>}
    </dialog>
  )
}
