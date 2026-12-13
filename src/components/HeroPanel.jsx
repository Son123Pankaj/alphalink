import { CheckCircle2 } from 'lucide-react'

/** Shared frame for both hero views, so they keep the same size, tabs and text. */
export default function HeroPanel({ title, status, modes, activeId, onChange, groupLabel, children }) {
  const activeMode = modes.find((m) => m.id === activeId) || modes[0]

  return (
    <div className="relative overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--card2)] p-3 text-[var(--text)] shadow-sm sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-3">
        <p className="flex items-center gap-2.5 text-base font-semibold text-[var(--text)]">
          <span aria-hidden="true" className="ai-pulse-box h-2 w-2 rounded-full bg-red-500" />
          {title}
        </p>
        <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-0.5 text-sm font-semibold text-[var(--accent)]">
          {status}
        </span>
      </div>

      <div role="group" aria-label={groupLabel} className="mt-3 flex flex-wrap gap-2">
        {modes.map((mode, index) => (
          <button
            key={mode.id}
            type="button"
            aria-pressed={activeId === mode.id}
            onClick={() => onChange(mode.id)}
            className={`rounded-md border px-3 py-1.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
              activeId === mode.id
                ? 'theme-btn-primary border-transparent'
                : 'border-[var(--line)] text-[var(--muted)] hover:text-[var(--accent)]'
            }`}
          >
            {index + 1}. {mode.label}
          </button>
        ))}
      </div>

      {children}

      <div className="mt-3 rounded-lg border border-[var(--line)] bg-[var(--bg2)] px-4 py-3 text-sm leading-relaxed">
        <p className="font-semibold text-[var(--accent)]">{activeMode.flow}</p>
        <p className="mt-1 flex items-start gap-2 text-[var(--muted)]">
          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--brand)]" aria-hidden="true" />
          {activeMode.note}
        </p>
      </div>
    </div>
  )
}
