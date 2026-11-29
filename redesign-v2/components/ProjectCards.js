import Link from 'next/link'
import Picture from './Picture'
import Ticks from './Ticks'

// Project cards: a photograph, the name and place, and an Explore button. The whole card is one link.
// layout: "index" for the projects page (one large card then smaller ones), "row" for an even row.
export default function ProjectCards({ projects, layout = 'row', headingLevel = 3 }) {
  const H = `h${headingLevel}`
  return (
    <ul className={`cards cards--${layout}`}>
      {projects.map((p, i) => (
        <li key={p.slug} className="card-item" data-i={i}>
          <Link href={`/projects/${p.slug}/`} className="card">
            {p.cover
              ? <Picture name={p.cover.name} alt="" className="card-photo" imgClassName="cover" style={{ '--pos': p.cover.pos }}
                  sizes={layout === 'index' && i === 0 ? '(min-width: 900px) 50vw, 100vw' : '(min-width: 900px) 25vw, 100vw'} />
              : <span className="card-photo card-blank" aria-hidden="true"><span className="brand-mark" /><span className="card-blank-fact">{p.facts[2]?.[1]}</span></span>}
            <div className="card-meta">
              <div className="card-words">
                <H className="card-name">{p.name}</H>
                <span className="card-place">{p.place}</span>
              </div>
              <span className="btn btn--ink card-btn" aria-hidden="true"><span>Explore</span><Ticks /></span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
