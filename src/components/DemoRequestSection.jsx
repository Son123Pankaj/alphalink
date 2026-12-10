import { useState } from 'react'
import { CheckCircle2, Send } from 'lucide-react'

const INITIAL_FORM = {
  name: '',
  email: '',
  organization: '',
  message: '',
}

function validateForm(values) {
  const errors = {}
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.'
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!values.email.trim()) {
    errors.email = 'Please enter your business email address.'
  } else if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.organization.trim() || values.organization.trim().length < 2) {
    errors.organization = 'Please enter your agency or organization name.'
  }
  if (values.message.trim().length > 1000) {
    errors.message = 'Message must be under 1,000 characters.'
  }
  return errors
}

export default function DemoRequestSection() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submittedPayload, setSubmittedPayload] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  // Prepared for future API integration (e.g., POST to a configured backend endpoint).
  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validateForm(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setErrors({})
    setSubmittedPayload({
      name: formData.name.trim(),
      email: formData.email.trim(),
      organization: formData.organization.trim(),
      message: formData.message.trim(),
    })
    setFormData(INITIAL_FORM)
  }

  return (
    <section id="demo" className="section-anchor bg-[var(--bg2)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 rounded-3xl border border-[var(--line)] bg-[var(--card2)] p-6 shadow-(--shadow) sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-wider text-[var(--gold)] uppercase">
              Request a Walkthrough
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
              See 911 Command Center in Action
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Schedule a guided product walkthrough covering the Citizen SOS app, Operator Live CAD
              console, Response Partner terminal, and Super Admin audit tools.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-[var(--text)]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--green)]" />
                <span>Live CAD GPS mapping &amp; voice ticket logging demo</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--green)]" />
                <span>Citizen WebRTC/GSM SOS &amp; partner dispatch flow</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--green)]" />
                <span>Operational analytics, exports, and audit trail review</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-6 lg:col-span-7">
            {submittedPayload ? (
              <div className="py-6 text-center" role="status" aria-live="polite">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--green)]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[var(--text)]">
                  Demo Request Details Validated
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-[var(--muted)]">
                  Thank you, <span className="font-semibold text-[var(--text)]">{submittedPayload.name}</span>. Your
                  inquiry for{' '}
                  <span className="font-semibold text-[var(--text)]">{submittedPayload.organization}</span>{' '}
                  has been recorded in this preview form (backend API endpoint not yet connected).
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedPayload(null)}
                  className="mt-6 inline-flex items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--card2)] px-4 py-2 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent-border)] hover:text-[var(--gold)]"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="demo-name"
                      className="block text-xs font-semibold text-[var(--text)]"
                    >
                      Name <span className="text-[var(--gold)]">*</span>
                    </label>
                    <input
                      id="demo-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Full name"
                      aria-invalid={Boolean(errors.name)}
                      className={`mt-1.5 block w-full rounded-xl border bg-[var(--card2)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:outline-none focus:ring-2 ${
                        errors.name
                          ? 'border-red-500 focus:ring-red-500/30'
                          : 'border-[var(--line)] focus:border-[var(--gold)] focus:ring-[var(--accent-soft)]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-red-500">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="demo-email"
                      className="block text-xs font-semibold text-[var(--text)]"
                    >
                      Business Email <span className="text-[var(--gold)]">*</span>
                    </label>
                    <input
                      id="demo-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@organization.gov"
                      aria-invalid={Boolean(errors.email)}
                      className={`mt-1.5 block w-full rounded-xl border bg-[var(--card2)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:outline-none focus:ring-2 ${
                        errors.email
                          ? 'border-red-500 focus:ring-red-500/30'
                          : 'border-[var(--line)] focus:border-[var(--gold)] focus:ring-[var(--accent-soft)]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-red-500">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="demo-organization"
                    className="block text-xs font-semibold text-[var(--text)]"
                  >
                    Organization <span className="text-[var(--gold)]">*</span>
                  </label>
                  <input
                    id="demo-organization"
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    placeholder="City emergency center, agency, or hospital"
                    aria-invalid={Boolean(errors.organization)}
                    className={`mt-1.5 block w-full rounded-xl border bg-[var(--card2)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:outline-none focus:ring-2 ${
                      errors.organization
                        ? 'border-red-500 focus:ring-red-500/30'
                        : 'border-[var(--line)] focus:border-[var(--gold)] focus:ring-[var(--accent-soft)]'
                    }`}
                  />
                  {errors.organization && (
                    <p className="mt-1 text-xs font-medium text-red-500">{errors.organization}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="demo-message"
                    className="block text-xs font-semibold text-[var(--text)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="demo-message"
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share your dispatch workflow goals or agencies you coordinate..."
                    aria-invalid={Boolean(errors.message)}
                    className={`mt-1.5 block w-full rounded-xl border bg-[var(--card2)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:outline-none focus:ring-2 ${
                      errors.message
                        ? 'border-red-500 focus:ring-red-500/30'
                        : 'border-[var(--line)] focus:border-[var(--gold)] focus:ring-[var(--accent-soft)]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-red-500">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="theme-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  Request a Demo
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
