import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiArrowUp, FiArrowDown } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

export default function ScrollButtons() {
  const [showTop, setShowTop] = useState(false)
  const { isPixel, playSfx } = useTheme()

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTop = () => {
    playSfx()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const scrollBottom = () => {
    playSfx()
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
  }

  return (
    <div className="fixed bottom-7 right-6 z-50 flex flex-col gap-3">
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollTop}
            className={`w-11 h-11 glass-card border border-accent/40 flex items-center justify-center text-accent shadow-lg ${
              isPixel ? 'shadow-[3px_3px_0_#000]' : 'rounded-full'
            }`}
            aria-label="Scroll to top"
          >
            <FiArrowUp strokeWidth={2.75} size={20} />
          </motion.button>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={scrollBottom}
        className={`w-11 h-11 glass-card border border-accent/40 flex items-center justify-center text-accent shadow-lg ${
          isPixel ? 'shadow-[3px_3px_0_#000]' : 'rounded-full'
        }`}
        aria-label="Scroll to bottom"
      >
        <FiArrowDown strokeWidth={2.75} size={20} />
      </motion.button>
    </div>
  )
}
