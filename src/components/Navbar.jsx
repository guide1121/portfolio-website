import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getLenis } from '../hooks/useLenis'
import { ThemeToggleButton, Options } from './ThemeToggle'
import { Settings } from 'lucide-react'

const NAV_LINKS = ['About', 'Skills', 'Experience', 'Projects', 'Contact']

export default function Navbar({ prefersReduced }) {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  // States for theme switch animations
  const [variant, setVariant] = useState(() => localStorage.getItem('theme-anim-variant') || 'circle')
  const [start, setStart] = useState(() => localStorage.getItem('theme-anim-start') || 'center')
  const [blur, setBlur] = useState(() => localStorage.getItem('theme-anim-blur') === 'true')
  const [gifType, setGifType] = useState(() => localStorage.getItem('theme-anim-giftype') || '1')
  const [gifUrl, setGifUrl] = useState(() => localStorage.getItem('theme-anim-gifurl') || 'https://media.giphy.com/media/KBbr4hHl9DSahKvInO/giphy.gif?cid=790b76112m5eeeydoe7et0cr3j3ekb1erunxozyshuhxx2vl&ep=v1_stickers_search&rid=giphy.gif&ct=s')
  const [showOptions, setShowOptions] = useState(false)

  useEffect(() => { localStorage.setItem('theme-anim-variant', variant) }, [variant])
  useEffect(() => { localStorage.setItem('theme-anim-start', start) }, [start])
  useEffect(() => { localStorage.setItem('theme-anim-blur', blur) }, [blur])
  useEffect(() => { localStorage.setItem('theme-anim-giftype', gifType) }, [gifType])
  useEffect(() => { localStorage.setItem('theme-anim-gifurl', gifUrl) }, [gifUrl])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', ...NAV_LINKS.map((l) => l.toLowerCase())]
      let currentActive = ''
      
      // กำหนดเกณฑ์วัด (เช่น เลื่อนมาถึงช่วง 1/3 บนของหน้าจอ)
      const scrollThreshold = window.scrollY + window.innerHeight / 3

      for (const id of sections) {
        const el = document.getElementById(id)
        if (!el) continue
        
        // คำนวณระยะห่างสัมบูรณ์จากบนสุดของหน้าเว็บ
        const sectionTop = el.getBoundingClientRect().top + window.scrollY

        if (scrollThreshold >= sectionTop) {
          currentActive = id
        }
      }

      if (currentActive === 'hero' || !currentActive) {
        setActive('')
      } else {
        setActive(currentActive.charAt(0).toUpperCase() + currentActive.slice(1))
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // รันเพื่อเช็คสถานะตอนโหลดหน้าเว็บครั้งแรก

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const scrollTo = (id) => {
    const lenis = getLenis()
    const targetEl = document.getElementById(id.toLowerCase())
    if (targetEl) {
      if (lenis) {
        lenis.scrollTo(targetEl, { duration: 1.2 })
      } else {
        targetEl.scrollIntoView({ behavior: 'smooth' })
      }
    }
    setActive(id)
    setMenuOpen(false)
  }

  return (
    <>
      {/* Desktop floating pill */}
      <nav
        className="hidden md:flex"
        style={{
          position: 'fixed',
          top: 24,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 1000,
          background: 'var(--bg-navbar)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-pill)',
          padding: '10px 20px',
          alignItems: 'center',
          gap: 20,
          boxShadow: scrolled ? '0 4px 32px rgba(0,212,255,0.08)' : 'none',
          transition: 'box-shadow 0.3s ease, background 0.3s ease, border-color 0.3s ease',
          whiteSpace: 'nowrap',
        }}
      >

        {/* Nav links */}
        <div style={{ display: 'flex', gap: 4, position: 'relative' }}>
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              data-cursor="nav"
              onClick={() => scrollTo(link)}
              style={{
                position: 'relative',
                padding: '6px 14px',
                background: 'transparent',
                border: 'none',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 13,
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: active === link ? 'var(--accent)' : 'var(--ink-muted)',
                transition: 'color 0.2s',
                borderRadius: 'var(--radius-pill)',
                zIndex: 1,
              }}
            >
              {active === link && (
                <motion.div
                  layoutId="nav-pill"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'var(--accent-soft)',
                    borderRadius: 'var(--radius-pill)',
                    zIndex: -1,
                  }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 400, damping: 30 }
                  }
                />
              )}
              {link}
            </button>
          ))}
        </div>

        {/* Theme Toggle Button & settings */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, borderLeft: '1px solid var(--border)', paddingLeft: 16, marginLeft: 4 }}>
          <ThemeToggleButton variant={variant} start={start} blur={blur} gifUrl={gifUrl} className="size-8" />
          <button 
            onClick={() => setShowOptions(!showOptions)}
            style={{
              background: 'transparent',
              border: 'none',
              color: showOptions ? 'var(--accent)' : 'var(--ink-muted)',
              cursor: 'pointer',
              padding: 4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'color 0.2s',
            }}
            aria-label="Theme transition settings"
          >
            <Settings className="size-4 hover:rotate-45 transition-transform duration-300" />
          </button>
        </div>

      </nav>


      {/* Mobile theme toggle button and settings (Fixed top left) */}
      <div className="md:hidden" style={{ position: 'fixed', top: 20, left: 20, zIndex: 2000 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ThemeToggleButton variant={variant} start={start} blur={blur} gifUrl={gifUrl} className="size-9" />
          <button 
            onClick={() => setShowOptions(!showOptions)}
            style={{
              background: 'var(--bg-card)',
              backdropFilter: 'blur(8px)',
              border: '1px solid var(--border)',
              borderRadius: '50%',
              color: showOptions ? 'var(--accent)' : 'var(--ink-muted)',
              cursor: 'pointer',
              padding: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 36,
              height: 36,
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}
            aria-label="Theme transition settings"
          >
            <Settings className="size-4 hover:rotate-45 transition-transform duration-300" />
          </button>
        </div>
      </div>

      {/* Mobile hamburger button */}
      <button
        className="md:hidden"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          position: 'fixed',
          top: 20,
          right: 20,
          zIndex: 2000,
          width: 38,
          height: 38,
          background: 'var(--bg-card)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          border: '1px solid var(--border)',
          borderRadius: '50%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 4,
          padding: 0,
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          cursor: 'pointer',
        }}
        aria-label="Toggle menu"
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            animate={
              menuOpen
                ? i === 0
                  ? { rotate: 45, y: 6 }
                  : i === 2
                  ? { rotate: -45, y: -6 }
                  : { opacity: 0, scaleX: 0 }
                : { rotate: 0, y: 0, opacity: 1, scaleX: 1 }
            }
            transition={prefersReduced ? { duration: 0 } : { duration: 0.3 }}
            style={{
              display: 'block',
              width: 18,
              height: 2,
              background: 'var(--ink)',
              borderRadius: 2,
              transformOrigin: 'center',
            }}
          />
        ))}
      </button>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration: 0.5, ease: [0.76, 0, 0.24, 1] }
            }
            style={{
              position: 'fixed',
              inset: 0,
              background: 'var(--bg)',
              zIndex: 1500,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'flex-start',
              padding: '0 10%',
            }}
          >
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.08 } }, hidden: {} }}
              style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
            >
              {NAV_LINKS.map((link) => (
                <motion.button
                  key={link}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: prefersReduced
                        ? { duration: 0 }
                        : { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] },
                    },
                  }}
                  onClick={() => scrollTo(link)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 38,
                    fontWeight: 800,
                    color: active === link ? 'var(--accent)' : 'var(--ink)',
                    textAlign: 'left',
                    padding: 0,
                    lineHeight: 1.2,
                    transition: 'color 0.2s ease',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}
                >
                  <span className="menu-link-text">{link}</span>
                </motion.button>
              ))}
            </motion.div>

            <div
              style={{
                position: 'absolute',
                bottom: 48,
                left: '10%',
                display: 'flex',
                gap: 24,
              }}
            >
              <a
                href="https://github.com/guidephoruang"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: 'var(--ink-muted)',
                  fontSize: 13,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  textDecoration: 'none',
                }}
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/guidephoruang"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: 'var(--ink-muted)',
                  fontSize: 13,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  textDecoration: 'none',
                }}
              >
                LinkedIn
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Theme Transition Config Options */}
      <AnimatePresence>
        {showOptions && (
          <Options
            variant={variant}
            start={start}
            blur={blur}
            gifType={gifType}
            gifUrl={gifUrl}
            setVariant={setVariant}
            setStart={setStart}
            setBlur={setBlur}
            setGifType={setGifType}
            setGifUrl={setGifUrl}
            onClose={() => setShowOptions(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
