import Picture from './Picture'
import { image } from '@/lib/images'

// The top of a project page. A photograph 1600px wide or more runs across the whole screen with the title over
// one of its top corners (hero.side), away from the building; a smaller one sits in a frame beside the title;
// a project without photographs opens on the title alone.
export const bleeds = p => Boolean(p.hero && image(p.hero.name).w >= 1600)

export default function ProjectHero({ project: p }) {
  const words = (
    <>
      <ul className="tags" aria-label="In short">
        {p.tags.map(t => <li key={t}>{t}</li>)}
      </ul>
      <h1 className="display phero-title">{p.name}</h1>
      <p className="phero-summary">{p.summary}</p>
    </>
  )

  if (bleeds(p)) {
    return (
      <section className={`phero phero--bleed phero--${p.hero.side || 'left'} on-dark`}>
        <div className="phero-media">
          <Picture name={p.hero.name} alt={p.hero.alt} priority sizes="100vw" imgClassName="cover"
            style={{ '--pos': p.hero.pos, '--pos-narrow': p.hero.posNarrow }} />
        </div>
        <div className="phero-copy wrap">{words}</div>
      </section>
    )
  }

  return (
    <section className={`phero phero--plain wrap grid${p.hero ? ' has-photo' : ''}`}>
      <div className="phero-copy">{words}</div>
      {p.hero && (
        <Picture name={p.hero.name} alt={p.hero.alt} priority className="phero-frame" imgClassName="cover"
          sizes="(min-width: 900px) 50vw, 100vw" />
      )}
    </section>
  )
}
