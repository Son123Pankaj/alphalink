import { useState } from 'react'
import { SHOWCASE_TABS } from '../data/siteContent'
import ScreenshotFrame from './ScreenshotFrame'
import SectionHeading from './SectionHeading'

export default function SoftwareShowcase({ onZoom }) {
  const [activeTabId, setActiveTabId] = useState(SHOWCASE_TABS[0].id)

  return (
    <section
      id="showcase"
      className="section-anchor border-t border-[var(--line)] bg-[var(--bg2)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Product Tour" title="Command center dashboard and app screens">
          Real screenshots from the product. Select any image to enlarge it.
        </SectionHeading>

        <div
          role="tablist"
          aria-label="Product screens"
          className="mt-8 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
        >
          {SHOWCASE_TABS.map((tab) => {
            const selected = tab.id === activeTabId
            return (
              <button
                key={tab.id}
                id={`showcase-tab-${tab.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`showcase-panel-${tab.id}`}
                onClick={() => setActiveTabId(tab.id)}
                className={`rounded-lg border px-4 py-2.5 text-[15px] font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 ${
                  selected
                    ? 'theme-btn-primary border-transparent'
                    : 'border-[var(--line)] bg-[var(--card2)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {SHOWCASE_TABS.map((tab) => (
          <div
            key={tab.id}
            role="tabpanel"
            id={`showcase-panel-${tab.id}`}
            aria-labelledby={`showcase-tab-${tab.id}`}
            hidden={tab.id !== activeTabId}
          >
            <p className="mt-6 text-base text-[var(--muted)]">{tab.description}</p>
            <div className="mt-4 grid gap-6 md:grid-cols-3">
              {tab.items.map((item) => (
                <article
                  key={item.title}
                  className="flex min-w-0 flex-col rounded-xl border border-[var(--line)] bg-[var(--card2)] p-4"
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
                  <h3 className="mt-4 text-lg font-semibold text-[var(--text)]">{item.title}</h3>
                  <p className="mt-1 text-base leading-relaxed text-[var(--muted)]">
                    {item.caption}
                  </p>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
