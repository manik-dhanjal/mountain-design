import Link from 'next/link'
import Icon from './Icon'
import Picture from './Picture'
import { image } from '@/lib/images'
import { site } from '@/data/site'

// How to get to Mauna, with the address and a map link.
export function Location({ headingLevel = 2 }) {
  const Heading = `h${headingLevel}`
  return (
    <section className="section location" aria-labelledby="location-title">
      <div className="wrap location-grid">
        <div className="location-text">
          <Heading id="location-title" className="h2">Getting to Mauna</Heading>
          <p>Mauna is a small village in the Kumaon hills of Uttarakhand, away from the crowded hill stations. The nearest town is Almora, about 25 km away.</p>
          <dl className="facts">
            <div><dt>Nearest town</dt><dd>Almora, about 25 km</dd></div>
            <div><dt>Nearest railway station</dt><dd>Kathgodam</dd></div>
            <div><dt>Nearest airport</dt><dd>Pantnagar</dd></div>
          </dl>
          <address>
            {site.address.project}<br />
            {site.address.lines.join(', ')}
          </address>
          <a className="btn btn-outline" href={site.mapUrl} target="_blank" rel="noreferrer"><Icon name="map" /> Open in Google Maps</a>
        </div>
        <figure className="location-photo">
          <Picture name="img-8741-1" alt="Snow peaks above the ridges on a clear day" sizes="(min-width: 900px) 50vw, 100vw" />
          <figcaption>The snows on a clear morning.</figcaption>
        </figure>
      </div>
    </section>
  )
}

// The closing invitation at the foot of most pages.
export function VisitCta({ title = 'Come up and see them', text = 'Visits are by appointment. Tell us when you would like to come, and we will set a time.' }) {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="wrap cta-inner">
        <h2 id="cta-title" className="h2">{title}</h2>
        <div className="cta-body">
          <p>{text}</p>
          <div className="actions">
          <Link className="btn" href="/contact/">Plan a site visit</Link>
            <a className="btn btn-outline" href={site.phoneHref}><Icon name="phone" /> {site.phone}</a>
          </div>
        </div>
      </div>
    </section>
  )
}

// Title block for inner pages, with an optional full-width photo above it.
export function PageHead({ title, lead, photo, alt = '', children }) {
  return (
    <>
      {photo && (
        <div className="page-photo">
          <Picture name={photo} alt={alt} priority sizes="100vw" crop={image(photo).crops?.portrait ? 'portrait' : undefined} imgClassName="cover" />
        </div>
      )}
      <div className={`wrap page-head ${photo ? '' : 'page-head--plain'}`}>
        <h1 className="h1">{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </>
  )
}
