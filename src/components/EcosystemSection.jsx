import { useState } from 'react'
import { Ambulance, ArrowRight, Check, Headset, Smartphone, UserCog } from 'lucide-react'
import { ECOSYSTEM_NODES, GIS_SCENARIOS } from '../data/siteContent'
import SectionHeading from './SectionHeading'

const ICON_MAP = { Ambulance, Headset, Smartphone, UserCog }

export default function EcosystemSection() {
  const [scenarioId, setScenarioId] = useState(GIS_SCENARIOS[0].id)
  const activeScenario = GIS_SCENARIOS.find((s) => s.id === scenarioId) || GIS_SCENARIOS[0]

  return (
    <section
      id="ecosystem"
      className="section-anchor bg-[var(--bg)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Dispatch Workflow" title="One emergency dispatch workflow, four connected apps" centered>
          Citizens, operators, response teams and managers each get an app for their own role, and
          updates are shared between all four.
        </SectionHeading>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ECOSYSTEM_NODES.map((node) => {
            const Icon = ICON_MAP[node.icon]
            return (
              <article
                key={node.id}
                className="flex flex-col rounded-xl border border-[var(--line)] bg-[var(--card2)] p-5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-[var(--text)]">{node.role}</h3>
                <p className="text-sm font-medium text-[var(--accent)]">{node.badge}</p>
                <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">
                  {node.description}
                </p>
                <ul className="mt-4 space-y-2">
                  {node.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-[15px] text-[var(--text)]">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>

        <div className="mt-6 rounded-xl border border-[var(--line)] bg-[var(--card2)] p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <h3 className="text-lg font-semibold text-[var(--text)]">Dispatch examples</h3>
            <div role="group" aria-label="Choose an example" className="flex flex-wrap gap-2">
              {GIS_SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  aria-pressed={scenarioId === sc.id}
                  onClick={() => setScenarioId(sc.id)}
                  className={`rounded-lg border px-3.5 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    scenarioId === sc.id
                      ? 'theme-btn-primary border-transparent'
                      : 'border-[var(--line)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>
          </div>

          <ol className="mt-5 grid gap-4 md:grid-cols-3 md:gap-8" aria-live="polite">
            {activeScenario.steps.map((step, idx) => (
              <li key={step} className="relative flex items-start gap-3 text-base text-[var(--text)]">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-sm font-semibold text-[var(--accent)]">
                  {idx + 1}
                </span>
                <span>{step}</span>
                {idx < activeScenario.steps.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="absolute top-1 -right-6 hidden h-4 w-4 text-[var(--accent)] md:block"
                  />
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
