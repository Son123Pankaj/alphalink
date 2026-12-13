import {
  ArrowRight,
  Cctv,
  Check,
  ClipboardList,
  LayoutDashboard,
  PhoneCall,
  Siren,
  TrafficCone,
} from 'lucide-react'
import { FEATURE_GROUPS } from '../data/siteContent'
import ScreenshotFrame from './ScreenshotFrame'
import SectionHeading from './SectionHeading'

const ICON_MAP = { Cctv, ClipboardList, LayoutDashboard, PhoneCall, Siren, TrafficCone }

export default function CoreFeatures({ onZoom }) {
  return (
    <section id="features" className="section-anchor bg-[var(--bg)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Features" title="Emergency dispatch and incident management features" centered>
          Tools that cover an emergency from start to finish, plus camera and traffic monitoring.
        </SectionHeading>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURE_GROUPS.map((feature) => {
            const Icon = ICON_MAP[feature.icon]
            return (
              <article
                key={feature.title}
                id={feature.id}
                className="section-anchor flex min-w-0 flex-col rounded-xl border border-[var(--line)] bg-[var(--card2)] p-5"
              >
                <ScreenshotFrame
                  src={feature.image}
                  alt={feature.imageAlt}
                  title={feature.title}
                  caption={feature.description}
                  frame={feature.frame}
                  onZoom={onZoom}
                />

                <div className="mt-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg leading-snug font-semibold text-[var(--text)]">
                    {feature.title}
                  </h3>
                </div>

                <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">
                  {feature.description}
                </p>

                <ul className="mt-4 mb-5 space-y-2">
                  {feature.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-[15px] text-[var(--text)]">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto border-t border-[var(--line)] pt-4">
                  <p className="text-[15px] leading-relaxed text-[var(--text)]">
                    <span className="font-semibold">Why it helps: </span>
                    {feature.benefit}
                  </p>
                  {feature.link && (
                    <a
                      href={feature.link.href}
                      className="mt-3 inline-flex items-center gap-1.5 rounded text-[15px] font-semibold text-[var(--accent)] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      {feature.link.label}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
