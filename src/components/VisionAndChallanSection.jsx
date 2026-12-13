import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Camera, Check, CheckCircle2, Copy, ExternalLink, Factory, TrafficCone } from 'lucide-react'
import BreachDetectionVisual from './BreachDetectionVisual'
import ScreenshotFrame from './ScreenshotFrame'
import SectionHeading from './SectionHeading'
import {
  ECHALLAN_STAGES,
  FACTORY_AUDIT_STAGES,
  HARDWARE_PIPELINE,
  INDOOR_HRMS_ITEMS,
  PUBLIC_SAFETY_SCENARIOS,
  RAJASTHAN_BENCHMARKS,
  RAJASTHAN_BENCHMARK_SUMMARY,
  RAJASTHAN_VIOLATION_BREAKDOWN,
  SIMULATOR_REGIONS,
  TRAFFIC_SCENARIOS,
  WORKPLACE_EXTRAS,
} from '../data/siteContent'

// Each solution has its own address (for example #solution-traffic), so links
// elsewhere on the page can open the matching tab directly.
const TABS = [
  { id: 'cameras', label: 'AI Camera Monitoring', icon: Camera },
  { id: 'traffic', label: 'Smart Traffic & E-Challan', icon: TrafficCone },
  { id: 'workplace', label: 'Workplace & Factory HRMS', icon: Factory },
]

const CARD = 'rounded-xl border border-[var(--line)] bg-[var(--card2)]'

function SolutionIntro({ title, children }) {
  return (
    <div className="max-w-3xl">
      <h3 className="text-xl font-bold text-[var(--text)] sm:text-2xl">{title}</h3>
      <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">{children}</p>
    </div>
  )
}

function ScenarioGrid({ items }) {
  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2">
        {items.map((item) => (
          <article key={item.id} className={`${CARD} p-4`}>
            <BreachDetectionVisual scenarioId={item.id} />
            <h4 className="mt-4 text-lg font-semibold text-[var(--text)]">{item.title}</h4>
            <p className="mt-1 text-base leading-relaxed text-[var(--muted)]">{item.description}</p>
          </article>
        ))}
      </div>
      <p className="mt-3 text-sm text-[var(--muted)]">
        Sample images that show how alerts look. An operator checks every alert before any action.
      </p>
    </div>
  )
}

function CameraPanel() {
  return (
    <>
      <SolutionIntro title="AI Camera Monitoring">
        Connected CCTV cameras flag possible safety problems, and an operator decides what to do
        next. Alerts can be shared with the 911 Command Center.
      </SolutionIntro>

      <ScenarioGrid items={PUBLIC_SAFETY_SCENARIOS} />

      <div className={`${CARD} p-5 sm:p-6`}>
        <h4 className="text-lg font-semibold text-[var(--text)]">How cameras connect</h4>
        <ol className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {HARDWARE_PIPELINE.map((node, idx) => (
            <li key={node.stage} className="relative">
              <p className="text-base font-semibold text-[var(--text)]">
                {node.stage}. {node.title}
              </p>
              <p className="mt-1 text-[15px] leading-relaxed text-[var(--muted)]">
                {node.description}
              </p>
              <p className="mt-1 text-sm text-[var(--muted)]">Technical: {node.spec}</p>
              {idx < HARDWARE_PIPELINE.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="absolute top-1 -right-6 hidden h-4 w-4 text-[var(--accent)] lg:block"
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </>
  )
}

function TrafficPanel() {
  const [regionId, setRegionId] = useState(SIMULATOR_REGIONS[0].id)
  const [copied, setCopied] = useState(false)
  const region = SIMULATOR_REGIONS.find((r) => r.id === regionId) || SIMULATOR_REGIONS[0]

  const copyFigures = async () => {
    try {
      await navigator.clipboard.writeText(RAJASTHAN_BENCHMARK_SUMMARY)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <SolutionIntro title="Smart Traffic & E-Challan">
        Road cameras flag possible traffic violations. After an operator confirms the evidence, the
        system helps issue the e-challan, notify the vehicle owner and track payment.
      </SolutionIntro>

      <ScenarioGrid items={TRAFFIC_SCENARIOS} />

      <div>
        <h4 className="text-lg font-semibold text-[var(--text)]">How an e-challan is processed</h4>
        <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ECHALLAN_STAGES.map((stage) => (
            <li key={stage.step} className={`${CARD} p-5`}>
              <p className="text-sm font-semibold text-[var(--accent)]">Step {Number(stage.step)}</p>
              <p className="mt-0.5 text-lg font-semibold text-[var(--text)]">{stage.title}</p>
              <ul className="mt-3 space-y-2">
                {stage.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-[15px] text-[var(--muted)]">
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <h4 className="text-lg font-semibold text-[var(--text)]">E-challans in Rajasthan</h4>
        <p className="mt-1 text-base text-[var(--muted)]">
          Background figures from the sources shown. They are not results of this product.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {RAJASTHAN_BENCHMARKS.map((stat) => (
            <a
              key={stat.label}
              href={stat.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${CARD} group flex flex-col p-5 transition hover:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]`}
            >
              <span className="text-[15px] font-medium text-[var(--muted)]">{stat.label}</span>
              <span className="mt-1 text-2xl font-bold text-[var(--text)]">{stat.value}</span>
              <span className="mt-1 mb-3 text-[15px] text-[var(--muted)]">{stat.detail}</span>
              <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] group-hover:underline">
                {stat.source}
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className={`${CARD} p-5 sm:p-6 lg:col-span-5`}>
          <h4 className="text-lg font-semibold text-[var(--text)]">
            Violations by type, Rajasthan Police 2025
          </h4>
          <p className="mt-1 text-[15px] text-[var(--muted)]">Total: 27.61 lakh</p>
          <div className="mt-5 space-y-4">
            {RAJASTHAN_VIOLATION_BREAKDOWN.map((row) => (
              <div key={row.rank}>
                <div className="flex items-baseline justify-between gap-3 text-[15px]">
                  <span className="text-[var(--text)]">
                    {row.label} <span className="text-[var(--muted)]">({row.volume})</span>
                  </span>
                  <span className="font-semibold text-[var(--text)]">{row.share}%</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[var(--bg2)]">
                  <div
                    className="h-full rounded-full bg-[var(--brand)]"
                    style={{ width: `${row.share}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`${CARD} flex flex-col p-5 sm:p-6 lg:col-span-7`}>
          <h4 className="text-lg font-semibold text-[var(--text)]">
            Compare current and estimated recovery
          </h4>
          <div role="group" aria-label="Choose a region" className="mt-4 flex flex-wrap gap-2">
            {SIMULATOR_REGIONS.map((r) => (
              <button
                key={r.id}
                type="button"
                aria-pressed={regionId === r.id}
                onClick={() => setRegionId(r.id)}
                className={`rounded-lg border px-3.5 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  regionId === r.id
                    ? 'theme-btn-primary border-transparent'
                    : 'border-[var(--line)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-[var(--line)] bg-[var(--bg2)] p-4">
              <p className="text-sm font-semibold text-[var(--muted)]">Current</p>
              <p className="mt-1 text-xl font-bold text-[var(--text)]">{region.baselineVolume}</p>
              <p className="mt-1 text-[15px] text-[var(--muted)]">{region.baselineNote}</p>
              <p className="mt-3 text-[15px] font-semibold text-[var(--text)]">
                Collected: {region.currentRevenue}
              </p>
            </div>
            <div className="rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4">
              <p className="text-sm font-semibold text-[var(--accent)]">Estimate</p>
              <p className="mt-1 text-xl font-bold text-[var(--text)]">{region.proposedVolume}</p>
              <p className="mt-1 text-[15px] text-[var(--muted)]">{region.proposedNote}</p>
              <p className="mt-3 text-[15px] font-semibold text-[var(--text)]">
                Possible collection: {region.projectedRevenue}
              </p>
            </div>
          </div>

          <div className="mt-auto flex flex-col gap-4 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[var(--muted)]">
              Estimates are for discussion only and are not a guarantee of results.
            </p>
            <button
              type="button"
              onClick={copyFigures}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-[var(--line)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span aria-live="polite">{copied ? 'Figures copied' : 'Copy published figures'}</span>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

function WorkplacePanel({ onZoom }) {
  return (
    <>
      <SolutionIntro title="Workplace & Factory HRMS">
        For offices and factories. Indoor cameras support attendance, workplace activity and
        production quality checks.
      </SolutionIntro>

      <div className="grid gap-5 md:grid-cols-3">
        {INDOOR_HRMS_ITEMS.map((item) => (
          <article key={item.title} className={`${CARD} p-4`}>
            <ScreenshotFrame
              src={item.image}
              alt={item.imageAlt}
              title={item.title}
              caption={item.description}
              frame="landscape"
              onZoom={onZoom}
            />
            <h4 className="mt-4 text-lg font-semibold text-[var(--text)]">{item.title}</h4>
            <p className="mt-1 text-base leading-relaxed text-[var(--muted)]">{item.description}</p>
          </article>
        ))}
      </div>

      <div className={`${CARD} p-5 sm:p-6`}>
        <h4 className="text-lg font-semibold text-[var(--text)]">Four factory quality stages</h4>
        <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FACTORY_AUDIT_STAGES.map((st) => (
            <li key={st.stage} className="border-l-4 border-[var(--accent)] pl-4">
              <p className="text-lg font-bold text-[var(--text)]">{st.stage}</p>
              <p className="text-[15px] text-[var(--muted)]">{st.label}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        {WORKPLACE_EXTRAS.map((item) => (
          <div key={item.title}>
            <h4 className="text-base font-semibold text-[var(--text)]">{item.title}</h4>
            <p className="mt-1 text-[15px] leading-relaxed text-[var(--muted)]">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </>
  )
}

const PANELS = { cameras: CameraPanel, traffic: TrafficPanel, workplace: WorkplacePanel }

export default function VisionAndChallanSection({ onZoom }) {
  const [activeTab, setActiveTab] = useState('cameras')
  const tabsRef = useRef(null)

  useEffect(() => {
    const openTab = (hash) => {
      const tab = TABS.find((t) => hash === `#solution-${t.id}`)
      if (!tab) return
      setActiveTab(tab.id)
      // The target panel may still be hidden, so scroll to the tab row above it.
      requestAnimationFrame(() => tabsRef.current?.scrollIntoView())
    }
    const onHashChange = () => openTab(window.location.hash)
    // Clicking a link whose hash is already in the address bar does not fire
    // "hashchange", so listen for the click as well.
    const onClick = (e) => {
      const link = e.target.closest?.('a[href^="#solution-"]')
      if (link && link.hash === window.location.hash) openTab(link.hash)
    }

    onHashChange()
    window.addEventListener('hashchange', onHashChange)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('hashchange', onHashChange)
      document.removeEventListener('click', onClick)
    }
  }, [])

  return (
    <section
      id="ai-vision"
      className="section-anchor border-y border-[var(--line)] bg-[var(--bg2)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Additional Solutions" title="Smart city monitoring and more solutions">
          These products work alongside the 911 Command Center. Choose one to learn more.
        </SectionHeading>

        <div
          ref={tabsRef}
          role="tablist"
          aria-label="Additional solutions"
          className="section-anchor mt-8 grid gap-2 sm:grid-cols-3"
        >
          {TABS.map(({ id, label, icon: Icon }) => {
            const selected = activeTab === id
            return (
              <button
                key={id}
                id={`solution-tab-${id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`solution-${id}`}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2.5 rounded-lg border px-4 py-3 text-left text-[15px] font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 ${
                  selected
                    ? 'theme-btn-primary border-transparent'
                    : 'border-[var(--line)] bg-[var(--card2)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            )
          })}
        </div>

        {TABS.map(({ id }) => {
          const Panel = PANELS[id]
          return (
            <div
              key={id}
              role="tabpanel"
              id={`solution-${id}`}
              aria-labelledby={`solution-tab-${id}`}
              hidden={activeTab !== id}
            >
              <div className="mt-10 space-y-8">
                <Panel onZoom={onZoom} />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
