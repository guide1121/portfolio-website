import { useRef } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
} from 'framer-motion'
import AetherFlowBackground from './AetherFlowBackground'
import { getLenis } from '../hooks/useLenis'

/* ══════════════════════════════════════
   SHARED ELEMENTS
══════════════════════════════════════ */

function GlowOrb({ style }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        borderRadius: '50%',
        pointerEvents: 'none',
        filter: 'blur(120px)',
        ...style,
      }}
    />
  )
}

function BlinkCursor({ size = '0.75em' }) {
  return (
    <motion.span
      aria-hidden="true"
      animate={{ opacity: [1, 0, 1] }}
      transition={{ duration: 1.0, repeat: Infinity, ease: 'steps(1)' }}
      style={{
        display: 'inline-block',
        width: 3,
        height: size,
        background: 'var(--accent)',
        marginLeft: 8,
        verticalAlign: 'middle',
        borderRadius: 2,
        boxShadow: '0 0 10px var(--accent)',
      }}
    />
  )
}

function GitHubIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

/* ══════════════════════════════════════
   STATIC BACKGROUND GRID
══════════════════════════════════════ */
function TechGrid({ yOffset }) {
  return (
    <motion.svg
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '110%',
        top: '-5%',
        pointerEvents: 'none',
        y: yOffset,
      }}
    >
      <defs>
        <pattern id="hg-fine" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0,212,255,0.035)" strokeWidth="0.5" />
        </pattern>
        <pattern id="hg-coarse" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
          <path d="M 200 0 L 0 0 0 200" fill="none" stroke="rgba(0,212,255,0.07)" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hg-fine)" />
      <rect width="100%" height="100%" fill="url(#hg-coarse)" />
    </motion.svg>
  )
}

/* ══════════════════════════════════════
   TRANSITION WIPE LINE
   A horizontal beam that sweeps screen
   during the mid-scroll transition phase
══════════════════════════════════════ */
function TransitionWipe({ progress }) {
  // 0.38→0.55 : line sweeps from top to bottom
  const lineY = useTransform(progress, [0.38, 0.56], ['-2%', '102%'])
  const lineOpacity = useTransform(
    progress,
    [0.34, 0.40, 0.52, 0.58],
    [0, 1, 1, 0]
  )

  // Clip path: content below the line is revealed (section 2)
  const clipY = useTransform(progress, [0.38, 0.56], ['0%', '100%'])

  return (
    <>
      {/* The sweeping line */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          top: lineY,
          width: '100%',
          height: 2,
          background:
            'linear-gradient(90deg, transparent 0%, rgba(0,212,255,0.9) 20%, rgba(0,212,255,1) 50%, rgba(0,212,255,0.9) 80%, transparent 100%)',
          boxShadow: '0 0 24px 4px rgba(0,212,255,0.5)',
          opacity: lineOpacity,
          zIndex: 10,
          pointerEvents: 'none',
        }}
      />
      {/* Glow trailing the line */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          top: lineY,
          width: '100%',
          height: 80,
          transform: 'translateY(-40px)',
          background:
            'linear-gradient(to bottom, transparent, rgba(0,212,255,0.04), transparent)',
          opacity: lineOpacity,
          zIndex: 9,
          pointerEvents: 'none',
        }}
      />
    </>
  )
}

/* ══════════════════════════════════════
   LETTER-BY-LETTER ENTRANCE
══════════════════════════════════════ */
function AnimatedWord({ text, delay = 0, color, prefersReduced }) {
  const letterVariant = (d) => ({
    hidden: { opacity: 0, y: 70, skewY: 5 },
    visible: {
      opacity: 1,
      y: 0,
      skewY: 0,
      transition: prefersReduced
        ? { duration: 0 }
        : { duration: 0.65, delay: d, ease: [0.22, 1, 0.36, 1] },
    },
  })

  return (
    <>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          variants={letterVariant(delay + i * 0.045)}
          style={{ display: 'inline-block', color }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </>
  )
}

/* ══════════════════════════════════════
   HERO — STICKY SCROLL CONTAINER
   height: 300vh  →  3 scroll phases:

   Phase 1  [0.00 – 0.35]  Trust The Process shown
   Phase 2  [0.35 – 0.60]  Transition (wipe + swap)
   Phase 3  [0.60 – 1.00]  Name section shown
══════════════════════════════════════ */
export default function Hero({ prefersReduced }) {
  const wrapperRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  })

  const smoothProg = useSpring(scrollYProgress, {
    stiffness: 55,
    damping: 18,
    mass: 0.6,
  })

  /* ── Phase 1: Trust section ── */
  const trustOpacity = useTransform(
    smoothProg, [0, 0.28, 0.42], [1, 1, 0]
  )
  const trustScale = useTransform(
    smoothProg, [0, 0.28, 0.50], [1, 1, 1.18]
  )
  const trustY = useTransform(
    smoothProg, [0, 0.50], ['0%', '-12%']
  )
  const trustBlur = useTransform(
    smoothProg, [0.28, 0.44], [0, 12]
  )

  /* ── Grid / orbs parallax ── */
  const gridY = useTransform(smoothProg, [0, 1], ['0%', '18%'])
  const orb1Y = useTransform(smoothProg, [0, 1], ['0%', '-30%'])
  const orb2Y = useTransform(smoothProg, [0, 1], ['0%', '30%'])

  /* ── Scroll indicator ── */
  const scrollHintOpacity = useTransform(
    smoothProg, [0, 0.12], [1, 0]
  )

  /* ── Phase 3: Name section ── */
  const nameOpacity = useTransform(
    smoothProg, [0.52, 0.70], [0, 1]
  )
  const nameY = useTransform(
    smoothProg, [0.50, 0.72], ['5%', '0%']
  )
  const nameScale = useTransform(
    smoothProg, [0.50, 0.72], [0.94, 1]
  )

  /* ── Horizontal separator lines ── */
  const topLineScale = useTransform(
    smoothProg, [0.60, 0.80], [0, 1]
  )
  const botLineScale = useTransform(
    smoothProg, [0.68, 0.88], [0, 1]
  )

  /* ── Orb cross-fade between phases ── */
  const orb1Opacity = useTransform(
    smoothProg, [0, 0.40, 0.65, 1], [0.10, 0.10, 0.07, 0.07]
  )
  const orb2Opacity = useTransform(
    smoothProg, [0, 0.40, 0.65, 1], [0.07, 0.07, 0.08, 0.08]
  )

  return (
    /* Tall wrapper — creates scroll space */
    <div
      ref={wrapperRef}
      id="hero"
      style={{ position: 'relative', height: '300vh' }}
    >
      {/* ── STICKY PANEL ── */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflow: 'hidden',
          background: 'var(--bg)',
        }}
      >
        {/* Particle canvas (always on) */}
        <AetherFlowBackground interactive={!prefersReduced} />

        {/* Background grid with parallax */}
        <TechGrid yOffset={gridY} />

        {/* Glow orbs */}
        <motion.div
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', y: orb1Y, opacity: orb1Opacity }}
        >
          <GlowOrb style={{ top: '20%', left: '-8%', width: 600, height: 600, background: 'var(--accent-secondary)' }} />
        </motion.div>
        <motion.div
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', y: orb2Y, opacity: orb2Opacity }}
        >
          <GlowOrb style={{ top: '50%', right: '-5%', width: 500, height: 500, background: 'var(--accent)' }} />
        </motion.div>

        {/* ═══════════════════════════
            PHASE 1 — Trust The Process
        ═══════════════════════════ */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 3,
            opacity: trustOpacity,
            scale: trustScale,
            y: trustY,
            filter: prefersReduced
              ? undefined
              : useTransform(trustBlur, (v) => `blur(${v}px)`),
          }}
        >
          <div style={{ textAlign: 'center', padding: '0 5%' }}>
            <motion.h1
              initial="hidden"
              animate="visible"
              style={{
                fontFamily: "'Kanit', sans-serif",
                fontSize: 'clamp(56px, 11vw, 152px)',
                fontWeight: 600,
                lineHeight: 0.95,
                letterSpacing: '-0.01em',
                color: 'var(--ink)',
                margin: 0,
                display: 'block',
              }}
            >
              <AnimatedWord text="Trust The" delay={0.3} prefersReduced={prefersReduced} />
              <br />
              <AnimatedWord
                text="Process"
                delay={0.65}
                color="var(--accent)"
                prefersReduced={prefersReduced}
              />
              <BlinkCursor size="clamp(40px, 8vw, 110px)" />
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: prefersReduced ? 0 : 0.9, delay: 1.8 }}
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 'clamp(12px, 1.3vw, 14px)',
                color: 'var(--ink-dim)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginTop: 40,
              }}
            >
              — trust in the work, trust in the time —
            </motion.p>
          </div>
        </motion.div>

        {/* ═══════════════════════════
            TRANSITION — Wipe beam
        ═══════════════════════════ */}
        {!prefersReduced && (
          <TransitionWipe progress={smoothProg} />
        )}

        {/* ═══════════════════════════
            PHASE 3 — Name section
        ═══════════════════════════ */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 4,
            opacity: nameOpacity,
            scale: nameScale,
            y: nameY,
          }}
        >
          <div
            style={{
              position: 'relative',
              textAlign: 'center',
              padding: '0 5%',
              maxWidth: 900,
              width: '100%',
            }}
          >
            {/* Horizontal rule top */}
            <motion.div
              style={{
                position: 'absolute',
                top: -48,
                left: 0,
                width: '100%',
                height: 1,
                background: 'linear-gradient(90deg, transparent, var(--border-bright), transparent)',
                scaleX: topLineScale,
                transformOrigin: 'center',
              }}
            />

            {/* Role label */}
            <motion.p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 13,
                color: 'var(--ink-muted)',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                marginBottom: 32,
                opacity: nameOpacity,
              }}
            >
              Full Stack Developer & UX/UI Designer
            </motion.p>

            {/* Name — Naphat */}
            <motion.div
              style={{
                fontFamily: "'Kanit', sans-serif",
                fontSize: 'clamp(56px, 12vw, 148px)',
                fontWeight: 600,
                lineHeight: 0.9,
                letterSpacing: '-0.01em',
                color: 'var(--ink)',
                margin: 0,
                y: useTransform(smoothProg, [0.52, 0.75], ['30px', '0px']),
              }}
            >
              Naphat
            </motion.div>

            {/* Name — Phoruang (outline) */}
            <motion.div
              style={{
                fontFamily: "'Kanit', sans-serif",
                fontSize: 'clamp(56px, 12vw, 148px)',
                fontWeight: 600,
                lineHeight: 0.9,
                letterSpacing: '-0.01em',
                color: 'transparent',
                WebkitTextStroke: '1.5px var(--ink-muted)',
                margin: '0 0 44px 0',
                y: useTransform(smoothProg, [0.55, 0.78], ['30px', '0px']),
              }}
            >
              Phoruang
            </motion.div>

            {/* Info row */}
            <motion.div
              style={{
                display: 'flex',
                gap: 16,
                justifyContent: 'center',
                flexWrap: 'wrap',
                marginBottom: 44,
                alignItems: 'center',
                opacity: useTransform(smoothProg, [0.62, 0.78], [0, 1]),
                y: useTransform(smoothProg, [0.62, 0.78], ['16px', '0px']),
              }}
            >
              {['Mahidol University · ICT', '·', 'Internship 2026'].map(
                (item, i) => (
                  <span
                    key={i}
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 13,
                      color: item === '·' ? 'var(--ink-dim)' : 'var(--ink-muted)',
                    }}
                  >
                    {item}
                  </span>
                )
              )}
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              style={{
                display: 'flex',
                gap: 14,
                justifyContent: 'center',
                flexWrap: 'wrap',
                marginBottom: 32,
                opacity: useTransform(smoothProg, [0.66, 0.82], [0, 1]),
                y: useTransform(smoothProg, [0.66, 0.82], ['16px', '0px']),
              }}
            >
              <button
                id="hero-cta-experience"
                onClick={() => {
                  const lenis = getLenis()
                  const target = document.getElementById('experience')
                  if (target) {
                    if (lenis) lenis.scrollTo(target, { duration: 1.2 })
                    else target.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
                style={{
                  background: 'var(--accent)',
                  color: 'var(--bg)',
                  border: 'none',
                  borderRadius: 'var(--radius-pill)',
                  padding: '14px 32px',
                  fontSize: 14,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  boxShadow: '0 0 20px rgba(0,212,255,0.25)',
                  transition: 'opacity 0.2s, transform 0.2s, box-shadow 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = '0.85'
                  e.currentTarget.style.transform = 'translateY(-3px)'
                  e.currentTarget.style.boxShadow = '0 0 36px rgba(0,212,255,0.5)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = '1'
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 0 20px rgba(0,212,255,0.25)'
                }}
              >
                View Experience
              </button>
              <button
                id="hero-cta-contact"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                style={{
                  background: 'transparent',
                  color: 'var(--ink)',
                  border: '1px solid var(--border-bright)',
                  borderRadius: 'var(--radius-pill)',
                  padding: '14px 32px',
                  fontSize: 14,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 500,
                  transition: 'border-color 0.2s, transform 0.2s, color 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent)'
                  e.currentTarget.style.color = 'var(--accent)'
                  e.currentTarget.style.transform = 'translateY(-3px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-bright)'
                  e.currentTarget.style.color = 'var(--ink)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                Get in Touch
              </button>
            </motion.div>

            {/* Social links */}
            <motion.div
              style={{
                display: 'flex',
                gap: 28,
                justifyContent: 'center',
                opacity: useTransform(smoothProg, [0.70, 0.85], [0, 1]),
              }}
            >
              {[
                { href: 'https://github.com/guide1121', icon: <GitHubIcon />, label: 'GitHub' },
                { href: 'https://www.linkedin.com/in/naphat-phoruang-4804022b8/', icon: <LinkedInIcon />, label: 'LinkedIn' },
              ].map(({ href, icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 7,
                    fontSize: 13,
                    color: 'var(--ink-muted)',
                    textDecoration: 'none',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--ink-muted)' }}
                >
                  {icon}
                  {label}
                </a>
              ))}
            </motion.div>

            {/* Horizontal rule bottom */}
            <motion.div
              style={{
                position: 'absolute',
                bottom: -48,
                left: 0,
                width: '100%',
                height: 1,
                background: 'linear-gradient(90deg, transparent, var(--border-bright), transparent)',
                scaleX: botLineScale,
                transformOrigin: 'center',
              }}
            />
          </div>
        </motion.div>

        {/* Scroll hint (phase 1 only) */}
        <motion.div
          style={{
            position: 'absolute',
            bottom: 40,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
            zIndex: 5,
            pointerEvents: 'none',
            opacity: scrollHintOpacity,
          }}
        >
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 10,
              color: 'var(--ink-dim)',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
            }}
          >
            scroll
          </span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}
          >
            <div style={{ width: 1, height: 28, background: 'linear-gradient(to bottom, var(--accent), transparent)' }} />
            <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--accent)', boxShadow: '0 0 6px var(--accent)' }} />
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
