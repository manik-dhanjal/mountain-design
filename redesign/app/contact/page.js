import EnquiryForm from '@/components/EnquiryForm'
import { PageHead } from '@/components/Sections'
import { site } from '@/data/site'

export const metadata = {
  title: 'Get in touch',
  description: 'Ask about the Dak Bungalows at Mauna, or plan a site visit. Call +91 98990 04090 or send an enquiry.',
  alternates: { canonical: '/contact/' },
}

export default function Contact() {
  return (
    <>
      <PageHead title="Get in touch" lead="Ask about the cottages, or plan a visit to Mauna. The quickest way is a phone call." />
      <section className="section section--sand" aria-label="Contact details and enquiry form">
        <div className="wrap contact-grid">
          <dl className="contact-list">
            <div><dt>Call</dt><dd><a href={site.phoneHref}>{site.phone}</a></dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            <div>
              <dt>Visit</dt>
              <dd>
                <address>{site.address.project}<br />{site.address.lines.map(l => <span key={l}>{l}<br /></span>)}</address>
                <a href={site.mapUrl} target="_blank" rel="noreferrer">Open in Google Maps</a>
              </dd>
            </div>
            <div>
              <dt>Follow</dt>
              <dd><a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a>, <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></dd>
            </div>
          </dl>
          <EnquiryForm id="contact-form" />
        </div>
      </section>
    </>
  )
}
