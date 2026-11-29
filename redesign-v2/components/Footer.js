import Link from 'next/link'
import NoteCard from './NoteCard'
import Picture from './Picture'
import { nav, site } from '@/data/site'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="foot on-dark">
      <div className="wrap grid foot-grid">
        <nav className="foot-col" aria-labelledby="foot-index">
          <h2 id="foot-index" className="foot-h">Site index</h2>
          <ul>
            <li><Link href="/">Home</Link></li>
            {nav.map(({ href, label }) => <li key={href}><Link href={href}>{label}</Link></li>)}
          </ul>
        </nav>
        <div className="foot-col">
          <h2 className="foot-h">Elsewhere</h2>
          <ul>
            <li><a href={site.instagram} rel="noreferrer">Instagram</a></li>
            <li><a href={site.linkedin} rel="noreferrer">LinkedIn</a></li>
            <li><a href={site.mapUrl} rel="noreferrer">Mauna on Google Maps</a></li>
          </ul>
        </div>
        <div className="foot-col">
          <h2 className="foot-h">Get in touch</h2>
          <ul>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={site.phoneHref}>{site.phone}</a></li>
            <li><address>{site.address.join(', ')}</address></li>
          </ul>
        </div>
        <p className="foot-brand"><span className="brand-mark" aria-hidden="true" />Mountain Design &amp; Build</p>

        <div className="foot-pin">
          <Picture name="dsc04191-hdr-1" alt="The cottages at dusk, seen from the hillside above" sizes="(min-width: 900px) 46vw, 100vw" className="foot-photo" />
          <NoteCard clip="binder" className="note--pinned" line="Born of the mountains" title="From the hills" />
        </div>
      </div>
      <div className="wrap foot-legal">
        <p>© {year} {site.name}</p>
        <p>Site by <a href={site.credit.url}>{site.credit.name}</a></p>
      </div>
    </footer>
  )
}
