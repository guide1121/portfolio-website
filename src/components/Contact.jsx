import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import Toast from './Toast'

/* ─── useMediaQuery ───────────────────────────────────────────────────── */
function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  )
  useEffect(() => {
    const mq = window.matchMedia(query)
    const handler = (e) => setMatches(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [query])
  return matches
}

const EMAIL = 'naphat.phu@student.mahidol.ac.th'

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92v2z" />
    </svg>
  )
}



export default function Contact({ prefersReduced }) {
  const [showToast, setShowToast] = useState(false)
  const [emailHovered, setEmailHovered] = useState(false)

  const sectionRef = useRef(null)
  const isDesktop = useMediaQuery('(min-width: 768px)')

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.85', 'end 0.15'],
  })
  const smoothProg = useSpring(scrollYProgress, { stiffness: 60, damping: 20 })
  const titleX = useTransform(smoothProg, [0, 1], ['-1.5%', '1.5%'])

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setShowToast(true)
    })
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      style={{
        position: 'relative',
        background: 'var(--bg)',
        borderTop: '1px solid var(--border)',
        overflow: 'hidden',
      }}
    >
      {/* ── eyebrow + page number ── */}
      <div style={{
        position: 'absolute', top: 32, left: 0, right: 0,
        padding: '0 5%',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        zIndex: 10, pointerEvents: 'none',
      }}>
        <motion.p
          initial={prefersReduced ? {} : { opacity: 0 }}
          whileInView={{ opacity: 1 }} viewport={{ once: true }}
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 11, fontWeight: 700,
            letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--accent)', margin: 0,
          }}
        >✦ Contact</motion.p>
        <span style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: 11, color: 'var(--ink-dim)', letterSpacing: '0.15em',
        }}>06 / 06</span>
      </div>

      {/* INNER CONTENT */}
      <div
        style={{
          position: 'relative', zIndex: 1,
          padding: 'clamp(88px, 12vw, 130px) 5% clamp(56px, 8vw, 96px)',
        }}
      >
        {/* ── BIG HEADING — behind content ── */}
        <motion.h2
          style={{
            fontFamily: "'Kanit', sans-serif",
            fontSize: 'clamp(72px, 16vw, 210px)',
            fontWeight: 600, lineHeight: 0.88,
            letterSpacing: '-0.02em',
            background: 'linear-gradient(180deg, var(--ink-muted) 0%, var(--ink) 60%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            userSelect: 'none',
            x: prefersReduced ? 0 : titleX,
            position: 'relative', zIndex: 1,
            marginBottom: isDesktop ? '32px' : 24,
            display: 'block',
          }}
        >
          Contact
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }
          }
          style={{ position: 'relative', zIndex: 2 }}
        >
          {/* Heading */}
          <h3
            style={{
              fontFamily: "'Kanit', sans-serif",
              fontSize: 'clamp(32px, 5vw, 64px)',
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: '-0.01em',
              color: 'var(--ink)',
              margin: '0 0 32px',
            }}
          >
            Let&rsquo;s build
            <br />
            something{' '}
            <em
              style={{
                fontStyle: 'italic',
                color: 'var(--accent)',
              }}
            >
              great
            </em>
            <br />
            together.
          </h3>

          {/* Availability line */}
          <p
            style={{
              fontSize: 14,
              color: 'var(--ink-muted)',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 400,
              marginBottom: 24,
              lineHeight: 1.6,
            }}
          >
            Open to internship roles · June – August 2026 · Bangkok &amp; Remote
          </p>

          {/* Email */}
          <button
            data-cursor="link"
            onClick={copyEmail}
            onMouseEnter={() => setEmailHovered(true)}
            onMouseLeave={() => setEmailHovered(false)}
            style={{
              background: 'transparent',
              border: 'none',
              padding: 0,
              display: 'inline-block',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 20,
              color: emailHovered ? 'var(--accent)' : 'var(--ink)',
              textDecoration: emailHovered ? 'underline' : 'none',
              textUnderlineOffset: 4,
              textDecorationColor: 'var(--accent)',
              marginBottom: 32,
              transition: 'color 0.2s',
            }}
          >
            {EMAIL}
          </button>

          {/* Social links row */}
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
            <a
              href="https://github.com/guide1121"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 13,
                color: 'var(--ink-muted)',
                textDecoration: 'none',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 400,
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--ink-muted)' }}
            >
              <GitHubIcon />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/naphat-phoruang-4804022b8/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 13,
                color: 'var(--ink-muted)',
                textDecoration: 'none',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 400,
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--ink-muted)' }}
            >
              <LinkedInIcon />
              LinkedIn
            </a>
            <a
              href="tel:+66-your-number"
              data-cursor="link"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 13,
                color: 'var(--ink-muted)',
                textDecoration: 'none',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 400,
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--ink-muted)' }}
            >
              <PhoneIcon />
              Phone
            </a>
          </div>
        </motion.div>
      </div>

      <Toast show={showToast} onHide={() => setShowToast(false)} prefersReduced={prefersReduced} />
    </section>
  )
}
