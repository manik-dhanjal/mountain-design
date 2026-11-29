import Link from 'next/link'

export const metadata = { title: 'Thank you', robots: { index: false } }

// Shown after an enquiry is sent without JavaScript (FormSubmit redirects here).
export default function Thanks() {
  return (
    <section className="wrap simple">
      <h1 className="h1">Thank you</h1>
      <p>Your enquiry has reached us, and we will be in touch soon.</p>
      <Link className="btn" href="/the-dak-bungalows/">Back to the cottages</Link>
    </section>
  )
}
