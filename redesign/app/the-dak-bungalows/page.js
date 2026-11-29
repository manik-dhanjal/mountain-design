import Icon from '@/components/Icon'
import Picture from '@/components/Picture'
import Schedule from '@/components/Schedule'
import FloorPlans from '@/components/FloorPlans'
import EnquiryForm from '@/components/EnquiryForm'
import { Location, PageHead } from '@/components/Sections'
import { faqs, floors, rooms, story } from '@/data/cottage'
import { site } from '@/data/site'
import { image } from '@/lib/images'
import { toClient } from '@/lib/photo-data'

export const metadata = {
  title: 'The Dak Bungalows',
  description: 'Six three-bedroom cottages at Mauna, Kumaon, after the old dak bungalows of the hills: about 3,600 sq ft each, with floor plans, photographs and the story behind them.',
  alternates: { canonical: '/the-dak-bungalows/' },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
}

// One stop on the walk through: photos side by side at one height (widths follow each
// photo's shape) and a caption. On phones, landscape photos run full width and portraits pair up.
function RoomRow({ row, flip }) {
  const photos = row.photos.map(name => ({ name, ratio: image(name).w / image(name).h }))
  const total = photos.reduce((sum, p) => sum + p.ratio, 0)
  const portraits = photos.filter(p => p.ratio < 1)
  return (
    <figure className={`room${flip ? ' room--flip' : ''}`}>
      <div className="room-photos">
        {photos.map(p => {
          const wide = p.ratio >= 1 || (portraits.length % 2 === 1 && p === portraits[0])
          return (
            <Picture key={p.name} name={p.name} alt="" className={wide ? 'is-wide' : undefined} style={{ '--r': p.ratio.toFixed(3) }}
              sizes={`(min-width: 900px) ${Math.round((62 * p.ratio) / total)}vw, ${wide ? 100 : 50}vw`} />
          )
        })}
      </div>
      <figcaption>{row.caption}</figcaption>
    </figure>
  )
}

export default function DakBungalows() {
  const plans = floors.map(f => ({ ...f, plan: toClient(f.plan) }))
  return (
    <>
      <PageHead title="The Dak Bungalows" photo="dji-0191-copy31" alt="A cottage on the green terraces under a blue sky, seen from the air"
        lead="Six cottages at Mauna, in the Kumaon hills, after the dak bungalows of the old hill roads." />

      <section className="section" style={{ paddingTop: 0 }} aria-label="About the cottages">
        <div className="wrap about-grid">
          <div>
            <p className="lead">Wander through the quiet surroundings of these cottages. Each one is reached by a shared private driveway, and makes a good base for everything the hills of Mauna have to offer.</p>
          </div>
          <aside className="history" aria-labelledby="history-title">
            <h2 id="history-title" className="h3">What was a dak bungalow?</h2>
            <p>From the 1840s, the British built dak bungalows along the routes of the dak, the imperial mail, as rest houses for officials and travellers. In the hills, their roofs were iron sheet, painted red or green.</p>
            <p>The Dak Bungalows keep the red roof.</p>
          </aside>
        </div>
      </section>

      <section id="plan" className="section section--sand plan-section" aria-labelledby="plan-title">
        <div className="wrap">
          <div className="plan-intro">
            <div>
              <h2 id="plan-title" className="h2">The plan</h2>
              <p className="prose">Each cottage is about 3,600 sq ft over two floors. The rooms you spend the day in are upstairs, under the pitched timber roof; the bedrooms that need quiet are below.</p>
            </div>
            <Schedule headingLevel={3} />
          </div>
          <FloorPlans floors={plans} />
        </div>
      </section>

      <section id="rooms" className="section" aria-labelledby="rooms-title">
        <div className="wrap">
          <div className="rooms-head">
            <h2 id="rooms-title" className="h2">A walk through a cottage</h2>
            <p>From the terraces outside to the bedroom under the eaves.</p>
          </div>
          {rooms.map((row, i) => <RoomRow key={row.caption} row={row} flip={i % 2 === 1} />)}
        </div>
      </section>

      <section id="story" className="section section--sand" aria-labelledby="story-title">
        <div className="wrap">
          <article className="letter">
            <h2 id="story-title" className="h2">More about the bungalows</h2>
            {story.map(p => <p key={p.slice(0, 24)}>{p}</p>)}
          </article>
        </div>
      </section>

      <section className="section faq" aria-labelledby="faq-title">
        <div className="wrap faq-grid">
          <h2 id="faq-title" className="h2">Questions</h2>
          <div>
            {faqs.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}<Icon name="plus" size={22} /></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      </section>

      <Location />

      <section id="enquire" className="section section--sand" aria-labelledby="enquire-title">
        <div className="wrap enquire-grid">
          <div className="enquire-text">
            <h2 id="enquire-title" className="h2">Come up and see them</h2>
            <p>Visits are by appointment. Tell us a little about yourself and when you would like to come, and we will set a time. Or simply call.</p>
            <div className="direct">
              <a href={site.phoneHref}><Icon name="phone" /> {site.phone}</a>
              <a href={`mailto:${site.email}`}><Icon name="mail" /> {site.email}</a>
            </div>
          </div>
          <EnquiryForm id="enquiry" />
        </div>
      </section>
    </>
  )
}
