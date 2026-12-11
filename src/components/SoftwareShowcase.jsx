import { useState } from 'react'
import { SHOWCASE_TABS } from '../data/siteContent'
import ScreenshotFrame from './ScreenshotFrame'

export default function SoftwareShowcase({ onZoom }) {
  const [activeTabId, setActiveTabId] = useState(SHOWCASE_TABS[0].id)
  const activeTab = SHOWCASE_TABS.find((t) => t.id === activeTabId) || SHOWCASE_TABS[0]

  return (
    <section
      id="showcase"
      className="section-anchor border-y border-[var(--line)] bg-[var(--bg2)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[var(--gold)] uppercase">
              Software Showcase
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
              Authentic Product Interfaces Across Every Role
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {activeTab.description}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Software interface views"
            className="inline-flex flex-wrap gap-1 rounded-2xl border border-[var(--accent-border)] bg-[var(--card2)] p-1.5 shadow-xs lg:flex-nowrap"
          >
            {SHOWCASE_TABS.map((tab) => {
              const selected = tab.id === activeTab.id
              return (
                <button
                  key={tab.id}
                  id={`showcase-tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`showcase-panel-${tab.id}`}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] ${
                    selected
                      ? 'theme-btn-primary shadow-xs'
                      : 'text-[var(--muted)] hover:bg-[var(--accent-soft)] hover:text-[var(--gold)]'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {SHOWCASE_TABS.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`showcase-panel-${tab.id}`}
          aria-labelledby={`showcase-tab-${tab.id}`}
          hidden={tab.id !== activeTab.id}
        >
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {tab.items.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-4 shadow-xs transition hover:border-[var(--accent-border)]"
            >
              <ScreenshotFrame
                src={item.image}
                alt={item.caption}
                title={item.title}
                caption={item.caption}
                frame={item.frame}
                tall={item.frame === 'mobile'}
                onZoom={onZoom}
              />
              <h3 className="mt-4 text-sm font-semibold text-[var(--text)]">{item.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{item.caption}</p>
            </article>
          ))}
        </div>
        </div>
        ))}
      </div>
    </section>
  )
}
