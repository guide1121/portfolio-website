import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Toast({ show, onHide, prefersReduced }) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(onHide, 2000)
      return () => clearTimeout(timer)
    }
  }, [show, onHide])

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 32,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 9997,
      }}
    >
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={prefersReduced ? { duration: 0 } : { duration: 0.3, ease: 'easeOut' }}
            style={{
              background: 'var(--ink)',
              color: 'white',
              padding: '8px 16px',
              borderRadius: 'var(--radius-pill)',
              fontSize: 14,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 500,
            }}
          >
            Copied ✓
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
