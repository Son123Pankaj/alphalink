import { useState } from 'react'
import { LIVEFEED_MODES } from '../data/siteContent'
import HeroPanel from './HeroPanel'
import realRoadBg from '../assets/generated/real-road-bg.jpg'
import realCarWhite from '../assets/generated/real-car-white.png'
import realCarBlue from '../assets/generated/real-car-blue.png'
import anprCamera from '../assets/anpr-camera.png'
import indoorHrmsMonitoring from '../assets/indoor-hrms-monitoring.jpg'

export default function LiveFeedCommandWall() {
  const [liveModeId, setLiveModeId] = useState(LIVEFEED_MODES[0].id)

  return (
    <HeroPanel
      title="Camera Monitoring Wall"
      status="AI Advice + Human Check"
      groupLabel="Choose a camera view"
      modes={LIVEFEED_MODES}
      activeId={liveModeId}
      onChange={setLiveModeId}
    >
      <div className="relative mt-3 aspect-[16/9] w-full overflow-hidden rounded-lg border border-[var(--line)] bg-[#171716]">
        {liveModeId !== 'indoor-hrms' && (
          <span className="pointer-events-none absolute right-1.5 bottom-1.5 z-20 rounded-md border border-orange-400/40 bg-neutral-950/85 px-1.5 py-0.5 text-[10px] sm:top-2.5 sm:right-auto sm:bottom-auto sm:left-2.5 sm:px-2 sm:text-xs font-semibold text-orange-300">
            Simulated example
          </span>
        )}

        {liveModeId === 'outdoor-anpr' && (
          <div className="relative h-full w-full overflow-hidden">
            {/* Real Two-Lane Asphalt Road Photograph */}
            <img
              src={realRoadBg}
              alt="Aerial two-lane asphalt highway monitored by ANPR camera"
              className="h-full w-full object-cover brightness-90 contrast-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/35 via-transparent to-slate-950/35" />

            {/* Camera Detection Cone & Vertical Red Laser Tripwire */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[15%] bottom-[8%] left-1/2 z-10 w-24 -translate-x-1/2"
              style={{
                background:
                  'linear-gradient(180deg, rgba(239,68,68,0.22) 0%, rgba(239,68,68,0.04) 100%)',
                clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[15%] bottom-[8%] left-1/2 z-10 w-0.5 -translate-x-1/2 border-l-2 border-dashed border-red-500 shadow-[0_0_8px_rgba(239,68,68,0.9)]"
            />
            <span
              aria-hidden="true"
              className="ai-pulse-box pointer-events-none absolute bottom-[7%] left-1/2 z-10 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.9)]"
            />

            {/* Real Yellow ANPR Camera Mounted at Top of Tripwire */}
            <div className="pointer-events-none absolute top-1 left-1/2 z-20 flex -translate-x-[36%] items-start gap-1.5">
              <img
                src={anprCamera}
                alt="Roadside yellow ANPR speed camera"
                className="h-14 w-auto drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)] sm:h-16"
              />
              <span className="mt-1.5 rounded border border-red-500/70 bg-slate-950/90 px-1.5 py-0.5 text-[10px] font-bold text-red-300 shadow-sm">
                ROAD CAMERA
              </span>
            </div>

            {/* Upper Lane: Real White Sedan Driving Left under AI Detection Box */}
            <div className="ai-drive-left pointer-events-none absolute top-[25%] z-10 w-[26%] min-w-[105px]">
              <div className="mb-1 inline-block whitespace-nowrap rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white sm:text-xs">
                PLATE READ • NO SEAT BELT
              </div>
              <div className="rounded-md border-2 border-dashed border-red-500 bg-red-500/10 p-1 shadow-[0_0_12px_rgba(239,68,68,0.35)]">
                <img
                  src={realCarWhite}
                  alt="White sedan detected for seatbelt violation"
                  className="block h-auto w-full drop-shadow-[0_6px_8px_rgba(0,0,0,0.7)]"
                />
              </div>
            </div>

            {/* Lower Lane: Real Blue Sedan Driving Right under AI Detection Box */}
            <div className="ai-drive-right pointer-events-none absolute top-[57%] z-10 w-[26%] min-w-[105px]">
              <div className="mb-1 inline-block whitespace-nowrap rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white sm:text-xs">
                SPEED: 44 KM/H • OK
              </div>
              <div className="rounded-md border-2 border-dashed border-emerald-400 bg-emerald-500/10 p-1 shadow-[0_0_12px_rgba(16,185,129,0.3)]">
                <img
                  src={realCarBlue}
                  alt="Blue sedan moving within speed limit"
                  className="block h-auto w-full drop-shadow-[0_6px_8px_rgba(0,0,0,0.7)]"
                />
              </div>
            </div>
          </div>
        )}

        {liveModeId === 'sos-radar' && (
          <svg
            viewBox="0 0 420 236"
            className="h-full w-full"
            role="img"
            aria-label="Live 911 SOS and crowd radar command feed"
          >
            <rect width="420" height="236" fill="#171716" />
            <circle cx="155" cy="128" r="34" fill="none" stroke="rgba(56,189,248,0.22)" />
            <circle cx="155" cy="128" r="64" fill="none" stroke="rgba(56,189,248,0.16)" />
            <circle cx="155" cy="128" r="94" fill="none" stroke="rgba(56,189,248,0.1)" />
            <g className="ai-radar-spin" style={{ transformOrigin: '155px 128px' }}>
              <path d="M155 128 L155 34 A94 94 0 0 1 232 76 Z" fill="rgba(56,189,248,0.12)" />
              <line x1="155" y1="128" x2="155" y2="34" stroke="#38bdf8" strokeWidth="1.5" />
            </g>

            <line x1="155" y1="128" x2="265" y2="165" stroke="#f47721" strokeDasharray="5 4" strokeWidth="2" className="ai-dash-flow" />

            <circle cx="155" cy="128" r="14" fill="rgba(239,68,68,0.25)" className="ai-pulse-box" />
            <circle cx="155" cy="128" r="6" fill="#ef4444" />
            <rect x="64" y="88" width="112" height="16" rx="4" fill="#dc2626" />
            <text x="120" y="99" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800">
              SOS RECEIVED
            </text>

            <g className="ai-unit-move">
              <rect x="238" y="152" width="118" height="22" rx="5" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
              <circle cx="250" cy="163" r="4" fill="#10b981" />
              <text x="260" y="166" fill="#a7f3d0" fontSize="9" fontWeight="800">
                RESPONSE UNIT
              </text>
            </g>

            <rect x="286" y="44" width="114" height="74" rx="8" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" strokeDasharray="4 3" />
            <text x="343" y="60" textAnchor="middle" fill="#fde047" fontSize="9" fontWeight="800">
              CROWDED AREA
            </text>
            {[
              [312, 82], [332, 78], [352, 85], [372, 79],
              [320, 100], [344, 98], [366, 102],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r="4"
                fill="#38bdf8"
                className="ai-crowd-bob"
                style={{ animationDelay: `${idx * 0.2}s` }}
              />
            ))}
          </svg>
        )}

        {liveModeId === 'indoor-hrms' && (
          <div className="relative h-full w-full overflow-hidden bg-[#171716]">
            <img
              src={indoorHrmsMonitoring}
              alt="Avyukta CRM AI Powered Indoor Monitoring showing live staff seat dwell, call status, and occupancy"
              className="h-full w-full object-cover object-center"
            />
          </div>
        )}

        <div
          aria-hidden="true"
          className="ai-scanline pointer-events-none absolute inset-x-0 top-0 z-20 h-0.5 bg-gradient-to-r from-transparent via-orange-400 to-transparent opacity-70"
        />
      </div>
    </HeroPanel>
  )
}
