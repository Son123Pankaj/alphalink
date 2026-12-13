import { useState } from 'react'
import { Building2, MapPin, Truck } from 'lucide-react'
import { COMMAND_CENTER_MODES } from '../data/siteContent'
import HeroPanel from './HeroPanel'

const MAP_ITEMS = [
  { label: 'Incidents', icon: MapPin },
  { label: 'Response stations', icon: Building2 },
  { label: 'Response units', icon: Truck },
]

const zoomButton =
  'cursor-zoom-in rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]'

export default function CommandCenterWall({ onZoom }) {
  const [modeId, setModeId] = useState(COMMAND_CENTER_MODES[0].id)
  const { images } = COMMAND_CENTER_MODES.find((m) => m.id === modeId)

  return (
    <HeroPanel
      title="Live Command Center"
      status="Real Product Screens"
      groupLabel="Choose a command center view"
      modes={COMMAND_CENTER_MODES}
      activeId={modeId}
      onChange={setModeId}
    >
      {/* Same 16:9 picture area as Camera Monitoring; on phones it grows to fit the images */}
      <div className="relative mt-3 w-full overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--bg2)] sm:aspect-[16/9]">
        {images.length === 1 ? (
          <div className="flex flex-col sm:absolute sm:inset-0">
            <button
              type="button"
              onClick={() => onZoom?.(images[0])}
              className={`block w-full ${zoomButton}`}
              aria-label={`Enlarge screenshot: ${images[0].title}`}
            >
              <img
                src={images[0].src}
                srcSet={images[0].srcSet}
                sizes="(min-width: 1024px) 50vw, 100vw"
                alt={images[0].alt}
                width={images[0].width}
                height={images[0].height}
                className="block h-auto w-full"
              />
            </button>
            <ul className="grid flex-1 grid-cols-3 gap-2 p-2 sm:gap-3 sm:p-3">
              {MAP_ITEMS.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="flex flex-col items-center justify-center gap-1 rounded-lg border border-[var(--line)] bg-[var(--card2)] px-1 py-2 text-center text-sm leading-tight font-semibold sm:text-base"
                >
                  <Icon className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2 p-2 sm:absolute sm:inset-0 sm:gap-5 sm:p-3">
            {images.map((image) => (
              <button
                key={image.title}
                type="button"
                onClick={() => onZoom?.(image)}
                className={`min-w-0 flex-1 sm:h-full sm:flex-none ${zoomButton}`}
                aria-label={`Enlarge screenshot: ${image.title}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="block h-auto w-full rounded-lg ring-1 ring-black/10 ring-inset sm:h-full sm:w-auto"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </HeroPanel>
  )
}
