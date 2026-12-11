import { Layers, Radio, ShieldCheck } from 'lucide-react'
import { OVERVIEW_ASSET } from '../data/siteContent'
import ScreenshotFrame from './ScreenshotFrame'

const PILLARS = [
  {
    icon: Radio,
    title: 'Direct Citizen & CCTV Intake',
    text: 'Captures verified GPS, encrypted WebRTC audio (with GSM fallback), scene media, and automated AI camera alerts in seconds.',
  },
  {
    icon: Layers,
    title: 'Centralized CAD & Dialer Dispatch',
    text: 'Unifies live map monitoring, Avyukta Dialer screen-pop, 3-way agency conferencing, AI call summaries, and disaster broadcasts.',
  },
  {
    icon: ShieldCheck,
    title: 'Coordinated Field Response & Audit',
    text: 'Routes incidents to verified Police, Fire, Hospital, and Rescue terminals on Android & iOS with SHA-256 audit visibility.',
  },
]

export default function PlatformOverview({ onZoom }) {
  return (
    <section id="overview" className="section-anchor bg-[var(--bg)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-wider text-[var(--gold)] uppercase">
              Platform Overview
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
              From Emergency Call to Verified Resolution in One System
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">
              Traditional dispatch workflows lose critical time when callers cannot share exact
              locations, agencies operate in silos, and offline calls go untracked. 911 Command
              Center replaces fragmented tools with a unified Computer-Aided Dispatch (CAD), mobile
              SOS, and audit platform.
            </p>

            <div className="mt-6 space-y-4">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon
                return (
                  <div key={pillar.title} className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--gold)]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[var(--text)]">{pillar.title}</h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-[var(--muted)]">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-3 shadow-(--shadow)">
              <ScreenshotFrame
                src={OVERVIEW_ASSET.src}
                alt={OVERVIEW_ASSET.alt}
                title="Incident Lifecycle & Resolution Audit Trail"
                caption={OVERVIEW_ASSET.caption}
                frame="landscape"
                onZoom={onZoom}
              />
              <p className="mt-2.5 px-1 text-xs font-medium text-[var(--muted)]">
                {OVERVIEW_ASSET.caption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
