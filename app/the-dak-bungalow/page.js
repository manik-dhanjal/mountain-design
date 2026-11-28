import Hero from '@/components/Hero'
import Icon from '@/components/Icon'
import Photo from '@/components/Photo'

export const metadata = { title: 'The Dak Bungalows' }

const slideshow = ['dji-0191-copy31.jpg', 'dsc04209-hdr-1.jpg', 'dsc04068-hdr-1.jpg', 'dji-0222.jpg', 'dsc03994-hdr.jpg']

const rows = [
  { photos: ['dsc04206-hdr-1.jpg', 'dji-0225.jpg'], caption: 'Experience the breathtaking beauty of The Dak Bungalow, showcasing its perfect harmony with the majestic Mauna’s landscape.' },
  { photos: ['dsc03973-hdr-copy1.jpg', 'dji-01911.jpg'], caption: 'The exterior of the Dak Bungalows features charming, rustic architecture with traditional Kumaoni stonework and wooden accents, blending seamlessly into the natural landscape.' },
  { photos: ['dsc04044-hdr.jpg', 'dsc04024-hdr1.jpg'], caption: 'Balcony offers a charming vantage point with views of the surrounding landscape, providing a peaceful retreat.' },
  { photos: ['dsc04098-hdr11.jpg', 'dsc04053-hdr.jpg', 'dsc04047-hdr.jpg'], caption: 'The central lobby has high ceilings and antique wooden furnishings, and a polished wood staircase that enhances its timeless appeal.' },
  { photos: ['dsc04000-hdr1.jpg', 'dsc03997-hdr.jpg'], caption: 'Master bedrooms offer cozy elegance, while the bathrooms combine modern amenities with classic charm.' },
  { photos: ['dsc04089-hdr1.jpg', 'dsc04095-hdr.jpg'], caption: 'The living room in our Dak Bungalows is airy and full of light, creating a bright and welcoming atmosphere.' },
  { photos: ['dsc04077-hdr1.jpg', 'dsc04068-hdr11.jpg'], caption: 'The dining and kitchen area boasts modern amenities and classic wooden cabinetry, with a roof window and large glass doors opening to the balcony for a seamless blend of elegance and functionality.' },
  { photos: ['dsc04125-hdr1.jpg'], caption: 'Enjoy drinks with your loved one on the balcony, offering breathtaking views of the snow-covered Himalayas.' },
  { photos: ['dsc04119-hdr1.jpg', 'dsc04107-hdr.jpg'], caption: 'The guest bedroom exudes a welcoming ambiance, providing a cozy and inviting retreat for visitors.' },
  { photos: ['oxpx9400.jpg'], caption: 'The terrain is an exquisite tapestry of untouched natural beauty and thoughtfully designed open spaces.' },
]

const rowLayout = { 1: 'single', 3: 'trio' } // by number of photos; 2 photos use the default layout

const facts = [
  ['Living', '1'], ['Dining', '1'], ['Bedrooms', '3'], ['Baths', '3'],
  ['Study', '1'], ['Staff Quarter', '1'], ['Size', '3600 sqft'], ['Parking', '1'],
]

export default function DakBungalow() {
  return (
    <>
      <Hero image={slideshow} title="The Dak Bungalows" size="full" scrollTo="interiors" className="dak-hero" />

      <section className="container" id="interiors">
        <h2 className="intro">
          Wander through the quiet surroundings of this luxury Bungalow. Accessed via a shared private driveway,
          this charming cottage provides an ideal location from which to explore everything the Hills of Mauna have to offer.
        </h2>
        {rows.map(row => (
          <figure key={row.caption} className={`row ${rowLayout[row.photos.length] ?? ''}`}>
            {row.photos.map(name => <Photo key={name} name={name} />)}
            <figcaption>{row.caption}</figcaption>
          </figure>
        ))}
      </section>

      <section className="about" id="plan">
        <div className="container">
          <div>
            <h2>More About Bungalows</h2>
            <p>I have spent many happy days, growing up, in and around Old British &amp; Pahadi cottages, forest guest houses &amp; Dak Bungalows, in the hills. That’s why, it’s always been a dream to develop a project that took inspiration from those British &amp; Kumaoni~pahadi styles.</p>
            <p>Old British Cottages had two key features I loved, amongst several others. Airy rooms with lots of space for entertaining and ‘open-to the-outdoors’ spaces. Perfect for un-hurried conversations with guests, over brunches, high-teas and dinners. Yet, the bedrooms were away from the noise. Cozy, with large windows for reading, writing or just gazing.</p>
            <p>The Dak Bungalows are at Mauna, a small quaint village away from the crowded hill stations, on a road going nowhere important. Each cottage is well distanced from the other, allowing privacy and quiet. A lot of land in between has been left open &amp; un-touched, much like how we first saw the land.</p>
            <p>I intend to make The Dak Bungalows, as if they were part of the land and one with the mountain, like the old cottages. Catching the wind and the sun as the land would have done naturally.</p>
            <p>I hope you have a bit of hill in you!</p>
            <button className="underline" popoverTarget="floor-plan">View floor plan</button>
          </div>
          <dl className="facts">
            {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </div>
      </section>

      <div id="floor-plan" popover="auto" className="modal">
        <button className="close" popoverTarget="floor-plan" popoverTargetAction="hide" aria-label="Close"><Icon name="close" size={28} /></button>
        <div className="plans">
          <figure><Photo name="plan-ground-floor.png" alt="Ground floor plan" /><figcaption>Ground Floor</figcaption></figure>
          <figure><Photo name="plan-first-floor.png" alt="First floor plan" /><figcaption>1st Floor</figcaption></figure>
        </div>
      </div>
    </>
  )
}
