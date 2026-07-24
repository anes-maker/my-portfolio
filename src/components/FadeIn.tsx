import { motion, type HTMLMotionProps, type Transition } from 'framer-motion'
import { useMemo, type ElementType, type ReactNode } from 'react'

interface FadeInOwnProps {
  children: ReactNode
  delay?: number
  duration?: number
  x?: number
  y?: number
  as?: ElementType
}

type FadeInProps = FadeInOwnProps & Omit<HTMLMotionProps<'div'>, 'children'>

const EASE: Transition['ease'] = [0.25, 0.1, 0.25, 1]

export default function FadeIn({
  children,
  delay = 0,
  duration = 0.5,
  x = 0,
  y = 30,
  as = 'div',
  ...rest
}: FadeInProps) {
  const MotionTag = useMemo(() => motion.create(as as ElementType), [as])

  return (
    <MotionTag
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ delay, duration, ease: EASE }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
