import realSeatbeltMobile from '../assets/generated/real-seatbelt-mobile.jpg'
import realRedLightIntersection from '../assets/generated/real-red-light-intersection.jpg'
import realFireWarehouse from '../assets/generated/real-fire-warehouse.jpg'
import realWeaponCorridor from '../assets/generated/real-weapon-corridor.jpg'
import realCrowdPlaza from '../assets/generated/real-crowd-plaza.jpg'
import realLitteringStreet from '../assets/generated/real-littering-street.jpg'
import realDuiHighway from '../assets/generated/real-dui-highway.jpg'
import realWatchlistToll from '../assets/generated/real-watchlist-toll.jpg'
import realCarWhite from '../assets/generated/real-car-white.png'
import realCarBlue from '../assets/generated/real-car-blue.png'

/**
 * Renders animated AI-CCTV detection viewports for all 8 Outdoor Vision
 * & Public Safety scenarios over photorealistic surveillance imagery.
 */
export default function BreachDetectionVisual({ scenarioId }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[#0b1322]">
      {scenarioId === 'seatbelt-mobile' && (
        <div className="relative h-full w-full">
          <img
            loading="lazy"
            decoding="async"
            src={realSeatbeltMobile}
            alt="Traffic camera capture showing driver without seatbelt using mobile phone with license plate RJ14 CX 4589"
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/35 via-transparent to-slate-950/25" />

          <span className="pointer-events-none absolute top-2 left-2 rounded bg-sky-600/95 px-2 py-0.5 font-mono text-[8px] font-bold text-white shadow-xs">
            CAM_01 • CABIN OCR LIVE
          </span>

          <span className="ai-pulse-box pointer-events-none absolute top-[14%] left-[25%] rounded bg-red-600 px-1.5 py-0.5 font-mono text-[8px] font-extrabold text-white shadow-md">
            NO SEATBELT + MOBILE [98.4%]
          </span>
          <div
            aria-hidden="true"
            className="ai-pulse-box pointer-events-none absolute top-[24%] left-[36%] h-[20%] w-[14%] border-2 border-red-500 shadow-[0_0_8px_rgba(239,68,68,0.85)]"
          >
            <div className="absolute top-[22%] right-[12%] h-[42%] w-[30%] border border-amber-400" />
          </div>

          <div
            aria-hidden="true"
            className="ai-pulse-box pointer-events-none absolute top-[76%] left-[41.5%] h-[9%] w-[16%] rounded-xs border-2 border-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.85)]"
          />
        </div>
      )}

      {scenarioId === 'red-light-speed' && (
        <div className="relative h-full w-full overflow-hidden">
          <img
            loading="lazy"
            decoding="async"
            src={realRedLightIntersection}
            alt="Overhead city intersection CCTV showing red signal, white stop line, and zebra crosswalk"
            className="h-full w-full object-cover brightness-95 contrast-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/35 via-transparent to-slate-950/30" />

          <span className="pointer-events-none absolute top-2 left-2 z-20 rounded bg-slate-950/85 px-2 py-0.5 font-mono text-[8px] font-bold text-slate-100 ring-1 ring-white/20">
            SIGNAL_JN_04 • RLVD + RADAR
          </span>

          {/* Pulsing red signal lock at top-right */}
          <span
            aria-hidden="true"
            className="ai-pulse-box pointer-events-none absolute top-[5.5%] left-[80.5%] h-5 w-5 rounded-full border-2 border-red-500 shadow-[0_0_12px_rgba(239,68,68,0.95)]"
          />

          {/* Red enforcement tripwire overlay along the real white stop line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[50%] right-[10%] left-[8%] h-0.5 bg-red-500/90 shadow-[0_0_10px_rgba(239,68,68,0.95)]"
          />

          {/* Real top-down sedan crossing the red stop line */}
          <div className="ai-car-cross pointer-events-none absolute top-[35%] left-[37%] z-10 flex w-[27%] flex-col items-center">
            <span className="mb-1 whitespace-nowrap rounded bg-red-600 px-1.5 py-0.5 font-mono text-[7.5px] font-extrabold text-white shadow-md">
              RED LIGHT + 86 KM/H [LIMIT 50]
            </span>
            <div className="flex h-16 w-12 items-center justify-center rounded border-2 border-dashed border-red-500 bg-red-500/15 shadow-[0_0_12px_rgba(239,68,68,0.5)]">
              <img
                loading="lazy"
                decoding="async"
                src={realCarWhite}
                alt="Sedan crossing red signal stop line"
                className="w-14 max-w-none rotate-90 drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]"
              />
            </div>
          </div>
        </div>
      )}

      {scenarioId === 'fire-smoke' && (
        <div className="relative h-full w-full overflow-hidden">
          <img
            loading="lazy"
            decoding="async"
            src={realFireWarehouse}
            alt="Warehouse loading bay CCTV showing early fire flames and rising dark smoke plume"
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/35 via-transparent to-slate-950/25" />

          <span className="pointer-events-none absolute top-2 left-2 rounded bg-slate-950/85 px-2 py-0.5 font-mono text-[8px] font-bold text-amber-300 ring-1 ring-amber-400/40">
            CAM_07 • EARLY FIRE VISION
          </span>

          <span className="ai-pulse-box pointer-events-none absolute top-[12%] left-[44%] rounded bg-orange-600 px-1.5 py-0.5 font-mono text-[8px] font-extrabold text-white shadow-md">
            FIRE &amp; SMOKE DETECTED [98.4%]
          </span>

          {/* AI bounding frame locked over the burning bay & smoke plume */}
          <div
            aria-hidden="true"
            className="ai-pulse-box pointer-events-none absolute top-[24%] left-[56%] h-[40%] w-[18%] rounded-xs border-2 border-dashed border-orange-400 bg-orange-500/10 shadow-[0_0_14px_rgba(249,115,22,0.7)]"
          />
        </div>
      )}

      {scenarioId === 'weapon-intrusion' && (
        <div className="relative h-full w-full overflow-hidden">
          <img
            loading="lazy"
            decoding="async"
            src={realWeaponCorridor}
            alt="Security corridor CCTV capture showing armed trespasser with handgun"
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/35 via-transparent to-slate-950/25" />

          <span className="pointer-events-none absolute top-2 left-2 rounded bg-slate-950/85 px-2 py-0.5 font-mono text-[8px] font-bold text-red-300 ring-1 ring-red-500/40">
            TRANSIT_GATE_02 • ARMED ALERT
          </span>

          <span className="ai-pulse-box pointer-events-none absolute top-[19%] left-[31%] rounded bg-red-600 px-1.5 py-0.5 font-mono text-[8px] font-extrabold text-white shadow-md">
            WEAPON DETECTED • P1 ESCALATE
          </span>

          {/* Person tracking box + tight weapon sub-ROI */}
          <div
            aria-hidden="true"
            className="ai-pulse-box pointer-events-none absolute top-[30%] left-[43.5%] h-[36%] w-[10%] border-2 border-red-500 shadow-[0_0_12px_rgba(239,68,68,0.8)]"
          >
            <div className="absolute top-[50%] left-[6%] h-[22%] w-[36%] border-2 border-amber-400 bg-amber-400/15 shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
          </div>
        </div>
      )}

      {scenarioId === 'crowd-headcount' && (
        <div className="relative h-full w-full overflow-hidden">
          <img
            loading="lazy"
            decoding="async"
            src={realCrowdPlaza}
            alt="Overhead transit plaza CCTV capture with dense pedestrian crowd"
            className="h-full w-full object-cover brightness-95"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/40 via-transparent to-slate-950/35" />

          {/* Polygon ROI geofence & live crowd head tracking nodes */}
          <svg
            viewBox="0 0 320 180"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <polygon
              points="46,72 248,62 292,164 20,164"
              fill="rgba(245,158,11,0.12)"
              stroke="#fbbf24"
              strokeDasharray="6 4"
              strokeWidth="1.8"
            />
            {[
              [82, 92], [116, 86], [150, 94], [186, 84], [222, 92],
              [66, 122], [104, 118], [146, 126], [182, 116], [220, 122], [254, 124],
              [90, 148], [134, 144], [176, 150], [218, 146],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r="3.2"
                fill="#38bdf8"
                stroke="#ffffff"
                strokeWidth="0.9"
                className="ai-crowd-bob"
                style={{ animationDelay: `${(idx % 5) * 0.25}s` }}
              />
            ))}
            <line
              x1="24"
              y1="170"
              x2="294"
              y2="170"
              stroke="#10b981"
              strokeDasharray="7 5"
              strokeWidth="2.5"
              className="ai-dash-flow"
            />
          </svg>

          <span className="pointer-events-none absolute top-2 left-2 rounded bg-slate-950/85 px-2 py-0.5 font-mono text-[8px] font-bold text-sky-300 ring-1 ring-sky-400/35">
            PLAZA_CAM_05 • CROWD AI
          </span>

          <div className="pointer-events-none absolute top-2 right-2 rounded border border-amber-400/70 bg-slate-950/90 px-2 py-1 text-right font-mono leading-tight shadow-md">
            <p className="text-[7.5px] font-extrabold text-amber-300">
              HEADCOUNT: 1,428 • 3.8/m²
            </p>
            <p className="text-[7px] font-semibold text-emerald-300">
              DIVERSION ROUTE B ACTIVE
            </p>
          </div>
        </div>
      )}

      {scenarioId === 'littering-dumping' && (
        <div className="relative h-full w-full overflow-hidden">
          <img
            loading="lazy"
            decoding="async"
            src={realLitteringStreet}
            alt="Street corner CCTV showing pedestrian littering garbage bag on municipal curb"
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/35 via-transparent to-slate-950/25" />

          <span className="pointer-events-none absolute top-2 left-2 rounded bg-emerald-700/95 px-2 py-0.5 font-mono text-[8px] font-extrabold text-white shadow-xs">
            LITTERING DETECTED • SWACHH AI
          </span>

          <span className="pointer-events-none absolute top-2 right-2 rounded bg-slate-950/85 px-2 py-0.5 font-mono text-[7.5px] font-bold text-slate-200 ring-1 ring-white/20">
            WARD_ZONE_09
          </span>

          {/* Pedestrian tracking box */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[26%] left-[46.5%] h-[44%] w-[13%] border-2 border-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.7)]"
          />

          {/* Thrown garbage bag detection box */}
          <div
            aria-hidden="true"
            className="ai-pulse-box pointer-events-none absolute top-[55%] left-[37.5%] h-[18%] w-[9.5%] border-2 border-red-500 bg-red-500/15 shadow-[0_0_12px_rgba(239,68,68,0.85)]"
          />
        </div>
      )}

      {scenarioId === 'dui-behavioral' && (
        <div className="relative h-full w-full overflow-hidden">
          <img
            loading="lazy"
            decoding="async"
            src={realDuiHighway}
            alt="Overhead night highway CCTV road texture"
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-slate-950/20" />

          {/* Weaving erratic S-curve path overlay */}
          <svg
            viewBox="0 0 320 180"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <path
              d="M148 166 C112 132 204 102 126 68 C108 58 134 44 154 38"
              fill="none"
              stroke="#f59e0b"
              strokeDasharray="6 5"
              strokeWidth="2.8"
              className="ai-dash-flow"
            />
          </svg>

          <span className="pointer-events-none absolute top-2 left-2 rounded bg-slate-950/85 px-2 py-0.5 font-mono text-[7.5px] font-bold text-amber-300 ring-1 ring-amber-400/35">
            CORRIDOR_03
          </span>

          <span className="ai-pulse-box pointer-events-none absolute top-2 right-2 rounded bg-amber-700 px-2 py-0.5 font-mono text-[7.5px] font-extrabold text-white shadow-md">
            ERRATIC / DUI PATTERN • NAKABANDI
          </span>

          {/* Weaving real sedan over vertical night asphalt lanes */}
          <div className="ai-car-weave pointer-events-none absolute top-[24%] left-[44%] z-10 flex h-14 w-10 items-center justify-center rounded border-2 border-dashed border-amber-400 bg-amber-500/15 shadow-[0_0_12px_rgba(245,158,11,0.55)]">
            <img
              loading="lazy"
              decoding="async"
              src={realCarBlue}
              alt="Blue sedan weaving across highway divider"
              className="w-12 max-w-none -rotate-90 drop-shadow-[0_4px_8px_rgba(0,0,0,0.85)]"
            />
          </div>
        </div>
      )}

      {scenarioId === 'watchlist-reid' && (
        <div className="relative h-full w-full overflow-hidden bg-[#060b14]">
          {/* Dual real CCTV camera feeds linked for cross-camera Re-ID & ANPR tracking */}
          <div className="grid h-full w-full grid-cols-2 gap-1">
            <div className="relative h-full w-full overflow-hidden">
              <img
                loading="lazy"
                decoding="async"
                src={realWatchlistToll}
                alt="Highway ANPR toll plaza camera capturing dark gray SUV"
                className="h-full w-full object-cover object-[40%_62%]"
              />
              <span className="pointer-events-none absolute top-2 left-2 rounded bg-sky-600/95 px-1.5 py-0.5 font-mono text-[7.5px] font-bold text-white">
                CAM_A1 • TOLL ANPR
              </span>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[46%] left-[24%] h-[34%] w-[46%] border-2 border-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]"
              />
              <div
                aria-hidden="true"
                className="ai-pulse-box pointer-events-none absolute top-[69%] left-[32%] h-[9%] w-[18%] border border-amber-400 bg-amber-400/15"
              />
            </div>

            <div className="relative h-full w-full overflow-hidden">
              <img
                loading="lazy"
                decoding="async"
                src={realSeatbeltMobile}
                alt="Downstream intercept camera matching suspect vehicle and driver"
                className="h-full w-full object-cover object-[48%_45%]"
              />
              <span className="pointer-events-none absolute top-2 right-2 rounded bg-red-600/95 px-1.5 py-0.5 font-mono text-[7.5px] font-bold text-white">
                CAM_B4 • INTERCEPT
              </span>
              <div
                aria-hidden="true"
                className="ai-pulse-box pointer-events-none absolute top-[23%] left-[32%] h-[42%] w-[36%] border-2 border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.85)]"
              />
            </div>
          </div>

          {/* Dashed Re-ID cross-camera match link */}
          <svg
            viewBox="0 0 320 180"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <line
              x1="78"
              y1="104"
              x2="240"
              y2="82"
              stroke="#ef4444"
              strokeDasharray="6 4"
              strokeWidth="2.2"
              className="ai-dash-flow"
            />
          </svg>

          <span className="ai-pulse-box pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-red-600 px-2.5 py-0.5 font-mono text-[8px] font-extrabold text-white shadow-md">
            SUSPECT RE-ID [94.2%] + STOLEN PLATE HIT
          </span>
        </div>
      )}

      {/* Continuous scanning laser line overlay across every detection viewport */}
      <div
        aria-hidden="true"
        className="ai-scanline pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-sky-400 to-transparent shadow-[0_0_12px_rgba(56,189,248,0.85)]"
      />
    </div>
  )
}
