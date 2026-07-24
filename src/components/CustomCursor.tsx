import { useEffect, useRef, useState } from 'react'

const DOT_SIZE = 16
const HOVER_SIZE = 48

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const dot = dotRef.current
    if (!dot) return

    const onMove = (e: MouseEvent) => {
      dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`

      const target = e.target as HTMLElement | null
      setIsHovering(!!target?.closest('a, button'))
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <div
      ref={dotRef}
      className="pointer-events-none fixed left-0 top-0 rounded-full"
      style={{
        width: isHovering ? HOVER_SIZE : DOT_SIZE,
        height: isHovering ? HOVER_SIZE : DOT_SIZE,
        backgroundColor: '#E4DED7',
        mixBlendMode: 'difference',
        zIndex: 2147483647,
        transition: 'width 0.2s ease, height 0.2s ease',
      }}
    />
  )
}
