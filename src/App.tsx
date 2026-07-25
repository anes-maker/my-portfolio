import { useEffect, useState } from 'react'
import HeroSection from './sections/HeroSection'
import SkillsSection from './sections/SkillsSection'
import MarqueeSection from './sections/MarqueeSection'
import ProjectsSection from './sections/ProjectsSection'
import PricingSection from './sections/PricingSection'
import TestimonialsSection from './sections/TestimonialsSection'
import ContactSection from './sections/ContactSection'
import FooterSection from './sections/FooterSection'
import CustomCursor from './components/CustomCursor'
import BlobCursor from './components/BlobCursor'
import Preloader from './components/Preloader'
import SmoothScroll from './components/SmoothScroll'

const PRELOAD_DURATION = 1400

function App() {
  const [loading, setLoading] = useState(true)
  const [hasFinePointer, setHasFinePointer] = useState(false)

  useEffect(() => {
    const mql = window.matchMedia('(hover: hover) and (pointer: fine)')
    setHasFinePointer(mql.matches)
    const onChange = (e: MediaQueryListEvent) => setHasFinePointer(e.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    window.scrollTo(0, 0)

    const timer = setTimeout(() => {
      setLoading(false)
      window.scrollTo(0, 0)
    }, PRELOAD_DURATION)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = loading ? 'hidden' : ''
    document.body.style.overflow = loading ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [loading])

  return (
    <>
      <Preloader show={loading} />
      <SmoothScroll paused={loading} />
      <div className="bg-[#0E1016]" style={{ overflowX: 'clip' }}>
        <HeroSection revealed={!loading} />
        <SkillsSection />
        <MarqueeSection />
        <ProjectsSection />
        <PricingSection />
        <TestimonialsSection />
        <ContactSection />
        <FooterSection />

        {hasFinePointer && (
          <>
            <BlobCursor
              blobType="circle"
              fillColor="#E4DED7"
              trailCount={2}
              sizes={[50, 85]}
              innerSizes={[18, 18]}
              innerColor="rgba(228, 222, 215, 0.6)"
              opacities={[0.3, 0.18]}
              shadowColor="rgba(228, 222, 215, 0.4)"
              shadowBlur={8}
              shadowOffsetX={0}
              shadowOffsetY={0}
              filterStdDeviation={22}
              useFilter
              fastDuration={0.25}
              slowDuration={0.6}
              zIndex={9998}
            />
            <CustomCursor />
          </>
        )}
      </div>
    </>
  )
}

export default App
