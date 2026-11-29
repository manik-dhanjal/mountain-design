'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import Ticks from './Ticks'
import { nav, site } from '@/data/site'

// tone: "over" sits in white over the opening photo, "plain" is navy on white.
// Phones get a Menu button that opens a full-screen navy menu.
export default function Header({ tone = 'plain' }) {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const menu = useRef(null)
  const toggle = useRef(null)

  useEffect(() => setOpen(false), [path])

  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    root.classList.add('menu-open')
    menu.current?.querySelector('a')?.focus()
    const onKey = e => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      root.classList.remove('menu-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const current = href => (path === href ? 'page' : undefined)
  const links = [{ href: '/', label: 'Home' }, ...nav]

  return (
    <header className={`top top--${tone}`} data-open={open || undefined}>
      <div className="top-bar">
        <Link href="/" className="brand" aria-label={`${site.name}, home`}>
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-name" aria-hidden="true">Mountain Design <span>&amp; Build</span></span>
        </Link>

        <nav className="top-nav" aria-label="Main">
          <ul>
            {nav.map(({ href, label }) => (
              <li key={href}><Link href={href} aria-current={current(href)}>{label}</Link></li>
            ))}
          </ul>
        </nav>

        <a className="btn btn--lamp top-cta" href="#enquire"><span>Enquire</span><Ticks /></a>

        <button ref={toggle} type="button" className="top-toggle" aria-expanded={open} aria-controls="menu"
          onClick={() => setOpen(o => !o)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <div id="menu" ref={menu} className="menu" hidden={!open}>
        <nav aria-label="Menu">
          <ul className="menu-links">
            {links.map(({ href, label }) => (
              <li key={href}><Link href={href} aria-current={current(href)}>{label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="menu-foot">
          <a className="btn btn--lamp" href="#enquire" onClick={() => setOpen(false)}><span>Enquire</span><Ticks /></a>
          <p className="menu-contact">
            <a href={site.phoneHref}>{site.phone}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
      </div>
    </header>
  )
}
