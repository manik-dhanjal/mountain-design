import Link from 'next/link'
import Hero from '@/components/Hero'

export default function NotFound() {
  return (
    <Hero image="img-8741-1.jpg" title="Page not found">
      <Link className="button" href="/">Back to home</Link>
    </Hero>
  )
}
