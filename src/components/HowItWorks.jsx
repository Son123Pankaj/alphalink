import { useRef, useState } from 'react'
import {
  Activity,
  ArrowRight,
  BellRing,
  CheckCircle2,
  ChevronDown,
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
  const CurrentIcon = ICON_MAP[current.icon]

  const selectStep = (idx) => {
    setActiveIndex(idx)
    // On tablets the detail panel sits below all six cards.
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

        {/* Phones: a dropdown replaces the step cards and drives the same detail panel */}
        <div className="mt-8 sm:hidden">
          <label
            htmlFor="workflow-step"
            className="mb-2 block text-sm font-semibold text-[var(--text)]"
          >
            Select a step
          </label>
          <div className="relative">
            <CurrentIcon
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[var(--accent)]"
            />
            <select
              id="workflow-step"
              value={activeIndex}
              onChange={(e) => setActiveIndex(Number(e.target.value))}
              className="w-full cursor-pointer appearance-none truncate rounded-xl border border-[var(--accent)] bg-[var(--card2)] py-3.5 pr-11 pl-12 text-base font-semibold text-[var(--text)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              {WORKFLOW_STEPS.map((item, idx) => (
                <option
                  key={item.step}
                  value={idx}
                  className="bg-[var(--card2)] text-[var(--text)]"
                >
                  {`${idx + 1}. ${item.title}`}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-4 h-5 w-5 -translate-y-1/2 text-[var(--accent)]"
            />
          </div>
        </div>

        <ol className="mt-10 hidden gap-7 sm:grid sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
          {WORKFLOW_STEPS.map((item, idx) => {
            const isActive = idx === activeIndex
            const Icon = ICON_MAP[item.icon]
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

                {/* Connectors follow the reading order of the 2 and 3 column layouts */}
                {idx < LAST && (
                  <ArrowRight
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1/2 -right-[26px] hidden h-5 w-5 -translate-y-1/2 text-[var(--accent)] ${
                      idx % 2 === 0 ? 'sm:block' : ''
                    } ${idx % 3 === 2 ? 'lg:hidden' : 'lg:block'}`}
                  />
                )}
              </li>
            )
          })}
        </ol>

        <div
          ref={detailRef}
          className={`section-anchor mt-5 grid overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--card2)] sm:mt-8 ${
            current.crop ? 'xl:grid-cols-[3fr_5fr]' : 'lg:grid-cols-[5fr_7fr]'
          }`}
        >
          <div className="min-w-0 self-center p-5 sm:p-8 xl:py-6" aria-live="polite">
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

          {/* Wide dashboards set their own height so they show in full, and stack until xl */}
          <div
            className={`min-w-0 border-t border-[var(--line)] ${
              current.crop
                ? 'xl:border-t-0 xl:border-l'
                : 'h-[340px] sm:h-[440px] lg:border-t-0 lg:border-l'
            }`}
          >
            <ScreenshotFrame
              key={current.step}
              src={current.image}
              alt={current.imageAlt}
              title={`Step ${activeIndex + 1}: ${current.title}`}
              caption={current.summary}
              frame={current.frame}
              fill
              crop={current.crop}
              onZoom={onZoom}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
