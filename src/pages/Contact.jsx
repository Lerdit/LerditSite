import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { usePageTitle } from '../hooks/usePageTitle'

const PROJECT_TYPES = [
  'Web application',
  'Mobile app',
  'Software / backend system',
  'Infrastructure & DevOps',
  'Data & AI',
  'Product design',
  'Not sure yet',
]

const BUDGET_RANGES = [
  'Under $10k',
  '$10k – $30k',
  '$30k – $75k',
  '$75k – $200k',
  '$200k+',
  'Let\'s talk',
]

function validate(form) {
  const errs = {}
  if (!form.name.trim())    errs.name    = 'Name is required.'
  if (!form.email.trim())   errs.email   = 'Email is required.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errs.email = 'That doesn\'t look like a valid email address.'
  if (!form.projectType)    errs.projectType = 'Select a project type.'
  if (!form.message.trim()) errs.message = 'Tell us about your project.'
  return errs
}

export default function Contact() {
  const [form, setForm] = useState({
    name: '', company: '', email: '', projectType: '', budget: '', message: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  usePageTitle('Contact')
  useScrollReveal()

  function handleChange(ev) {
    const { name, value } = ev.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }))
  }

  function handleSubmit(ev) {
    ev.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setSubmitted(true)
  }

  return (
    <>
      {/* ── Page hero ──────────────────────────────────────────── */}
      <div className="page-hero">
        <div className="wrap">
          <span className="eyebrow rv">Contact</span>
          <h1 className="rv">Let's find your fixed point.</h1>
          <p className="intro rv">
            Tell us what you're building. We'll tell you whether we're the right team for it —
            and if we are, how we'd approach it.
          </p>
        </div>
      </div>

      {/* ── Form + info ────────────────────────────────────────── */}
      <div className="detail-section">
        <div className="wrap">
          <div className="contact-layout">

            {/* Form column */}
            {submitted ? (
              <div className="contact-success rv">
                <div className="cs-bar">
                  <span className="cs-pip" />
                  <span className="cs-title">lerdit — zsh — 80×24</span>
                  <span className="cs-connected">
                    <span className="cs-dot" />
                    connected
                  </span>
                </div>
                <div className="cs-body">
                  <div className="cs-cmd-line">
                    <span className="cs-prompt">lerdit ~/studio ›</span>{' '}
                    <span className="cs-cmd">lerdit send enquiry --from {form.email}</span>
                  </div>
                  <div className="cs-out">
                    <span className="cs-ok">✓</span> message received
                  </div>
                  <div className="cs-out cs-dim">
                    we reply within 1 business day — check your inbox
                  </div>
                  <div className="cs-cursor-line">
                    <span className="cs-prompt">lerdit ~/studio ›</span>
                    <span className="cs-cursor" />
                  </div>
                </div>
              </div>
            ) : (
              <form className="contact-form rv" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-field">
                    <label className="form-label" htmlFor="name">Name *</label>
                    <input
                      id="name" name="name" type="text"
                      className={`form-control${errors.name ? ' has-error' : ''}`}
                      value={form.name} onChange={handleChange}
                      placeholder="Your name"
                      autoComplete="name"
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="company">Company</label>
                    <input
                      id="company" name="company" type="text"
                      className="form-control"
                      value={form.company} onChange={handleChange}
                      placeholder="Company name (optional)"
                      autoComplete="organization"
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="email">Email *</label>
                  <input
                    id="email" name="email" type="email"
                    className={`form-control${errors.email ? ' has-error' : ''}`}
                    value={form.email} onChange={handleChange}
                    placeholder="your@email.com"
                    autoComplete="email"
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label className="form-label" htmlFor="projectType">Project type *</label>
                    <div className="form-select-wrap">
                      <select
                        id="projectType" name="projectType"
                        className={`form-control form-select${errors.projectType ? ' has-error' : ''}`}
                        value={form.projectType} onChange={handleChange}
                      >
                        <option value="">Select one</option>
                        {PROJECT_TYPES.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                    {errors.projectType && <span className="form-error">{errors.projectType}</span>}
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="budget">Budget range</label>
                    <div className="form-select-wrap">
                      <select
                        id="budget" name="budget"
                        className="form-control form-select"
                        value={form.budget} onChange={handleChange}
                      >
                        <option value="">Select one (optional)</option>
                        {BUDGET_RANGES.map((r) => (
                          <option key={r} value={r}>{r}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="message">Project brief *</label>
                  <textarea
                    id="message" name="message"
                    className={`form-control${errors.message ? ' has-error' : ''}`}
                    value={form.message} onChange={handleChange}
                    placeholder="What are you building, and what's the core challenge?"
                    rows={6}
                  />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                  <span className="form-hint">Plain language is fine. No decks needed.</span>
                </div>

                <button type="submit" className="btn-primary" style={{ marginTop: '8px' }}>
                  Send enquiry <span className="arr">→</span>
                </button>
              </form>
            )}

            {/* Info column */}
            <div className="contact-info rv">
              <div className="ci-block">
                <div className="ci-label">Direct email</div>
                <div className="ci-value">
                  <a href="mailto:hello@lerdit.com">hello@lerdit.com</a>
                </div>
              </div>

              <div className="ci-block">
                <div className="ci-label">Location</div>
                <div className="ci-value">Accra, Ghana</div>
                <div className="ci-coords">5.6037° N, 0.1870° W</div>
              </div>

              <div className="sla-card">
                <div className="sla-head">
                  <span className="sla-status">
                    <span className="sla-dot" />
                    Inbox open
                  </span>
                  <span className="sla-live">LIVE</span>
                </div>
                <div className="lr-row">
                  <span className="lr-key">Response SLA</span>
                  <span className="lr-val">1 business day</span>
                </div>
                <div className="lr-row">
                  <span className="lr-key">First call</span>
                  <span className="lr-val">Within the week</span>
                </div>
                <div className="lr-row">
                  <span className="lr-key">Calibrate start</span>
                  <span className="lr-val">Within 2 weeks</span>
                </div>
                <div className="lr-row">
                  <span className="lr-key">Time zone</span>
                  <span className="lr-val">GMT +0</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}
