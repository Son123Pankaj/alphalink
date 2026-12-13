import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, ExternalLink, MessageCircle, X } from 'lucide-react'
import { COUNTRIES } from '../data/countries'
import avyuktaLogoLight from '../assets/avyukta-logo-light.png'
import avyuktaLogoDark from '../assets/avyukta-logo-dark.png'
import avyuktaProducts from '../assets/avyukta-products.webp'

// Every request goes to this Avyukta WhatsApp number.
const WHATSAPP_NUMBER = '918560000600'

const INITIAL_FORM = { email: '', country: 'India', phone: '', answer: '' }

const dialCode = (country) => COUNTRIES.find(([name]) => name === country)?.[1] ?? ''
const newSum = () => [1 + Math.floor(Math.random() * 9), 1 + Math.floor(Math.random() * 9)]

function validateForm(values, sum) {
  const errors = {}
  const email = values.email.trim()
  if (!email) errors.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Please enter a valid email address.'

  const digits = values.phone.replace(/\D/g, '')
  const validPhone =
    /^[\d\s()-]+$/.test(values.phone.trim()) &&
    (values.country === 'India' ? digits.length === 10 : digits.length >= 5 && digits.length <= 14)
  if (!digits) errors.phone = 'Please enter your phone number.'
  else if (!validPhone) {
    errors.phone =
      values.country === 'India'
        ? 'Please enter a 10-digit phone number.'
        : 'Please enter a valid phone number.'
  }

  if (!values.answer.trim()) errors.answer = 'Please enter the answer.'
  else if (Number(values.answer) !== sum[0] + sum[1]) errors.answer = 'This answer is not correct.'
  return errors
}

function buildWhatsAppUrl({ email, country, phone }) {
  const lines = [
    '*911 Command Center — New Contact Request*',
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Country: ${country}`,
    'I would like a demo of the 911 Command Center.',
  ]
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
}

const fieldClass = (hasError) =>
  `block w-full min-w-0 rounded-none border-0 border-b-2 bg-transparent px-1 py-2.5 text-base text-[var(--text)] placeholder:text-[var(--muted)] focus:outline-none ${
    hasError ? 'border-[var(--danger)]' : 'border-[var(--line)] focus:border-[var(--brand)]'
  }`

function FieldError({ id, children }) {
  if (!children) return null
  return (
    <p id={id} className="mt-1 text-sm font-medium text-[var(--danger)]">
      {children}
    </p>
  )
}

/**
 * Contact form pop-up. Any link to "#demo" on the page opens it, and so does
 * arriving on the site with #demo in the address.
 */
export default function DemoRequestModal({ theme }) {
  const dialogRef = useRef(null)
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [sum, setSum] = useState([3, 2])
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)

  useEffect(() => {
    const open = () => {
      if (dialogRef.current?.open) return
      setSum(newSum())
      setFormData((prev) => ({ ...prev, answer: '' }))
      dialogRef.current?.showModal()
      document.documentElement.style.overflow = 'hidden'
    }
    const onClick = (e) => {
      if (!e.target.closest?.('a[href="#demo"]')) return
      e.preventDefault()
      open()
    }
    const onHash = () => {
      if (window.location.hash === '#demo') open()
    }
    onHash()
    document.addEventListener('click', onClick)
    window.addEventListener('hashchange', onHash)
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('hashchange', onHash)
    }
  }, [])

  const close = () => dialogRef.current?.close()

  const handleClose = () => {
    document.documentElement.style.overflow = ''
    if (window.location.hash === '#demo') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validateForm(formData, sum)
    setErrors(validationErrors)
    const firstError = Object.keys(validationErrors)[0]
    if (firstError) {
      document.getElementById(`demo-${firstError}`)?.focus()
      return
    }

    const payload = {
      email: formData.email.trim(),
      country: formData.country,
      phone: `+${dialCode(formData.country)} ${formData.phone.trim()}`,
    }
    const whatsappUrl = buildWhatsAppUrl(payload)
    setSubmitted({ ...payload, whatsappUrl })
    setFormData(INITIAL_FORM)
    setSum(newSum())
    // If the browser blocks the new tab, the confirmation shows a button for it.
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  const describedBy = (name) => (errors[name] ? `demo-${name}-error` : undefined)

  return (
    <dialog
      ref={dialogRef}
      id="demo"
      aria-labelledby="demo-title"
      onClose={handleClose}
      onMouseDown={(e) => {
        if (e.target === dialogRef.current) close()
      }}
      className="mx-auto mt-3 mb-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100vw-1.5rem)] max-w-[1036px] overflow-y-auto rounded-[28px] bg-[var(--card2)] text-[var(--text)] shadow-2xl backdrop:bg-[#171716]/80 backdrop:backdrop-blur-sm sm:mt-[6vh] sm:max-h-[88dvh]"
    >
      <button
        type="button"
        onClick={close}
        aria-label="Close contact form"
        className="absolute top-3 right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card2)] text-[var(--text)] shadow-md transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      >
        <X className="h-5 w-5" strokeWidth={3} aria-hidden="true" />
      </button>

      <div className="px-5 pt-5 pb-7 sm:px-11 sm:pb-10">
        <img
          src={theme === 'dark' ? avyuktaLogoDark : avyuktaLogoLight}
          alt="Avyukta Intellicall"
          className="mx-auto h-10 w-auto sm:h-12"
        />
        <h2 id="demo-title" className="sr-only">
          Contact Us
        </h2>

        <div className="mt-5 grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_270px]">
          {submitted ? (
            <div className="py-2 text-center" role="status" aria-live="polite">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[var(--green)]" aria-hidden="true" />
              <h3 className="mt-3 text-xl font-bold">Your request is ready to send</h3>
              <p className="mx-auto mt-2 max-w-md text-base text-[var(--muted)]">
                Press send in WhatsApp to finish. Your message goes to Avyukta at{' '}
                <span className="font-semibold whitespace-nowrap text-[var(--text)]">+91 85600 00600</span>.
              </p>
              <p className="mt-3 text-sm break-words text-[var(--muted)]">
                {submitted.email} · {submitted.phone} · {submitted.country}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <a
                  href={submitted.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="theme-btn-primary inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Open WhatsApp
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="rounded-lg border border-[var(--line)] px-4 py-2.5 text-sm font-semibold transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Send Another Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="min-w-0">
              <label htmlFor="demo-email" className="sr-only">
                Email Address
              </label>
              <input
                id="demo-email"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={describedBy('email')}
                className={fieldClass(errors.email)}
              />
              <FieldError id="demo-email-error">{errors.email}</FieldError>

              <div className="mt-2 grid grid-cols-[minmax(0,1fr)_5.5rem] gap-x-4 gap-y-2 sm:grid-cols-[minmax(0,1fr)_5.5rem_minmax(0,1.3fr)]">
                <div className="min-w-0">
                  <label htmlFor="demo-country" className="sr-only">
                    Country
                  </label>
                  <select
                    id="demo-country"
                    name="country"
                    autoComplete="country-name"
                    value={formData.country}
                    onChange={handleChange}
                    className={`${fieldClass(false)} h-[49px] cursor-pointer italic`}
                  >
                    {COUNTRIES.map(([name]) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </div>
                <output
                  htmlFor="demo-country"
                  aria-label="Country code"
                  className={`${fieldClass(false)} h-[49px]`}
                >
                  +{dialCode(formData.country)}
                </output>
                <div className="col-span-2 min-w-0 sm:col-span-1">
                  <label htmlFor="demo-phone" className="sr-only">
                    Phone Number
                  </label>
                  <input
                    id="demo-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel-national"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={describedBy('phone')}
                    className={`${fieldClass(errors.phone)} h-[49px]`}
                  />
                  <FieldError id="demo-phone-error">{errors.phone}</FieldError>
                </div>
              </div>

              <div className="mt-2 flex items-start gap-4">
                <label htmlFor="demo-answer" className="shrink-0 py-2.5 pl-1 text-lg whitespace-nowrap">
                  What is {sum[0]} + {sum[1]} :
                </label>
                <div className="w-full max-w-[230px] min-w-0">
                  <input
                    id="demo-answer"
                    name="answer"
                    type="text"
                    inputMode="numeric"
                    maxLength={3}
                    autoComplete="off"
                    value={formData.answer}
                    onChange={handleChange}
                    placeholder="Enter answer"
                    aria-invalid={Boolean(errors.answer)}
                    aria-describedby={describedBy('answer')}
                    className={fieldClass(errors.answer)}
                  />
                  <FieldError id="demo-answer-error">{errors.answer}</FieldError>
                </div>
              </div>

              <div className="mt-7 text-center">
                <button
                  type="submit"
                  className="theme-btn-primary min-w-[120px] rounded-md px-7 py-3 text-base font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--card2)]"
                >
                  Submit
                </button>
                <p className="mt-3 text-sm text-[var(--muted)]">
                  Submit opens WhatsApp with your details. Press send there to finish.
                </p>
              </div>
            </form>
          )}

          <div className="hidden rounded-2xl bg-white p-3 md:block">
            <img
              src={avyuktaProducts}
              alt="Avyukta products: AI caller, dialer, HRMS, ticketing CRM, IP PBX, accounts CRM and sales CRM"
              width="590"
              height="570"
              loading="lazy"
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </dialog>
  )
}
