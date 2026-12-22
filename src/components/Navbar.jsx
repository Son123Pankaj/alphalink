import { useState, useEffect, useRef } from 'react'
import { Menu, X, Sun, Moon, Phone } from 'lucide-react'
import { NAV_LINKS } from '../data/siteContent'
import avyuktaLogoLight from '../assets/avyukta-logo-light.png'
import avyuktaLogoDark from '../assets/avyukta-logo-dark.png'

export default function Navbar({ theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const menuButton = useRef(null)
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

  useEffect(() => {
    if (!mobileOpen) return
    const desktop = window.matchMedia('(min-width: 64rem)')
    const onResize = () => {
      if (desktop.matches) setMobileOpen(false)
    }
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setMobileOpen(false)
      menuButton.current?.focus({ preventScroll: true })
    }
    desktop.addEventListener('change', onResize)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      desktop.removeEventListener('change', onResize)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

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
          className="flex shrink-0 items-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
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
          className="hidden items-center lg:flex xl:gap-1"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`whitespace-nowrap rounded-lg px-1.5 py-2 text-[14px] font-medium transition xl:px-2 xl:text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  isActive
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'text-[var(--muted)] hover:bg-[var(--bg2)] hover:text-[var(--accent)]'
                }`}
              >
                {link.label}
              </a>
            )
          })}
          <a
            href="#demo"
            className="whitespace-nowrap rounded-lg px-1.5 py-2 text-[14px] font-medium text-[var(--muted)] transition hover:bg-[var(--bg2)] hover:text-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] xl:px-2 xl:text-sm"
          >
            Contact Us
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="tel:+918560000600"
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--line)] bg-[var(--card2)] px-3 py-2 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] min-[1366px]:inline-flex"
            title="Call +91 85600 00600"
          >
            <Phone className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>+91 85600 00600</span>
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--card2)] text-[var(--accent)] transition hover:border-[var(--accent-border)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#demo"
            className="theme-btn-primary hidden shrink-0 items-center justify-center whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-semibold transition sm:inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
          >
            Request a Demo
          </a>

          <button
            type="button"
            ref={menuButton}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--card2)] text-[var(--text)] transition hover:border-[var(--accent-border)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] lg:hidden"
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
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem-1px)] overflow-y-auto overscroll-contain border-t border-[var(--line)] bg-[var(--card2)] px-4 py-4 shadow-md lg:hidden"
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
                  className={`rounded-lg px-3 py-3 text-base transition ${
                    isActive
                      ? 'border border-[var(--accent-border)] bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                      : 'font-medium text-[var(--text)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
            <a
              href="#demo"
              onClick={closeMenu}
              className="rounded-lg px-3 py-3 text-base font-medium text-[var(--text)] transition hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
            >
              Contact Us
            </a>
            <a
              href="#demo"
              onClick={closeMenu}
              className="theme-btn-primary mt-2 inline-flex items-center justify-center rounded-lg px-4 py-3 text-base font-semibold transition"
            >
              Request a Demo
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
