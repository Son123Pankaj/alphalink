import { useState, useEffect } from 'react'
import { Phone, Bot, Globe, MoreHorizontal, X, Check, MessageSquare } from 'lucide-react'

function WhatsAppIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.5c.3 1.7 1.8 3.2 3.5 3.5l1.1-.8a.6.6 0 0 1 .7 0l1.4.9a.6.6 0 0 1 .2.8c-.4.8-1.2 1.2-2.1 1.1-2.8-.3-5.2-2.7-5.5-5.5-.1-.9.3-1.7 1.1-2.1a.6.6 0 0 1 .8.2l.9 1.4a.6.6 0 0 1 0 .7l-.8 1.1" />
    </svg>
  )
}

const CONTACT_CHANNELS = [
  {
    id: 'india-call',
    label: 'Call Us (India Main)',
    value: '+91 85600 00600',
    href: 'tel:+918560000600',
    iconBg: 'bg-sky-600',
    icon: 'phone',
    external: false,
  },
  {
    id: 'india-whatsapp',
    label: 'WhatsApp (India Main)',
    value: '+91 85600 00600',
    href: 'https://wa.me/918560000600',
    iconBg: 'bg-green-600',
    icon: 'whatsapp',
    external: true,
  },
  {
    id: 'ai-bot',
    label: 'Chat with AI Bot',
    value: '+91 92160 24667',
    href: 'https://wa.me/919216024667',
    iconBg: 'bg-indigo-500',
    icon: 'bot',
    external: true,
  },
  {
    id: 'dubai-whatsapp',
    label: 'Dubai Enquiry',
    value: '+971 50 102 0519 (WhatsApp)',
    href: 'https://wa.me/971501020519',
    iconBg: 'bg-teal-700',
    icon: 'whatsapp',
    external: true,
  },
  {
    id: 'us-call',
    label: 'US Enquiry (Direct Call)',
    value: '+1 408 426 2726 · Voice Call Only',
    href: 'tel:+14084262726',
    iconBg: 'bg-blue-600',
    icon: 'globe',
    external: false,
    featured: true,
  },
]

function ChannelIcon({ type }) {
  if (type === 'whatsapp') return <WhatsAppIcon className="h-4 w-4 text-white" />
  if (type === 'bot') return <Bot className="h-4 w-4 text-white" />
  if (type === 'globe') return <Globe className="h-4 w-4 text-white" />
  return <Phone className="h-4 w-4 text-white" />
}

export default function GlobalContactDesk() {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const handleCopyEmail = async () => {
    const realEmail = 'leads@avyukta.in'
    try {
      await navigator.clipboard.writeText(realEmail)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = realEmail
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="fixed right-3 bottom-4 z-40 flex flex-col items-end gap-3 md:top-1/2 md:right-4 md:bottom-auto md:-translate-y-1/2 md:flex-row md:items-center lg:right-5">
      {open && (
        <aside
          id="global-contact-desk"
          aria-label="Global Contact Desk"
          className="max-h-[78vh] w-[calc(100vw-1.5rem)] max-w-[340px] overflow-y-auto rounded-3xl border border-[var(--accent-border)] bg-[var(--card2)] p-4 text-[var(--text)] shadow-2xl sm:p-5 md:max-h-[88vh]"
        >
          <div className="flex items-center justify-between gap-3 pb-3">
            <h2 className="text-base font-bold text-[var(--text)]">Global Contact Desk</h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] transition hover:border-[var(--accent-border)] hover:text-[var(--gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
              aria-label="Close Global Contact Desk"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-2.5">
            {CONTACT_CHANNELS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className={`flex items-center gap-3 rounded-2xl border px-3.5 py-2.5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] ${
                  item.featured
                    ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] hover:border-[var(--gold)]'
                    : 'border-[var(--line)] bg-[var(--bg)] hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)]'
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${item.iconBg}`}
                >
                  <ChannelIcon type={item.icon} />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold text-[var(--text)]">
                    {item.label}
                  </span>
                  <span className="block truncate text-xs text-[var(--muted)]">{item.value}</span>
                </span>
              </a>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-3">
            <div className="min-w-0">
              <p className="text-[10px] font-bold tracking-wider text-[var(--gold)] uppercase">
                Email Sales
              </p>
              <p className="truncate text-sm font-bold text-[var(--text)]">leads[at]avyukta.in</p>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--card2)] px-3.5 py-1.5 text-xs font-semibold text-[var(--gold)] transition hover:bg-[var(--accent-soft)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Copied
                </>
              ) : (
                'Copy Email'
              )}
            </button>
          </div>
        </aside>
      )}

      {/* Mobile compact FAB so content on 375px screens is never covered */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="global-contact-desk"
        aria-label={open ? 'Close Global Contact Desk' : 'Open Global Contact Desk'}
        className="theme-btn-primary inline-flex h-12 items-center gap-2 rounded-full px-4 text-xs font-semibold shadow-xl transition md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2"
      >
        {open ? <X className="h-4 w-4" /> : <MessageSquare className="h-4 w-4" />}
        <span>{open ? 'Close' : 'Contact Desk'}</span>
      </button>

      {/* Tablet/Desktop vertically centered floating channel dock */}
      <div
        aria-label="Quick contact channels"
        className="hidden flex-col items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--card2)]/95 p-1.5 shadow-xl backdrop-blur-xs md:flex"
      >
        {CONTACT_CHANNELS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            title={`${item.label}: ${item.value}`}
            aria-label={`${item.label}: ${item.value}`}
            className={`flex h-10 w-10 items-center justify-center rounded-full ${item.iconBg} shadow-xs transition hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2`}
          >
            <ChannelIcon type={item.icon} />
          </a>
        ))}

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="global-contact-desk"
          aria-label={open ? 'Hide Global Contact Desk' : 'Open Global Contact Desk'}
          title="Global Contact Desk"
          className={`flex h-10 w-10 items-center justify-center rounded-full border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 ${
            open
              ? 'theme-btn-primary border-transparent'
              : 'border-[var(--accent-border)] bg-[var(--bg)] text-[var(--text)] hover:bg-[var(--accent-soft)]'
          }`}
        >
          {open ? <X className="h-4 w-4" /> : <MoreHorizontal className="h-4 w-4" />}
        </button>
      </div>
    </div>
  )
}
