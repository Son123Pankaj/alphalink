import { useState, useEffect } from 'react'
import { Menu, X, ShieldAlert, Sun, Moon } from 'lucide-react'
import { NAV_LINKS } from '../data/siteContent'

export default function Navbar({ theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMobileOpen(false)

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b border-[var(--line)] backdrop-blur-md transition-colors ${
        scrolled ? 'bg-[var(--bg)]/95 shadow-sm' : 'bg-[var(--bg)]/90'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--card2)] shadow-xs">
            <ShieldAlert className="h-5 w-5 text-[var(--gold)]" />
          </span>
          <span className="whitespace-nowrap text-base font-bold tracking-tight text-[var(--text)]">
            911 Command Center
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] p-1 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold text-[var(--muted)] transition hover:bg-[var(--card2)] hover:text-[var(--gold)] xl:text-[13px] focus:outline-none focus-visible:text-[var(--gold)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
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
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--text)] transition hover:bg-[var(--accent-soft)] hover:text-[var(--gold)]"
              >
                {link.label}
              </a>
            ))}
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
