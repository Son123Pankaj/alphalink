import { useEffect, useRef, useState } from 'react'
import { ExternalLink, LoaderCircle, Maximize2, Play, RotateCcw, X } from 'lucide-react'
import { VIDEO_DEMOS } from '../data/siteContent'
import SectionHeading from './SectionHeading'

const SECONDARY_BUTTON =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--line)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]'

function VideoPoster({ video }) {
  if (video.previewKind === 'mobile-cad') {
    return (
      <div className="grid h-full w-full grid-cols-12 gap-1.5 p-2">
        <img
          loading="lazy"
          decoding="async"
          src={video.posterImage}
          alt=""
          className="col-span-8 h-full w-full rounded-md object-cover object-left-top"
        />
        <img
          loading="lazy"
          decoding="async"
          src={video.secondaryImage}
          alt=""
          className="col-span-4 h-full w-full rounded-md object-cover object-top"
        />
      </div>
    )
  }
  return (
    <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-1.5 p-2">
      {video.camFrames.map((cam) => (
        <div key={cam.label} className="relative overflow-hidden rounded-md">
          <img
            loading="lazy"
            decoding="async"
            src={cam.img}
            alt=""
            className="h-full w-full object-cover"
          />
          <span className="absolute top-1.5 left-1.5 rounded bg-[#171716]/85 px-1.5 py-0.5 text-[11px] font-medium text-white">
            {cam.label}
          </span>
        </div>
      ))}
    </div>
  )
}

// The portrait video was recorded on a phone, so it gets a tall player
const playerSize = (video) => (video.portrait ? 'h-[min(72vh,620px)]' : 'aspect-video')

/** Plays the video with the browser's own controls; the poster covers loading. */
function VideoPlayer({ video }) {
  const [ready, setReady] = useState(false)

  return (
    <div className="relative h-full w-full overflow-hidden">
      <video
        src={video.src}
        aria-label={video.title}
        controls
        autoPlay
        playsInline
        onLoadedData={() => setReady(true)}
        className="h-full w-full bg-black object-contain"
      />
      {!ready && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#171716]">
          <VideoPoster video={video} />
          <div
            role="status"
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#171716]/75 text-white"
          >
            <LoaderCircle className="h-10 w-10 animate-spin" aria-hidden="true" />
            <span className="text-base font-semibold">Loading video…</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default function VideoDemosSection() {
  const [inlinePlayingIds, setInlinePlayingIds] = useState({})
  const [theaterVideo, setTheaterVideo] = useState(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!theaterVideo) return
    const opener = document.activeElement
    closeRef.current?.focus()
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setTheaterVideo(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      opener?.focus?.()
    }
  }, [theaterVideo])

  const setInline = (id, playing) => {
    setInlinePlayingIds({ [id]: playing }) // one video at a time
  }

  return (
    <section id="demos" className="section-anchor bg-[var(--bg2)] pb-16 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Video Demos" title="Watch how it works">
          Recordings of the product in use.
        </SectionHeading>

        <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
          {VIDEO_DEMOS.map((video) => {
            const isPlaying = Boolean(inlinePlayingIds[video.id])
            return (
              <article
                key={video.id}
                className="flex min-w-0 flex-col rounded-xl border border-[var(--line)] bg-[var(--card2)] p-4 sm:p-5"
              >
                <div
                  className={`relative w-full overflow-hidden rounded-lg bg-[#171716] ${
                    isPlaying ? playerSize(video) : 'aspect-video'
                  }`}
                >
                  {isPlaying ? (
                    <VideoPlayer video={video} />
                  ) : (
                    <>
                      <VideoPoster video={video} />
                      <button
                        type="button"
                        onClick={() => setInline(video.id, true)}
                        aria-label={`Play video: ${video.title}`}
                        className="group absolute inset-0 flex items-center justify-center rounded-lg bg-[#171716]/45 transition hover:bg-[#171716]/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
                      >
                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#e96516] shadow-lg transition group-hover:scale-105">
                          <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                        </span>
                      </button>
                    </>
                  )}
                </div>

                <p className="mt-4 text-sm font-medium text-[var(--accent)]">{video.platformTag}</p>
                <h3 className="mt-0.5 text-lg font-semibold text-[var(--text)]">{video.title}</h3>
                <p className="mt-1 mb-5 text-base leading-relaxed text-[var(--muted)]">
                  {video.description}
                </p>

                <div className="mt-auto flex flex-wrap items-center gap-3">
                  {isPlaying ? (
                    <button
                      type="button"
                      onClick={() => setInline(video.id, false)}
                      className={SECONDARY_BUTTON}
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Stop Video</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setInline(video.id, true)}
                      className="theme-btn-primary inline-flex items-center justify-center gap-2 rounded-lg border border-transparent px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
                    >
                      <Play className="h-4 w-4" aria-hidden="true" />
                      <span>Play Video</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setInlinePlayingIds({}) // never two players at once
                      setTheaterVideo(video)
                    }}
                    aria-label={`Larger View: ${video.title}`}
                    className={SECONDARY_BUTTON}
                  >
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    <span>Larger View</span>
                  </button>
                  <a
                    href={video.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={SECONDARY_BUTTON}
                  >
                    <span>Google Drive</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {theaterVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={theaterVideo.title}
          onClick={() => setTheaterVideo(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--card2)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-5 py-3.5">
              <h3 className="min-w-0 truncate text-base font-semibold text-[var(--text)]">
                {theaterVideo.title}
              </h3>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setTheaterVideo(null)}
                aria-label="Close video player"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className={`w-full bg-[#171716] ${playerSize(theaterVideo)}`}>
              <VideoPlayer key={theaterVideo.id} video={theaterVideo} />
            </div>
            <p className="px-5 py-3 text-sm text-[var(--muted)]">
              Video not playing?{' '}
              <a
                href={theaterVideo.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded font-semibold text-[var(--accent)] underline underline-offset-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                Open it in Google Drive
              </a>
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
