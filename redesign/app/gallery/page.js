import Gallery from '@/components/Gallery'
import { PageHead, VisitCta } from '@/components/Sections'
import { sets } from '@/data/gallery'
import { toClient } from '@/lib/photo-data'

export const metadata = {
  title: 'Gallery',
  description: 'Photographs of the Dak Bungalows at Mauna, the drawings and building of them, and life in the Kumaon hills around them.',
  alternates: { canonical: '/gallery/' },
}

export default function GalleryPage() {
  const data = sets.map(s => ({
    id: s.id,
    label: s.label,
    items: s.items.map(([name, alt, video]) => toClient(name, alt, video ? { video } : {})),
  }))
  return (
    <>
      <PageHead title="Gallery" lead="The cottages, the drawing and building of them, and life in the hills around Mauna." />
      <div className="wrap">
        <Gallery sets={data} />
      </div>
      <VisitCta />
    </>
  )
}
