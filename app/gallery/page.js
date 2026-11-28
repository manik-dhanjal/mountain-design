import Gallery from '@/components/Gallery'
import Hero from '@/components/Hero'
import { photo } from '@/components/Photo'
import { dak, life, videos } from '@/data/gallery'

export const metadata = { title: 'Gallery' }

const items = names => names.map(name => ({ ...photo(name), video: videos[name] }))

export default function GalleryPage() {
  return (
    <>
      <Hero image="img-8741-1.jpg" title="Life in the Mountains" size="full" scrollTo="gallery" />
      <Gallery tabs={[
        { id: 'dak', label: 'The Dak Bungalows', items: items(dak) },
        { id: 'life', label: 'The Life in Mountains', items: items(life) },
      ]} />
    </>
  )
}
