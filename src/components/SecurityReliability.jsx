import {
  KeyRound,
  ShieldCheck,
  Clock,
  Lock,
  MapPin,
  Mic,
  Camera,
  Bell,
  Phone,
  Eye,
} from 'lucide-react'
import {
  SECURITY_CONTROLS,
  SECURITY_ASSETS,
  FIRST_LAUNCH_PERMISSIONS,
  ONBOARDING_SCREENS,
} from '../data/siteContent'
import ScreenshotFrame from './ScreenshotFrame'

const ICON_MAP = {
  KeyRound,
  ShieldCheck,
  Clock,
  Lock,
  MapPin,
  Mic,
  Camera,
  Bell,
  Phone,
  Eye,
}

export default function SecurityReliability({ onZoom }) {
  return (
    <section
      id="security"
      className="section-anchor border-b border-[var(--line)] bg-[var(--bg)] py-16 text-[var(--text)] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wider text-[var(--gold)] uppercase">
            Security &amp; Accountability
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            Role-Based Access Control &amp; Immutable Operational Auditing
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Built with operational safeguards to verify personnel identity, log every dispatch state
            change, and protect citizen data until an emergency is confirmed.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {SECURITY_CONTROLS.map((ctrl) => {
              const Icon = ICON_MAP[ctrl.icon] || ShieldCheck
              return (
                <div
                  key={ctrl.title}
                  className="rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-5 shadow-xs"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--gold)]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-3 text-sm font-semibold text-[var(--text)]">{ctrl.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                    {ctrl.description}
                  </p>
                </div>
              )
            })}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {SECURITY_ASSETS.map((asset) => (
              <div
                key={asset.title}
                className="rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-3.5 shadow-xs"
              >
                <ScreenshotFrame
                  src={asset.image}
                  alt={asset.caption}
                  title={asset.title}
                  caption={asset.caption}
                  frame="landscape"
                  onZoom={onZoom}
                />
                <h3 className="mt-3 text-xs font-semibold text-[var(--text)] sm:text-sm">
                  {asset.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{asset.caption}</p>
              </div>
            ))}
          </div>
        </div>

        {/* First-Time App Download & "Before You Start" Permission Disclosure */}
        <div
          id="app-onboarding"
          className="section-anchor mt-14 rounded-3xl border border-[var(--line)] bg-[var(--card2)] p-6 shadow-(--shadow) sm:p-8"
        >
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--gold)]">
              Android &amp; iOS First-Time Download · Before You Start
            </span>
            <h3 className="mt-3 text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl">
              Clear Permission Disclosure &amp; Consent on Android &amp; iOS
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              When a user downloads the 911 app on{' '}
              <span className="font-semibold text-[var(--text)]">Android or iOS</span> and opens it
              for the first time, a dedicated{' '}
              <span className="font-semibold text-[var(--text)]">Before you start</span> walkthrough
              explains every permission, how data is shared with the 911 desk and response teams,
              and requires explicit Terms &amp; Privacy agreement plus OTP mobile verification
              before requesting emergency access.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FIRST_LAUNCH_PERMISSIONS.map((perm) => {
              const Icon = ICON_MAP[perm.icon] || ShieldCheck
              return (
                <div
                  key={perm.title}
                  className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--gold)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h4 className="text-sm font-semibold text-[var(--text)]">{perm.title}</h4>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                    {perm.description}
                  </p>
                </div>
              )
            })}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ONBOARDING_SCREENS.map((screen) => (
              <div
                key={screen.title}
                className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3.5"
              >
                <ScreenshotFrame
                  src={screen.image}
                  alt={screen.caption}
                  title={screen.title}
                  caption={screen.caption}
                  frame="mobile"
                  tall
                  onZoom={onZoom}
                />
                <h4 className="mt-3 text-xs font-semibold text-[var(--text)] sm:text-sm">
                  {screen.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{screen.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
