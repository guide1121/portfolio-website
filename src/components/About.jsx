import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { GithubCalendar } from './GithubCalendar'

const myPic = '/my-pic-bw-grid.png'

/* ─── BIO rows ─────────────────────────────────────────────────────────── */
const BIO = [
  { label: 'Role',  text: 'Full-Stack Developer & UX/UI Designer' },
  { label: 'Study', text: 'Mahidol University · ICT · Year 2' },
  { label: 'Focus', text: 'Agile teams, real apps, obsessive craft' },
]

/* ─── Typewriter hook ─────────────────────────────────────────────────── */
function useTypewriter(text, speed = 28, startDelay = 300) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone]           = useState(false)

  useEffect(() => {
    if (!text) { setDisplayed(''); setDone(false); return }
    let timeout, interval
    timeout = setTimeout(() => {
      let i = 0
      interval = setInterval(() => {
        i++
        setDisplayed(text.slice(0, i))
        if (i >= text.length) { clearInterval(interval); setDone(true) }
      }, speed)
    }, startDelay)
    return () => { clearTimeout(timeout); clearInterval(interval) }
  }, [text, speed, startDelay])

  return { displayed, done }
}

/* ─── Animated float-in wrapper ───────────────────────────────────────── */
function Appear({ children, delay = 0, className, style, prefersReduced }) {
  return (
    <motion.div
      initial={prefersReduced ? {} : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay, ease: [0.76, 0, 0.24, 1] }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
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

/* ─── Main ────────────────────────────────────────────────────────────── */
export default function About({ prefersReduced }) {
  const sectionRef  = useRef(null)
  const [inView, setInView] = useState(false)
  const isDesktop   = useMediaQuery('(min-width: 768px)')

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.85', 'end 0.15'],
  })
  const smoothProg = useSpring(scrollYProgress, { stiffness: 60, damping: 20 })
  const imgY       = useTransform(smoothProg, [0, 1], ['4%', '-4%'])

  const quote = "Technology never stands still; to stay static is to fall behind. Growth requires learning and evolving every single day—even if it's just 1% at a time."
  const { displayed, done } = useTypewriter(
    inView ? quote : '',
    prefersReduced ? 0 : 26,
    prefersReduced ? 0 : 300
  )

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden py-20 md:py-28"
      style={{
        background: 'var(--bg)',
        borderTop: '1px solid var(--border)',
      }}
    >
      {/* ambient glow */}
      <div 
        aria-hidden="true" 
        className="absolute inset-0 pointer-events-none opacity-55"
        style={{
          background: 'radial-gradient(ellipse 65% 55% at 62% 45%, var(--accent-surface) 0%, transparent 70%)',
        }} 
      />

      {/* ── eyebrow + page number ── */}
      <div className="absolute top-8 left-0 right-0 px-[5%] flex justify-between items-center z-10 pointer-events-none">
        <motion.p
          initial={prefersReduced ? {} : { opacity: 0 }}
          whileInView={{ opacity: 1 }} 
          viewport={{ once: true }}
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 11, 
            fontWeight: 700,
            letterSpacing: '0.22em', 
            textTransform: 'uppercase',
            color: 'var(--accent)', 
            margin: 0,
          }}
        >✦ About</motion.p>
        <span style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: 11, 
          color: 'var(--ink-dim)', 
          letterSpacing: '0.15em',
        }}>02 / 06</span>
      </div>

      {/* ════════════════════════════════════
          INNER CONTENT
      ════════════════════════════════════ */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 mt-10">
        
        {/* Grid ที่รองรับ Responsive และรักษาตำแหน่งเดิมบน Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-8 md:gap-x-12 md:gap-y-6 items-center min-h-[60vh] relative">
          
          {/* 1. หัวข้อ "ABOUT ME." (บนมือถือแสดงบนสุด) */}
          <div className="order-1 md:order-none md:col-start-3 md:row-start-1 md:self-end flex items-center justify-center md:justify-start z-20">
            <motion.h1
              initial={prefersReduced ? {} : { opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-6xl font-extrabold text-center md:text-left tracking-tighter uppercase leading-none md:text-7xl lg:text-8xl"
              style={{
                fontFamily: "'Kanit', sans-serif",
                background: 'linear-gradient(180deg, var(--ink) 0%, var(--ink-muted) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                userSelect: 'none',
              }}
            >
              ABOUT
              <br />
              <span style={{ color: 'var(--accent)', WebkitTextFillColor: 'initial' }}>ME.</span>
            </motion.h1>
          </div>

          {/* 2. รูปโปรไฟล์พร้อมวงกลมสีทองด้านหลัง (บนมือถือแสดงลำดับที่สอง) */}
          <div className="order-2 md:order-none md:col-start-2 md:row-start-1 md:row-span-2 flex justify-center items-center h-full relative py-8 md:py-0">
            {/* วงกลมสีทอง/สีเหลืองขนาดใหญ่ด้านหลังรูปภาพ */}
            <motion.div
              initial={prefersReduced ? {} : { scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="absolute z-0 h-[260px] w-[260px] rounded-full opacity-80 blur-[2px] md:h-[320px] md:w-[320px] lg:h-[380px] lg:w-[380px]"
              style={{
                background: 'linear-gradient(135deg, var(--accent) 0%, rgba(234, 179, 8, 0.45) 100%)',
                boxShadow: '0 0 40px rgba(234, 179, 8, 0.25)',
              }}
            />

            {/* รูปภาพผู้ใช้ในกรอบลอยตัว */}
            <motion.div
              initial={prefersReduced ? {} : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
              onViewportEnter={() => setInView(true)}
              className="relative z-10 w-[200px] md:w-[240px] lg:w-[280px] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl"
              style={{
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <motion.img
                src={myPic}
                alt="Guide — Naphat Phoruang"
                className="w-full h-[110%] object-cover object-top block"
                style={{
                  y: prefersReduced ? 0 : imgY,
                  filter: 'grayscale(1) brightness(1.05) contrast(1.02)',
                }}
              />
              {/* grid texture */}
              <div aria-hidden="true" className="absolute inset-0 pointer-events-none opacity-18" style={{
                backgroundImage: `
                  linear-gradient(var(--border) 1px, transparent 1px),
                  linear-gradient(90deg, var(--border) 1px, transparent 1px)
                `,
                backgroundSize: '20px 20px',
              }} />
              
              {/* floating badge */}
              <motion.div
                animate={prefersReduced ? {} : { y: [0, -5, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-4 right-4 text-black px-2.5 py-1 text-[9px] md:text-[10px] font-bold tracking-[0.14em] uppercase rounded-full shadow-md z-20"
                style={{
                  background: 'var(--accent)',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}
              >
                Mahidol U
              </motion.div>
              
              {/* bottom fade */}
              <div className="absolute bottom-0 left-0 right-0 h-[30%] bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
            </motion.div>
          </div>

          {/* 3. ข้อมูลตัวตน, Quote, Bio (บนมือถือแสดงลำดับที่สาม) */}
          <div className="order-3 md:order-none md:col-start-1 md:row-start-1 md:row-span-2 flex flex-col gap-6 z-20">
            {/* Name */}
            <Appear delay={0.1} prefersReduced={prefersReduced}>
              <p style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 'clamp(26px, 4vw, 44px)',
                fontWeight: 700, 
                lineHeight: 1.1,
                color: 'var(--ink)', 
                margin: 0,
              }}>Guide</p>
              <p style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 'clamp(12px, 1.4vw, 15px)',
                color: 'var(--accent)', 
                fontWeight: 600,
                letterSpacing: '0.08em', 
                textTransform: 'uppercase',
                marginTop: 6,
              }}>Full-Stack Dev & UX/UI Designer</p>
            </Appear>

            {/* Typewriter quote — glassmorphism box */}
            <Appear delay={0.2} prefersReduced={prefersReduced} style={{
              background: 'rgba(0,0,0,0.52)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              padding: '16px 20px',
            }}>
              <p style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 'clamp(13px, 1.5vw, 15px)',
                lineHeight: 1.75, 
                color: 'var(--ink)', 
                margin: 0,
                minHeight: isDesktop ? '4.5em' : 'auto',
              }}>
                {prefersReduced ? quote : displayed}
                {!done && !prefersReduced && (
                  <span style={{
                    display: 'inline-block',
                    width: 2, 
                    height: '1em',
                    background: 'var(--accent)',
                    verticalAlign: 'middle',
                    marginLeft: 3,
                    animation: 'about-blink 1s step-end infinite',
                  }} />
                )}
              </p>
            </Appear>

            {/* Bio rows */}
            <Appear delay={0.3} prefersReduced={prefersReduced} className="flex flex-col gap-3">
              {BIO.map(({ label, text }) => (
                <div key={label} className="flex gap-4 items-start pb-2" style={{ borderBottom: '1px solid var(--border)' }}>
                  <span style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 10, 
                    fontWeight: 700,
                    letterSpacing: '0.16em', 
                    textTransform: 'uppercase',
                    color: 'var(--accent)', 
                    minWidth: 44, 
                    paddingTop: 2,
                  }}>{label}</span>
                  <span style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 'clamp(12px, 1.3vw, 14px)',
                    color: 'var(--ink-muted)', 
                    lineHeight: 1.65,
                  }}>{text}</span>
                </div>
              ))}
            </Appear>
          </div>

          {/* 4. GitHub Contribution (บนมือถือแสดงล่างสุด) */}
          <Appear 
            delay={0.4} 
            prefersReduced={prefersReduced} 
            className="order-4 md:order-none md:col-start-3 md:row-start-2 md:self-start z-20 w-full"
          >
            <div 
              className="border border-[var(--border)] rounded-[var(--radius)] p-4 md:p-5 w-full shadow-lg"
              style={{
                background: 'rgba(0,0,0,0.25)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
              }}
            >
              <div 
                style={{ 
                  overflowX: 'auto', 
                  width: '100%', 
                  paddingBottom: '4px',
                  scrollbarWidth: 'none',
                  msOverflowStyle: 'none',
                }} 
                className="[&::-webkit-scrollbar]:hidden"
              >
                <GithubCalendar 
                  username="guide1121" 
                  variant="city-lights" 
                  colorSchema="blue" 
                  showTotal={false} 
                />
              </div>
              <div className="flex justify-between items-center text-xs mt-4 text-[var(--ink-muted)]">
                <span className="flex items-center gap-2 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  GitHub Activity
                </span>
                <a 
                  href="https://github.com/guide1121" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="hover:underline transition-all duration-200 font-semibold"
                  style={{ 
                    color: 'var(--accent)',
                    textDecoration: 'none', 
                  }} 
                >
                  @guide1121 →
                </a>
              </div>
            </div>
          </Appear>

        </div>

      </div>

      <style>{`
        @keyframes about-blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
      `}</style>
    </section>
  )
}
