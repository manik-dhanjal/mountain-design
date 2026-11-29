import Link from 'next/link'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <section className="wrap simple">
      <h1 className="h1">A road going nowhere at all</h1>
      <p>There is no page at this address. It may have moved when the site was rebuilt.</p>
      <div className="actions">
        <Link className="btn" href="/">Go to the home page</Link>
        <Link className="text-link" href="/the-dak-bungalows/">See the cottages</Link>
      </div>
    </section>
  )
}
