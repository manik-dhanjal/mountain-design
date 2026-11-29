import Button from '@/components/Button'
import Page from '@/components/Page'

export const metadata = { title: 'Thank you', robots: { index: false } }

// Shown after an enquiry is sent without JavaScript (FormSubmit comes back here).
export default function Thanks() {
  return (
    <Page>
      <section className="wrap grid plain-head">
        <h1 className="display plain-title">Thank you</h1>
        <div className="plain-text">
          <p>Your note has reached us, and we will be in touch soon.</p>
          <Button href="/projects/the-dak-bungalows/">Back to the cottages</Button>
        </div>
      </section>
    </Page>
  )
}
