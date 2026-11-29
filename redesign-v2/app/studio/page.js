import Drift from '@/components/Drift'
import Mosaic from '@/components/Mosaic'
import Page from '@/components/Page'
import Picture from '@/components/Picture'
import ProjectCards from '@/components/ProjectCards'
import Rows from '@/components/Rows'
import { projects } from '@/data/projects'
import { toClient } from '@/lib/photo-data'

export const metadata = {
  title: 'Studio',
  description: 'Mountain Design & Build designs and builds in the hills of Uttarakhand, in the manner of the old Kumaoni and British hill cottages.',
  alternates: { canonical: '/studio/' },
}

const dak = '/projects/the-dak-bungalows/'
const drawings = [
  ['whatsapp-image-2021-10-28-at-7-00-44-pm', '3D design of a cottage, from the front'],
  ['whatsapp-image-2021-10-28-at-7-00-46-pm-1', '3D design of the verandah'],
  ['whatsapp-image-2021-10-28-at-7-01-10-pm', '3D design of the roof, from above'],
  ['whatsapp-image-2021-10-28-at-7-00-45-pm-1', '3D design of a cottage, from above'],
  ['whatsapp-image-2023-10-20-at-2-31-18-pm-1', 'A cottage being built among the pines'],
  ['whatsapp-image-2021-10-28-at-7-00-47-pm-2', '3D design of the dining room'],
  ['whatsapp-image-2021-10-28-at-7-01-11-pm', '3D design of a cottage among trees'],
]

const principles = [
  { title: 'Part of the land', text: 'A house should feel as if it were part of the land and one with the mountain, like the old cottages: catching the wind and the sun as the land would.' },
  { title: 'Room around every house', text: 'At Mauna, six cottages stand on land that could have taken twelve, each well apart from the next, for privacy and quiet.' },
  { title: 'Airy rooms, quiet bedrooms', text: 'Rooms with plenty of space for entertaining and spaces open to the outdoors, with the bedrooms away from the noise and large windows for reading, writing or just gazing.' },
  { title: 'Made the way hill houses were', text: 'Kumaoni stonework, timber posts and ceilings, slate floors, iron railings and red tin roofs, in the manner of the old hill cottages.' },
]

const making = [
  ['whatsapp-image-2021-10-28-at-7-00-44-pm', '3D design of a cottage, from the front'],
  ['whatsapp-image-2021-10-28-at-7-00-45-pm', '3D design of a cottage, from the side'],
  ['whatsapp-image-2021-10-28-at-7-00-45-pm-1', '3D design of a cottage, from above'],
  ['whatsapp-image-2021-10-28-at-7-00-46-pm-1', '3D design of the verandah'],
  ['whatsapp-image-2021-10-28-at-7-00-46-pm-2', '3D design of the side wall and windows'],
  ['whatsapp-image-2021-10-28-at-7-00-47-pm-1', '3D design of the roof window, inside'],
  ['whatsapp-image-2021-10-28-at-7-00-47-pm-2', '3D design of the dining room'],
  ['whatsapp-image-2021-10-28-at-7-01-09-pm-1', '3D design of an upstairs room'],
  ['whatsapp-image-2021-10-28-at-7-01-10-pm-1', '3D design of the roof and verandah'],
  ['whatsapp-image-2023-10-20-at-2-31-18-pm-1', 'A cottage being built among the pines'],
  ['whatsapp-image-2023-10-20-at-2-31-18-pm-2', 'The Dak Bungalows advertised in The Economic Times, 2023'],
]

export default function Studio() {
  return (
    <Page header="over">
      <section className="studio-hero drift on-dark" aria-labelledby="studio-title">
        <div className="wrap grid drift-head studio-head">
          <h1 id="studio-title" className="display-xl studio-title">We design and build in the hills</h1>
          <p className="studio-intro">Mountain Design &amp; Build designs and builds in the hills of Uttarakhand, from resorts to family homes. The Dak Bungalows at Mauna are our own project, designed and built by us.</p>
        </div>
        <Drift cards={drawings.map(([name, alt]) => ({ href: dak, label: 'The Dak Bungalows', photo: toClient(name, alt) }))}
          label="Drawings and photographs of The Dak Bungalows" />
      </section>

      <section className="section wrap grid manifesto" aria-label="What we make">
        <p className="manifesto-big">Homes that take after the old British and Kumaoni pahadi cottages: airy rooms, open verandahs, quiet bedrooms, and the land around them left as it was.</p>
        <p className="manifesto-side">Born of the mountains, as our advertisement in The Economic Times put it. We want a house to feel as if it grew out of its hillside rather than landed on it.</p>
      </section>

      <section className="wrap grid studio-pair" aria-label="From drawing to building">
        <figure className="studio-small">
          <Picture name="blueprint" alt="Drawings of the cottage on the drafting table" imgClassName="cover" sizes="(min-width: 900px) 25vw, 100vw" />
          <figcaption>The cottages at Mauna began on the drafting table and as 3D models, before the first stone was laid.</figcaption>
        </figure>
        <Picture name="whatsapp-image-2023-10-20-at-2-31-18-pm-1" alt="A cottage being built among the pines" className="studio-big" imgClassName="cover" sizes="(min-width: 900px) 58vw, 100vw" />
      </section>

      <section className="section principles on-dark" aria-labelledby="principles-title">
        <div className="wrap grid head">
          <h2 id="principles-title" className="display head-title">What we hold to</h2>
          <p className="head-text">Four ideas that run through everything we build, taken from the note our founder wrote about The Dak Bungalows.</p>
        </div>
        <Rows items={principles} className="rows--dark" />
      </section>

      <section className="section making" aria-labelledby="making-title">
        <div className="wrap grid head">
          <h2 id="making-title" className="display head-title">From drawing to building</h2>
          <p className="head-text">The drawings, the 3D designs and the building of The Dak Bungalows. Select a picture to see it full size.</p>
        </div>
        <div className="wrap">
          <Mosaic photos={making.map(([name, alt]) => toClient(name, alt))} label="From drawing to building" />
        </div>
      </section>

      <section className="section more" aria-labelledby="work-title">
        <div className="wrap grid head">
          <h2 id="work-title" className="display head-title">Our work so far</h2>
          <p className="head-text">Four projects across the hills of Uttarakhand, from six cottages to a 90,000 sq ft resort.</p>
        </div>
        <div className="wrap">
          <ProjectCards projects={projects} />
        </div>
      </section>
    </Page>
  )
}
