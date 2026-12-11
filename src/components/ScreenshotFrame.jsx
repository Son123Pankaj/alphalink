import { Maximize2 } from 'lucide-react'

/**
 * Renders a verified product screenshot inside a balanced container without
 * stretching or distorting its aspect ratio. Mobile screenshots render inside
 * a clean phone bezel and can optionally use a taller portrait stage.
 */
export default function ScreenshotFrame({
  src,
  alt,
  frame = 'landscape',
  tall = false,
  onZoom,
  title,
  caption,
}) {
  const isMobile = frame === 'mobile'
  const isModal = frame === 'modal'

  const containerAspect = tall
    ? isMobile
      ? 'h-[300px] sm:h-[350px]'
      : 'aspect-[16/10]'
    : 'aspect-[16/10]'

  const containerSurface = isMobile || isModal
    ? 'bg-[var(--bg)]'
    : 'bg-[#0b0d14]'

  return (
    <button
      type="button"
      onClick={() => onZoom?.({ src, alt, title, caption })}
      className={`group relative block w-full overflow-hidden rounded-xl border border-[var(--line)] ${containerSurface} ${containerAspect} text-left transition hover:border-[var(--gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]`}
      aria-label={`Inspect ${title || alt}`}
    >
      <div className={`flex h-full w-full items-center justify-center ${isMobile ? 'p-3' : 'p-2'}`}>
        {isMobile ? (
          <div className="flex h-full items-center justify-center overflow-hidden rounded-[18px] border-2 border-slate-700/80 bg-white shadow-lg transition-transform duration-300 group-hover:scale-[1.02]">
            <img
              loading="lazy"
              decoding="async"
              src={src}
              alt={alt}
              className="h-full w-auto max-w-full object-contain"
            />
          </div>
        ) : (
          <img
            loading="lazy"
            decoding="async"
            src={src}
            alt={alt}
            className={`max-h-full max-w-full rounded-md object-contain transition-transform duration-300 group-hover:scale-[1.02] ${
              isModal ? 'shadow-xl' : ''
            }`}
          />
        )}
      </div>

      <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md border border-[var(--accent-border)] bg-[#0b0d14]/90 px-2 py-1 text-[11px] font-medium text-[#f5efe4] opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        <Maximize2 className="h-3 w-3 text-[#e9cc93]" />
        Preview
      </span>
    </button>
  )
}
