import { X } from 'lucide-react'
import PreviewDialog from './PreviewDialog'

export default function LightboxModal({ item, onClose }) {
  if (!item) return null

  return (
    <PreviewDialog label={item.title || 'Screenshot preview'} onClose={onClose} maxWidth="max-w-5xl">
      <div
        className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--card2)] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-5 py-3.5">
          <div className="min-w-0">
            {item.title && (
              <h3 className="truncate text-base font-semibold text-[var(--text)]">{item.title}</h3>
            )}
            {item.caption && (
              <p className="text-sm text-[var(--muted)]">{item.caption}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--bg2)] text-[var(--text)] transition hover:border-[var(--accent-border)] hover:text-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            aria-label="Close preview"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[#171716] p-3 sm:p-6">
          <img
            src={item.src}
            alt={item.alt}
            className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain"
          />
        </div>
      </div>
    </PreviewDialog>
  )
}
