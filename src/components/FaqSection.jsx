import { HelpCircle } from 'lucide-react'

/**
 * Plain-language answers to the questions buyers ask most often. Every answer
 * restates capabilities already described elsewhere on this page, so keep it in
 * sync with src/data/siteContent.js when the product description changes.
 */
const linkClass =
  'font-semibold text-[var(--gold)] underline decoration-[var(--accent-border)] underline-offset-2 hover:decoration-[var(--gold)]'

const FAQS = [
  {
    q: 'What is Avyukta 911 Command Center?',
    a: (
      <>
        Avyukta 911 Command Center is a public safety platform from Avyukta Intellicall. It brings
        together a web-based Computer-Aided Dispatch (CAD) console for 911 operators, citizen SOS
        and response-partner apps for Android and iOS, AI video analytics on IP/RTSP CCTV cameras,
        ANPR-based e-challan workflows, and indoor AI HRMS monitoring. See the{' '}
        <a href="#overview" className={linkClass}>
          platform overview
        </a>{' '}
        for how the pieces fit together.
      </>
    ),
  },
  {
    q: 'Who is the platform designed for?',
    a: (
      <>
        City and municipal 911 centers, traffic and police enforcement teams, disaster and early
        warning operations, and multi-agency responders such as police, fire, hospital/EMS, rescue
        and security units. The indoor AI HRMS module is aimed at offices and factories that need
        attendance, occupancy and production-line monitoring. Typical scenarios are listed under{' '}
        <a href="#use-cases" className={linkClass}>
          use cases
        </a>
        .
      </>
    ),
  },
  {
    q: 'How does a citizen emergency move through the system?',
    a: (
      <>
        A citizen taps the one-tap SOS button or picks an incident category in the mobile app. The
        app attaches GPS coordinates and optional photos or video. The call connects over encrypted
        WebRTC with GSM fallback, or an operator logs it as a voice call ticket. Operators review
        the incident on the live CAD map with AI call summaries, dispatch a verified police, fire,
        hospital or rescue terminal, and every step is kept in an audit trail. The full sequence is
        shown in{' '}
        <a href="#how-it-works" className={linkClass}>
          How It Works
        </a>
        .
      </>
    ),
  },
  {
    q: 'How does the ANPR e-challan workflow work?',
    a: (
      <>
        Edge AI on traffic cameras flags violations such as overspeeding, red-light jumping,
        missing seatbelts or helmets, and phone use, and reads the number plate. Vehicle and owner
        details are looked up through Vahan and Sarathi records. An operator reviews the evidence
        and maps it to the relevant Motor Vehicles Act section before an e-challan is issued, so AI
        alerts stay advisory. Notices go out by SMS, WhatsApp and voice call, with UPI and portal
        payment. The six stages are detailed in the{' '}
        <a href="#ai-vision" className={linkClass}>
          AI Vision &amp; E-Challan suite
        </a>
        .
      </>
    ),
  },
  {
    q: 'Can it use our existing CCTV cameras?',
    a: (
      <>
        Yes. The vision pipeline ingests RTSP/ONVIF streams from IP CCTV and ANPR cameras, runs
        inference on NVIDIA Jetson edge nodes, and feeds a central GPU server and the command
        wall. Detection scenarios include fire and smoke, weapons, crowd density, littering, and
        stolen-vehicle watchlist matches.
      </>
    ),
  },
  {
    q: 'Does emergency reporting work without mobile internet?',
    a: (
      <>
        Yes. When data connectivity is weak the citizen app can fall back to a cellular GSM call,
        and operators can log an offline voice call ticket in the CAD console using landmark search
        and a draggable map pin to record the exact location.
      </>
    ),
  },
  {
    q: 'Which devices and platforms are supported?',
    a: (
      <>
        The citizen SOS app and the response partner terminal are available for Android and iOS.
        The operator CAD console and the Super Admin operations console run in a web browser. The
        role of each app is described in the{' '}
        <a href="#ecosystem" className={linkClass}>
          ecosystem section
        </a>
        .
      </>
    ),
  },
  {
    q: 'How is emergency data secured and audited?',
    a: (
      <>
        Access is separated by role: Super Admins, badge-verified desk operators, OTP-verified
        citizens and approved response departments each have their own portal. Critical actions
        are logged with the operator badge ID, timestamp and client IP, voice audio is encrypted in
        transit, and recorded calls, CCTV clips and uploaded media are SHA-256 hashed. Read more
        under{' '}
        <a href="#security" className={linkClass}>
          security and audit controls
        </a>
        .
      </>
    ),
  },
  {
    q: 'How can we see a demo?',
    a: (
      <>
        Use the{' '}
        <a href="#demo" className={linkClass}>
          demo request form
        </a>
        , call{' '}
        <a href="tel:+918560000600" className={linkClass}>
          +91 85600 00600
        </a>
        , or watch the recorded{' '}
        <a href="#demos" className={linkClass}>
          video walkthroughs
        </a>
        . Avyukta Intellicall is based in Jaipur, Rajasthan, India.
      </>
    ),
  },
]

export default function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section-anchor border-t border-[var(--line)] bg-[var(--bg)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wider text-[var(--gold)] uppercase">FAQ</p>
          <h2
            id="faq-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Short answers about what the Avyukta 911 Command Center does, who it is for, and how
            its dispatch, AI vision and e-challan workflows work.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {FAQS.map((item) => (
            <article
              key={item.q}
              className="rounded-2xl border border-[var(--line)] bg-[var(--card2)] p-5 shadow-xs"
            >
              <h3 className="flex items-start gap-2.5 text-base font-semibold text-[var(--text)]">
                <HelpCircle
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold)]"
                />
                <span>{item.q}</span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
