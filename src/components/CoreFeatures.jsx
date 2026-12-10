import {
  MapPin,
  Sparkles,
  PhoneIncoming,
  Radio,
  PhoneCall,
  Camera,
  PieChart,
  FileSpreadsheet,
} from 'lucide-react'
import { CORE_FEATURES } from '../data/siteContent'
import ScreenshotFrame from './ScreenshotFrame'

const ICON_MAP = {
  MapPin,
  Sparkles,
  PhoneIncoming,
  Radio,
  PhoneCall,
  Camera,
  PieChart,
  FileSpreadsheet,
}

export default function CoreFeatures({ onZoom }) {
  return (
    <section
      id="features"
      className="section-anchor border-y border-[var(--line)] bg-[var(--bg2)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-wider text-[var(--gold)] uppercase">
            Core Capabilities
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            Purpose-Built Modules for Modern Emergency Operations
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Every module is designed around real emergency intake, triage, dispatch, and reporting
            workflows. Click any screenshot to inspect it in detail.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_FEATURES.map((feature) => {
            const Icon = ICON_MAP[feature.icon] || MapPin
            return (
              <article
                key={feature.id}
                className="flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-4 shadow-xs transition hover:border-[var(--accent-border)]"
              >
                <ScreenshotFrame
                  src={feature.image}
                  alt={feature.imageAlt}
                  title={feature.title}
                  caption={feature.description}
                  frame={feature.aspectType}
                  onZoom={onZoom}
                />

                <div className="mt-4 flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--gold)]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-sm font-semibold leading-snug text-[var(--text)]">
                    {feature.title}
                  </h3>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                  {feature.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
