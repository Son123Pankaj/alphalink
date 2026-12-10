import { Building2, CloudLightning, Siren, WifiOff } from 'lucide-react'
import { USE_CASES } from '../data/siteContent'
import ScreenshotFrame from './ScreenshotFrame'

const ICON_MAP = {
  Building2,
  CloudLightning,
  Siren,
  WifiOff,
}

export default function UseCasesBenefits({ onZoom }) {
  return (
    <section
      id="use-cases"
      className="section-anchor border-y border-[var(--line)] bg-[var(--bg2)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-wider text-[var(--gold)] uppercase">
            Use Cases &amp; Benefits
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            Built for Public Safety Teams &amp; Multi-Agency Coordination
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Designed to support daily municipal emergency calls, coordinated multi-department
            dispatch, and regional disaster communications.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {USE_CASES.map((item) => {
            const Icon = ICON_MAP[item.icon] || Building2
            return (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-4 shadow-xs transition hover:border-[var(--accent-border)]"
              >
                <div>
                  <ScreenshotFrame
                    src={item.image}
                    alt={item.imageAlt}
                    title={item.title}
                    caption={item.description}
                    frame={item.frame}
                    onZoom={onZoom}
                  />

                  <div className="mt-4 flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--gold)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="text-sm font-semibold leading-snug text-[var(--text)]">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 border-t border-[var(--line)] pt-3">
                  <span className="inline-flex items-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--gold)]">
                    {item.benefit}
                  </span>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
