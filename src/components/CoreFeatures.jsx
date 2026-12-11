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
import { CORE_FEATURES, DIALER_CAPABILITIES } from '../data/siteContent'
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

        <div className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-5 shadow-xs sm:p-6">
          <p className="text-xs font-bold tracking-wider text-[var(--gold)] uppercase">
            Avyukta Dialer, Helpline &amp; Evidence Vault
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DIALER_CAPABILITIES.map((cap) => (
              <div
                key={cap.title}
                className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4"
              >
                <h3 className="text-sm font-semibold text-[var(--text)]">{cap.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">{cap.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
