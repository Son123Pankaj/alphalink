import {
  ArrowRight,
  ArrowUp,
  ExternalLink,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from 'lucide-react'
import avyuktaLogoDark from '../assets/avyukta-logo-dark.png'
import avyuktaLogoLight from '../assets/avyukta-logo-light.png'
import DemoRequestForm from './DemoRequestForm'

const AVYUKTA_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Between+Mahadev+Mandir+and+Kirana,+Bharat+Mata+Circle,+Avyukta+Intellicall+A-26,+Laxminarayan+Vihar,+Vande+Mataram+Marg,+near+Kotecha+Building,+Jaipur,+Rajasthan+302020'

const PRODUCT_LINKS = [
  { label: '911 Emergency Command Center', href: '#overview' },
  { label: 'Emergency Dispatch Management', href: '#feature-dispatch' },
  { label: 'Incident Management', href: '#feature-incidents' },
  { label: 'Command Center Dashboard', href: '#feature-dashboard' },
  { label: 'Location-Based Emergency Response', href: '#how-it-works' },
  { label: 'AI Camera Monitoring', href: '#solution-cameras' },
  { label: 'Smart Traffic & E-Challan', href: '#solution-traffic' },
  { label: 'Workplace & Factory HRMS', href: '#solution-workplace' },
]

const REFERENCE_LINKS = [
  { label: 'About the Platform', href: '#overview' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Product Tour', href: '#showcase' },
  { label: 'Video Demos', href: '#demos' },
  { label: 'Security', href: '#security' },
  { label: 'App Permissions', href: '#app-onboarding' },
  { label: 'Smart City Solutions', href: '#ai-vision' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Request a Demo', href: '#demo' },
]

// Profiles linked from the company's own website, avyukta.in
const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/avyukta-intellicall1/', icon: Linkedin },
  { label: 'Facebook', href: 'https://www.facebook.com/dialerindia', icon: Facebook },
  { label: 'Instagram', href: 'https://www.instagram.com/dialer_call_center/', icon: Instagram },
  { label: 'X (Twitter)', href: 'https://twitter.com/avyukta_ecall', icon: Twitter },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/channel/UCAsFNU9xLxzQYixHDnronAw/videos',
    icon: Youtube,
  },
]

const FOCUS = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]'
const LINK_CLASS = `rounded text-[var(--muted)] transition-colors hover:text-[var(--accent)] ${FOCUS}`

/** Large rounded panel with a short light-blue line on its top edge. */
function Panel({ children }) {
  return (
    <div className="relative rounded-3xl border border-[var(--line)] bg-[var(--card2)] px-5 py-9 sm:px-8 sm:py-10">
      <span
        aria-hidden="true"
        className="absolute -top-px left-8 h-[3px] w-20 rounded-full bg-[var(--brand)] sm:left-10"
      />
      <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">{children}</div>
    </div>
  )
}

function ColumnTitle({ children }) {
  return <h2 className="text-lg font-semibold text-[var(--text)]">{children}</h2>
}

function LinkColumn({ title, links, split = false }) {
  return (
    <nav aria-label={title}>
      <ColumnTitle>{title}</ColumnTitle>
      <ul className={`mt-4 space-y-1 ${split ? 'columns-2 gap-4 sm:columns-1' : ''}`}>
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} className={`${LINK_CLASS} inline-block py-1 text-sm`}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function Footer({ theme }) {
  return (
    <footer
      className="relative overflow-hidden border-t border-[var(--line)] bg-[var(--bg2)] text-[var(--text)]"
    >
      {/* Decorative circles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute -top-24 -left-24 h-72 w-72 rounded-full border border-[var(--accent-border)]" />
        <span className="absolute -top-10 -left-10 h-44 w-44 rounded-full border border-[var(--accent-border)]" />
        <span className="absolute -right-20 -bottom-28 h-80 w-80 rounded-full bg-[#f47721]/10" />
        <span className="absolute right-40 bottom-8 h-16 w-16 rounded-full border border-[var(--accent-border)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-24 sm:px-6 sm:pt-16 min-[1366px]:pb-8 lg:px-8">
        <DemoRequestForm />
        <div className="grid gap-6 xl:grid-cols-2">
          <Panel>
            <div>
              <img
                src={theme === 'dark' ? avyuktaLogoDark : avyuktaLogoLight}
                alt="Avyukta Intellicall"
                loading="lazy"
                className="h-10 w-auto"
              />
              <h2 className="mt-5 text-lg font-semibold text-[var(--text)]">911 Command Center</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                An emergency management platform for cities and public safety teams. It brings 911
                calls, app reports and response teams into one place.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                Operators review each incident, assign the right team and follow the response until
                the incident is closed.
              </p>
            </div>
            <LinkColumn title="Products" links={PRODUCT_LINKS} />
          </Panel>

          <Panel>
            <LinkColumn title="References" links={REFERENCE_LINKS} split />

            <div>
              <ColumnTitle>Contact Us</ColumnTitle>
              <ul className="mt-5 space-y-4 text-sm">
                <li>
                  <a href="tel:+918560000600" className={`${LINK_CLASS} inline-flex items-center gap-3`}>
                    <Phone className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    +91 85600 00600
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:leads@avyukta.in"
                    className={`${LINK_CLASS} inline-flex items-center gap-3`}
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    leads@avyukta.in
                  </a>
                </li>
                <li className="flex items-start gap-3 text-[var(--muted)]">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <div className="min-w-0">
                    <address className="leading-relaxed">
                      Avyukta Intellicall, A-26, Laxminarayan Vihar, Vande Mataram Marg, near Kotecha
                      Building, between Mahadev Mandir and Kirana, Bharat Mata Circle, Jaipur,
                      Rajasthan 302020
                    </address>
                    <a
                      href={AVYUKTA_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-2 inline-flex items-center gap-1.5 rounded font-semibold text-[var(--accent)] hover:underline ${FOCUS}`}
                    >
                      View on Google Maps
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              </ul>

              <ul aria-label="Social media" className="mt-6 flex flex-wrap gap-2">
                {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Avyukta on ${label}`}
                      className={`flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] ${FOCUS}`}
                    >
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>

              <a
                href="https://wa.me/918560000600"
                target="_blank"
                rel="noopener noreferrer"
                className={`theme-btn-primary mt-6 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition ${FOCUS}`}
              >
                WhatsApp Sales
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Panel>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-[var(--muted)]" suppressHydrationWarning>
            &copy; {new Date().getFullYear()} Avyukta 911 Command Center. All rights reserved.
          </p>
          <a
            href="#top"
            className={`${LINK_CLASS} inline-flex items-center gap-1.5 text-sm font-semibold`}
          >
            Back to top
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
