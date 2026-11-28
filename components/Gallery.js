'use client'
import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'

// Filterable photo grid with a lightbox. tabs: [{ id, label, items: [{ src, width, height, video? }] }]
export default function Gallery({ tabs }) {
  const [tab, setTab] = useState(tabs[0].id)
  const [open, setOpen] = useState(null) // index of the item in the lightbox
  const dialog = useRef(null)
  const items = tabs.find(t => t.id === tab).items
  const item = items[open]

  // /gallery/#life opens on the second tab (linked from the home page)
  useEffect(() => {
    const fromUrl = tabs.find(t => `#${t.id}` === window.location.hash)
    if (fromUrl) setTab(fromUrl.id)
  }, [tabs])

  useEffect(() => {
    if (!item) dialog.current.close()
    else if (!dialog.current.open) dialog.current.showModal()
  }, [item])

  const show = i => setOpen((i + items.length) % items.length)
  const onKey = e => {
    if (e.key === 'ArrowLeft') show(open - 1)
    if (e.key === 'ArrowRight') show(open + 1)
  }

  return (
    <section className="gallery container" id="gallery">
      <div className="tabs">
        {tabs.map(t => (
          <button key={t.id} className={t.id === tab ? 'active' : ''} onClick={() => setTab(t.id)}>{t.label}</button>
        ))}
      </div>

      <div className="masonry">
        {items.map((it, i) => (
          <button key={it.src} onClick={() => show(i)} aria-label={it.video ? 'Play video' : 'View photo'}>
            <img src={it.src} width={it.width} height={it.height} alt="" loading="lazy" decoding="async" />
            {it.video && <span className="play"><Icon name="play" size={56} /></span>}
          </button>
        ))}
      </div>

      <dialog ref={dialog} className="lightbox" onClose={() => setOpen(null)} onKeyDown={onKey}
        onClick={e => e.target === dialog.current && setOpen(null)}>
        {item?.video
          ? <iframe src={`https://www.youtube-nocookie.com/embed/${item.video}?autoplay=1`} title="Video" allow="autoplay; fullscreen" />
          : item && <img src={item.src} alt="" />}
        <button className="close" onClick={() => setOpen(null)} aria-label="Close"><Icon name="close" size={32} /></button>
        <button className="prev" onClick={() => show(open - 1)} aria-label="Previous"><Icon name="prev" size={40} /></button>
        <button className="next" onClick={() => show(open + 1)} aria-label="Next"><Icon name="next" size={40} /></button>
      </dialog>
    </section>
  )
}
