'use client'
import { useEffect, useState } from 'react'

// True while the element is out of view, so slideshows and moving things can rest.
export default function useOffscreen(ref) {
  const [off, setOff] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setOff(!e.isIntersecting), { rootMargin: '80px' })
    io.observe(el)
    return () => io.disconnect()
  }, [ref])
  return off
}
