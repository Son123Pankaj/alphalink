import { useState } from 'react'
import {
  Camera,
  TrendingUp,
  Cpu,
  Factory,
  ExternalLink,
  ArrowRight,
  CheckCircle2,
  Copy,
  Check,
  Maximize2,
  Smile,
  Clock,
  ShieldCheck,
} from 'lucide-react'
import BreachDetectionVisual from './BreachDetectionVisual'
import indoorHrmsMonitoring from '../assets/indoor-hrms-monitoring.jpg'
import realFactoryStageAudit from '../assets/generated/real-factory-stage-audit.jpg'
import adminShiftRoster from '../assets/screenshots/admin-shift-roster.png'
import {
  OUTDOOR_VISION_SCENARIOS,
  ECHALLAN_STAGES,
  RAJASTHAN_BENCHMARKS,
  RAJASTHAN_VIOLATION_BREAKDOWN,
  RAJASTHAN_BENCHMARK_PROMPT,
  SIMULATOR_REGIONS,
  INDOOR_HRMS_ITEMS,
  FACTORY_AUDIT_STAGES,
  HARDWARE_PIPELINE,
} from '../data/siteContent'

const TABS = [
  { id: 'outdoor', label: 'Outdoor AI Vision', icon: Camera },
  { id: 'echallan', label: 'E-Challan & Stats', icon: TrendingUp },
  { id: 'indoor', label: 'Indoor HRMS & Factory', icon: Factory },
]

const STAGE_STYLES = {
  sky: 'border-sky-500/35 bg-sky-500/10 text-sky-300',
  indigo: 'border-indigo-500/35 bg-indigo-500/10 text-indigo-300',
  amber: 'border-amber-500/35 bg-amber-500/10 text-amber-300',
  emerald: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300',
}

export default function VisionAndChallanSection({ onZoom }) {
  const [activeTab, setActiveTab] = useState('outdoor')
  const [regionId, setRegionId] = useState(SIMULATOR_REGIONS[0].id)
  const [copiedPrompt, setCopiedPrompt] = useState(false)
  const activeRegion =
    SIMULATOR_REGIONS.find((r) => r.id === regionId) || SIMULATOR_REGIONS[0]

  const copyBenchmarkPrompt = async () => {
    try {
      await navigator.clipboard.writeText(RAJASTHAN_BENCHMARK_PROMPT)
      setCopiedPrompt(true)
      setTimeout(() => setCopiedPrompt(false), 2000)
    } catch {
      setCopiedPrompt(false)
    }
  }

  return (
    <section
      id="ai-vision"
      className="section-anchor border-b border-[var(--line)] bg-[var(--bg2)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[var(--gold)] uppercase">
              Avyukta AI Command Suite · Vision AI &amp; E-Challan
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
              Smart City Vision AI, Automated E-Challan &amp; Indoor Operations
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Turn existing IP/RTSP cameras and NVIDIA Edge nodes into real-time traffic enforcement,
              911 hazard alerts, Vahan-linked e-challans, and indoor workforce analytics.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Command Center AI Vision Suites"
            className="inline-flex flex-wrap gap-1 rounded-2xl border border-[var(--accent-border)] bg-[var(--card2)] p-1.5 shadow-xs lg:flex-nowrap"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon
              const selected = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  id={`vision-tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`vision-panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] ${
                    selected
                      ? 'theme-btn-primary shadow-xs'
                      : 'text-[var(--muted)] hover:bg-[var(--accent-soft)] hover:text-[var(--gold)]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Tab 1: Outdoor AI CCTV & Public Safety (8 Cards with real CCTV scenes) */}
        <div
          role="tabpanel"
          id="vision-panel-outdoor"
          aria-labelledby="vision-tab-outdoor"
          hidden={activeTab !== 'outdoor'}
        >
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {OUTDOOR_VISION_SCENARIOS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-4 shadow-xs transition hover:border-[var(--accent-border)]"
              >
                <BreachDetectionVisual scenarioId={item.id} />

                <p className="mt-3.5 text-[11px] font-bold tracking-wider text-[var(--gold)] uppercase">
                  {item.badge}
                </p>
                <h3 className="mt-1 text-sm font-semibold leading-snug text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Tab 2: 6-Stage Automated E-Challan & Rajasthan Enforcement Benchmark */}
        <div
          role="tabpanel"
          id="vision-panel-echallan"
          aria-labelledby="vision-tab-echallan"
          hidden={activeTab !== 'echallan'}
        >
          <div className="mt-8 space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ECHALLAN_STAGES.map((stage) => (
                <article
                  key={stage.step}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-5 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-6 items-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 text-xs font-bold text-[var(--gold)]">
                        STEP {stage.step}
                      </span>
                      <span className="text-[11px] font-semibold text-[var(--green)]">
                        {stage.badge}
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-bold text-[var(--text)]">{stage.title}</h3>
                    <ul className="mt-3 space-y-1.5">
                      {stage.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-center gap-2 text-xs text-[var(--muted)]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--green)]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {RAJASTHAN_BENCHMARKS.map((stat) => (
                <a
                  key={stat.label}
                  href={stat.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-4 transition hover:border-[var(--accent-border)]"
                >
                  <p className="text-[11px] font-bold tracking-wider text-[var(--gold)] uppercase">
                    {stat.label}
                  </p>
                  <p className="mt-1.5 text-2xl font-extrabold text-[var(--text)]">{stat.value}</p>
                  <p className="mt-1 text-xs text-[var(--muted)]">{stat.detail}</p>
                  <p className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--gold)] group-hover:underline">
                    <span>{stat.source}</span>
                    <ExternalLink className="h-3 w-3" />
                  </p>
                </a>
              ))}
            </div>

            {/* Rajasthan Police 2025 Violation Breakdown + Interactive Recovery Simulator */}
            <div className="grid gap-5 lg:grid-cols-12">
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-5 lg:col-span-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-bold tracking-wider text-[var(--gold)] uppercase">
                    Rajasthan Police 2025 Breakdown
                  </p>
                  <span className="rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 text-xs font-extrabold text-[var(--text)]">
                    27.61 Lakh
                  </span>
                </div>
                <div className="mt-4 space-y-3">
                  {RAJASTHAN_VIOLATION_BREAKDOWN.map((row) => (
                    <div key={row.rank}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[var(--text)]">
                          {row.rank}. {row.label} ({row.volume})
                        </span>
                        <span className="font-bold text-[var(--gold)]">{row.share}%</span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[var(--bg)]">
                        <div
                          className="h-full rounded-full bg-[var(--gold)]"
                          style={{ width: `${row.share}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--accent-border)] bg-[var(--card2)] p-5 sm:p-6 lg:col-span-7">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-[var(--gold)] uppercase">
                      Interactive Recovery Simulator
                    </p>
                    <h3 className="mt-1 text-base font-bold text-[var(--text)] sm:text-lg">
                      Current E-Detection vs. Avyukta 24×7 AI + Voice Recovery
                    </h3>
                  </div>

                  <div className="inline-flex flex-wrap gap-1.5">
                    {SIMULATOR_REGIONS.map((region) => (
                      <button
                        key={region.id}
                        type="button"
                        onClick={() => setRegionId(region.id)}
                        className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                          regionId === region.id
                            ? 'theme-btn-primary'
                            : 'border border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--gold)]'
                        }`}
                      >
                        {region.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
                    <p className="text-[11px] font-bold tracking-wider text-[var(--muted)] uppercase">
                      Current Baseline (Reported)
                    </p>
                    <p className="mt-1 text-xl font-extrabold text-[var(--text)]">
                      {activeRegion.baselineVolume}
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted)]">{activeRegion.baselineNote}</p>
                    <p className="mt-3 text-xs font-semibold text-[var(--text)]">
                      Realized Revenue: {activeRegion.currentRevenue}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4">
                    <p className="text-[11px] font-bold tracking-wider text-[var(--gold)] uppercase">
                      Proposed Avyukta AI + Voice Bot
                    </p>
                    <p className="mt-1 text-xl font-extrabold text-[var(--text)]">
                      {activeRegion.proposedVolume}
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted)]">{activeRegion.proposedNote}</p>
                    <p className="mt-3 text-xs font-semibold text-[var(--green)]">
                      Projected 120-Day RC Lock Recovery: {activeRegion.projectedRevenue}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-3">
                  <span className="text-[11px] text-[var(--muted)]">
                    Sources: pib.gov.in · echallan.parivahan.nic.in · gomechanic.in · bhaskar.com
                  </span>
                  <button
                    type="button"
                    onClick={copyBenchmarkPrompt}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-1.5 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent-border)] hover:text-[var(--gold)]"
                  >
                    {copiedPrompt ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--green)]" />
                        <span>Benchmark Figures Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[var(--gold)]" />
                        <span>Copy Benchmark Prompt &amp; Figures</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab 3: Indoor AI HRMS, Digital Twin Floorplan & 4-Stage Factory Device Audit */}
        <div
          role="tabpanel"
          id="vision-panel-indoor"
          aria-labelledby="vision-tab-indoor"
          hidden={activeTab !== 'indoor'}
        >
          <div className="mt-8 space-y-6">
            {/* Upper 2-Column Split: 2x2 Capability Grid + Interactive Digital Twin Floorplan */}
            <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
                {INDOOR_HRMS_ITEMS.map((item) => (
                  <article
                    key={item.step}
                    className="flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-4 shadow-xs transition hover:border-[var(--accent-border)]"
                  >
                    <span className="inline-flex h-6 w-fit items-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 text-xs font-bold text-[var(--gold)]">
                      {item.step}
                    </span>
                    <h3 className="mt-3 text-sm font-bold text-[var(--text)]">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>

              {/* Digital Twin Floorplan & Stage Audit Panel */}
              <div className="flex flex-col justify-between rounded-2xl border border-[var(--accent-border)] bg-[var(--card2)] p-5 shadow-xs lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5">
                  <p className="text-xs font-bold tracking-wider text-[var(--gold)] uppercase">
                    Digital Twin Floorplan &amp; Stage Audit
                  </p>
                  <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-[var(--green)]">
                    Occupancy: 88% Live
                  </span>
                </div>

                <div className="space-y-4 rounded-xl border border-white/10 bg-[#070b14] p-4 text-slate-200">
                  <div className="grid gap-4 md:grid-cols-2">
                    {/* Zone A */}
                    <div className="rounded-xl border border-sky-500/30 bg-[#0b1322] p-3.5">
                      <p className="font-mono text-[10px] font-bold tracking-wider text-sky-300 uppercase">
                        Zone A: Desk Occupancy &amp; Task Time
                      </p>
                      <div className="mt-2.5 grid grid-cols-2 gap-2">
                        <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-2">
                          <p className="font-mono text-[10px] font-extrabold text-emerald-300">
                            Desk #101 • Active
                          </p>
                          <p className="mt-0.5 font-mono text-[8.5px] whitespace-nowrap text-slate-300">
                            Task: 4h 30m · Phone: 0m
                          </p>
                        </div>
                        <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-2">
                          <p className="font-mono text-[10px] font-extrabold text-amber-300">
                            Desk #104 • Alert
                          </p>
                          <p className="mt-0.5 font-mono text-[8.5px] whitespace-nowrap text-slate-300">
                            Phone Usage: 12m Flag
                          </p>
                        </div>
                      </div>
                      <div className="mt-2.5 rounded-lg border border-white/10 bg-slate-900/80 px-2.5 py-2">
                        <p className="font-mono text-[10px] font-bold text-slate-100">
                          AI CCTV Facial Check-In: 44 / 50 Staff Present
                        </p>
                        <p className="font-mono text-[9px] text-slate-400">
                          Auto-Synced to Avyukta SOD / EOD &amp; Payroll
                        </p>
                      </div>
                    </div>

                    {/* Zone B */}
                    <div className="rounded-xl border border-[#e9cc93]/30 bg-[#0b1322] p-3.5">
                      <p className="font-mono text-[10px] font-bold tracking-wider text-[#e9cc93] uppercase">
                        Zone B: 4-Stage Factory Device Audit
                      </p>
                      <div className="mt-2.5 grid grid-cols-2 gap-2">
                        {FACTORY_AUDIT_STAGES.map((st) => (
                          <div
                            key={st.stage}
                            className={`rounded-lg border p-2 ${STAGE_STYLES[st.tone]}`}
                          >
                            <p className="font-mono text-[10px] font-extrabold">{st.stage}</p>
                            <p className="mt-0.5 font-mono text-[9px] text-slate-200">{st.label}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Embedded Hardware & Streaming Strip inside Floorplan */}
                  <div className="rounded-xl border border-white/10 bg-[#0b1322] p-3">
                    <p className="font-mono text-[9px] font-bold tracking-wider text-slate-400 uppercase">
                      Hybrid Edge-to-Cloud Hardware &amp; Streaming Pipeline
                    </p>
                    <div className="mt-2 grid gap-2 sm:grid-cols-4">
                      {HARDWARE_PIPELINE.map((node) => (
                        <div
                          key={node.stage}
                          className="rounded-lg border border-white/10 bg-slate-900/90 px-2.5 py-1.5"
                        >
                          <p className="font-mono text-[10px] font-bold text-[#e9cc93]">
                            {node.title}
                          </p>
                          <p className="font-mono text-[9px] text-slate-400">{node.spec}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom 4 Visual Cards: Dwell, Factory Stages, HRIS, SOD/EOD + Happy Code */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {/* 1. Live Seat Dwell & Floor Occupancy */}
              <article className="flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-4 shadow-xs transition hover:border-[var(--accent-border)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[#070b14]">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={indoorHrmsMonitoring}
                    alt="Live Seat Dwell and Floor Occupancy AI CCTV console"
                    className="h-full w-full object-cover"
                  />
                  {onZoom && (
                    <button
                      type="button"
                      onClick={() =>
                        onZoom({
                          src: indoorHrmsMonitoring,
                          alt: 'Live Seat Dwell and Floor Occupancy AI CCTV console',
                          title: '1. Live Seat Dwell & Floor Occupancy',
                          caption: 'Avyukta AI Powered Indoor Monitoring — 11/11 Active Staff & 1h 28m Avg Dwell',
                        })
                      }
                      aria-label="Inspect Live Seat Dwell visual"
                      className="absolute right-2 bottom-2 inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/25 bg-black/70 text-white transition hover:border-[#e9cc93] hover:text-[#e9cc93]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                <h3 className="mt-3 text-sm font-bold text-[var(--text)]">
                  1. Live Seat Dwell &amp; Floor Occupancy
                </h3>
                <p className="mt-1 text-xs text-[var(--gold)]">
                  Real AI CCTV Workstation Tracking
                </p>
              </article>

              {/* 2. Stage-Wise Device Audit (25% -> 100%) */}
              <article className="flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-4 shadow-xs transition hover:border-[var(--accent-border)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[#070b14]">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={realFactoryStageAudit}
                    alt="Factory PCB and device assembly bay CCTV feed with 4-stage QC checkpoints"
                    className="h-full w-full object-cover brightness-90"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/35" />
                  <span className="pointer-events-none absolute top-2 left-2 rounded bg-sky-600/95 px-1.5 py-0.5 font-mono text-[8px] font-bold text-white">
                    LINE_B • 4-STAGE QC
                  </span>
                  <div className="pointer-events-none absolute inset-x-2 bottom-2 grid grid-cols-4 gap-1 font-mono text-[7px] font-extrabold text-white">
                    <span className="rounded bg-sky-600/90 px-1 py-0.5 text-center">25% PCB</span>
                    <span className="rounded bg-indigo-600/90 px-1 py-0.5 text-center">50% ASSY</span>
                    <span className="rounded bg-amber-600/90 px-1 py-0.5 text-center">75% PPE</span>
                    <span className="rounded bg-emerald-600/90 px-1 py-0.5 text-center">100% QC</span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="ai-scanline pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-sky-400 to-transparent"
                  />
                  {onZoom && (
                    <button
                      type="button"
                      onClick={() =>
                        onZoom({
                          src: realFactoryStageAudit,
                          alt: 'Factory PCB and device assembly bay CCTV feed',
                          title: '2. Stage-Wise Device Audit (25%→100%)',
                          caption: 'Assembly workbench CCTV tracking Stage 1 PCB Scan through 100% Final QC',
                        })
                      }
                      aria-label="Inspect Stage-Wise Device Audit visual"
                      className="absolute top-2 right-2 inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/25 bg-black/70 text-white transition hover:border-[#e9cc93] hover:text-[#e9cc93]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                <h3 className="mt-3 text-sm font-bold text-[var(--text)]">
                  2. Stage-Wise Device Audit (25%→100%)
                </h3>
                <p className="mt-1 text-xs text-[var(--gold)]">
                  PCB • Sub-Assembly • Burn-In • QC
                </p>
              </article>

              {/* 3. Enterprise HRIS, Compliance & Payroll */}
              <article className="flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-4 shadow-xs transition hover:border-[var(--accent-border)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[#070b14]">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={adminShiftRoster}
                    alt="Enterprise shift management, roster audit, and HRIS payroll sync dashboard"
                    className="h-full w-full object-cover object-top brightness-90"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/30" />
                  <div className="pointer-events-none absolute top-2 left-2 right-10 flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span className="truncate font-mono text-[8px] font-bold text-white">
                      AVYUKTA HRIS • PAYROLL &amp; COMPLIANCE
                    </span>
                  </div>
                  <div className="pointer-events-none absolute inset-x-2 bottom-2 flex items-center justify-between gap-1 font-mono text-[7.5px] font-bold text-slate-100">
                    <span className="rounded bg-slate-900/90 px-1.5 py-0.5 text-sky-300">
                      FACE ROSTER SYNC
                    </span>
                    <span className="rounded bg-emerald-600/90 px-1.5 py-0.5 text-white">
                      AUTO PAYROLL RUN
                    </span>
                  </div>
                  {onZoom && (
                    <button
                      type="button"
                      onClick={() =>
                        onZoom({
                          src: adminShiftRoster,
                          alt: 'Enterprise shift management, roster audit, and HRIS payroll sync dashboard',
                          title: '3. Enterprise HRIS, Compliance & Payroll',
                          caption: 'Unified roster attendance, compliance verification, and payroll sync',
                        })
                      }
                      aria-label="Inspect Enterprise HRIS visual"
                      className="absolute top-2 right-2 inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/25 bg-black/70 text-white transition hover:border-[#e9cc93] hover:text-[#e9cc93]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                <h3 className="mt-3 text-sm font-bold text-[var(--text)]">
                  3. Enterprise HRIS, Compliance &amp; Payroll
                </h3>
                <p className="mt-1 text-xs text-[var(--gold)]">
                  People • Shifts • Statutory Payroll
                </p>
              </article>

              {/* 4. SOD / EOD 6.5-Hr Task & Happy Code */}
              <article className="flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-4 shadow-xs transition hover:border-[var(--accent-border)]">
                <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--line)] bg-[#0b1322] p-3 text-slate-100">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-sky-500/20 px-1.5 py-0.5 font-mono text-[8px] font-bold text-sky-300 ring-1 ring-sky-400/35">
                      SOD / EOD CHECK-IN
                    </span>
                    <span className="inline-flex items-center gap-1 rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[8px] font-bold text-emerald-300">
                      <Smile className="h-2.5 w-2.5" />
                      HAPPY CODE: 94%
                    </span>
                  </div>

                  <div className="my-auto grid grid-cols-2 gap-2">
                    <div className="rounded-lg border border-white/10 bg-slate-900/90 p-2">
                      <p className="flex items-center gap-1 font-mono text-[8px] text-slate-400">
                        <Clock className="h-2.5 w-2.5 text-[#e9cc93]" />
                        DAILY TARGET
                      </p>
                      <p className="mt-0.5 font-mono text-sm font-extrabold text-[#e9cc93]">
                        6.5 Hrs
                      </p>
                      <p className="font-mono text-[7.5px] text-emerald-300">
                        Verified Active Dwell
                      </p>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-slate-900/90 p-2">
                      <p className="font-mono text-[8px] text-slate-400">MOBILE + WEB SYNC</p>
                      <p className="mt-0.5 font-mono text-[9.5px] font-bold text-white">
                        SOD Plan → EOD Log
                      </p>
                      <p className="mt-0.5 font-mono text-[7.5px] text-sky-300">
                        Team Pulse Tracked
                      </p>
                    </div>
                  </div>

                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full w-[86%] rounded-full bg-emerald-400" />
                  </div>
                </div>
                <h3 className="mt-3 text-sm font-bold text-[var(--text)]">
                  4. SOD / EOD 6.5-Hr Task &amp; Happy Code
                </h3>
                <p className="mt-1 text-xs text-[var(--gold)]">
                  Daily Task Logs &amp; Team Morale
                </p>
              </article>
            </div>
          </div>
        </div>

        {/* Always-visible compact 4-stage Hybrid Hardware & Streaming Pipeline */}
        <div className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-5">
          <div className="flex items-center gap-2">
            <Cpu className="h-4 w-4 text-[var(--gold)]" />
            <p className="text-xs font-bold tracking-wider text-[var(--gold)] uppercase">
              Hybrid Edge-to-Cloud Hardware &amp; Streaming Pipeline
            </p>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {HARDWARE_PIPELINE.map((node, idx) => (
              <div
                key={node.stage}
                className="flex items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3"
              >
                <div>
                  <span className="text-[10px] font-bold text-[var(--gold)]">
                    STAGE {node.stage}
                  </span>
                  <p className="text-sm font-bold text-[var(--text)]">{node.title}</p>
                  <p className="text-xs text-[var(--muted)]">{node.spec}</p>
                </div>
                {idx < HARDWARE_PIPELINE.length - 1 && (
                  <ArrowRight className="hidden h-4 w-4 shrink-0 text-[var(--gold)] lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
