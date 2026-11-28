import { readFileSync } from 'node:fs'
import { imageSize } from 'image-size'

// Runs at build time: reads an image in public/images and returns what an <img> needs,
// so the browser can reserve its space before it loads.
export function photo(name) {
  const { width, height } = imageSize(readFileSync(`public/images/${name}`))
  return { src: `/images/${name}`, width, height }
}

// --ratio lets CSS line photos up in rows of equal height (see .photos).
export default function Photo({ name, alt = '', ...props }) {
  const { src, width, height } = photo(name)
  return (
    <img src={src} width={width} height={height} alt={alt} loading="lazy" decoding="async"
      style={{ '--ratio': (width / height).toFixed(3) }} {...props} />
  )
}
