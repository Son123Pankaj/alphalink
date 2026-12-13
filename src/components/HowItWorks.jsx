import { useRef, useState } from 'react'
import {
  Activity,
  ArrowDown,
  ArrowRight,
  BellRing,
  CheckCircle2,
  ClipboardCheck,
  Siren,
  Smartphone,
} from 'lucide-react'
import { WORKFLOW_STEPS } from '../data/siteContent'
import ScreenshotFrame from './ScreenshotFrame'
import SectionHeading from './SectionHeading'

const ICON_MAP = { Activity, BellRing, CheckCircle2, ClipboardCheck, Siren, Smartphone }
const LAST = WORKFLOW_STEPS.length - 1

export default function HowItWorks({ onZoom }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const detailRef = useRef(null)
  const current = WORKFLOW_STEPS[activeIndex]

  const selectStep = (idx) => {
    setActiveIndex(idx)
    // On small screens the detail panel sits below all six cards.
    if (window.matchMedia('(max-width: 1023px)').matches) {
      detailRef.current?.scrollIntoView()
    }
  }

  return (
    <section
      id="how-it-works"
      className="section-anchor border-y border-[var(--line)] bg-[var(--bg2)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="How It Works" title="How emergency response works, from first call to resolution" centered>
          Six clear steps, with an operator making the decisions. Select a step to see the screen
          behind it.
        </SectionHeading>

        <ol className="mt-10 grid gap-7 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
          {WORKFLOW_STEPS.map((item, idx) => {
            const isActive = idx === activeIndex
            const Icon = ICON_MAP[item.icon]
            const arrow =
              'pointer-events-none absolute h-5 w-5 text-[var(--accent)]'
            return (
              <li key={item.step} className="relative">
                <button
                  type="button"
                  onClick={() => selectStep(idx)}
                  aria-pressed={isActive}
                  className={`flex h-full w-full items-start gap-4 rounded-xl border bg-[var(--card2)] p-5 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    isActive
                      ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]'
                      : 'border-[var(--line)] hover:border-[var(--accent)]'
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${
                      isActive
                        ? 'theme-btn-primary'
                        : 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-[var(--accent)]">
                      Step {idx + 1}
                    </span>
                    <span className="mt-0.5 block text-lg leading-snug font-semibold text-[var(--text)]">
                      {item.title}
                    </span>
                    <span className="mt-1.5 block text-base leading-relaxed text-[var(--muted)]">
                      {item.summary}
                    </span>
                  </span>
                </button>

                {/* Connectors follow the reading order of the 1, 2 and 3 column layouts */}
                {idx < LAST && (
                  <>
                    <ArrowDown
                      aria-hidden="true"
                      className={`${arrow} -bottom-6 left-1/2 -translate-x-1/2 sm:hidden`}
                    />
                    <ArrowRight
                      aria-hidden="true"
                      className={`${arrow} top-1/2 -right-[26px] hidden -translate-y-1/2 ${
                        idx % 2 === 0 ? 'sm:block' : ''
                      } ${idx % 3 === 2 ? 'lg:hidden' : 'lg:block'}`}
                    />
                  </>
                )}
              </li>
            )
          })}
        </ol>

        <div
          ref={detailRef}
          className="section-anchor mt-8 grid items-center gap-6 rounded-xl border border-[var(--line)] bg-[var(--card2)] p-5 sm:p-8 lg:grid-cols-12 lg:gap-10"
        >
          <div className="lg:col-span-5" aria-live="polite">
            <p className="text-sm font-semibold text-[var(--accent)]">
              Step {activeIndex + 1} of {WORKFLOW_STEPS.length}
            </p>
            <h3 className="mt-1 text-xl font-bold text-[var(--text)] sm:text-2xl">
              {current.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">{current.detail}</p>
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev === 0 ? LAST : prev - 1))}
                className="rounded-lg border border-[var(--line)] bg-[var(--card2)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev === LAST ? 0 : prev + 1))}
                className="theme-btn-primary rounded-lg px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
              >
                Next Step
              </button>
            </div>
          </div>

          <div className="flex min-w-0 items-center sm:min-h-[400px] lg:col-span-7">
            <ScreenshotFrame
              key={current.step}
              src={current.image}
              alt={current.imageAlt}
              title={`Step ${activeIndex + 1}: ${current.title}`}
              caption={current.summary}
              frame={current.frame}
              tall
              onZoom={onZoom}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
