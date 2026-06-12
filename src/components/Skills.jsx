import React, { useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion'

const TRANSITION = {
  type: 'spring',
  bounce: 0.1,
  duration: 0.4,
}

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

/* ─── Skill Icons (inline SVG) ───────────────────────────────────────── */
const ICONS = {
  'AI / LLM': (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-1v1a4 4 0 0 1-8 0v-1H7a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3h1V6a4 4 0 0 1 4-4z"/>
      <circle cx="9" cy="10" r="1" fill="currentColor" stroke="none"/>
      <circle cx="15" cy="10" r="1" fill="currentColor" stroke="none"/>
      <path d="M9 14s1 1.5 3 1.5 3-1.5 3-1.5"/>
    </svg>
  ),
  'Workflow Automation': (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="5" height="5" rx="1"/>
      <rect x="17" y="3" width="5" height="5" rx="1"/>
      <rect x="9.5" y="16" width="5" height="5" rx="1"/>
      <path d="M4.5 8v3a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8"/>
      <line x1="12" y1="13" x2="12" y2="16"/>
    </svg>
  ),
  'JavaScript': (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6"/>
      <polyline points="8 6 2 12 8 18"/>
      <line x1="12" y1="4" x2="12" y2="20" opacity="0.5"/>
    </svg>
  ),
  'Backend': (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3"/>
      <path d="M3 5v4c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
      <path d="M3 9v4c0 1.66 4 3 9 3s9-1.34 9-3V9"/>
      <path d="M3 13v4c0 1.66 4 3 9 3s9-1.34 9-3v-4"/>
    </svg>
  ),
  'UX / UI': (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9"/>
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
    </svg>
  ),
  'HTML & CSS': (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 7 4 4 20 4 20 7"/>
      <line x1="9" y1="20" x2="15" y2="20"/>
      <line x1="12" y1="4" x2="12" y2="20"/>
    </svg>
  ),
  'Graphic Design': (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="13.5" cy="6.5" r="2.5"/>
      <circle cx="19" cy="13" r="2"/>
      <circle cx="7" cy="8" r="2"/>
      <circle cx="3.5" cy="14.5" r="1.5"/>
      <circle cx="9" cy="18" r="2"/>
      <circle cx="16" cy="19" r="1.5"/>
      <path d="M3.5 14.5 Q6 11 7 8" opacity="0.4"/>
      <path d="M7 8 Q9.5 7 13.5 6.5" opacity="0.4"/>
      <path d="M13.5 6.5 Q16.5 8 19 13" opacity="0.4"/>
      <path d="M19 13 Q18 16.5 16 19" opacity="0.4"/>
      <path d="M16 19 Q12.5 20 9 18" opacity="0.4"/>
      <path d="M9 18 Q5.5 17 3.5 14.5" opacity="0.4"/>
    </svg>
  ),
}

/* ─── Skill categories ────────────────────────────────────────────────── */
const SKILLS = [
  { 
    label: 'AI / LLM', 
    detail: 'ChatGPT, Claude, Gemini, Prompt Engineer, MCP Server',
    description: 'Building and applying Artificial Intelligence (AI) and Large Language Models (LLM) in real-world business applications. This includes advanced Prompt Engineering and developing MCP (Model Context Protocol) Servers to seamlessly connect AI with operating systems and databases.',
    tools: ['OpenAI API', 'Anthropic Claude', 'Google Gemini', 'Model Context Protocol (MCP)', 'LangChain'],
    useCases: [
      'Built an intelligent Chatbot system to automate customer support responses',
      'Developed an AI Agent integrated with the IDE to boost coding productivity',
      'Scripted LLM API integrations to process and analyze large-scale document data'
    ]
  },
  { 
    label: 'Workflow Automation', 
    detail: 'n8n, APIs, Automation',
    description: 'Designing and building automated workflow systems that connect multiple platforms via Webhooks and APIs. This eliminates repetitive manual tasks and reduces human error, resulting in maximum operational efficiency.',
    tools: ['n8n', 'Webhooks', 'RESTful APIs'],
    useCases: [
      'Created a real-time customer data sync system across multiple platforms',
      'Built instant server error alert pipelines to LINE, Discord, and Telegram',
      'Automated email parsing workflows that analyze and record data into databases'
    ]
  },
  { 
    label: 'JavaScript', 
    detail: 'ES2024, React, Next.js',
    description: 'Developing modern, high-performance frontend applications with fast load times and solid SEO foundations. Every interface is crafted to deliver the smoothest and most intuitive user experience possible.',
    tools: ['React.js', 'Next.js', 'ES2024', 'Framer Motion', 'Tailwind CSS', 'Vite'],
    useCases: [
      'Developed fast, responsive Single Page Applications (SPAs) with React',
      'Crafted premium web animations and micro-interactions using Framer Motion',
      'Built business websites with Next.js leveraging Server-Side Rendering (SSR)'
    ]
  },
  { 
    label: 'Backend', 
    detail: 'Node, Express, Supabase',
    description: 'Designing and developing stable, scalable backend architectures, databases, and APIs that meet international security standards. Built to grow alongside your product without compromising on reliability or performance.',
    tools: ['Node.js', 'Express.js', 'Supabase', 'PostgreSQL', 'RESTful APIs', 'JWT / OAuth'],
    useCases: [
      'Designed secure user authentication and membership systems',
      'Built RESTful APIs connecting frontend interfaces to PostgreSQL databases',
      'Leveraged Supabase for real-time database management and file storage'
    ]
  },
  { 
    label: 'UX / UI', 
    detail: 'Wireframes, Prototypes',
    description: 'Designing user experiences (UX) and user interfaces (UI) that are both visually beautiful and functionally intuitive. Every design decision is rooted in user behavior research to ensure the product feels natural and effortless to use.',
    tools: ['Figma', 'Wireframing', 'Prototyping', 'User Flows', 'Design Systems'],
    useCases: [
      'Created detailed wireframes and user flow diagrams to define product direction',
      'Built interactive prototypes for realistic usability testing before development',
      'Designed scalable UI component libraries aligned with client branding'
    ]
  },
  { 
    label: 'HTML & CSS', 
    detail: 'Semantic, Animations, Grid',
    description: 'Writing clean, standards-compliant Semantic HTML structures to maximize Search Engine Optimization (SEO) visibility, combined with advanced CSS layouts and animations to produce polished, high-quality web experiences.',
    tools: ['Semantic HTML5', 'CSS Grid', 'CSS Flexbox', 'Vanilla CSS', 'Responsive Design'],
    useCases: [
      'Developed fully responsive websites that look great on every screen size',
      'Created engaging micro-interactions for buttons and menus to bring pages to life',
      'Built accessible HTML structures following Web Accessibility (WCAG) guidelines'
    ]
  },
  { 
    label: 'Graphic Design', 
    detail: 'Canva, Adobe, Figma',
    description: 'Creating visual assets and brand identities that tell a compelling brand story — striking, memorable, and perfectly targeted to the right audience in the digital era.',
    tools: ['Figma', 'Adobe Photoshop', 'Canva', 'Branding Identity', 'Illustrations'],
    useCases: [
      'Designed logos and complete brand identity systems for business clients',
      'Produced banner images, illustrations, and visual content for web pages',
      'Crafted icons and graphics that strengthen storytelling across web sections'
    ]
  }
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
}

export default function Skills({ prefersReduced }) {
  const sectionRef = useRef(null)
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const [selectedSkill, setSelectedSkill] = useState(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.85', 'end 0.15'],
  })
  const smoothProg = useSpring(scrollYProgress, { stiffness: 60, damping: 20 })
  const titleX = useTransform(smoothProg, [0, 1], ['-1.5%', '1.5%'])

  // Lock scroll on background when modal is open
  useEffect(() => {
    if (selectedSkill) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [selectedSkill])

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedSkill(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <section
      ref={sectionRef}
      id="skills"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--surface)',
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
          <pattern id="skills-grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0,212,255,0.025)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#skills-grid)" />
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
        >✦ Skills</motion.p>
        <span style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: 11, color: 'var(--ink-dim)', letterSpacing: '0.15em',
        }}>03 / 06</span>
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
          Skills
        </motion.h2>

        {/* Skill card grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(180px, 24vw, 240px), 1fr))',
            gap: 16,
            alignItems: 'stretch',
          }}
        >
          {SKILLS.map((skill, i) => (
            <motion.div
              key={skill.label}
              data-cursor="card"
              layoutId={prefersReduced ? undefined : `skill-card-${skill.label}`}
              transition={TRANSITION}
              onClick={() => setSelectedSkill(skill)}
              variants={prefersReduced ? {} : {
                hidden: { opacity: 0, y: 24 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] }
                }
              }}
              whileHover={prefersReduced ? {} : { y: -6, scale: 1.02 }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                padding: '24px 20px',
                borderRadius: 'var(--radius)',
                border: '1px solid var(--border)',
                background: 'var(--surface)',
                cursor: 'pointer',
                transition: 'border-color 0.25s, background 0.25s',
                height: '100%',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent-dim)'
                e.currentTarget.style.background  = 'var(--accent-surface)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.background  = 'var(--surface)'
              }}
            >
              {/* Skill Icon */}
              <motion.div 
                layoutId={prefersReduced ? undefined : `skill-icon-container-${skill.label}`}
                transition={TRANSITION}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: 'var(--accent-surface)',
                  border: '1px solid var(--accent-dim)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent)',
                  marginBottom: 4,
                  flexShrink: 0,
                }}
              >
                {ICONS[skill.label]}
              </motion.div>

              {/* label */}
              <motion.span 
                layoutId={prefersReduced ? undefined : `skill-title-${skill.label}`}
                transition={TRANSITION}
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 'clamp(15px, 1.8vw, 18px)',
                  fontWeight: 700,
                  color: 'var(--ink)',
                  lineHeight: 1.3,
                  display: 'inline-block',
                }}
              >
                {skill.label}
              </motion.span>

              {/* detail */}
              <span style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 'clamp(12px, 1.4vw, 13px)',
                color: 'var(--ink-dim)',
                lineHeight: 1.6,
              }}>{skill.detail}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ─── Detail Modal ────────────────────────────────────────────────── */}
      <AnimatePresence>
        {selectedSkill && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(12px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={TRANSITION}
            onClick={() => setSelectedSkill(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 999,
              background: 'rgba(5, 5, 8, 0.85)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 20,
            }}
          >
            <motion.div
              layoutId={prefersReduced ? undefined : `skill-card-${selectedSkill.label}`}
              transition={TRANSITION}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border-bright)',
                borderRadius: 24,
                padding: 'clamp(24px, 5vw, 40px)',
                maxWidth: 600,
                width: '100%',
                position: 'relative',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5), 0 0 40px rgba(0, 212, 255, 0.05)',
                overflow: 'hidden',
              }}
            >
              {/* Glowing Top Border */}
              <motion.div 
                initial={prefersReduced ? {} : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0,
                  height: 3,
                  background: 'linear-gradient(90deg, transparent, var(--accent), transparent)',
                }} 
              />

              {/* Close Button */}
              <motion.button
                initial={prefersReduced ? {} : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.2 }}
                onClick={() => setSelectedSkill(null)}
                data-cursor="link"
                style={{
                  position: 'absolute',
                  top: 24,
                  right: 24,
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--border)',
                  borderRadius: '50%',
                  width: 36,
                  height: 36,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--ink-muted)',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  zIndex: 10,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--accent)'
                  e.currentTarget.style.borderColor = 'var(--accent-dim)'
                  e.currentTarget.style.background = 'var(--accent-surface)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--ink-muted)'
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)'
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </motion.button>

              {/* Skill Content */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {/* Header with Icon */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <motion.div 
                    layoutId={prefersReduced ? undefined : `skill-icon-container-${selectedSkill.label}`}
                    transition={TRANSITION}
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 14,
                      background: 'var(--accent-surface)',
                      border: '1px solid var(--accent-dim)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent)',
                      boxShadow: '0 0 20px rgba(0,212,255,0.08)',
                      flexShrink: 0,
                    }}
                  >
                    {React.cloneElement(ICONS[selectedSkill.label], { width: 26, height: 26 })}
                  </motion.div>
                  <motion.h3 
                    layoutId={prefersReduced ? undefined : `skill-title-${selectedSkill.label}`}
                    transition={TRANSITION}
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 'clamp(20px, 3vw, 26px)',
                      fontWeight: 700,
                      color: 'var(--ink)',
                      margin: 0,
                    }}
                  >
                    {selectedSkill.label}
                  </motion.h3>
                </div>

                {/* Main Description */}
                <motion.p 
                  initial={prefersReduced ? {} : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.3 }}
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 'clamp(14px, 1.6vw, 15px)',
                    color: 'var(--ink)',
                    lineHeight: 1.7,
                    margin: 0,
                    fontWeight: 400,
                  }}
                >
                  {selectedSkill.description}
                </motion.p>

                {/* Sub-technologies (Detail tag list) */}
                <motion.div 
                  initial={prefersReduced ? {} : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.3 }}
                  style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
                >
                  <span style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--accent)',
                  }}>Technologies & Tools</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {selectedSkill.tools.map((tool) => (
                      <span
                        key={tool}
                        style={{
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                          fontSize: 12,
                          color: 'var(--ink)',
                          background: 'var(--accent-surface)',
                          border: '1px solid var(--accent-dim)',
                          padding: '6px 14px',
                          borderRadius: 9999,
                          fontWeight: 500,
                        }}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Practical Applications / Use cases */}
                {selectedSkill.useCases && selectedSkill.useCases.length > 0 && (
                  <motion.div 
                    initial={prefersReduced ? {} : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.3 }}
                    style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
                  >
                    <span style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--accent)',
                    }}>Experience & Applications</span>
                    <ul style={{
                      margin: 0,
                      paddingLeft: 18,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                      color: 'var(--ink-muted)',
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 'clamp(13px, 1.5vw, 14px)',
                      lineHeight: 1.6,
                    }}>
                      {selectedSkill.useCases.map((useCase, index) => (
                        <li key={index}>
                          {useCase}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

