import Link from 'next/link'
import Slider from '@/components/Slider'
import Socials from '@/components/Socials'

const slides = [
  { title: 'The Dak Bungalows', text: 'for people with a bit of hill in them', href: '/the-dak-bungalow/', image: 'dji-0191-copy31.jpg', shade: 0.38 },
  { title: 'Interiors', href: '/the-dak-bungalow/#interiors', image: 'dsc03952-hdr.jpg', shade: 0.42 },
  { title: 'Elevation and Plan', href: '/the-dak-bungalow/#plan', image: 'blueprint.webp', shade: 0.51 },
]

export default function Home() {
  return (
    <>
      <section className="hero cover full home-hero">
        <video className="bg" src="/video/hero.mp4" poster="/images/img-8741-21.jpg" autoPlay muted loop playsInline />
        <img src="/images/logo.png" alt="Mountain Design & Build" width="110" height="167" />
        <p>Presents</p>
        <h1>The Dak Bungalows</h1>
        <p className="lead">A quiet hamlet of 6 cottages on a road going nowhere important</p>
      </section>

      <Slider slides={slides} />

      <section className="hill cover">
        <img className="bg" src="/images/xzer4272.jpg" alt="" loading="lazy" />
        <h2>For those with a bit of Hill in them</h2>
        <nav>
          <Link className="button" href="/gallery/#dak">The Dak Bungalows</Link>
          <Link className="button" href="/other-projects/">Our Other Projects</Link>
          <Link className="button" href="/gallery/#life">Life in Mountains</Link>
        </nav>
      </section>

      <section className="find-us cover">
        <img className="bg" src="/images/img-8741-21.jpg" alt="" loading="lazy" />
        <h2>Find us</h2>
        <Socials names={['phone', 'map', 'mail']} />
      </section>
    </>
  )
}
