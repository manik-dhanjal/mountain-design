import { sources } from '@/lib/images'

// A responsive photo from assets/photos, by name (file name without extension).
// sizes: how wide the photo shows on screen, so the browser fetches the right file.
// crop + cropSizes: swap in an art-directed crop (see scripts/build-images.mjs) on phones (under 600px).
export default function Picture({ name, alt = '', sizes = '100vw', crop, cropSizes = '100vw', priority = false, className, imgClassName, style, ...rest }) {
  const main = sources(name)
  const art = crop ? sources(name, crop) : null
  return (
    <picture className={className} style={{ '--placeholder': main.color, ...style }}>
      {art && <source media="(max-width: 599px)" type="image/webp" srcSet={art.webp} sizes={cropSizes} width={art.width} height={art.height} />}
      {art && <source media="(max-width: 599px)" srcSet={art.jpg} sizes={cropSizes} width={art.width} height={art.height} />}
      <source type="image/webp" srcSet={main.webp} sizes={sizes} />
      <img className={imgClassName} src={main.src} srcSet={main.jpg} sizes={sizes} width={main.width} height={main.height} alt={alt}
        loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding={priority ? 'sync' : 'async'} {...rest} />
    </picture>
  )
}
