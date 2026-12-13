import {
  Building2,
  CloudLightning,
  Eye,
  Handshake,
  History,
  ListChecks,
  Monitor,
  Share2,
  Siren,
  WifiOff,
} from 'lucide-react'
import { BENEFITS, USE_CASES } from '../data/siteContent'
import SectionHeading from './SectionHeading'

const ICON_MAP = {
  Building2,
  CloudLightning,
  Eye,
  Handshake,
  History,
  ListChecks,
  Monitor,
  Share2,
  Siren,
  WifiOff,
}

export default function UseCasesBenefits() {
  return (
    <section id="benefits" className="section-anchor border-y border-[var(--line)] bg-[var(--bg2)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Benefits" title="What your organization gains">
          A centralized emergency management system gives every team the same information, so they
          can work together during an emergency.
        </SectionHeading>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((item) => {
            const Icon = ICON_MAP[item.icon]
            return (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-xl border border-[var(--line)] bg-[var(--card2)] p-5 sm:p-6"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg leading-snug font-semibold text-[var(--text)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-base leading-relaxed text-[var(--muted)]">{item.text}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div
          id="use-cases"
          className="section-anchor mt-6 rounded-xl border border-[var(--line)] bg-[var(--card2)] p-6 sm:p-8"
        >
          <h3 className="text-xl font-bold text-[var(--text)]">Where it can be used</h3>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {USE_CASES.map((item) => {
              const Icon = ICON_MAP[item.icon]
              return (
                <div key={item.title}>
                  <Icon className="h-6 w-6 text-[var(--accent)]" aria-hidden="true" />
                  <h4 className="mt-3 text-base font-semibold text-[var(--text)]">{item.title}</h4>
                  <p className="mt-1 text-[15px] leading-relaxed text-[var(--muted)]">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
