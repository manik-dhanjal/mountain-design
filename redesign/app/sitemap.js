import { site } from '@/data/site'

export const dynamic = 'force-static'

export default function sitemap() {
  return ['/', '/the-dak-bungalows/', '/gallery/', '/our-work/', '/contact/'].map((path, i) => ({
    url: `${site.url}${path}`,
    changeFrequency: 'monthly',
    priority: i < 2 ? 1 : 0.7,
  }))
}
