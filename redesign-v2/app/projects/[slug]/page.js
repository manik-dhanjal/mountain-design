import { notFound } from 'next/navigation'
import Button from '@/components/Button'
import Facts from '@/components/Facts'
import Mosaic from '@/components/Mosaic'
import NoteCard from '@/components/NoteCard'
import Page from '@/components/Page'
import Picture from '@/components/Picture'
import ProjectCards from '@/components/ProjectCards'
import ProjectHero, { bleeds } from '@/components/ProjectHero'
import { faqs, floors, rooms, schedule, story } from '@/data/cottage'
import { projectBySlug, projects } from '@/data/projects'
import { image, sources } from '@/lib/images'
import { toClient } from '@/lib/photo-data'

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const p = projectBySlug((await params).slug)
  if (!p) return {}
  return {
    title: p.slug === 'the-dak-bungalows' ? 'The Dak Bungalows, Mauna' : p.name,
    description: `${p.line} ${p.summary}`.slice(0, 300),
    alternates: { canonical: `/projects/${p.slug}/` },
    openGraph: p.hero ? { images: [{ url: sources(p.hero.name).src, alt: p.hero.alt }] } : undefined,
  }
}

export default async function ProjectPage({ params }) {
  const p = projectBySlug((await params).slug)
  if (!p) notFound()
  const others = projects.filter(o => o.slug !== p.slug)
  const dak = p.slug === 'the-dak-bungalows'

  return (
    <Page header={bleeds(p) ? 'over' : 'plain'}>
      <ProjectHero project={p} />

      <section className="section-tight wrap grid brief" aria-label="In brief">
        {p.logo && <Picture name={p.logo} alt={`${p.name} logo`} className="brief-logo" sizes="80px" />}
        <Facts facts={p.facts} className="brief-facts" />
      </section>

      {dak ? <Cottage /> : p.photos.length > 0 && (
        <section className="section-tight wrap" aria-label={`Photographs of ${p.name}`}>
          <Mosaic photos={p.photos.map(([name, alt]) => toClient(name, alt))} label={`${p.name}: photographs`} />
        </section>
      )}

      <section className="section more" aria-labelledby="more-title">
        <div className="wrap grid head">
          <h2 id="more-title" className="display head-title">More of our work</h2>
          <div className="head-text">
            <p>Homes, cottages and resorts across the hills of Uttarakhand.</p>
            <Button href="/projects/">All projects</Button>
          </div>
        </div>
        <div className="wrap">
          <ProjectCards projects={others} />
        </div>
      </section>
    </Page>
  )
}

// The Dak Bungalows page goes further: a walk through a cottage, the plans, the founder's note and the questions.
function Cottage() {
  return (
    <>
      <section id="inside" className="section-tight inside" aria-labelledby="inside-title">
        <div className="wrap grid head">
          <h2 id="inside-title" className="display head-title">Inside a cottage</h2>
          <p className="head-text">In the order of a walk through the house, from the terraces outside to the balcony upstairs.</p>
        </div>
        {rooms.map(({ photos, caption }) => (
          <figure key={photos[0]} className="spread wrap grid">
            <div className="spread-photos">
              {photos.map(name => {
                const { w, h } = image(name)
                const r = w / h
                return (
                  <Picture key={name} name={name} alt="" className="spread-photo" style={{ '--r': r.toFixed(3) }}
                    sizes={`(min-width: 900px) ${Math.round((r / (photos.length > 1 ? 2.4 : 1.2)) * 50)}vw, ${Math.round((r / photos.length) * 60)}vw`} />
                )
              })}
            </div>
            <figcaption className="spread-caption">{caption}</figcaption>
          </figure>
        ))}
      </section>

      <section id="plans" className="section plans" aria-labelledby="plans-title">
        <div className="wrap grid head">
          <h2 id="plans-title" className="display head-title">The plans</h2>
          <Facts facts={schedule} className="head-text plans-schedule" />
        </div>
        <div className="wrap grid floors">
          {floors.map(f => {
            const plan = sources(f.plan)
            return (
              <article key={f.name} className="floor">
                <a className="floor-plan" href={plan.large} aria-label={`${f.name} plan, full size`}>
                  <Picture name={f.plan} alt={`${f.name} plan`} sizes="(min-width: 900px) 46vw, 100vw" />
                </a>
                <h3 className="floor-name">{f.name}</h3>
                <p>{f.summary}</p>
                <Facts facts={f.rooms} className="floor-rooms" />
              </article>
            )
          })}
        </div>
      </section>

      <section id="note" className="section letter-full on-dark" aria-labelledby="note-title">
        <div className="wrap grid">
          <div className="letter-note">
            <NoteCard />
          </div>
          <div className="letter-text">
            <h2 id="note-title" className="display">A note from the founder</h2>
            {story.map(para => <p key={para.slice(0, 24)}>{para}</p>)}
          </div>
        </div>
      </section>

      <section id="questions" className="section faq" aria-labelledby="faq-title">
        <div className="wrap grid head">
          <h2 id="faq-title" className="display head-title">Questions people ask</h2>
          <p className="head-text">Anything else, ask us on the enquiry card below or call.</p>
        </div>
        <dl className="faq-list">
          {faqs.map(({ q, a }) => (
            <div key={q} className="faq-row wrap grid">
              <dt>{q}</dt>
              <dd>{a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}
