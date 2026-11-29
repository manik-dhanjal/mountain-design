import Link from 'next/link'
import Icon from './Icon'
import { nav, site } from '@/data/site'

export default function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <img src="/brand/logo-white.svg" alt={site.name} width="174" height="265" loading="lazy" />
          <p>{site.tagline}.</p>
        </div>

        <div>
          <h2 className="footer-heading">Visit</h2>
          <address>
            {site.address.project}<br />
            {site.address.lines.map(line => <span key={line}>{line}<br /></span>)}
          </address>
          <a href={site.mapUrl} target="_blank" rel="noreferrer">Open in Google Maps</a>
        </div>

        <div>
          <h2 className="footer-heading">Talk to us</h2>
          <ul className="footer-list">
            <li><a href={site.phoneHref}>{site.phone}</a></li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
          <ul className="footer-social">
            <li><a href={site.instagram} target="_blank" rel="noreferrer"><Icon name="instagram" /><span className="visually-hidden">Instagram</span></a></li>
            <li><a href={site.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" /><span className="visually-hidden">LinkedIn</span></a></li>
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className="footer-heading">Pages</h2>
          <ul className="footer-list">
            <li><Link href="/">Home</Link></li>
            {nav.map(({ href, label }) => <li key={href}><Link href={href}>{label}</Link></li>)}
          </ul>
        </nav>
      </div>

      <div className="wrap footer-small">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p>Designed and developed by <a href={site.credit.url}>{site.credit.name}</a></p>
      </div>
    </footer>
  )
}
