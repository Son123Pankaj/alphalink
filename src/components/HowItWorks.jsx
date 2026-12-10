import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { WORKFLOW_STEPS } from '../data/siteContent'
import ScreenshotFrame from './ScreenshotFrame'

export default function HowItWorks({ onZoom }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const current = WORKFLOW_STEPS[activeIndex]

  return (
    <section id="how-it-works" className="section-anchor bg-[var(--bg)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-wider text-[var(--gold)] uppercase">
            How It Works
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            End-to-End Emergency Response Workflow
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Select any stage below to inspect how an emergency moves from citizen intake through
            Command Center dispatch to verified resolution.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:mt-10 lg:grid-cols-6 lg:gap-3">
          {WORKFLOW_STEPS.map((item, idx) => {
            const isActive = idx === activeIndex
            return (
              <div key={item.step} className="relative flex items-stretch">
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex w-full flex-col rounded-2xl border p-3.5 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] ${
                    isActive
                      ? 'border-[var(--gold)] bg-[var(--accent-soft)] text-[var(--text)] shadow-sm'
                      : 'border-[var(--line)] bg-[var(--card2)] text-[var(--text)] hover:border-[var(--accent-border)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-6 items-center rounded-md px-2 text-xs font-bold ${
                        isActive
                          ? 'theme-btn-primary'
                          : 'border border-[var(--line)] bg-[var(--bg2)] text-[var(--muted)]'
                      }`}
                    >
                      {item.step}
                    </span>
                    {idx < WORKFLOW_STEPS.length - 1 && (
                      <ArrowRight
                        className={`hidden h-3.5 w-3.5 lg:block ${
                          isActive ? 'text-[var(--gold)]' : 'text-[var(--muted)]'
                        }`}
                      />
                    )}
                  </div>
                  <h3 className="mt-2.5 text-xs font-semibold leading-snug sm:text-sm">
                    {item.title}
                  </h3>
                </button>
              </div>
            )
          })}
        </div>

        <div className="mt-6 grid items-center gap-6 rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-5 shadow-(--shadow) sm:p-7 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--gold)]">
              Step {current.step} of 06
            </span>
            <h3 className="mt-3 text-xl font-bold text-[var(--text)]">{current.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {current.summary}
            </p>
            <div className="mt-5 flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev === 0 ? WORKFLOW_STEPS.length - 1 : prev - 1))
                }
                className="rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent-border)] hover:text-[var(--gold)]"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev === WORKFLOW_STEPS.length - 1 ? 0 : prev + 1))
                }
                className="theme-btn-primary rounded-xl px-3.5 py-1.5 text-xs font-semibold transition"
              >
                Next Stage
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ScreenshotFrame
              src={current.image}
              alt={current.imageAlt}
              title={`Step ${current.step}: ${current.title}`}
              caption={current.summary}
              frame={current.frame}
              tall={current.frame === 'mobile'}
              onZoom={onZoom}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
