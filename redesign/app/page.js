import Link from 'next/link'
import Picture from '@/components/Picture'
import Schedule from '@/components/Schedule'
import MistVideo from '@/components/MistVideo'
import Weather from '@/components/Weather'
import { Location, VisitCta } from '@/components/Sections'
import { projects } from '@/data/projects'
import { image } from '@/lib/images'

const inside = [
  ['dsc04089-hdr', 'The living room, upstairs under the roof.'],
  ['dsc04068-hdr-1', 'Dining under a roof window.'],
  ['dsc04083-hdr', 'The kitchen, in teal tile and dark wood.'],
  ['dsc03943-hdr', 'A downstairs bedroom, with a bay window onto the patio.'],
  ['dsc04098-hdr', 'The staircase, lit from a skylight.'],
  ['dsc04125-hdr1', 'The balcony, facing down the valley.'],
]

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-photo">
          <Picture name="dji-0225" alt="The hamlet at Mauna on its terraces at sunrise, with mist in the valley" priority
            sizes="100vw" crop="portrait" cropSizes="100vw" />
        </div>
        <div className="wrap grid hero-text">
          <h1 id="hero-title" className="h1">A quiet hamlet of six cottages, on a road going nowhere important.</h1>
          <div className="hero-aside">
            <p>The Dak Bungalows at Mauna, in the Kumaon hills. Six homes on land that could have taken twelve, with the rest left much as we found it.</p>
            <div className="actions">
              <Link className="btn" href="/contact/">Plan a site visit</Link>
              <Link className="text-link" href="/the-dak-bungalows/">See the cottages</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section idea" aria-labelledby="idea-title" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid">
            <h2 id="idea-title" className="h2 idea-head">For people with a&nbsp;bit of hill in them</h2>
            <div className="idea-text">
              <p className="lead">The old British and pahadi cottages of the hills had airy rooms for company, spaces open to the outdoors, and bedrooms tucked away from the noise.</p>
              <p>The Dak Bungalows take after them: Kumaoni stonework, timber posts and ceilings, deep verandahs and a red tin roof.</p>
              <Link className="text-link" href="/the-dak-bungalows/#story">Read the founder’s note</Link>
            </div>
          </div>
          <div className="idea-photos">
            <figure className="photo">
              <Picture name="dsc04024-hdr" alt="The long verandah, with a timber ceiling and iron railing, looking out to the hills" sizes="(min-width: 900px) 58vw, 100vw" />
              <figcaption>The verandah runs the width of the house.</figcaption>
            </figure>
            <figure className="photo">
              <Picture name="dsc03973-hdr-copy1" alt="Timber posts and lanterns under the red roof" sizes="(min-width: 900px) 40vw, 100vw" />
              <figcaption>Timber posts, lanterns and the red roof.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="cottage-title">
        <div className="wrap grid cottage">
          <div className="cottage-photo">
            <Picture name="dsc04095-hdr" alt="The living room under a pitched timber ceiling, with glass doors to the balcony" sizes="(min-width: 900px) 46vw, 100vw" />
          </div>
          <div className="cottage-text">
            <h2 id="cottage-title" className="h2">Room for long lunches, and bedrooms away from the noise</h2>
            <p className="prose">Each cottage is about 3,600 sq ft over two floors. The living and dining rooms are upstairs under the roof, where the light and the view are, and open onto a balcony the width of the house. Two of the three bedrooms are downstairs, each with a bay window and its own bathroom.</p>
            <Schedule headingLevel={3} />
            <Link className="text-link" href="/the-dak-bungalows/#plan">See the floor plans</Link>
          </div>
        </div>
      </section>

      <section className="section hamlet" aria-labelledby="hamlet-title" style={{ paddingTop: 0 }}>
        <div className="hamlet-photo">
          <Picture name="dji-0222" alt="A cottage on the terraces at sunrise, seen from the air" sizes="100vw" crop="portrait" />
        </div>
        <div className="wrap grid hamlet-text">
          <h2 id="hamlet-title" className="h2">Six cottages, where twelve could be made</h2>
          <div className="prose">
            <p>Mauna is a small village away from the crowded hill stations. Each cottage is reached by a shared private driveway and stands well apart from the next, for privacy and quiet.</p>
            <p>A lot of the land in between has been left open and untouched, so the cottages sit in the hillside the way the old ones did, catching the wind and the sun.</p>
          </div>
        </div>
      </section>

      <section className="section inside" aria-labelledby="inside-title" style={{ paddingTop: 0 }}>
        <div className="wrap inside-head">
          <h2 id="inside-title" className="h2">Inside</h2>
          <Link className="text-link" href="/the-dak-bungalows/#rooms">Walk through a cottage</Link>
        </div>
        <ul className="strip" tabIndex={0} aria-label="Photos inside a cottage">
          {inside.map(([name, caption]) => (
            <li key={name}>
              <figure>
                <Picture name={name} alt="" sizes="(min-width: 1200px) 400px, 82vw" />
                <figcaption>{caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section className="mornings on-dark" aria-labelledby="mornings-title">
        <div className="wrap mornings-grid">
          <MistVideo src="/video/mauna-morning.mp4" poster={`/img/mauna-morning-poster-${image('mauna-morning-poster').widths.at(-1)}.webp`}
            label="Mist moving through the valley below the snow peaks, in the morning" />
          <div className="mornings-text">
            <h2 id="mornings-title" className="h2">Mornings in Mauna</h2>
            <p>Mist in the valley and, on a clear day, the snows above it.</p>
            <Weather />
          </div>
        </div>
      </section>

      <section className="section work" aria-labelledby="work-title">
        <div className="wrap grid">
          <div className="work-head">
            <h2 id="work-title" className="h2">Born of the mountains</h2>
            <p>Mountain Design &amp; Build designs and builds in the hills of Uttarakhand, from resorts to family homes. The Dak Bungalows are our own project, designed and built by us.</p>
          </div>
          <div className="work-body">
            <ul className="work-list">
              {projects.map(p => (
                <li key={p.id} className="work-item">
                  {p.photos[0]
                    ? <Picture name={p.photos[0]} alt="" sizes="112px" />
                    : <span className="no-photo"><img src="/brand/mark-navy.svg" alt="" width="174" height="231" loading="lazy" /></span>}
                  <div>
                    <h3>{p.name}</h3>
                    <p>{p.brief}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link className="btn btn-outline work-more" href="/our-work/">See our work</Link>
          </div>
        </div>
      </section>

      <Location />
      <VisitCta />
    </>
  )
}
