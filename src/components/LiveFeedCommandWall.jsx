import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { LIVEFEED_MODES } from '../data/siteContent'
import realRoadBg from '../assets/generated/real-road-bg.jpg'
import realCarWhite from '../assets/generated/real-car-white.png'
import realCarBlue from '../assets/generated/real-car-blue.png'
import anprCamera from '../assets/anpr-camera.png'
import indoorHrmsMonitoring from '../assets/indoor-hrms-monitoring.jpg'

export default function LiveFeedCommandWall() {
  const [liveModeId, setLiveModeId] = useState(LIVEFEED_MODES[0].id)
  const activeMode = LIVEFEED_MODES.find((m) => m.id === liveModeId) || LIVEFEED_MODES[0]

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[var(--accent-border)] bg-[#0b0d14] p-4 text-[#f5efe4] shadow-(--shadow) sm:p-5">
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-red-500 ai-pulse-box" />
          <span className="text-xs font-bold tracking-wider text-[#e9cc93] uppercase">
            Avyukta LiveFeed™ Command Wall
          </span>
        </div>
        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
          {activeMode.status}
        </span>
      </div>

      {/* 3 Mode Switcher Pills */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {LIVEFEED_MODES.map((mode) => (
          <button
            key={mode.id}
            type="button"
            onClick={() => setLiveModeId(mode.id)}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
              liveModeId === mode.id
                ? 'bg-[#e9cc93] text-[#171611]'
                : 'border border-white/15 bg-white/5 text-[#a9a397] hover:text-white'
            }`}
          >
            {mode.label}
          </button>
        ))}
      </div>

      {/* Live Animated Telemetry Viewport */}
      <div className="relative mt-3 aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#070b14]">
        {/* Top telemetry badge */}
        <div className="pointer-events-none absolute top-2.5 left-3 z-20 rounded-md border border-sky-400/40 bg-slate-950/85 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-sky-300 backdrop-blur-xs">
          AVYUKTA EDGE AI • 30 FPS • LIVE TELEMETRY
        </div>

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
              <span className="mt-1.5 rounded border border-red-500/70 bg-slate-950/90 px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-red-300 shadow-sm">
                ANPR CAM
              </span>
            </div>

            {/* Upper Lane: Real White Sedan Driving Left under AI Detection Box */}
            <div className="ai-drive-left pointer-events-none absolute top-[25%] z-10 w-[26%] min-w-[105px]">
              <div className="mb-1 inline-block whitespace-nowrap rounded bg-red-600 px-1.5 py-0.5 font-mono text-[8px] font-extrabold text-white shadow-md sm:text-[9px]">
                ANPR: RJ14 CO 9876 • NO SEATBELT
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
              <div className="mb-1 inline-block whitespace-nowrap rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[8px] font-extrabold text-white shadow-md sm:text-[9px]">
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
            <rect width="420" height="236" fill="#070b14" />
            <circle cx="155" cy="128" r="34" fill="none" stroke="rgba(56,189,248,0.22)" />
            <circle cx="155" cy="128" r="64" fill="none" stroke="rgba(56,189,248,0.16)" />
            <circle cx="155" cy="128" r="94" fill="none" stroke="rgba(56,189,248,0.1)" />
            <g className="ai-radar-spin" style={{ transformOrigin: '155px 128px' }}>
              <path d="M155 128 L155 34 A94 94 0 0 1 232 76 Z" fill="rgba(56,189,248,0.12)" />
              <line x1="155" y1="128" x2="155" y2="34" stroke="#38bdf8" strokeWidth="1.5" />
            </g>

            <line x1="155" y1="128" x2="265" y2="165" stroke="#e9cc93" strokeDasharray="5 4" strokeWidth="2" className="ai-dash-flow" />

            <circle cx="155" cy="128" r="14" fill="rgba(239,68,68,0.25)" className="ai-pulse-box" />
            <circle cx="155" cy="128" r="6" fill="#ef4444" />
            <rect x="64" y="88" width="112" height="16" rx="4" fill="#dc2626" />
            <text x="120" y="99" textAnchor="middle" fill="#fff" fontSize="7.4" fontWeight="800" fontFamily="monospace">
              911 SOS #INC-2026-084
            </text>

            <g className="ai-unit-move">
              <rect x="238" y="152" width="118" height="22" rx="5" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
              <circle cx="250" cy="163" r="4" fill="#10b981" />
              <text x="260" y="166" fill="#a7f3d0" fontSize="7.2" fontWeight="800" fontFamily="monospace">
                UNIT #04 • 1.4 KM
              </text>
            </g>

            <rect x="286" y="44" width="114" height="74" rx="8" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" strokeDasharray="4 3" />
            <text x="343" y="60" textAnchor="middle" fill="#fde047" fontSize="7" fontWeight="800" fontFamily="monospace">
              CROWD: 1,428 • 3.8/m²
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
          <div className="relative h-full w-full overflow-hidden bg-[#060a14]">
            <img
              src={indoorHrmsMonitoring}
              alt="Avyukta CRM AI Powered Indoor Monitoring showing live staff seat dwell, call status, and occupancy"
              className="h-full w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 bg-gradient-to-t from-slate-950/95 via-slate-950/70 to-transparent px-3 py-2 font-mono text-[9px] text-slate-200">
              <span className="font-bold text-[#e9cc93]">
                STAFF ACTIVE: 11/11 • AVG DWELL: 1h 28m
              </span>
              <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-bold text-emerald-300 ring-1 ring-emerald-400/40">
                4-STAGE QC: PCB → SUB-ASSY → BURN-IN → 100% QC
              </span>
            </div>
          </div>
        )}

        <div
          aria-hidden="true"
          className="ai-scanline pointer-events-none absolute inset-x-0 top-0 z-20 h-0.5 bg-gradient-to-r from-transparent via-sky-400 to-transparent opacity-70"
        />
      </div>

      {/* Bottom pipeline & verification footer */}
      <div className="mt-3 space-y-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-[11px]">
        <p className="font-mono font-semibold text-[#e9cc93]">
          ACTIVE PIPELINE: {activeMode.pipeline}
        </p>
        <p className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
          <span>ADVISORY AI + HUMAN VERIFICATION ENABLED</span>
        </p>
      </div>
    </div>
  )
}
