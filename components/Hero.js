import { Slideshow } from './Slider'

// Full-width photo banner with a title. Pass several images for a crossfading slideshow.
// size: '' (60% of the screen), 'tall' (85%) or 'full' (100%).
export default function Hero({ image, title, size = '', scrollTo, className = '', children }) {
  const images = [].concat(image)
  return (
    <section className={`hero cover ${size} ${className}`}>
      {images.length > 1
        ? <Slideshow images={images} />
        : <img className="bg" src={`/images/${images[0]}`} alt="" />}
      <h1>{title}</h1>
      {children}
      {scrollTo && <a className="underline scroll" href={`#${scrollTo}`}>Scroll to explore</a>}
    </section>
  )
}
