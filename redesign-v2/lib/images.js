// Reads lib/images.json (written by scripts/build-images.mjs) at build time.
import manifest from './images.json'

export function image(name) {
  const entry = manifest[name]
  if (!entry) throw new Error(`Photo "${name}" is not in assets/photos (or run: npm run images)`)
  return entry
}

const srcset = (base, widths, ext) => widths.map(w => `/img/${base}-${w}.${ext} ${w}w`).join(', ')

// Everything an <img>/<picture> needs for one photo, or one of its crops.
export function sources(name, crop) {
  const entry = image(name)
  const variant = crop ? entry.crops?.[crop] : entry
  if (!variant) throw new Error(`Photo "${name}" has no "${crop}" crop (see scripts/build-images.mjs)`)
  const base = crop ? `${name}--${crop}` : name
  return {
    width: variant.w,
    height: variant.h,
    color: entry.color,
    webp: srcset(base, variant.widths, 'webp'),
    jpg: srcset(base, variant.jpg, 'jpg'),
    src: `/img/${base}-${variant.jpg.at(-1)}.jpg`,
    large: `/img/${base}-${variant.widths.at(-1)}.webp`,
  }
}
