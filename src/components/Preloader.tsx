import { motion, AnimatePresence } from 'framer-motion'

const WORDS = ['Sculpting,', 'Rendering,', 'Delivering.']

interface PreloaderProps {
  show: boolean
}

export default function Preloader({ show }: PreloaderProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#0E1016] px-6"
        >
          <p
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center font-black uppercase text-white"
            style={{ fontFamily: '"Mona Sans Variable", sans-serif', fontSize: 'clamp(1.5rem, 5vw, 3rem)' }}
          >
            {WORDS.map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.2, duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              >
                {word}
              </motion.span>
            ))}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
