'use client'
import { useState } from 'react'
import { form as config, site } from '@/data/site'

// Sends the enquiry to FormSubmit, which emails it to site.email.
// Without JavaScript the form still posts normally and FormSubmit shows its own confirmation page.
export default function EnquiryForm({ id = 'enquiry', heading = 'Plan a site visit', intro }) {
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed

  async function onSubmit(e) {
    e.preventDefault()
    const formEl = e.currentTarget
    setStatus('sending')
    try {
      const data = Object.fromEntries(new FormData(formEl))
      const res = await fetch(config.ajax, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      const body = await res.json().catch(() => ({}))
      if (!res.ok || String(body.success) !== 'true') throw new Error(body.message || res.statusText)
      formEl.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-done" role="status">
        <h2 className="form-heading">Thank you</h2>
        <p>Your enquiry has reached us, and we will be in touch soon.</p>
        <button type="button" className="link-button" onClick={() => setStatus('idle')}>Send another enquiry</button>
      </div>
    )
  }

  return (
    <form id={id} className="form" action={config.action} method="POST" onSubmit={onSubmit}>
      <h2 className="form-heading">{heading}</h2>
      {intro && <p className="form-intro">{intro}</p>}

      <input type="hidden" name="_subject" value="New enquiry: The Dak Bungalows" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_next" value={`${site.url}/thanks/`} />
      <div className="visually-hidden" aria-hidden="true">
        <label>Leave this empty <input type="text" name="_honey" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="field">
        <label htmlFor={`${id}-name`}>Name</label>
        <input id={`${id}-name`} name="name" autoComplete="name" required />
      </div>
      <div className="field-pair">
        <div className="field">
          <label htmlFor={`${id}-phone`}>Phone</label>
          <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" inputMode="tel" required />
        </div>
        <div className="field">
          <label htmlFor={`${id}-email`}>Email</label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" required />
        </div>
      </div>
      <div className="field">
        <label htmlFor={`${id}-city`}>Where you live</label>
        <select id={`${id}-city`} name="city" required defaultValue="">
          <option value="" disabled>Choose a city</option>
          {config.cities.map(city => <option key={city}>{city}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor={`${id}-when`}>When you would like to visit <span className="optional">(optional)</span></label>
        <input id={`${id}-when`} name="visit" placeholder="For example, a weekend in March" />
      </div>
      <div className="field">
        <label htmlFor={`${id}-message`}>Anything else <span className="optional">(optional)</span></label>
        <textarea id={`${id}-message`} name="message" rows="4" />
      </div>

      <button className="btn" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send enquiry'}
      </button>

      {status === 'failed' && (
        <p className="form-error" role="alert">
          The enquiry did not go through. Please try again, or call us on <a href={site.phoneHref}>{site.phone}</a> or
          write to <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}
    </form>
  )
}
