import { useState, useEffect, useRef } from 'react'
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
    label: 'Call Us (India)',
    value: '+91 85600 00600',
    href: 'tel:+918560000600',
    iconBg: 'bg-[#e96516]',
    icon: 'phone',
    external: false,
  },
  {
    id: 'india-whatsapp',
    label: 'WhatsApp (India)',
    value: '+91 85600 00600',
    href: 'https://wa.me/918560000600',
    iconBg: 'bg-green-600',
    icon: 'whatsapp',
    external: true,
  },
  {
    id: 'ai-bot',
    label: 'Chat with AI Assistant',
    value: '+91 92160 24667',
    href: 'https://wa.me/919216024667',
    iconBg: 'bg-[#5f3a15]',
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
    label: 'US Enquiry',
    value: '+1 408 426 2726 (voice only)',
    href: 'tel:+14084262726',
    iconBg: 'bg-[#c95508]',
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
  const triggerRef = useRef(null)
  const panelCloseRef = useRef(null)

  const closePanel = () => {
    setOpen(false)
    triggerRef.current?.focus({ preventScroll: true })
  }

  const togglePanel = (event) => {
    triggerRef.current = event.currentTarget
    setOpen((previous) => !previous)
  }

  useEffect(() => {
    if (!open) return
    panelCloseRef.current?.focus({ preventScroll: true })
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closePanel()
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
    <div className="sticky bottom-4 z-30 mr-3 ml-auto flex w-fit flex-col items-end gap-3 min-[1366px]:fixed min-[1366px]:top-1/2 min-[1366px]:right-3 min-[1366px]:bottom-auto min-[1366px]:mr-0 min-[1366px]:-translate-y-1/2 min-[1366px]:flex-row min-[1366px]:items-center">
      {open && (
        <aside
          id="global-contact-desk"
          aria-label="Contact options"
          className="absolute right-0 bottom-full mb-3 max-h-[calc(100dvh-9rem)] w-[calc(100vw-1.5rem)] max-w-[340px] overflow-y-auto rounded-xl border border-[var(--line)] bg-[var(--card2)] p-4 text-[var(--text)] shadow-2xl sm:p-5 min-[1366px]:static min-[1366px]:mb-0 min-[1366px]:max-h-[88vh]"
        >
          <div className="flex items-center justify-between gap-3 pb-3">
            <h2 className="text-base font-bold text-[var(--text)]">Contact Us</h2>
            <button
              type="button"
              ref={panelCloseRef}
              onClick={closePanel}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] transition hover:border-[var(--accent-border)] hover:text-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              aria-label="Close contact options"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-2.5">
            <a
              href="#demo"
              onClick={() => setOpen(false)}
              className="theme-btn-primary block rounded-lg px-4 py-2.5 text-center text-sm font-semibold"
            >
              Request a Demo
            </a>
            {CONTACT_CHANNELS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className={`flex items-center gap-3 rounded-lg border px-3.5 py-2.5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  item.featured
                    ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] hover:border-[var(--accent)]'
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

          <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3.5 py-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[var(--accent)]">
                Email Sales
              </p>
              <a href="mailto:leads@avyukta.in" className="block truncate text-sm font-bold text-[var(--text)] hover:underline">leads@avyukta.in</a>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--card2)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent)] transition hover:bg-[var(--accent-soft)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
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

      {/* Compact button for phones, tablets and small laptops */}
      <button
        type="button"
        onClick={togglePanel}
        aria-expanded={open}
        aria-controls="global-contact-desk"
        aria-label={open ? 'Close contact options' : 'Contact Us: open contact options'}
        className="theme-btn-primary inline-flex h-12 items-center gap-2 rounded-full px-4 text-sm font-semibold shadow-lg transition min-[1366px]:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
      >
        {open ? <X className="h-4 w-4" /> : <MessageSquare className="h-4 w-4" />}
        <span>{open ? 'Close' : 'Contact Us'}</span>
      </button>

      {/* Wide screens: vertically centered channel dock */}
      <div
        aria-label="Quick contact channels"
        className="hidden flex-col items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card2)] p-1.5 shadow-lg min-[1366px]:flex"
      >
        {CONTACT_CHANNELS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            title={`${item.label}: ${item.value}`}
            aria-label={`${item.label}: ${item.value}`}
            className={`flex h-10 w-10 items-center justify-center rounded-full ${item.iconBg} shadow-xs transition hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2`}
          >
            <ChannelIcon type={item.icon} />
          </a>
        ))}

        <button
          type="button"
          onClick={togglePanel}
          aria-expanded={open}
          aria-controls="global-contact-desk"
          aria-label={open ? 'Hide contact options' : 'Contact Us: open contact options'}
          title="Contact options"
          className={`flex h-10 w-10 items-center justify-center rounded-full border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 ${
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
