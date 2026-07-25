import { motion } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import Magnet from '../components/Magnet'
import Grainient from '../components/Grainient'

const PORTRAIT_URL = '/avatar.jpg'

const REVEAL = 1.4

interface HeroSectionProps {
  revealed?: boolean
}

export default function HeroSection({ revealed = false }: HeroSectionProps) {
  return (
    <section className="relative flex h-screen flex-col overflow-hidden" style={{ overflowX: 'clip' }}>
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
        animate={revealed ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
        transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
      >
        <Grainient
          color1="#0E1016"
          color2="#212531"
          color3="#3d3c3f"
          timeSpeed={0.25}
          colorBalance={0.0}
          warpStrength={1.0}
          warpFrequency={5.0}
          warpSpeed={2.0}
          warpAmplitude={50.0}
          blendAngle={0.0}
          blendSoftness={0.05}
          rotationAmount={500.0}
          noiseScale={2.0}
          grainAmount={0.1}
          grainScale={2.0}
          grainAnimated={false}
          contrast={1.5}
          gamma={1.0}
          saturation={1.0}
          centerX={0.0}
          centerY={0.0}
          zoom={0.9}
        />
      </motion.div>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 text-center">
        <FadeIn delay={REVEAL + 0.1} y={40}>
          <h1
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 11vw, 150px)' }}
          >
            Hi, i&apos;m
            <br />
            Anes
          </h1>
        </FadeIn>

        <FadeIn delay={REVEAL + 0.28} y={30} className="-mt-8 sm:-mt-12 md:-mt-16">
          <Magnet padding={80} magnetStrength={8}>
            <a href="#contact" aria-label="Go to contact section">
              <img
                src={PORTRAIT_URL}
                alt="Anes portrait"
                className="w-[140px] select-none rounded-[22%] transition-all duration-500 [@media(hover:hover)]:grayscale [@media(hover:hover)]:hover:grayscale-0 sm:w-[180px] md:w-[220px]"
                draggable={false}
              />
            </a>
          </Magnet>
        </FadeIn>

        <FadeIn delay={REVEAL + 0.4} y={20} className="mt-6 max-w-[560px] sm:mt-8 md:mt-10">
          <p
            className="font-light uppercase tracking-wide text-[#95979D]"
            style={{ fontSize: 'clamp(0.9rem, 1.6vw, 1.25rem)' }}
          >
            a web designer driven by crafting striking and unforgettable projects
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
