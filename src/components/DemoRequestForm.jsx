import { useState } from 'react'
import { CheckCircle2, CircleAlert } from 'lucide-react'
import { demoFields, validateDemoRequest } from '../data/demoRequest'

// On the live site this is a PHP file (public/api/demo.php). During `npm run dev`
// and `npm run preview`, vite.config.js answers the same address.
const DEMO_ENDPOINT = `${import.meta.env.BASE_URL}api/demo.php`

const inputClass = 'mt-1.5 block w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-[var(--text)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]'
const linkClass = 'font-semibold text-[var(--accent)] underline underline-offset-2'

export default function DemoRequestForm() {
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  async function submit(event) {
    event.preventDefault()
    if (sending) return
    const form = event.currentTarget
    const showFieldError = (name, message) => {
      const field = form.elements.namedItem(name)
      field.setCustomValidity(message)
      field.reportValidity()
    }

    const result = validateDemoRequest(Object.fromEntries(new FormData(form)))
    if (result.error) {
      setError('')
      showFieldError(result.field, result.error)
      return
    }
    setSending(true)
    setError('')
    try {
      const response = await fetch(DEMO_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...result.details, website: form.elements.namedItem('website').value }),
      })
      const data = await response.json().catch(() => ({}))
      if (response.ok && data.sent === true) {
        form.reset()
        setSent(true)
      } else if (data.field && form.elements.namedItem(data.field)) {
        showFieldError(data.field, data.error)
      } else {
        setError(data.error || 'We could not send your request just now. Your details are still in the form.')
      }
    } catch {
      setError('We could not send your request. Check your internet connection and try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="demo" tabIndex={-1} aria-labelledby="demo-heading" className="section-anchor mb-6 rounded-3xl border border-[var(--line)] bg-[var(--card2)] p-5 sm:p-8">
      <h2 id="demo-heading" className="text-2xl font-bold">Request a Demo</h2>

      {sent ? (
        <div role="status" className="mt-5 flex flex-col items-start gap-4 rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-5 sm:flex-row sm:items-center">
          <CheckCircle2 className="h-9 w-9 shrink-0 text-[var(--green)]" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <p className="text-lg font-semibold">Thank you. Your demo request has been sent.</p>
            <p className="mt-1 text-sm text-[var(--muted)]">Our team will contact you using the email address or phone number you gave.</p>
          </div>
          <button type="button" onClick={() => setSent(false)} className="shrink-0 rounded-lg border border-[var(--line)] bg-[var(--card2)] px-4 py-2 text-sm font-semibold transition hover:border-[var(--accent)] hover:text-[var(--accent)]">
            Send another request
          </button>
        </div>
      ) : (
        <>
          <p className="mt-2 text-sm text-[var(--muted)]">Fill in your details and we will email them to the Avyukta team. All fields are required.</p>
          <form className="mt-5 grid gap-4 sm:grid-cols-2" onSubmit={submit} onInput={(event) => {
            event.target.setCustomValidity('')
            setError('')
          }}>
            {demoFields.map(({ name, label, maxLength, autoComplete, type }) => (
              <label key={name} className={name === 'message' ? 'sm:col-span-2' : undefined}>
                <span className="text-sm font-semibold">{label}</span>
                {name === 'message' ? (
                  <textarea name={name} required maxLength={maxLength} rows={3} readOnly={sending} className={inputClass} />
                ) : (
                  <input name={name} type={type || 'text'} required maxLength={maxLength} autoComplete={autoComplete} readOnly={sending} className={inputClass} />
                )}
              </label>
            ))}
            {/* Left empty by people; filled in by spam bots, whose requests are then dropped. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Website
                <input name="website" type="text" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            {error && (
              <div role="alert" className="flex items-start gap-3 rounded-lg border border-[var(--danger)] p-3 text-sm sm:col-span-2">
                <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-[var(--danger)]" aria-hidden="true" />
                <p>
                  {error} You can also call{' '}
                  <a href="tel:+918560000600" className={linkClass}>+91 85600 00600</a>,{' '}
                  <a href="https://wa.me/918560000600" target="_blank" rel="noopener noreferrer" className={linkClass}>WhatsApp us</a>{' '}
                  or email <a href="mailto:leads@avyukta.in" className={linkClass}>leads@avyukta.in</a>.
                </p>
              </div>
            )}
            <div className="sm:col-span-2">
              <button type="submit" disabled={sending} className="theme-btn-primary rounded-lg px-5 py-2.5 text-sm font-semibold disabled:opacity-70">
                {sending ? 'Sending…' : 'Send demo request'}
              </button>
            </div>
          </form>
        </>
      )}
    </section>
  )
}
