import { useScroll, motion } from 'framer-motion'

export default function ScrollProgress({ prefersReduced }) {
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        background: 'var(--accent)',
        transformOrigin: 'left',
        scaleX: prefersReduced ? undefined : scrollYProgress,
        zIndex: 9998,
      }}
    />
  )
}
