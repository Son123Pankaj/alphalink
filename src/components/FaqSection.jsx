
import { useState } from 'react'
import { HelpCircle, ChevronDown } from 'lucide-react'

const linkClass =
  'font-semibold text-[var(--accent)] underline decoration-[var(--accent-border)] underline-offset-2 hover:decoration-[var(--accent)]'

const FAQS = [
  {
    q: 'What is a 911 Emergency Command Center?',
    a: (
      <>
        It is the place where a city receives emergency calls, decides what help is needed and
        coordinates the response. Avyukta 911 Command Center is the software behind it: one system
        for 911 calls, app reports, incident details, response teams and records. The{' '}
        <a href="#overview" className={linkClass}>
          overview
        </a>{' '}
        explains it in more detail.
      </>
    ),
  },
  {
    q: 'How does emergency dispatch management work?',
    a: (
      <>
        A call or app report reaches the command center with the caller’s location. An operator
        reviews the details, assigns the police, fire, medical or rescue team, and follows the
        status until the incident is closed. See the six steps in{' '}
        <a href="#how-it-works" className={linkClass}>
          How It Works
        </a>
        .
      </>
    ),
  },
  {
    q: 'How does the system help emergency operators?',
    a: (
      <>
        Operators see the location, photos, caller details and an AI-written call summary in one
        record, instead of collecting them from separate tools. They can link repeat reports, call
        the citizen back and see which teams are available.
      </>
    ),
  },
  {
    q: 'Can police, fire and ambulance teams coordinate through one platform?',
    a: (
      <>
        Yes. Police, fire, hospital, rescue and security teams receive their assigned emergencies in
        a mobile app and work from the same incident record. See{' '}
        <a href="#feature-dispatch" className={linkClass}>
          dispatch and response
        </a>
        .
      </>
    ),
  },
  {
    q: 'How does incident tracking work?',
    a: (
      <>
        Each emergency gets one record. It shows when the incident was reported, which teams were
        assigned, each status change and the resolution notes. Managers can filter past incidents
        and export reports as CSV or PDF.
      </>
    ),
  },
  {
    q: 'Are response teams sent automatically?',
    a: (
      <>
        No. An operator reviews each incident and decides which team to assign. AI call summaries
        and camera alerts give the operator extra information, but a person makes the decision.
      </>
    ),
  },
  {
    q: 'How can a city manage emergency incidents more efficiently?',
    a: (
      <>
        It helps to keep every report, team and status update in one shared system, so departments
        do not repeat calls or work from different information. The same records also show which
        emergencies are most common, which helps with planning.
      </>
    ),
  },
  {
    q: 'What role does AI camera monitoring play?',
    a: (
      <>
        Connected cameras can flag possible fire, smoke, weapons, intrusion or crowding for an
        operator to check. The AI points out what to look at and a person decides what to do. It
        works with existing IP cameras that support the common RTSP or ONVIF standards. Read about{' '}
        <a href="#solution-cameras" className={linkClass}>
          AI camera monitoring
        </a>
        .
      </>
    ),
  },
  {
    q: 'Can the platform support smart city operations?',
    a: (
      <>
        Yes. Alongside emergency dispatch, Avyukta offers camera monitoring, crowd counting and
        traffic enforcement with e-challan. The right setup depends on the city’s existing cameras
        and systems, so we review this during the demo. See{' '}
        <a href="#ai-vision" className={linkClass}>
          smart city monitoring
        </a>
        .
      </>
    ),
  },
  {
    q: 'How does the e-challan solution work?',
    a: (
      <>
        Road cameras flag a possible violation and read the number plate. Vehicle details are found
        through Vahan and Sarathi. An operator checks the evidence before an e-challan is issued,
        and the owner is notified by SMS, WhatsApp or voice call. See{' '}
        <a href="#solution-traffic" className={linkClass}>
          Smart Traffic &amp; E-Challan
        </a>
        .
      </>
    ),
  },
  {
    q: 'Does it work without mobile internet?',
    a: (
      <>
        Yes. The citizen can make a normal mobile call instead. The operator records the call as a
        ticket and marks the location on the map.
      </>
    ),
  },
  {
    q: 'Which devices are supported?',
    a: (
      <>
        The citizen and response team apps work on Android and iOS. The operator and management
        consoles open in a web browser. See the screens in the{' '}
        <a href="#showcase" className={linkClass}>
          product tour
        </a>
        .
      </>
    ),
  },
  {
    q: 'How is emergency information protected?',
    a: (
      <>
        Each type of user has a separate sign-in. Important actions are recorded with the operator
        ID and time, and in-app calls are encrypted in transit. Read more under{' '}
        <a href="#security" className={linkClass}>
          security
        </a>
        .
      </>
    ),
  },
  {
    q: 'How can an organization request a demo?',
    a: (
      <>
        <a href="#demo" className={linkClass}>Request a demo online</a>, email{' '}
        <a href="mailto:leads@avyukta.in" className={linkClass}>
          leads@avyukta.in
        </a>
        , call{' '}
        <a href="tel:+918560000600" className={linkClass}>
          +91 85600 00600
        </a>
        , or watch the{' '}
        <a href="#demos" className={linkClass}>
          video demos
        </a>
        . Avyukta Intellicall is based in Jaipur, Rajasthan, India.
      </>
    ),
  },
]

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState(null)

  const toggleFaq = (index) => {
    setActiveIndex((previousIndex) =>
      previousIndex === index ? null : index
    )
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section-anchor bg-[var(--bg)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[var(--accent)]">
            FAQ
          </p>

          <h2
            id="faq-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl lg:text-[34px] lg:leading-tight"
          >
            Frequently Asked Questions
          </h2>

          <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">
            Short answers about emergency dispatch, incident tracking, AI monitoring and demos.
          </p>
        </div>

        {/* Responsive FAQ Grid */}
        <div className="mt-8 grid grid-cols-1 items-start gap-3 sm:gap-4 md:grid-cols-2">

          {FAQS.map((item, index) => {
            const isOpen = activeIndex === index

            return (
              <article
                key={item.q}
                className={`
                  min-w-0 overflow-hidden rounded-xl border
                  bg-[var(--card2)]
                  transition-colors duration-200
                  ${
                    isOpen
                      ? 'border-[var(--accent)]'
                      : 'border-[var(--line)]'
                  }
                `}
              >

                {/* Question and Arrow Button */}
                <h3>
                  <button
                    id={`faq-button-${index}`}
                    type="button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    className="
                      group flex min-h-[76px] w-full
                      cursor-pointer items-center
                      justify-between gap-3
                      px-4 py-4 text-left
                      sm:px-5
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-inset
                      focus-visible:ring-[var(--accent)]
                    "
                  >

                    {/* Question Icon and Text */}
                    <span className="flex min-w-0 flex-1 items-center gap-3">

                      <HelpCircle
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0 text-[var(--accent)]"
                      />

                      <span
                        className={`
                          min-w-0 break-words
                          text-base font-semibold
                          leading-snug
                          transition-colors duration-200
                          ${
                            isOpen
                              ? 'text-[var(--accent)]'
                              : 'text-[var(--text)]'
                          }
                        `}
                      >
                        {item.q}
                      </span>

                    </span>

                    {/* Expand / Collapse Arrow */}
                    <span
                      className={`
                        flex h-8 w-8 shrink-0
                        items-center justify-center
                        rounded-full border
                        transition-colors duration-200
                        sm:h-9 sm:w-9
                        ${
                          isOpen
                            ? 'border-[var(--brand)] bg-[var(--brand)] text-white'
                            : 'border-[var(--line)] text-[var(--accent)] group-hover:border-[var(--accent)]'
                        }
                      `}
                    >
                      <ChevronDown
                        aria-hidden="true"
                        className={`
                          h-4 w-4
                          transition-transform duration-300
                          motion-reduce:transition-none
                          ${
                            isOpen
                              ? 'rotate-180'
                              : 'rotate-0'
                          }
                        `}
                      />
                    </span>

                  </button>
                </h3>

                {/* Expandable Answer */}
                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-button-${index}`}
                  hidden={!isOpen}
                >
                  <div className="mx-4 border-t border-[var(--line)] sm:mx-5">

                    <p
                      className="
                        break-words py-4
                        text-base leading-relaxed
                        text-[var(--muted)]
                      "
                    >
                      {item.a}
                    </p>

                  </div>
                </div>

              </article>
            )
          })}

        </div>
      </div>
    </section>
  )
}
