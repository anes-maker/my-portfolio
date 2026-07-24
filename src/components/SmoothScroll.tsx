import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

let lenisInstance: Lenis | null = null

export function getLenis() {
  return lenisInstance
}

interface SmoothScrollProps {
  paused?: boolean
}

export default function SmoothScroll({ paused = false }: SmoothScrollProps) {
  const rafRef = useRef(0)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
    })
    lenisInstance = lenis

    const raf = (time: number) => {
      lenis.raf(time)
      rafRef.current = requestAnimationFrame(raf)
    }
    rafRef.current = requestAnimationFrame(raf)

    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement)?.closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!anchor) return

      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') {
        e.preventDefault()
        lenis.scrollTo(0)
        return
      }

      const el = document.querySelector(hash)
      if (el) {
        e.preventDefault()
        lenis.scrollTo(el as HTMLElement)
      }
    }
    document.addEventListener('click', onClick)

    return () => {
      cancelAnimationFrame(rafRef.current)
      document.removeEventListener('click', onClick)
      lenis.destroy()
      lenisInstance = null
    }
  }, [])

  useEffect(() => {
    if (!lenisInstance) return
    if (paused) {
      lenisInstance.stop()
    } else {
      lenisInstance.start()
    }
  }, [paused])

  return null
}
