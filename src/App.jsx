import { useState, useEffect, useLayoutEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PlatformOverview from './components/PlatformOverview'
import VisionAndChallanSection from './components/VisionAndChallanSection'
import CoreFeatures from './components/CoreFeatures'
import HowItWorks from './components/HowItWorks'
import SoftwareShowcase from './components/SoftwareShowcase'
import VideoDemosSection from './components/VideoDemosSection'
import SecurityReliability from './components/SecurityReliability'
import DemoRequestModal from './components/DemoRequestModal'
import Footer from './components/Footer'
import LightboxModal from './components/LightboxModal'
import GlobalContactDesk from './components/GlobalContactDesk'
import FaqSection from './components/FaqSection'

function getInitialTheme() {
  try {
    return localStorage.getItem('911-theme-choice') === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export default function App() {
  const [zoomItem, setZoomItem] = useState(null)
  // Start from the same theme the prerendered HTML was built with ("dark") so
  // hydration matches, then apply the stored preference before first paint.
  const [theme, setTheme] = useState('dark')
  const [themeReady, setThemeReady] = useState(false)

  useLayoutEffect(() => {
    setTheme(getInitialTheme())
    setThemeReady(true)
  }, [])

  useEffect(() => {
    if (!themeReady) return
    document.documentElement.setAttribute('data-theme', theme)
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#171716' : '#ffffff')
    }
  }, [theme, themeReady])

  // Only an explicit choice is stored, so new visitors always get the default.
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem('911-theme-choice', next)
    } catch {}
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-200">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero onZoom={setZoomItem} />
        <PlatformOverview onZoom={setZoomItem} />
        <HowItWorks onZoom={setZoomItem} />
        <CoreFeatures onZoom={setZoomItem} />
        <SoftwareShowcase onZoom={setZoomItem} />
        <VideoDemosSection />
        <SecurityReliability onZoom={setZoomItem} />
        <VisionAndChallanSection onZoom={setZoomItem} />
        <FaqSection />
      </main>
      <Footer theme={theme} />
      <GlobalContactDesk />
      <DemoRequestModal theme={theme} />
      <LightboxModal item={zoomItem} onClose={() => setZoomItem(null)} />
    </div>
  )
}
