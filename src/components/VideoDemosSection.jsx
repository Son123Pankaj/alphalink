import { useState, useEffect } from 'react'
import { Play, ExternalLink, X, Film, Maximize2, Volume2, RotateCcw } from 'lucide-react'
import { DRIVE_VIDEO_DEMOS } from '../data/siteContent'

export default function VideoDemosSection() {
  const [inlinePlayingIds, setInlinePlayingIds] = useState({})
  const [theaterVideo, setTheaterVideo] = useState(null)

  useEffect(() => {
    if (!theaterVideo) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setTheaterVideo(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [theaterVideo])

  const startInline = (id) => {
    setInlinePlayingIds((prev) => ({ ...prev, [id]: true }))
  }

  const resetInline = (id) => {
    setInlinePlayingIds((prev) => ({ ...prev, [id]: false }))
  }

  return (
    <section
      id="demos"
      className="section-anchor border-b border-[var(--line)] bg-[var(--bg)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-wider text-[var(--gold)] uppercase">
            Live Product Demos &amp; Walkthroughs
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            Watch 911 Emergency CAD &amp; Command Center Demos
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Click Play directly inside any video card to watch the embedded recording inline, open
            theater mode, or view the source file in Google Drive.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {DRIVE_VIDEO_DEMOS.map((video) => {
            const isInlinePlaying = Boolean(inlinePlayingIds[video.id])

            return (
              <article
                key={video.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-5 shadow-xs transition hover:border-[var(--accent-border)] sm:p-6"
              >
                <div>
                  {/* Header badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-[11px] font-bold text-[var(--gold)]">
                      <Film className="h-3.5 w-3.5" />
                      <span>{video.badge}</span>
                    </span>
                    <span className="rounded-md border border-[var(--line)] bg-[var(--bg)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--muted)]">
                      {video.platformTag}
                    </span>
                  </div>

                  {/* Open Video Player Viewport on Card */}
                  <div className="mt-4 overflow-hidden rounded-xl border border-[var(--accent-border)] bg-[#05060a] shadow-md">
                    {/* Slim Player Top Bar */}
                    <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#0d111a] px-3 py-2 text-[11px] text-slate-200">
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="h-2 w-2 shrink-0 rounded-full bg-red-500 ai-pulse-box" />
                        <span className="truncate font-mono font-semibold text-[#e9cc93]">
                          {video.fileName}
                        </span>
                        <span className="hidden rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-300 sm:inline">
                          HD MP4
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        {isInlinePlaying && (
                          <button
                            type="button"
                            onClick={() => resetInline(video.id)}
                            aria-label={`Reset ${video.title} preview`}
                            className="inline-flex items-center gap-1 rounded border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-slate-200 transition hover:border-[#e9cc93]/50 hover:text-[#e9cc93]"
                          >
                            <RotateCcw className="h-2.5 w-2.5" />
                            <span>Reset</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setTheaterVideo(video)}
                          aria-label={`Expand ${video.title} in theater player`}
                          className="inline-flex items-center gap-1 rounded border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-slate-200 transition hover:border-[#e9cc93]/50 hover:text-[#e9cc93]"
                        >
                          <Maximize2 className="h-3 w-3" />
                          <span>Theater</span>
                        </button>
                      </div>
                    </div>

                    {/* 16:9 Interactive Video Stage */}
                    <div className="relative aspect-video w-full overflow-hidden bg-[#05060a]">
                      {isInlinePlaying ? (
                        <iframe
                          title={video.title}
                          src={`${video.previewUrl}?autoplay=1`}
                          allow="autoplay; fullscreen"
                          allowFullScreen
                          className="h-full w-full border-0"
                        />
                      ) : (
                        <div className="group relative h-full w-full select-none">
                          {/* Authentic real visual frames inside video player */}
                          {video.previewKind === 'mobile-cad' ? (
                            <div className="grid h-full w-full grid-cols-12 gap-1.5 bg-[#070b14] p-2">
                              <div className="relative col-span-8 overflow-hidden rounded-lg border border-white/10 bg-[#0b111e]">
                                <img
                                  loading="lazy"
                                  decoding="async"
                                  src={video.posterImage}
                                  alt={video.title}
                                  className="h-full w-full object-cover object-top brightness-90 transition duration-500 group-hover:scale-[1.02]"
                                />
                                <span className="absolute top-2 left-2 rounded bg-red-600/95 px-2 py-0.5 font-mono text-[8px] font-extrabold text-white">
                                  911 CAD MAP • LIVE GPS POP
                                </span>
                              </div>
                              <div className="relative col-span-4 overflow-hidden rounded-lg border border-white/15 bg-[#0b111e]">
                                <img
                                  loading="lazy"
                                  decoding="async"
                                  src={video.secondaryImage}
                                  alt="911 Mobile SOS App screen"
                                  className="h-full w-full object-cover object-top brightness-95 transition duration-500 group-hover:scale-[1.03]"
                                />
                                <span className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-slate-950/90 px-1.5 py-0.5 font-mono text-[7px] font-bold text-[#e9cc93]">
                                  iOS + Android SOS
                                </span>
                              </div>
                            </div>
                          ) : (
                            <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-1 bg-[#070b14] p-1.5">
                              {video.camFrames?.map((cam) => (
                                <div
                                  key={cam.label}
                                  className="relative overflow-hidden rounded border border-white/10 bg-[#0b111e]"
                                >
                                  <img
                                    loading="lazy"
                                    decoding="async"
                                    src={cam.img}
                                    alt={cam.label}
                                    className="h-full w-full object-cover brightness-90 transition duration-500 group-hover:scale-[1.03]"
                                  />
                                  <span className="absolute top-1 left-1 rounded bg-slate-950/85 px-1.5 py-0.5 font-mono text-[7px] font-bold text-sky-300">
                                    {cam.label}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Video Darkening Gradient + Scanline */}
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/20" />
                          <div
                            aria-hidden="true"
                            className="ai-scanline pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-sky-400 to-transparent opacity-60"
                          />

                          {/* Centered Play Trigger covering the open player */}
                          <button
                            type="button"
                            onClick={() => startInline(video.id)}
                            aria-label={`Play ${video.title} inline`}
                            className="absolute inset-0 flex flex-col items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e9cc93]"
                          >
                            <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#e9cc93] bg-black/75 text-[#e9cc93] shadow-[0_0_24px_rgba(0,0,0,0.7)] transition duration-200 group-hover:scale-110 group-hover:bg-[#e9cc93] group-hover:text-[#171611]">
                              <Play className="ml-0.5 h-6 w-6 fill-current" />
                            </span>
                            <span className="mt-2 rounded-full border border-white/20 bg-black/75 px-3 py-0.5 font-mono text-[10px] font-bold tracking-wider text-white uppercase backdrop-blur-xs">
                              Click to Play Video ({video.duration})
                            </span>
                          </button>

                          {/* Realistic Video Player Bottom Control & Progress Bar */}
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-3 pb-2.5 pt-4">
                            <div className="mb-1.5 h-1 w-full overflow-hidden rounded-full bg-white/25">
                              <div className="h-full w-[28%] rounded-full bg-red-500" />
                            </div>
                            <div className="flex items-center justify-between text-[10px] font-medium text-slate-200">
                              <div className="flex items-center gap-2">
                                <Play className="h-3 w-3 fill-current text-white" />
                                <Volume2 className="h-3 w-3 text-slate-300" />
                                <span className="font-mono text-[10px] text-slate-200">
                                  00:18 / {video.duration}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 font-mono text-[9px] text-slate-300">
                                <span className="rounded bg-white/15 px-1.5 py-0.5 font-bold text-white">
                                  1080p
                                </span>
                                <Maximize2 className="h-3 w-3" />
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-[var(--text)]">{video.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                    {video.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-4">
                  <button
                    type="button"
                    onClick={() => startInline(video.id)}
                    className="theme-btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition sm:text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
                  >
                    <Play className="h-4 w-4" />
                    <span>{isInlinePlaying ? 'Playing on Card' : 'Play Video Inline'}</span>
                  </button>

                  <a
                    href={video.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 py-2.5 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent-border)] hover:text-[var(--gold)] sm:text-sm"
                  >
                    <span>Open in Google Drive</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {theaterVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={theaterVideo.title}
          onClick={() => setTheaterVideo(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-[var(--accent-border)] bg-[var(--card2)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-5 py-3.5">
              <div className="min-w-0">
                <h3 className="truncate text-sm font-bold text-[var(--text)]">
                  {theaterVideo.title}
                </h3>
                <p className="truncate text-xs text-[var(--muted)]">
                  {theaterVideo.fileName} · {theaterVideo.platformTag}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTheaterVideo(null)}
                aria-label="Close video player"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--bg)] text-[var(--text)] transition hover:border-[var(--accent-border)] hover:text-[var(--gold)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="aspect-video w-full bg-[#05060a]">
              <iframe
                title={theaterVideo.title}
                src={theaterVideo.previewUrl}
                allow="autoplay; fullscreen"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
