'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import Icon from './Icon'
import Weather from './Weather'
import { links, nav, site } from '@/data/site'

export default function Header() {
  const path = usePathname()
  const [open, setOpen] = useState(false) // mobile menu
  const [scrolled, setScrolled] = useState(false) // transparent at the top, yellow once scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className={`header ${scrolled ? 'scrolled' : ''} ${open ? 'open' : ''}`}>
        <Link href="/" className="logo"><img src="/images/logo.png" alt={site.name} width="60" height="91" /></Link>

        <nav className="nav" onClick={() => setOpen(false)}>
          {nav.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={path === href || path + '/' === href ? 'page' : undefined}>{label}</Link>
          ))}
          <a className="mobile-only" href={links.phone.href}>{site.phone}</a>
          <a className="mobile-only" href={links.mail.href}>{site.email}</a>
        </nav>

        <Weather />

        <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <Icon name={open ? 'close' : 'menu'} size={32} />
        </button>
      </header>

      {scrolled && <a href="#top" className="to-top" aria-label="Back to top"><Icon name="up" /></a>}
    </>
  )
}
