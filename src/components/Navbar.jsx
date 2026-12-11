import { useState, useEffect } from 'react'
import { Menu, X, Sun, Moon, Phone } from 'lucide-react'
import { NAV_LINKS } from '../data/siteContent'
import avyuktaLogoLight from '../assets/avyukta-logo-light.png'
import avyuktaLogoDark from '../assets/avyukta-logo-dark.png'

export default function Navbar({ theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeHref, setActiveHref] = useState(NAV_LINKS[0].href)

  useEffect(() => {
    const syncNavState = () => {
      const y = window.scrollY
      setScrolled(y > 12)

      // Determine active section based on scroll position below sticky navbar
      const offset = y + 140
      let matchedHref = NAV_LINKS[0].href
      for (const link of NAV_LINKS) {
        const target = document.querySelector(link.href)
        if (target && target.offsetTop <= offset) {
          matchedHref = link.href
        }
      }
      setActiveHref(matchedHref)
    }

    syncNavState()
    window.addEventListener('scroll', syncNavState, { passive: true })
    window.addEventListener('resize', syncNavState, { passive: true })
    return () => {
      window.removeEventListener('scroll', syncNavState)
      window.removeEventListener('resize', syncNavState)
    }
  }, [])

  const closeMenu = () => setMobileOpen(false)

  const handleLinkClick = (href) => {
    setActiveHref(href)
    closeMenu()
  }

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b border-[var(--line)] backdrop-blur-md transition-colors ${
        scrolled ? 'bg-[var(--bg)]/95 shadow-sm' : 'bg-[var(--bg)]/90'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={() => setActiveHref(NAV_LINKS[0].href)}
          className="flex shrink-0 items-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
          aria-label="Avyukta Intellicall Home"
        >
          <img
            src={theme === 'dark' ? avyuktaLogoDark : avyuktaLogoLight}
            alt="Avyukta Intellicall"
            className="h-8 w-auto object-contain sm:h-10"
          />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] p-1 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition xl:text-[13px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] ${
                  isActive
                    ? 'theme-btn-primary shadow-xs'
                    : 'text-[var(--muted)] hover:bg-[var(--card2)] hover:text-[var(--gold)]'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="tel:+918560000600"
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-xl border border-[var(--line)] bg-[var(--card2)] px-3 py-2 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent-border)] hover:text-[var(--gold)] xl:inline-flex"
            title="Call +91 85600 00600"
          >
            <Phone className="h-3.5 w-3.5 text-[var(--gold)]" />
            <span>+91 85600 00600</span>
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--card2)] text-[var(--gold)] transition hover:border-[var(--accent-border)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#demo"
            className="theme-btn-primary hidden shrink-0 items-center justify-center whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm lg:inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2"
          >
            Request a Demo
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--card2)] text-[var(--text)] transition hover:border-[var(--accent-border)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-t border-[var(--line)] bg-[var(--card2)] px-4 py-4 shadow-md lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`rounded-lg px-3 py-2.5 text-sm transition ${
                    isActive
                      ? 'border border-[var(--accent-border)] bg-[var(--accent-soft)] font-semibold text-[var(--gold)]'
                      : 'font-medium text-[var(--text)] hover:bg-[var(--accent-soft)] hover:text-[var(--gold)]'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
            <a
              href="#demo"
              onClick={closeMenu}
              className="theme-btn-primary mt-2 inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition"
            >
              Request a Demo
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
