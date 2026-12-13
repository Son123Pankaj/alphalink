import { useState } from 'react'
import { ArrowRight, Cctv, CheckCircle2, MonitorPlay } from 'lucide-react'
import CommandCenterWall from './CommandCenterWall'
import LiveFeedCommandWall from './LiveFeedCommandWall'

const HIGHLIGHTS = [
  'Receive 911 calls and app reports',
  'See incidents on a live map',
  'Assign the right response team',
  'Follow progress until it is resolved',
]

// Product facts only. Performance figures need a confirmed source before they go here.
const FACTS = [
  { value: '911 + SOS', label: 'Calls and app reports' },
  { value: 'Live Map', label: 'Incident locations' },
  { value: 'Android & iOS', label: 'Mobile apps' },
  { value: 'Human Check', label: 'Operator reviews AI alerts' },
]

const VIEWS = [
  { id: 'livefeed', label: 'Camera Monitoring', icon: Cctv },
  { id: 'cad', label: 'Command Center', icon: MonitorPlay },
]

export default function Hero({ onZoom }) {
  const [heroView, setHeroView] = useState(VIEWS[0].id)

  return (
    <section
      id="top"
      className="relative border-b border-[var(--line)] bg-[var(--bg)] text-[var(--text)]"
    >
      {/* The extra right padding from 1366px keeps clear of the contact dock */}
      <div className="mx-auto max-w-[1660px] px-4 py-8 sm:max-[1365px]:px-6 min-[1366px]:pr-[84px] min-[1366px]:pl-8 min-[1800px]:px-[70px]">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:gap-12">
          {/* From lg the text fills the same height as the panel beside it */}
          <div className="flex min-w-0 flex-col lg:justify-between lg:self-stretch">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1 text-sm font-semibold text-[var(--accent)]">
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" />
              Emergency dispatch and incident management
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-[44px] lg:leading-[1.1] min-[85rem]:text-[50px] min-[112.5rem]:text-[60px]">
              Smart 911 Emergency <span className="text-[var(--brand)]">Command Center</span>
            </h1>

            <p className="mt-3 text-lg leading-relaxed text-pretty text-[var(--muted)] min-[112.5rem]:text-[22px]">
              One Connected Platform for Emergency Management, Dispatch Coordination, and Smarter
              Public Safety.
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#demo"
                className="theme-btn-primary inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-base font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
              >
                Request a Demo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--card2)] px-6 py-3 text-base font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                Explore How It Works
              </a>
            </div>

            <ul className="mt-6 grid gap-x-5 gap-y-2.5 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-base leading-snug text-[var(--text)]">
                  <CheckCircle2
                    className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[var(--brand)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 min-[85rem]:grid-cols-4 min-[112.5rem]:gap-3">
              {FACTS.map((fact) => (
                <li
                  key={fact.value}
                  className="rounded-xl border border-[var(--line)] bg-[var(--card2)] px-1 py-3 text-center min-[85rem]:py-4"
                >
                  <span className="block text-base leading-tight font-bold min-[85rem]:max-[112.4rem]:text-[15px] text-[var(--accent)]">{fact.value}</span>
                  <span className="mt-1 block text-sm leading-snug text-[var(--muted)]">{fact.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex min-w-0 flex-col lg:self-stretch">
            <div
              role="group"
              aria-label="Choose a product view"
              className="mb-3 flex w-fit gap-1 rounded-lg border border-[var(--line)] bg-[var(--card2)] p-1"
            >
              {VIEWS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={heroView === id}
                  onClick={() => setHeroView(id)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    heroView === id
                      ? 'theme-btn-primary'
                      : 'text-[var(--muted)] hover:text-[var(--accent)]'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            {heroView === 'cad' ? <CommandCenterWall onZoom={onZoom} /> : <LiveFeedCommandWall />}
          </div>
        </div>
      </div>
    </section>
  )
}
