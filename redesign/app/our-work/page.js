import Picture from '@/components/Picture'
import { PageHead, VisitCta } from '@/components/Sections'
import { projects } from '@/data/projects'
import { image } from '@/lib/images'

export const metadata = {
  title: 'Our work',
  description: 'Resorts and homes by Mountain Design & Build in the hills of Uttarakhand: Cygnett Resort Mountain Breeze at Jeolikote, The Acron at Mangoli, and A-frame homes at Thano.',
  alternates: { canonical: '/our-work/' },
}

export default function OurWork() {
  return (
    <>
      <PageHead title="Our work" lead="Resorts and homes in the hills of Uttarakhand, before and alongside the Dak Bungalows." />

      <div className="wrap">
        {projects.map(p => (
          <article key={p.id} id={p.id} className="project" aria-labelledby={`${p.id}-title`}>
            <div className="project-head">
              <div>
                {p.logo && <Picture name={p.logo} alt="" sizes="64px" imgClassName="project-logo" />}
                <h2 id={`${p.id}-title`} className="h2" style={{ marginTop: p.logo ? 18 : 0 }}>{p.name}</h2>
                <p className="place">{p.place}</p>
              </div>
              <div>
                <p className="prose" style={{ marginBottom: 24 }}>{p.summary}</p>
                <dl className="project-facts">
                  {p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                </dl>
              </div>
            </div>
            {p.photos.length > 0 && (
              <div className="justified project-photos">
                {p.photos.map(name => {
                  const r = image(name).w / image(name).h
                  return <Picture key={name} name={name} alt="" style={{ '--r': r.toFixed(3) }} sizes={`(min-width: 1200px) ${Math.round(r * 320)}px, (min-width: 600px) ${Math.round(r * 250)}px, ${Math.round(r * 170)}px`} />
                })}
              </div>
            )}
          </article>
        ))}
      </div>

      <VisitCta title="Building in the hills?" text="Ask us about the Dak Bungalows, or about a project of your own." />
    </>
  )
}
