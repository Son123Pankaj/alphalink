import { Bell, Camera, Clock, Eye, KeyRound, Lock, MapPin, Mic, Phone, ShieldCheck } from 'lucide-react'
import {
  FIRST_LAUNCH_PERMISSIONS,
  ONBOARDING_SCREENS,
  SECURITY_ASSETS,
  SECURITY_CONTROLS,
} from '../data/siteContent'
import ScreenshotFrame from './ScreenshotFrame'
import SectionHeading from './SectionHeading'

const ICON_MAP = { Bell, Camera, Clock, Eye, KeyRound, Lock, MapPin, Mic, Phone, ShieldCheck }

function IconItem({ icon, title, description, heading: Heading }) {
  const Icon = ICON_MAP[icon]
  return (
    <div className="flex items-start gap-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <div>
        <Heading className="text-base font-semibold text-[var(--text)]">{title}</Heading>
        <p className="mt-1 text-[15px] leading-relaxed text-[var(--muted)]">{description}</p>
      </div>
    </div>
  )
}

function ScreenCard({ screen, frame, heading: Heading, onZoom }) {
  return (
    <div className="min-w-0">
      <ScreenshotFrame
        src={screen.image}
        alt={screen.caption}
        title={screen.title}
        caption={screen.caption}
        frame={frame}
        tall={frame === 'mobile'}
        onZoom={onZoom}
      />
      <Heading className="mt-3 text-base font-semibold text-[var(--text)]">{screen.title}</Heading>
      <p className="mt-0.5 text-[15px] leading-relaxed text-[var(--muted)]">{screen.caption}</p>
    </div>
  )
}

export default function SecurityReliability({ onZoom }) {
  return (
    <section id="security" className="section-anchor bg-[var(--bg)] py-16 text-[var(--text)] sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Security" title="Clear access, clear records">
          Emergency information is sensitive. The platform controls who can sign in and keeps a
          record of important actions.
        </SectionHeading>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="grid gap-7 sm:grid-cols-2 lg:col-span-6">
            {SECURITY_CONTROLS.map((ctrl) => (
              <IconItem key={ctrl.title} {...ctrl} heading="h3" />
            ))}
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
            {SECURITY_ASSETS.map((asset) => (
              <ScreenCard
                key={asset.title}
                screen={asset}
                frame="landscape"
                heading="h3"
                onZoom={onZoom}
              />
            ))}
          </div>
        </div>

        <div
          id="app-onboarding"
          className="section-anchor mt-14 rounded-xl border border-[var(--line)] bg-[var(--card2)] p-5 sm:p-8"
        >
          <h3 className="text-xl font-bold text-[var(--text)] sm:text-2xl">
            Clear permissions in the mobile app
          </h3>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-[var(--muted)]">
            Before first use, the Android and iOS app explains each permission, asks the user to
            agree to the terms, and verifies their mobile number.
          </p>

          <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {FIRST_LAUNCH_PERMISSIONS.map((perm) => (
              <IconItem key={perm.title} {...perm} heading="h4" />
            ))}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {ONBOARDING_SCREENS.map((screen) => (
              <ScreenCard
                key={screen.title}
                screen={screen}
                frame="mobile"
                heading="h4"
                onZoom={onZoom}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
