'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import Icon from './Icon'

// Moves to the next of `count` items every `ms`; any manual change restarts the timer.
function useRotation(count, ms) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const timer = setTimeout(() => setIndex((index + 1) % count), ms)
    return () => clearTimeout(timer)
  }, [index, count, ms])
  return [index, i => setIndex((i + count) % count)]
}

// Full-screen slides that fade into each other, with arrows and dots.
export default function Slider({ slides }) {
  const [index, go] = useRotation(slides.length, 5000)
  return (
    <section className="slider">
      {slides.map((slide, i) => (
        <Link key={slide.title} href={slide.href} className={`slide cover ${i === index ? 'active' : ''}`}
          style={{ '--shade': slide.shade }} aria-hidden={i !== index} tabIndex={i === index ? 0 : -1}>
          <img className="bg" src={`/images/${slide.image}`} alt="" />
          <h2>{slide.title}</h2>
          {slide.text && <p>{slide.text}</p>}
          <span className="button">Discover</span>
        </Link>
      ))}
      <button className="arrow prev" onClick={() => go(index - 1)} aria-label="Previous slide"><Icon name="prev" size={40} /></button>
      <button className="arrow next" onClick={() => go(index + 1)} aria-label="Next slide"><Icon name="next" size={40} /></button>
      <div className="dots">
        {slides.map((slide, i) => (
          <button key={slide.title} className={i === index ? 'active' : ''} onClick={() => go(i)} aria-label={slide.title} />
        ))}
      </div>
    </section>
  )
}

// Background photos that crossfade every 3 seconds (used by <Hero>).
export function Slideshow({ images }) {
  const [index] = useRotation(images.length, 3000)
  return images.map((src, i) => (
    <img key={src} className={`bg fade ${i === index ? 'active' : ''}`} src={`/images/${src}`} alt="" />
  ))
}
