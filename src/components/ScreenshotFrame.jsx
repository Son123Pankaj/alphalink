import { Maximize2 } from 'lucide-react'

/**
 * Renders a product screenshot inside a balanced container without stretching
 * it. `frame` is one of: landscape, modal, mobile (phone bezel) or photo
 * (fills the frame). `tall` shows the screenshot larger and uncropped.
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
  const isPortrait = frame === 'mobile' || frame === 'modal'
  const size = tall ? (isPortrait ? 'h-[360px] sm:h-[400px]' : '') : 'aspect-[16/10]'
  const surface = isPortrait ? 'bg-[var(--bg2)]' : 'bg-[#171716]'

  const image = {
    mobile:
      'h-full w-auto max-w-full rounded-2xl border-[3px] border-neutral-700 bg-white object-contain',
    modal: 'max-h-full max-w-full rounded-md object-contain shadow-lg',
    photo: 'h-full w-full object-cover',
    // Cards crop wide screenshots to a readable size; `tall` shows them whole.
    landscape: tall ? 'h-auto w-full' : 'h-full w-full object-cover object-left-top',
  }[frame]

  return (
    <button
      type="button"
      onClick={() => onZoom?.({ src, alt, title, caption })}
      className={`group relative flex w-full items-center justify-center overflow-hidden rounded-lg border border-[var(--line)] ${surface} ${size} ${
        isPortrait ? 'p-3' : ''
      } transition hover:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]`}
      aria-label={`Enlarge image: ${title || alt}`}
    >
      <img loading="lazy" decoding="async" src={src} alt={alt} className={image} />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2 bottom-2 inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#171716]/85 text-white transition group-hover:bg-[#e96516]"
      >
        <Maximize2 className="h-4 w-4" />
      </span>
    </button>
  )
}
