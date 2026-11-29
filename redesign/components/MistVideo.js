'use client'
import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'

// A muted, looping video that plays only while on screen, and never on its own
// for people who have asked their device to reduce motion. Always has a pause button.
export default function MistVideo({ src, poster, label }) {
  const video = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [userPaused, setUserPaused] = useState(false)

  useEffect(() => {
    const v = video.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !userPaused) v.play().catch(() => {})
      else v.pause()
    }, { threshold: 0.35 })
    io.observe(v)
    return () => io.disconnect()
  }, [userPaused])

  const toggle = () => {
    const v = video.current
    if (v.paused) { setUserPaused(false); v.play().catch(() => {}) }
    else { setUserPaused(true); v.pause() }
  }

  return (
    <div className="mist">
      <video ref={video} src={src} poster={poster} muted loop playsInline preload="none" aria-label={label}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button type="button" className="mist-toggle" onClick={toggle}>
        <Icon name={playing ? 'pause' : 'play'} size={16} />
        <span>{playing ? 'Pause' : 'Play'}</span>
      </button>
    </div>
  )
}
