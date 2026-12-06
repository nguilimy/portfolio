import { useState } from 'react'
import { profile, contactForm } from '../config'
import { useLanguage } from '../LanguageContext'
import { Mail } from './Icons'
import Socials from './Socials'
import CvDownload from './CvDownload'

const Pin = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" />
  </svg>
)

const empty = { name: '', email: '', message: '', botcheck: false }

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const { t } = useLanguage()
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    if (form.botcheck) return // hidden field: only bots tick it

    // No key yet → open the visitor's email app instead
    if (!contactForm.web3formsKey) {
      const body = `${form.message}\n\n— ${form.name} (${form.email})`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio message from ${form.name}`)}&body=${encodeURIComponent(body)}`
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: contactForm.web3formsKey,
          subject: `New portfolio message from ${form.name}`,
          from_name: 'Portfolio contact form',
          name: form.name,
          email: form.email,
          replyto: form.email,
          message: form.message,
        }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.message)
      setStatus('sent')
      setForm(empty)
    } catch {
      setStatus('error')
    }
  }

  const label = { idle: t.contact.send, sending: t.contact.sending, sent: t.contact.sent, error: t.contact.error }[status]

  return (
    <section id="contact" className="section contact">
      <span className="eyebrow reveal">{t.contact.eyebrow}</span>
      <h2 className="contact-title reveal d1">
        {t.contact.title1}
        <br />
        <span className="grad-text">{t.contact.title2}</span>
      </h2>

      <div className="contact-grid">
        <div className="contact-left reveal d2">
          <p>{t.contact.sub}</p>
          <a className="contact-card" href={`mailto:${profile.email}`}>
            <span className="cc-icon"><Mail /></span>
            <span className="cc-text"><small>{t.contact.emailLabel}</small><b>{profile.email}</b></span>
            <span className="cc-arrow" aria-hidden>↗</span>
          </a>
          <div className="contact-card">
            <span className="cc-icon"><Pin /></span>
            <span className="cc-text"><small>{t.contact.locationLabel}</small><b>{profile.location}</b></span>
          </div>
          <Socials />
          {profile.cv && (
            <CvDownload className="contact-cv" label={t.contact.cvBtn} />
          )}
        </div>

        <form className="contact-form reveal d3" onSubmit={submit}>
          <div className="form-row">
            <input required name="name" autoComplete="name" aria-label={t.contact.namePlaceholder} placeholder={t.contact.namePlaceholder} value={form.name} onChange={set('name')} />
            <input required name="email" type="email" autoComplete="email" aria-label={t.contact.emailPlaceholder} placeholder={t.contact.emailPlaceholder} value={form.email} onChange={set('email')} />
          </div>
          <textarea required name="message" rows={6} aria-label={t.contact.msgPlaceholder} placeholder={t.contact.msgPlaceholder} value={form.message} onChange={set('message')} />
          {/* spam trap: invisible to people */}
          <input type="checkbox" name="botcheck" className="hp-field" tabIndex={-1} autoComplete="off" checked={form.botcheck} onChange={set('botcheck')} />
          <button className={`btn-gradient ${status}`} type="submit" disabled={status === 'sending'}>{label}</button>
          <p className={`form-note ${status}`} role="status" aria-live="polite">
            {status === 'sent' && "Thanks! Your message is on its way — I'll reply soon."}
            {status === 'error' && <>Something went wrong. Please try again or email me at <a href={`mailto:${profile.email}`}>{profile.email}</a>.</>}
          </p>
        </form>
      </div>

      <footer className="footer">
        <span className="logo-text">
          <span className="logo-brace">{'{'}</span>
          {profile.initials}
          <span className="logo-brace">{'}'}</span>
        </span>
        <span>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}. {t.contact.footerCrafted}</span>
        <a href="#home">{t.contact.backToTop}</a>
      </footer>
    </section>
  )
}
