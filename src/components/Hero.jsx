import { useState } from 'react'
import { ArrowRight, CheckCircle2, Maximize2, MonitorPlay, Activity } from 'lucide-react'
import { HERO_ASSETS, HERO_KPI_BADGES } from '../data/siteContent'
import LiveFeedCommandWall from './LiveFeedCommandWall'

const HIGHLIGHTS = [
  'Live CAD & GPS Dispatch Map',
  'Android & iOS Citizen / Responder Apps',
  'Outdoor Vision AI, ANPR & E-Challan',
  'WebRTC VoIP + GSM Fallback',
]

export default function Hero({ onZoom }) {
  const [heroView, setHeroView] = useState('livefeed')

  return (
    <section
      id="top"
      className="theme-grid-bg relative overflow-hidden border-b border-[var(--line)] bg-[var(--bg)] text-[var(--text)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold tracking-wide text-[var(--gold)] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--green)]" />
              Unified AI Vision · E-Challan · 911 CAD
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
              Avyukta 911 Command Center: Smart City AI &amp; Rapid Emergency Dispatch
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[var(--muted)] sm:text-[17px]">
              Unify IP/RTSP Vision AI, Vahan-linked E-Challan automation, citizen SOS apps for
              Android &amp; iOS, and live GPS dispatch on one coordinated platform.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#demo"
                className="theme-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2"
              >
                Request a Demo
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#overview"
                className="inline-flex items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--card2)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent-border)] hover:text-[var(--gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
              >
                Explore Platform
              </a>
            </div>

            <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-xs font-medium text-[var(--muted)] sm:text-[13px]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--green)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {HERO_KPI_BADGES.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl border border-[var(--line)] bg-[var(--card2)] px-3 py-2.5 text-center"
                >
                  <p className="text-sm font-extrabold text-[var(--gold)] sm:text-base">
                    {kpi.value}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-[var(--muted)]">{kpi.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            {/* Switch between LiveFeed Command Wall animation and authentic 911 CAD screenshots */}
            <div className="mb-3 inline-flex flex-wrap gap-1 rounded-xl border border-[var(--accent-border)] bg-[var(--card2)] p-1">
              <button
                type="button"
                onClick={() => setHeroView('livefeed')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  heroView === 'livefeed'
                    ? 'theme-btn-primary'
                    : 'text-[var(--muted)] hover:text-[var(--gold)]'
                }`}
              >
                <Activity className="h-3.5 w-3.5" />
                <span>LiveFeed™ Command Wall</span>
              </button>
              <button
                type="button"
                onClick={() => setHeroView('cad')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  heroView === 'cad'
                    ? 'theme-btn-primary'
                    : 'text-[var(--muted)] hover:text-[var(--gold)]'
                }`}
              >
                <MonitorPlay className="h-3.5 w-3.5" />
                <span>Live 911 CAD &amp; Mobile</span>
              </button>
            </div>

            {heroView === 'cad' ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() =>
                    onZoom?.({
                      src: HERO_ASSETS.cad.src,
                      alt: HERO_ASSETS.cad.alt,
                      title: 'Live CAD & GPS Dispatch Console',
                      caption: HERO_ASSETS.cad.caption,
                    })
                  }
                  className="group relative block w-full overflow-hidden rounded-2xl border border-[var(--accent-border)] bg-[var(--card2)] shadow-(--shadow) transition hover:border-[var(--gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
                  aria-label="Preview Live CAD Dispatch Console screenshot"
                >
                  <div className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--bg2)] px-3.5 py-2">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--line)]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--line)]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--line)]" />
                    </div>
                    <span className="text-[11px] font-medium text-[var(--muted)]">
                      911 Command Center — Live CAD Console
                    </span>
                    <Maximize2 className="h-3.5 w-3.5 text-[var(--muted)] transition group-hover:text-[var(--gold)]" />
                  </div>
                  <img
                    src={HERO_ASSETS.cad.src}
                    alt={HERO_ASSETS.cad.alt}
                    className="block w-full bg-[#0b0d14] object-contain"
                  />
                </button>

                <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-[var(--accent-border)] bg-[var(--card2)] p-3 shadow-lg lg:absolute lg:-right-3 lg:-bottom-5 lg:mt-0 lg:w-52 lg:flex-col lg:items-stretch lg:p-2 lg:shadow-2xl">
                  <button
                    type="button"
                    onClick={() =>
                      onZoom?.({
                        src: HERO_ASSETS.mobile.src,
                        alt: HERO_ASSETS.mobile.alt,
                        title: 'Citizen Emergency Mobile App',
                        caption: HERO_ASSETS.mobile.caption,
                      })
                    }
                    className="group flex w-full items-center gap-3 rounded-lg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] lg:flex-col lg:gap-1.5"
                  >
                    <img
                      src={HERO_ASSETS.mobile.src}
                      alt={HERO_ASSETS.mobile.alt}
                      className="h-24 w-auto shrink-0 rounded-lg border border-[var(--line)] bg-[#0b0d14] object-contain lg:h-40 lg:w-full"
                    />
                    <div className="lg:px-1 lg:pb-0.5">
                      <p className="text-xs font-semibold text-[var(--text)]">
                        Citizen SOS App (Android &amp; iOS)
                      </p>
                      <p className="text-[11px] text-[var(--muted)]">
                        One-tap 911 &amp; category reporting
                      </p>
                    </div>
                  </button>
                </div>
              </div>
            ) : (
              <LiveFeedCommandWall />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
