import { HelpCircle, Monitor, Users } from 'lucide-react'
import { OVERVIEW_ASSET, OVERVIEW_POINTS } from '../data/siteContent'
import ScreenshotFrame from './ScreenshotFrame'
import SectionHeading from './SectionHeading'

const ICON_MAP = { HelpCircle, Monitor, Users }

export default function PlatformOverview({ onZoom }) {
  return (
    <section id="overview" className="section-anchor bg-[var(--bg)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Overview" title="One emergency management platform for your whole team">
              Avyukta 911 Command Center is emergency dispatch and incident management software.
              Operators use it to receive emergency reports, review the details, coordinate response
              teams and monitor progress in one central system.
            </SectionHeading>

            <div className="mt-8 space-y-6">
              {OVERVIEW_POINTS.map((point) => {
                const Icon = ICON_MAP[point.icon]
                return (
                  <div key={point.title} className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-[var(--text)]">{point.title}</h3>
                      <p className="mt-1 text-base leading-relaxed text-[var(--muted)]">
                        {point.text}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <figure className="lg:col-span-6">
            <ScreenshotFrame
              src={OVERVIEW_ASSET.src}
              alt={OVERVIEW_ASSET.alt}
              title={OVERVIEW_ASSET.title}
              caption={OVERVIEW_ASSET.caption}
              frame="landscape"
              tall
              onZoom={onZoom}
            />
            <figcaption className="mt-3 text-sm text-[var(--muted)]">
              {OVERVIEW_ASSET.caption}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
