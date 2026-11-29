'use client'
import { useId, useState } from 'react'
import { Paperclip } from './Clips'
import Ticks from './Ticks'
import { form as config, site } from '@/data/site'

// The enquiry card at the foot of every page. It is sent to FormSubmit, which emails it to site.email.
// Without JavaScript the form still posts normally and comes back to /thanks/.
export default function Enquire() {
  const id = useId()
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed

  async function onSubmit(e) {
    e.preventDefault()
    const formEl = e.currentTarget
    const data = new FormData(formEl)
    const body = Object.fromEntries(data)
    body.interested_in = data.getAll('interested_in').join(', ') || 'Not said'
    setStatus('sending')
    try {
      const res = await fetch(config.ajax, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || String(json.success) !== 'true') throw new Error(json.message || res.statusText)
      formEl.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  const f = name => `${id}-${name}`

  return (
    <section id="enquire" className="section enquire" aria-labelledby={f('title')}>
      <div className="wrap grid enquire-grid">
        <div className="enquire-words">
          <h2 id={f('title')} className="display">Come up to Mauna</h2>
          <p>Whether you would like to see the cottages or have a home or a resort in mind, tell us a little and we will call you back.</p>
          <p className="enquire-direct">
            Or call <a href={site.phoneHref}>{site.phone}</a><br />
            write to <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>

        <div className="sheet enquire-card">
          <Paperclip className="enquire-clip" />
          <div className="sheet-head">
            <p className="sheet-title">Site visit<br />and enquiry</p>
            <span className="brand-mark sheet-mark" aria-hidden="true" />
          </div>

          {status === 'sent' ? (
            <div className="sheet-done" role="status">
              <p className="sheet-stamp">Received</p>
              <p>Thank you. Your note has reached us, and we will be in touch soon.</p>
              <button type="button" className="text-button" onClick={() => setStatus('idle')}>Send another</button>
            </div>
          ) : (
            <form className="sheet-form" action={config.action} method="POST" onSubmit={onSubmit}>
              <input type="hidden" name="_subject" value="New enquiry from the website" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_next" value={`${site.url}/thanks/`} />
              <div className="visually-hidden" aria-hidden="true">
                <label>Leave this empty <input type="text" name="_honey" tabIndex={-1} autoComplete="off" /></label>
              </div>

              <div className="sheet-field">
                <span className="sheet-num" aria-hidden="true">01)</span>
                <label htmlFor={f('name')}>Name</label>
                <input id={f('name')} name="name" autoComplete="name" required />
              </div>
              <div className="sheet-field">
                <span className="sheet-num" aria-hidden="true">02)</span>
                <label htmlFor={f('phone')}>Phone</label>
                <input id={f('phone')} name="phone" type="tel" inputMode="tel" autoComplete="tel" required />
              </div>
              <div className="sheet-field">
                <span className="sheet-num" aria-hidden="true">03)</span>
                <label htmlFor={f('email')}>Email</label>
                <input id={f('email')} name="email" type="email" autoComplete="email" required />
              </div>
              <fieldset className="sheet-field sheet-choices">
                <legend className="visually-hidden">Interested in</legend>
                <span className="sheet-num" aria-hidden="true">04)</span>
                <span className="sheet-label" aria-hidden="true">Interested in</span>
                <div className="sheet-boxes">
                  {config.interests.map(label => (
                    <label key={label} className="sheet-box">
                      <input type="checkbox" name="interested_in" value={label} />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="sheet-field">
                <span className="sheet-num" aria-hidden="true">05)</span>
                <label htmlFor={f('when')}>When you could come up <span className="optional">(optional)</span></label>
                <input id={f('when')} name="visit" />
              </div>
              <div className="sheet-field">
                <span className="sheet-num" aria-hidden="true">06)</span>
                <label htmlFor={f('message')}>Tell us more <span className="optional">(optional)</span></label>
                <textarea id={f('message')} name="message" rows="3" />
              </div>

              <div className="sheet-send">
                <button className="btn btn--ink" type="submit" disabled={status === 'sending'}>
                  <span>{status === 'sending' ? 'Sending' : 'Send'}</span><Ticks />
                </button>
                {status === 'failed' && (
                  <p className="sheet-error" role="alert">
                    That did not go through. Please try again, or call <a href={site.phoneHref}>{site.phone}</a>.
                  </p>
                )}
              </div>
            </form>
          )}

          <p className="sheet-foot" aria-hidden="true">
            <span>Mt. / D&amp;B</span>
            <span>Thank you</span>
            <span>{site.domain}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
