import { ArrowLeftRight, Check } from 'lucide-react'
import { ECOSYSTEM_NODES } from '../data/siteContent'
import ScreenshotFrame from './ScreenshotFrame'

export default function EcosystemSection({ onZoom }) {
  return (
    <section id="ecosystem" className="section-anchor bg-[var(--bg)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-wider text-[var(--gold)] uppercase">
            Connected Apps &amp; Ecosystem
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            Four Synchronized Applications Working as One Network
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Every alert, call, unit assignment, and status update flows across citizen devices,
            operator dispatch desks, response partner terminals, and administrative oversight.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-2 rounded-2xl border border-[var(--accent-border)] bg-[var(--card2)] px-4 py-3 text-center text-xs font-semibold text-[var(--text)] shadow-xs sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-3 sm:text-sm">
          <span>Citizen Mobile App</span>
          <ArrowLeftRight className="mx-auto h-4 w-4 rotate-90 text-[var(--gold)] sm:mx-0 sm:rotate-0" />
          <span>Operator Live CAD</span>
          <ArrowLeftRight className="mx-auto h-4 w-4 rotate-90 text-[var(--gold)] sm:mx-0 sm:rotate-0" />
          <span>Response Partner Terminal</span>
          <ArrowLeftRight className="mx-auto h-4 w-4 rotate-90 text-[var(--gold)] sm:mx-0 sm:rotate-0" />
          <span>Super Admin Operations</span>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {ECOSYSTEM_NODES.map((node) => (
            <article
              key={node.id}
              className="flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-4 shadow-xs transition hover:border-[var(--accent-border)]"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--gold)]">
                  {node.badge}
                </span>
              </div>

              <ScreenshotFrame
                src={node.image}
                alt={node.imageAlt}
                title={node.role}
                caption={node.description}
                frame={
                  node.id === 'citizen-app' || node.id === 'partner-terminal'
                    ? 'mobile'
                    : 'landscape'
                }
                onZoom={onZoom}
              />

              <h3 className="mt-4 text-base font-bold text-[var(--text)]">{node.role}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                {node.description}
              </p>

              <ul className="mt-4 space-y-1.5 border-t border-[var(--line)] pt-3">
                {node.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-center gap-2 text-xs font-medium text-[var(--text)]"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-[var(--green)]" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
