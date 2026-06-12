import { useRef } from 'react'
import { motion, useSpring } from 'framer-motion'

export default function MagneticButton({ children, style, onClick, prefersReduced, onMouseEnter, onMouseLeave: onMouseLeaveProp, ...props }) {
  const ref = useRef(null)
  const x = useSpring(0, { stiffness: 200, damping: 20 })
  const y = useSpring(0, { stiffness: 200, damping: 20 })

  const handleMouseMove = (e) => {
    if (prefersReduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = e.clientX - cx
    const dy = e.clientY - cy
    const dist = Math.sqrt(dx * dx + dy * dy)
    if (dist < 80) {
      x.set((dist / 80) * 12 * (dx / dist))
      y.set((dist / 80) * 12 * (dy / dist))
    }
  }

  const handleMouseLeave = (e) => {
    x.set(0)
    y.set(0)
    onMouseLeaveProp?.(e)
  }

  return (
    <motion.button
      ref={ref}
      style={{ x, y, ...style }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={onMouseEnter}
      onClick={onClick}
      {...props}
    />
  )
}
