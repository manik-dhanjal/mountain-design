'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import Icon from './Icon'
import { nav, site } from '@/data/site'

// The navy bar along the top of every page. Its scalloped lower edge (see .eave::after)
// is the trim under the cottages' verandah roofs.
export default function Header() {
  const path = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [path])

  useEffect(() => {
    if (!open) return
    const onKey = e => e.key === 'Escape' && setOpen(false)
    document.documentElement.classList.add('menu-open')
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.classList.remove('menu-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const current = href => (path === href || path + '/' === href ? 'page' : undefined)

  return (
    <header className="eave">
      <div className="eave-bar wrap">
        <Link href="/" className="brand" aria-label={`${site.name}, home`}>
          <img className="brand-mark" src="/brand/mark-white.svg" alt="" width="174" height="231" />
          <span className="brand-name" aria-hidden="true">Mountain Design <span>&amp; Build</span></span>
        </Link>

        <nav className="nav" aria-label="Main">
          <ul>
            {nav.map(({ href, label }) => (
              <li key={href}><Link href={href} aria-current={current(href)}>{label}</Link></li>
            ))}
          </ul>
        </nav>

        <Link className="btn btn-small eave-cta" href="/contact/">Plan a visit</Link>

        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} size={24} />
          <span className="visually-hidden">{open ? 'Close menu' : 'Menu'}</span>
        </button>
      </div>

      <div id="menu" className="menu-panel" hidden={!open}>
        <nav aria-label="Main">
          <ul>
            <li><Link href="/" aria-current={current('/')}>Home</Link></li>
            {nav.map(({ href, label }) => (
              <li key={href}><Link href={href} aria-current={current(href)}>{label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="menu-contact">
          <a href={site.phoneHref}><Icon name="phone" /> {site.phone}</a>
          <a href={`mailto:${site.email}`}><Icon name="mail" /> {site.email}</a>
        </div>
      </div>
    </header>
  )
}
