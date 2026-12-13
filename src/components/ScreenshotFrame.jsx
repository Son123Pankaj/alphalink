import { Maximize2 } from 'lucide-react'

/**
 * Renders a product screenshot inside a balanced container without stretching
 * it. `frame` is one of: landscape, modal, mobile (phone bezel) or photo
 * (fills the frame). `tall` shows the screenshot larger and uncropped.
 * `fill` covers the parent edge to edge; the parent then supplies the height,
 * border and rounded corners. `crop` (with `fill`) trims the empty margins
 * inside a wide screenshot, in image pixels. The panel takes the proportions of
 * what is left, so all of the content shows with no bars around it.
 */
export default function ScreenshotFrame({
  src,
  alt,
  frame = 'landscape',
  tall = false,
  fill = false,
  crop,
  onZoom,
  title,
  caption,
}) {
  const isPortrait = frame === 'mobile' || frame === 'modal'
  const size = fill
    ? 'h-full focus-visible:ring-inset'
    : `rounded-lg border border-[var(--line)] hover:border-[var(--accent)] ${
        tall ? (isPortrait ? 'h-[360px] sm:h-[400px]' : '') : 'aspect-[16/10]'
      }`
  const surface = !isPortrait
    ? 'bg-[#171716]'
    : fill
      ? 'bg-[var(--accent-soft)]'
      : 'bg-[var(--bg2)]'

  // Scale so left..right of the crop fills the width, then shift it into place.
  const cropStyle = fill && crop && {
    width: `${(crop.width / (crop.right - crop.left)) * 100}%`,
    transform: `translate(${(-crop.left / crop.width) * 100}%, ${(-crop.top / crop.height) * 100}%)`,
  }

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
      className={`group relative flex w-full items-center justify-center overflow-hidden ${surface} ${size} ${
        isPortrait ? (fill ? 'p-5' : 'p-3') : ''
      } transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]`}
      style={
        cropStyle
          ? { aspectRatio: `${crop.right - crop.left} / ${crop.bottom - crop.top}`, height: 'auto' }
          : undefined
      }
      aria-label={`Enlarge image: ${title || alt}`}
    >
      <img
        loading="lazy"
        decoding="async"
        src={src}
        alt={alt}
        className={cropStyle ? 'absolute top-0 left-0 h-auto max-w-none' : image}
        style={cropStyle || undefined}
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2 bottom-2 inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#171716]/85 text-white transition group-hover:bg-[#e96516]"
      >
        <Maximize2 className="h-4 w-4" />
      </span>
    </button>
  )
}
