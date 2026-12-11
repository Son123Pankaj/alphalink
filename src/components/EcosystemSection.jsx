import { useState } from 'react'
import { ArrowLeftRight, Check, Radar } from 'lucide-react'
import { ECOSYSTEM_NODES, GIS_SCENARIOS } from '../data/siteContent'
import ScreenshotFrame from './ScreenshotFrame'

export default function EcosystemSection({ onZoom }) {
  const [scenarioId, setScenarioId] = useState(GIS_SCENARIOS[0].id)
  const activeScenario =
    GIS_SCENARIOS.find((s) => s.id === scenarioId) || GIS_SCENARIOS[0]

  return (
    <section id="ecosystem" className="section-anchor bg-[var(--bg)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-wider text-[var(--gold)] uppercase">
            Connected Apps &amp; Interactive GIS Radar
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            Four Synchronized Applications Working as One Network
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Every alert, call, unit assignment, and status update flows across citizen devices,
            operator dispatch desks, response partner terminals, and administrative oversight.
          </p>
        </div>

        {/* Interactive City GIS Dispatch Scenario Bar */}
        <div className="mt-8 rounded-2xl border border-[var(--accent-border)] bg-[var(--card2)] p-4 shadow-xs sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--gold)]">
                <Radar className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-bold tracking-wider text-[var(--gold)] uppercase">
                  Live City GIS Radar &amp; Unit Dispatch
                </p>
                <p className="text-xs text-[var(--muted)]">
                  Click any scenario to inspect live GPS lock, nearest unit, and dialer flow.
                </p>
              </div>
            </div>

            <div className="inline-flex flex-wrap gap-1.5">
              {GIS_SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setScenarioId(sc.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                    scenarioId === sc.id
                      ? 'theme-btn-primary'
                      : 'border border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--gold)]'
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-3 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4 sm:grid-cols-4">
            <div>
              <p className="text-[10px] font-bold tracking-wider text-[var(--gold)] uppercase">
                Active Incident
              </p>
              <p className="mt-1 font-mono text-sm font-bold text-[var(--text)]">
                {activeScenario.incidentId}
              </p>
              <p className="mt-0.5 text-xs text-[var(--muted)]">{activeScenario.summary}</p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-[10px] font-bold tracking-wider text-[var(--gold)] uppercase">
                Active Scenario Pipeline
              </p>
              <p className="mt-1 text-xs font-medium leading-relaxed text-[var(--text)] sm:text-sm">
                {activeScenario.activeFlow}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-wider text-[var(--green)] uppercase">
                {activeScenario.sla}
              </p>
              <p className="mt-1 font-mono text-xs font-semibold text-[var(--text)]">
                {activeScenario.unit}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[var(--muted)]">
                {activeScenario.camera}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-2 rounded-2xl border border-[var(--accent-border)] bg-[var(--card2)] px-4 py-3 text-center text-xs font-semibold text-[var(--text)] shadow-xs sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-3 sm:text-sm">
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
