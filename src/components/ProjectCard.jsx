import { useRef, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

function GitHubIcon({ size = 16 }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      style={{ display: 'inline-block', verticalAlign: 'middle' }}
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
    </svg>
  )
}

function ExternalLinkIcon({ size = 16 }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      style={{ display: 'inline-block', verticalAlign: 'middle' }}
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
      <polyline points="15 3 21 3 21 9"></polyline>
      <line x1="10" y1="14" x2="21" y2="3"></line>
    </svg>
  )
}

export default function ProjectCard({ project, prefersReduced, index }) {
  const cardRef = useRef(null)
  const glareRef = useRef(null)
  const rotateX = useSpring(0, { stiffness: 300, damping: 30 })
  const rotateY = useSpring(0, { stiffness: 300, damping: 30 })
  const translateY = useSpring(0, { stiffness: 300, damping: 30 })
  const [isHovered, setIsHovered] = useState(false)
  const isGitHub = project.link && project.link.includes('github.com')
  const CardContainer = motion[project.link ? 'a' : 'div']

  const onMouseMove = (e) => {
    if (prefersReduced || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    rotateX.set((y - 0.5) * -16)
    rotateY.set((x - 0.5) * 16)
    if (glareRef.current) {
      glareRef.current.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.2) 0%, transparent 60%)`
    }
  }

  const onMouseEnter = () => {
    setIsHovered(true)
    if (!prefersReduced) translateY.set(-4)
    if (glareRef.current) glareRef.current.style.opacity = '1'
  }

  const onMouseLeave = () => {
    setIsHovered(false)
    rotateX.set(0)
    rotateY.set(0)
    translateY.set(0)
    if (glareRef.current) glareRef.current.style.opacity = '0'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={
        prefersReduced
          ? { duration: 0 }
          : { duration: 0.55, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }
      }
      style={{ perspective: '1000px' }}
    >
      <CardContainer
        ref={cardRef}
        data-cursor="link"
        href={project.link || undefined}
        target={project.link ? "_blank" : undefined}
        rel={project.link ? "noopener noreferrer" : undefined}
        title={project.link ? (isGitHub ? "View Repository on GitHub" : "Visit Live Website") : undefined}
        onMouseMove={onMouseMove}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        style={{
          rotateX: prefersReduced ? 0 : rotateX,
          rotateY: prefersReduced ? 0 : rotateY,
          y: prefersReduced ? 0 : translateY,
          background: 'var(--bg-card)',
          borderRadius: 'var(--radius-lg)',
          padding: 28,
          border: `1px solid ${isHovered ? 'var(--border-bright)' : 'var(--border)'}`,
          boxShadow: isHovered
            ? '0 4px 40px rgba(0,212,255,0.08), 0 0 0 1px var(--accent-dim)'
            : '0 1px 3px rgba(0,0,0,0.3)',
          position: 'relative',
          overflow: 'hidden',
          transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          textDecoration: 'none',
          color: 'inherit',
        }}
      >
        {/* Glare layer */}
        <div
          ref={glareRef}
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            borderRadius: 'var(--radius-lg)',
            background: 'transparent',
            opacity: 0,
            transition: 'opacity 0.2s',
            zIndex: 0,
          }}
        />

        {/* Content (above glare) */}
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
          {/* Header row */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: 16,
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
              <span
                style={{
                  background: 'var(--surface)',
                  color: 'var(--ink-muted)',
                  fontSize: 12,
                  padding: '3px 10px',
                  borderRadius: 'var(--radius-pill)',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 500,
                  border: '1px solid var(--border)',
                }}
              >
                {project.category}
              </span>
              {project.ongoing && (
                <span
                  style={{
                    background: 'rgba(0,212,255,0.08)',
                    color: 'var(--accent)',
                    fontSize: 12,
                    padding: '3px 10px',
                    borderRadius: 'var(--radius-pill)',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 500,
                    border: '1px solid var(--accent-dim)',
                  }}
                >
                  Ongoing
                </span>
              )}
              {project.link && (
                <span
                  style={{
                    background: isGitHub ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 212, 255, 0.06)',
                    color: isGitHub ? 'var(--ink-muted)' : 'var(--accent)',
                    fontSize: 11,
                    padding: '3px 10px',
                    borderRadius: 'var(--radius-pill)',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 600,
                    border: isGitHub ? '1px solid var(--border)' : '1px solid var(--accent-dim)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    letterSpacing: '0.02em',
                  }}
                >
                  {isGitHub ? <GitHubIcon size={12} /> : <ExternalLinkIcon size={12} />}
                  {isGitHub ? 'GitHub' : 'Live Site'}
                </span>
              )}
            </div>
            <span
              style={{
                fontSize: 13,
                color: 'var(--ink-dim)',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 400,
                flexShrink: 0,
              }}
            >
              {project.year}
            </span>
          </div>

          {/* Project name */}
          <h3
            style={{
              fontFamily: "'Kanit', sans-serif",
              fontSize: 26,
              fontWeight: 600,
              color: 'var(--ink)',
              marginBottom: 8,
              lineHeight: 1.2,
              letterSpacing: '-0.01em',
            }}
          >
            {project.name}
          </h3>

          {/* Description */}
          <p
            style={{
              fontSize: 13,
              color: 'var(--ink-muted)',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              lineHeight: 1.6,
              marginBottom: 20,
              flex: 1,
            }}
          >
            {project.description}
          </p>

          {/* Footer */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12 }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    background: 'var(--surface)',
                    color: 'var(--ink-muted)',
                    fontSize: 12,
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-pill)',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 400,
                    border: '1px solid var(--border)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Arrow button indicator */}
            {project.link ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: isHovered ? 'var(--accent)' : 'var(--surface)',
                  color: isHovered ? 'white' : 'var(--ink)',
                  fontSize: 16,
                  flexShrink: 0,
                  transition: 'background 0.2s, color 0.2s',
                  lineHeight: 1,
                }}
              >
                {isGitHub ? <GitHubIcon size={16} /> : <ExternalLinkIcon size={14} />}
              </div>
            ) : (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: 'var(--surface)',
                  color: 'var(--ink-faint)',
                  fontSize: 16,
                  flexShrink: 0,
                  lineHeight: 1,
                }}
              >
                →
              </div>
            )}
          </div>
        </div>
      </CardContainer>
    </motion.div>
  )
}
