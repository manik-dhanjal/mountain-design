import { projects } from '@/data/projects'
import { site } from '@/data/site'

export const dynamic = 'force-static'

export default function sitemap() {
  const paths = ['/', '/projects/', ...projects.map(p => `/projects/${p.slug}/`), '/studio/']
  return paths.map((path, i) => ({ url: `${site.url}${path}`, changeFrequency: 'monthly', priority: i < 3 ? 1 : 0.7 }))
}
