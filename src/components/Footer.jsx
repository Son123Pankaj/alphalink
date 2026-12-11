import { ChevronRight, ArrowUp, Phone, MapPin, Smartphone, ExternalLink } from 'lucide-react'

const AVYUKTA_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Between+Mahadev+Mandir+and+Kirana,+Bharat+Mata+Circle,+Avyukta+Intellicall+A-26,+Laxminarayan+Vihar,+Vande+Mataram+Marg,+near+Kotecha+Building,+Jaipur,+Rajasthan+302020'

const PLATFORM_LINKS = [
  { label: 'Outdoor AI Vision', href: '#ai-vision' },
  { label: 'E-Challan Flow', href: '#ai-vision' },
  { label: 'Indoor AI HRMS', href: '#ai-vision' },
  { label: 'Live CAD Map', href: '#features' },
  { label: 'AI Call Triage', href: '#features' },
  { label: 'Voice Ticketing', href: '#features' },
  { label: 'Disaster Broadcast', href: '#features' },
  { label: 'WebRTC + GSM', href: '#features' },
  { label: '18-Cat Analytics', href: '#features' },
  { label: 'CAD Exports', href: '#features' },
  { label: 'Partner Terminal', href: '#ecosystem' },
  { label: 'Citizen SOS App', href: '#ecosystem' },
]

const REFERENCE_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'AI Vision Suite', href: '#ai-vision' },
  { label: 'Core Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Software Showcase', href: '#showcase' },
  { label: 'Video Demos', href: '#demos' },
  { label: 'Ecosystem & GIS', href: '#ecosystem' },
  { label: 'Security & Audit', href: '#security' },
  { label: 'App Permissions', href: '#app-onboarding' },
  { label: 'Use Cases', href: '#use-cases' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Request a Demo', href: '#demo' },
]

function FooterChevronLink({ label, href }) {
  return (
    <a
      href={href}
      className="group flex items-center gap-2 rounded-lg py-1 text-xs font-medium text-[var(--muted)] transition hover:translate-x-0.5 hover:text-[var(--gold)] sm:text-[13px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--gold)] transition group-hover:border-[var(--gold)]">
        <ChevronRight className="h-3.5 w-3.5" />
      </span>
      <span className="leading-snug">{label}</span>
    </a>
  )
}

export default function Footer() {
  return (
    <footer className="theme-grid-bg relative border-t border-[var(--line)] bg-[var(--bg)] text-[var(--text)]">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-20 sm:px-6 md:pr-20 md:pb-12 lg:px-8 xl:pr-20 2xl:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left rounded glass card: Brand + Modules */}
          <div className="relative overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6 shadow-(--shadow) backdrop-blur-md sm:p-8">
            <span className="absolute top-0 left-8 h-1 w-10 rounded-b-full bg-[var(--gold)]" />

            <div className="grid gap-7 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <h2 className="text-base font-bold text-[var(--text)]">
                  Avyukta 911 Command Center
                </h2>
                <div className="mt-2 h-0.5 w-8 rounded-full bg-[var(--gold)]" />
                <p className="mt-4 text-xs leading-relaxed text-[var(--muted)] sm:text-[13px]">
                  Unified emergency dispatch and public safety platform connecting{' '}
                  <span className="font-semibold text-[var(--text)]">Android &amp; iOS</span>{' '}
                  citizen &amp; responder apps with live CAD GPS mapping, AI call triage, and
                  multi-agency coordination.
                </p>

                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-[11px] font-semibold text-[var(--gold)]">
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>Available for Android &amp; iOS</span>
                </div>
              </div>

              <div className="sm:col-span-7">
                <h2 className="text-base font-bold text-[var(--text)]">Modules</h2>
                <div className="mt-2 h-0.5 w-8 rounded-full bg-[var(--gold)]" />
                <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2">
                  {PLATFORM_LINKS.map((item) => (
                    <FooterChevronLink key={item.label} label={item.label} href={item.href} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right rounded glass card: References + Contact Us */}
          <div className="relative overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6 shadow-(--shadow) backdrop-blur-md sm:p-8">
            <span className="absolute top-0 left-8 h-1 w-10 rounded-b-full bg-[var(--gold)]" />

            <div className="grid gap-7 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <h2 className="text-base font-bold text-[var(--text)]">References</h2>
                <div className="mt-2 h-0.5 w-8 rounded-full bg-[var(--gold)]" />
                <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 sm:grid-cols-1">
                  {REFERENCE_LINKS.map((item) => (
                    <FooterChevronLink key={item.label} label={item.label} href={item.href} />
                  ))}
                </div>
              </div>

              <div className="sm:col-span-7">
                <h2 className="text-base font-bold text-[var(--text)]">Contact Us</h2>
                <div className="mt-2 h-0.5 w-8 rounded-full bg-[var(--gold)]" />

                <div className="mt-4 space-y-4">
                 
                  <div> 
                    <p className="text-[11px] font-bold tracking-wider text-[var(--gold)] uppercase">
                      Phone
                    </p>
                    <a
                      href="tel:+918560000600"
                      className="mt-1.5 flex items-center gap-2.5 text-sm font-medium text-[var(--text)] transition hover:text-[var(--gold)]"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--gold)]">
                        <Phone className="h-3.5 w-3.5" />
                      </span>
                      <span>+91-8560-000-600</span>
                    </a>
                  </div>

                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-[var(--gold)] uppercase">
                      Location
                    </p>
                    <div className="mt-1.5 flex items-start gap-2.5 text-xs leading-relaxed text-[var(--muted)] sm:text-[13px]">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--gold)]">
                        <MapPin className="h-3.5 w-3.5" />
                      </span>
                      <div className="space-y-2.5">
                        <address className="not-italic">
                          Between Mahadev Mandir and Kirana, Bharat Mata Circle, Avyukta Intellicall
                          A-26, Laxminarayan Vihar, Vande Mataram Marg, near Kotecha Building,
                          Jaipur, Rajasthan 302020
                        </address>
                        <a
                          href={AVYUKTA_MAPS_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--gold)] transition hover:border-[var(--gold)]"
                        >
                          <span>View Live Location</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[var(--line)] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[var(--muted)]" suppressHydrationWarning>
            &copy; {new Date().getFullYear()} 911 Command Center. All rights reserved.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--gold)] transition hover:border-[var(--gold)]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
