import Link from 'next/link'
import Button from '@/components/Button'
import Drift from '@/components/Drift'
import HeroSlides from '@/components/HeroSlides'
import NoteCard from '@/components/NoteCard'
import Page from '@/components/Page'
import Picture from '@/components/Picture'
import RoomSlider from '@/components/RoomSlider'
import Rows from '@/components/Rows'
import Ticks from '@/components/Ticks'
import { toClient } from '@/lib/photo-data'

export const metadata = { alternates: { canonical: '/' } }

// pos / posNarrow keep the building in view on wide and on narrow screens.
const slides = [
  toClient('dsc04209-hdr-1', 'A Dak Bungalow cottage lit up at dusk among the pines', { label: 'The Dak Bungalows, Mauna', pos: '50% 64%', posNarrow: '0% 50%' }),
  toClient('dji-0191-copy31', 'A cottage on the green terraces under a blue sky, seen from the air', { label: 'A cottage on the terraces, from the air', pos: '50% 38%', posNarrow: '50% 50%' }),
  toClient('dsc04191-hdr-1', 'The cottages at dusk, seen from the hillside above', { label: 'The hamlet at dusk', pos: '50% 52%', posNarrow: '4% 50%' }),
  toClient('dji-0222', 'Sunrise behind a cottage on the terraces', { label: 'Sunrise over the terraces', pos: '0% 52%', posNarrow: '0% 50%' }),
  toClient('dsc04212-hdr1', 'Lights coming on in a cottage at dusk', { label: 'Evening at Mauna', pos: '50% 100%', posNarrow: '0% 50%' }),
]

const dak = '/projects/the-dak-bungalows/'
const thano = '/projects/homes-at-thano/'
const acron = '/projects/the-acron/'
const drift = [
  { href: dak, label: 'The Dak Bungalows', photo: toClient('dsc04212-hdr1', 'A cottage at dusk') },
  { href: thano, label: 'Homes at Thano', photo: toClient('dynr5955', 'An A-frame house on a hillside') },
  { href: dak, label: 'The Dak Bungalows', photo: toClient('dsc03973-hdr-copy1', 'A verandah hung with lanterns') },
  { href: acron, label: 'The Acron', photo: toClient('picture-13', 'The stone cottage at The Acron, at night') },
  { href: thano, label: 'Homes at Thano', photo: toClient('whatsapp-image-2021-08-15-at-11-59-45-am-1', 'An A-frame house lit up at night') },
  { href: dak, label: 'The Dak Bungalows', photo: toClient('dji-0225', 'The hamlet at sunrise') },
  { href: acron, label: 'The Acron', photo: toClient('picture-11-1', 'The pool at The Acron, at night') },
  { href: thano, label: 'Homes at Thano', photo: toClient('picture-19', 'A bedroom under a wall of glass') },
  { href: dak, label: 'The Dak Bungalows', photo: toClient('dsc04089-hdr', 'A living room under a timber roof') },
]

const areas = [
  {
    title: 'Homes in the hills',
    text: 'Houses that sit on the old terraces among the pines: the living rooms upstairs under the roof, where the light and the view are, and the bedrooms below, away from the noise.',
    photo: ['dsc04212-hdr1', 'A cottage at Mauna at dusk'],
  },
  {
    title: 'Resorts and cafés',
    text: 'Cygnett Resort Mountain Breeze at Jeolikote, 90,000 sq ft built over four years, and The Acron at Mangoli: 24 rooms and a café on three acres.',
    photo: ['picture-13', 'The stone cottage and terrace at The Acron, at night'],
  },
  {
    title: 'Built the way hill houses were',
    text: 'Kumaoni stonework, timber posts and ceilings, slate floors and red tin roofs. And at Thano, A-frame homes on a steel frame that went up in six months.',
    photo: ['img-2318', 'The steel frame of an A-frame going up at Thano'],
  },
]

const rooms = [
  toClient('dsc04024-hdr', 'The long verandah looking out to the hills', { label: 'The verandah', caption: 'The verandah runs the width of the house under a timber ceiling, with the hills in front of it.' }),
  toClient('dsc04089-hdr', 'Living room under the pitched timber ceiling', { label: 'Upstairs', caption: 'Upstairs, the living room sits under the pitched roof, with glass doors out to the balcony.' }),
  toClient('dsc04083-hdr', 'Kitchen with teal tiles and dark wood cabinets', { label: 'The kitchen', caption: 'A kitchen in teal tile and dark wood, next to the dining table under a roof window.' }),
  toClient('dsc03943-hdr', 'Downstairs bedroom with armchairs in the bay window', { label: 'Downstairs', caption: 'The two large bedrooms are downstairs, away from the noise, each with a bay window onto the patio and its own bathroom.' }),
  toClient('dsc04125-hdr1', 'Chairs on the balcony, looking over the valley', { label: 'The balcony', caption: 'The balcony looks out over the valley, and on a clear day, to the snows.' }),
]

const cottageLinks = [
  { title: 'The floor plans', href: `${dak}#plans`, photo: 'blueprint', ratio: '4 / 3' },
  { title: 'Inside a cottage', href: `${dak}#inside`, photo: 'dsc04092-hdr', ratio: '4 / 5' },
  { title: 'A note from the founder', href: `${dak}#note`, photo: 'dsc04119-hdr1', ratio: '4 / 5' },
  { title: 'Questions people ask', href: `${dak}#questions`, photo: 'img-8734', ratio: '4 / 3' },
]

export default function Home() {
  return (
    <Page header="over">
      <HeroSlides slides={slides}
        lead="Mountain Design & Build designs and builds homes and resorts in the hills of Uttarakhand, in the manner of the old Kumaoni and British hill cottages." />

      <section className="drift on-dark" aria-labelledby="drift-title">
        <div className="wrap grid drift-head">
          <h2 id="drift-title" className="visually-hidden">Our projects</h2>
          <div className="drift-words">
            <p>A house in the hills should feel as if it were part of the land, one with the mountain, catching the wind and the sun as the land would.</p>
            <p>That is how the old cottages were made, and it is how we build: airy rooms, open verandahs, quiet bedrooms, and the land around them left much as we found it.</p>
          </div>
          <p className="drift-hint" aria-hidden="true">
            <span className="if-hover">Hover over a photograph, then click to open its project</span>
            <span className="if-touch">Tap a photograph to open its project</span>
          </p>
        </div>
        <Drift cards={drift} />
      </section>

      <section className="section areas" aria-labelledby="areas-title">
        <div className="wrap grid head">
          <h2 id="areas-title" className="display head-title">What we build</h2>
          <p className="head-text">Homes, cottages and resorts in the hills of Uttarakhand, from the first drawing to the finished house.</p>
        </div>
        <Rows items={areas} />
      </section>

      <section className="statement on-dark" aria-labelledby="statement-title">
        <Picture name="dji-0225" alt="The hamlet on its terraces at sunrise, with mist in the valley" sizes="100vw" className="statement-photo" imgClassName="cover" />
        <div className="statement-inner wrap grid">
          <div className="statement-centre">
            <h2 id="statement-title" className="display-xl">Born of the mountains</h2>
            <Button href="/studio/" tone="paper">About the studio</Button>
          </div>
          <p className="statement-note">The Dak Bungalows began with a memory of days spent, growing up, around old British and pahadi cottages, forest guest houses and dak bungalows in the hills.</p>
          <p className="statement-note">Six cottages stand on land that could have taken twelve, each well apart from the next. Much of the land in between has been left as it was.</p>
        </div>
      </section>

      <section className="pair wrap grid" aria-label="Two views of a cottage">
        <Picture name="dsc03982-hdr" alt="The gable end of a cottage, with balconies under a red tin roof" className="pair-tall" imgClassName="cover" sizes="(min-width: 900px) 50vw, 100vw" />
        <Picture name="dsc03973-hdr-copy1" alt="A verandah with timber posts, iron railings and hanging lanterns" className="pair-wide" imgClassName="cover" sizes="(min-width: 900px) 50vw, 100vw" />
      </section>

      <section className="section letter wrap grid" aria-label="A note from the founder">
        <div className="letter-note">
          <NoteCard />
          <Link className="text-link" href={`${dak}#note`}>Read the whole note</Link>
        </div>
        <Picture name="dji-01911" alt="A cottage on the terraces under a stormy sky" className="letter-photo" imgClassName="cover" sizes="(min-width: 900px) 58vw, 100vw" />
      </section>

      <section className="section rooms on-dark" aria-labelledby="rooms-title">
        <div className="wrap grid rooms-grid">
          <h2 id="rooms-title" className="visually-hidden">Inside a cottage</h2>
          <RoomSlider slides={rooms} />
          <div className="rooms-words">
            <p>The old British cottages had two things I loved. Airy rooms with plenty of space for entertaining, and spaces open to the outdoors, perfect for unhurried conversations over brunches, high teas and dinners.</p>
            <p>Yet the bedrooms were away from the noise. Cosy, with large windows for reading, writing or just gazing.</p>
            <p className="rooms-source">From the founder’s note</p>
          </div>
        </div>
      </section>

      <section className="section posts-section" aria-labelledby="cottages-title">
        <div className="wrap grid head">
          <h2 id="cottages-title" className="display head-title">A road going nowhere important</h2>
          <div className="head-text">
            <p>Six cottages at Mauna, each with three bedrooms and their own bathrooms, a living room, a dining room, a kitchen, a study, a staff quarter and parking, in about 3,600 sq ft over two floors.</p>
            <Button href={dak}>See the cottages</Button>
          </div>
        </div>
        <ul className="wrap grid posts">
          {cottageLinks.map(c => (
            <li key={c.title} className="post-item">
              <Link className="post" href={c.href}>
                <Picture name={c.photo} alt="" className="post-photo" imgClassName="cover" style={{ aspectRatio: c.ratio }} sizes="(min-width: 900px) 50vw, 100vw" />
                <span className="post-meta">
                  <span className="post-title">{c.title}</span>
                  <span className="btn btn--ink post-btn" aria-hidden="true"><span>View</span><Ticks /></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </Page>
  )
}
