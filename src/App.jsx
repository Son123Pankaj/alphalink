import { useState, useEffect, useLayoutEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PlatformOverview from './components/PlatformOverview'
import VisionAndChallanSection from './components/VisionAndChallanSection'
import CoreFeatures from './components/CoreFeatures'
import HowItWorks from './components/HowItWorks'
import SoftwareShowcase from './components/SoftwareShowcase'
import VideoDemosSection from './components/VideoDemosSection'
import EcosystemSection from './components/EcosystemSection'
import UseCasesBenefits from './components/UseCasesBenefits'
import SecurityReliability from './components/SecurityReliability'
import DemoRequestSection from './components/DemoRequestSection'
import Footer from './components/Footer'
import LightboxModal from './components/LightboxModal'
import GlobalContactDesk from './components/GlobalContactDesk'
import FaqSection from './components/FaqSection'

function getInitialTheme() {
  try {
    const stored = localStorage.getItem('911-theme')
    return stored === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export default function App() {
  const [zoomItem, setZoomItem] = useState(null)
  // Start from the same theme the prerendered HTML was built with ("light") so
  // hydration matches, then apply the stored preference before first paint.
  const [theme, setTheme] = useState('light')
  const [themeReady, setThemeReady] = useState(false)

  useLayoutEffect(() => {
    setTheme(getInitialTheme())
    setThemeReady(true)
  }, [])

  useEffect(() => {
    if (!themeReady) return
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('911-theme', theme)
    } catch {}
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#05060a' : '#f5f0e6')
    }
  }, [theme, themeReady])

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-200">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero onZoom={setZoomItem} />
        <PlatformOverview onZoom={setZoomItem} />
        <VisionAndChallanSection onZoom={setZoomItem} />
        <CoreFeatures onZoom={setZoomItem} />
        <HowItWorks onZoom={setZoomItem} />
        <SoftwareShowcase onZoom={setZoomItem} />
        <VideoDemosSection />
        <EcosystemSection onZoom={setZoomItem} />
        <UseCasesBenefits onZoom={setZoomItem} />
        <SecurityReliability onZoom={setZoomItem} />
        <FaqSection />
        <DemoRequestSection />
      </main>
      <Footer />
      <GlobalContactDesk />
      <LightboxModal item={zoomItem} onClose={() => setZoomItem(null)} />
    </div>
  )
}
