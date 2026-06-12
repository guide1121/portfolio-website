import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion'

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

/* ─── Duration calculation helper ───────────────────────────────────────── */
function formatDuration(startDateStr, endDateStr) {
  const start = new Date(startDateStr)
  const end = endDateStr ? new Date(endDateStr) : new Date()

  const startFormatted = start.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
  const endFormatted = endDateStr
    ? new Date(endDateStr).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    : 'Present'

  const startYear = start.getFullYear()
  const startMonth = start.getMonth()
  const endYear = end.getFullYear()
  const endMonth = end.getMonth()

  const totalMonths = (endYear - startYear) * 12 + (endMonth - startMonth) + 1

  let durationStr = ''
  if (totalMonths >= 12) {
    const yrs = Math.floor(totalMonths / 12)
    const mos = totalMonths % 12
    durationStr += `${yrs} yr${yrs > 1 ? 's' : ''}`
    if (mos > 0) {
      durationStr += ` ${mos} mo${mos > 1 ? 's' : ''}`
    }
  } else {
    durationStr += `${totalMonths} mo${totalMonths > 1 ? 's' : ''}`
  }

  return `${startFormatted} - ${endFormatted} · ${durationStr}`
}

const EXPERIENCES = [
  {
    role: 'Low Code & Platform as a Services',
    company: 'SCGJWD Logistics',
    type: 'Internship',
    startDate: '2026-06-01',
    endDate: null,
    location: 'Bang Sue, Bangkok City, Thailand · On-site',
    description:
      'Developed a logistics chatbot backend using n8n (workflow automation & MCP server) and Supabase (PostgreSQL). Built shipment tracking pipelines, automated daily delivery reports, and integrated AI services for automated shipping document processing.',
    skills: ['n8n', 'Supabase', 'PostgreSQL', 'MCP Server', 'Logistics Automation'],
    logoUrl: '/scgjwd-logo.png',
    logoText: 'SCGJWD',
    logoSubtext: 'LOGISTICS',
    details: [
      'Built automated workflows using n8n to integrate multiple external shipping APIs and systems.',
      'Designed database schemas in Supabase for tracking and monitoring real-time logistics activities.',
      'Deployed a custom MCP (Model Context Protocol) server to interface directly with AI language models.',
      'Implemented daily delivery reports automated via email and instant messaging notifications.'
    ]
  }
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const itemVariants = (prefersReduced) => ({
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: prefersReduced
      ? { duration: 0 }
      : { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
  },
})



export default function Experience({ prefersReduced }) {
  const [expandedIndex, setExpandedIndex] = useState(null)
  const sectionRef = useRef(null)
  const isDesktop = useMediaQuery('(min-width: 768px)')

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.85', 'end 0.15'],
  })
  const smoothProg = useSpring(scrollYProgress, { stiffness: 60, damping: 20 })
  const titleX = useTransform(smoothProg, [0, 1], ['-1.5%', '1.5%'])

  const iV = itemVariants(prefersReduced)

  return (
    <section
      ref={sectionRef}
      id="experience"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--bg)',
        borderTop: '1px solid var(--border)',
      }}
    >
      {/* Background grid */}
      <svg
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      >
        <defs>
          <pattern id="exp-grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0,212,255,0.02)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#exp-grid)" />
      </svg>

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
        >✦ Experience</motion.p>
        <span style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: 11, color: 'var(--ink-dim)', letterSpacing: '0.15em',
        }}>04 / 06</span>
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
          Experience
        </motion.h2>

        {/* Experience List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 40,
            maxWidth: 960,
            margin: '0 auto',
            position: 'relative',
            zIndex: 2,
          }}
        >
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={exp.company + exp.role}
              variants={iV}
              style={{
                position: 'relative',
                display: 'grid',
                gridTemplateColumns: 'clamp(80px, 12vw, 120px) 1fr',
                gap: 'clamp(20px, 4vw, 40px)',
                padding: 'clamp(20px, 4vw, 36px)',
                borderRadius: 'var(--radius)',
                border: '1px solid var(--border)',
                background: 'var(--bg)',
                transition: 'border-color 0.3s, box-shadow 0.3s',
                cursor: 'pointer',
              }}
              onClick={() => setExpandedIndex(expandedIndex === i ? null : i)}
              whileHover={prefersReduced ? {} : { y: -4, borderColor: 'var(--border-bright)', boxShadow: '0 12px 40px rgba(0,0,0,0.25)' }}
            >
              {/* Left Column: Logo & Meta Info */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
                {/* Styled SCGJWD Logo Box */}
                <div style={{
                  width: '100%',
                  aspectRatio: '1/1',
                  maxWidth: 80,
                  background: '#0a0a0a',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: 8,
                  boxShadow: 'inset 0 2px 8px rgba(255,255,255,0.03)',
                  overflow: 'hidden',
                }}>
                  {exp.logoUrl ? (
                    <img
                      src={exp.logoUrl}
                      alt={exp.company}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                      }}
                    />
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                      <span style={{
                        fontFamily: "'Kanit', sans-serif",
                        fontSize: 'clamp(11px, 1.2vw, 13px)',
                        fontWeight: 700,
                        color: '#ffffff',
                        letterSpacing: '0.05em',
                        lineHeight: 1.1,
                      }}>
                        {exp.logoText}
                      </span>
                      <span style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: '6px',
                        fontWeight: 500,
                        color: 'rgba(255,255,255,0.4)',
                        letterSpacing: '0.1em',
                        marginTop: 2,
                      }}>
                        {exp.logoSubtext}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Experience Details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {/* Title and Company info */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', width: '100%' }}>
                    <h3 style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 'clamp(18px, 2.2vw, 24px)',
                      fontWeight: 700,
                      color: 'var(--ink)',
                      margin: '0 0 6px 0',
                      lineHeight: 1.2,
                    }}>
                      {exp.role}
                    </h3>
                    <motion.span
                      animate={{ rotate: expandedIndex === i ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      style={{
                        color: 'var(--accent)',
                        fontSize: 'clamp(12px, 1.4vw, 16px)',
                        marginLeft: 12,
                        marginTop: 4,
                        userSelect: 'none',
                      }}
                    >
                      ▼
                    </motion.span>
                  </div>
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: '8px 12px',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 'clamp(13px, 1.5vw, 15px)',
                    color: 'var(--accent)',
                    fontWeight: 600,
                  }}>
                    <span>{exp.company}</span>
                    <span style={{ color: 'var(--border-bright)' }}>·</span>
                    <span style={{
                      background: 'var(--accent-soft)',
                      color: 'var(--accent)',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      fontSize: 'clamp(11px, 1.2vw, 12px)',
                      fontWeight: 500,
                    }}>
                      {exp.type}
                    </span>
                  </div>
                </div>

                {/* Duration & Location metadata */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 'clamp(12px, 1.3vw, 13px)',
                  color: 'var(--ink-dim)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span>📅</span>
                    <span>{formatDuration(exp.startDate, exp.endDate)}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span>📍</span>
                    <span>{exp.location}</span>
                  </div>
                </div>

                {/* Description */}
                <p style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 'clamp(14px, 1.6vw, 16px)',
                  lineHeight: 1.7,
                  color: 'var(--ink-muted)',
                  margin: '8px 0',
                }}>
                  {exp.description}
                </p>

                {/* Collapsible Key Contributions */}
                <AnimatePresence initial={false}>
                  {expandedIndex === i && exp.details && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{
                        borderTop: '1px dashed var(--border)',
                        paddingTop: 16,
                        paddingBottom: 8,
                        marginTop: 8,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 8,
                      }}>
                        <h4 style={{
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                          fontSize: 11,
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.12em',
                          color: 'var(--accent)',
                          margin: '0 0 4px 0',
                        }}>Key Contributions</h4>
                        {exp.details.map((detail, idx) => (
                          <div key={idx} style={{
                            display: 'flex',
                            gap: 10,
                            alignItems: 'flex-start',
                            fontFamily: "'Plus Jakarta Sans', sans-serif",
                            fontSize: 'clamp(13px, 1.4vw, 14px)',
                            color: 'var(--ink-muted)',
                            lineHeight: 1.6,
                          }}>
                            <span style={{ color: 'var(--accent)', marginTop: 2 }}>✦</span>
                            <span>{detail}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Skills/Tags */}
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 8,
                  alignItems: 'center',
                  marginTop: 8,
                }}>
                  <span style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 12,
                    fontWeight: 700,
                    color: 'var(--ink-dim)',
                    marginRight: 4,
                  }}>
                    💎
                  </span>
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: 12,
                        color: 'var(--ink-muted)',
                        background: 'var(--surface)',
                        border: '1px solid var(--border)',
                        padding: '4px 12px',
                        borderRadius: 'var(--radius-pill)',
                        transition: 'border-color 0.2s, color 0.2s',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'var(--accent-dim)'
                        e.currentTarget.style.color = 'var(--ink)'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--border)'
                        e.currentTarget.style.color = 'var(--ink-muted)'
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
