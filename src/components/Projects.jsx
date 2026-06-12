import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import ProjectCard from './ProjectCard'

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

const PROJECTS = [
  {
    name: 'Plantery App',
    category: 'Mobile App',
    ongoing: false,
    year: '2026',
    description: 'แอปพลิเคชันบริหารจัดการตารางเวลาอัจฉริยะที่ขับเคลื่อนด้วย AI ออกแบบมาเพื่อจัดแผนงานให้เข้ากับไลฟ์สไตล์ของแต่ละคนโดยอัตโนมัติจากข้อความภาษาธรรมชาติ พัฒนาขึ้นเป็นโครงงานในวิชา ITDS283',
    tags: ['Flutter', 'Dart', 'Riverpod', 'Firebase', 'Gemini API'],
    link: 'https://github.com/guide1121/plantery_app'
  },
  {
    name: 'BIOISM Examination Registration System',
    category: 'Web App',
    ongoing: false,
    year: '2025',
    description: 'ระบบลงทะเบียนและรับสมัครสอบแข่งขันโครงการ BIOISM คณะวิทยาศาสตร์ มหาวิทยาลัยมหิดล แยกสถาปัตยกรรมเป็น Frontend (Vanilla HTML/CSS/JS) และ Backend (Node.js/Express REST API) พร้อมระบบตรวจสลิปอัตโนมัติ Slip2Go จัดเก็บไฟล์บน AWS S3 และครอบคลุมด้วยการทดสอบ E2E อัตโนมัติด้วย Playwright',
    tags: ['Node.js', 'Express', 'MySQL / TiDB', 'AWS S3', 'Cloudinary', 'Playwright'],
    link: 'https://bioismscmu.com/'
  },
  {
    name: 'MUShuttleBus-TimeTable',
    category: 'Web App',
    ongoing: false,
    year: '2025',
    description: 'เว็บแอปพลิเคชันแสดงตารางเวลาเดินรถบัสสวัสดิการภายในมหาวิทยาลัยมหิดล (MU Shuttle Bus) แสดงรอบรถและสถานีอย่างชัดเจน โดยการดึงและประมวลผลข้อมูลรอบรถบัสผ่านไฟล์ CSV ฝั่งไคลเอนต์',
    tags: ['HTML', 'CSS', 'JavaScript', 'CSV Parser'],
    link: 'https://mu-shuttle-bus-time-table.vercel.app/'
  },
  {
    name: 'MUTramTime',
    category: 'Web App',
    ongoing: false,
    year: '2025',
    description: 'เว็บแอปพลิเคชันเช็คตารางเดินรถรางภายในวิทยาเขตมหาวิทยาลัยมหิดล นำพิกัด GPS จริงของผู้ใช้มาคำนวณและทำการเรียงลำดับป้ายรถรางที่อยู่ใกล้ตัวที่สุดขึ้นมาเป็นอันดับแรก เพื่อความสะดวกสบายของผู้ใช้',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Geolocation API', 'Google Calendar API'],
    link: 'https://github.com/guide1121/MUTramTime'
  },
  {
    name: 'Harmony Website',
    category: 'Web App',
    ongoing: false,
    year: '2025',
    description: 'เว็บจำหน่ายสินค้าที่ระลึกและเครื่องแบบนักศึกษามหาวิทยาลัยมหิดล (The Harmony By MU) มีระบบลงทะเบียน ซื้อขาย ระบบหลังบ้านอัปโหลดไฟล์ภาพ จัดการสต็อกสินค้า และเชื่อมต่อ Google Maps API',
    tags: ['Node.js', 'Express', 'MySQL', 'Multer', 'Passport.js', 'Google Maps API'],
    link: 'https://github.com/guide1121/harmony__website'
  },
  {
    name: 'Water Hyacinth Knowledge Hub',
    category: 'Website',
    ongoing: false,
    year: '2024',
    description: 'เว็บไซต์ทางการศึกษา "ผักตบชวาพาเพลิน" (Water Hyacinth Knowledge Hub) เพื่อให้ข้อมูลและสร้างความตระหนักรู้เกี่ยวกับผักตบชวาในวิชา MUGE100 นำเสนอข้อมูลแบบตอบสนองพร้อมวิดีโอพื้นหลังและแอนิเมชันนำสายตา',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    link: 'https://github.com/guide1121/muge100_waterhyacinth'
  }
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

export default function Projects({ prefersReduced }) {
  const sectionRef = useRef(null)
  const isDesktop = useMediaQuery('(min-width: 768px)')

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.85', 'end 0.15'],
  })
  const smoothProg = useSpring(scrollYProgress, { stiffness: 60, damping: 20 })
  const titleX = useTransform(smoothProg, [0, 1], ['-1.5%', '1.5%'])

  return (
    <section
      ref={sectionRef}
      id="projects"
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
          <pattern id="projects-grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0,212,255,0.025)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#projects-grid)" />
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
        >✦ Projects</motion.p>
        <span style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: 11, color: 'var(--ink-dim)', letterSpacing: '0.15em',
        }}>05 / 06</span>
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
          Projects
        </motion.h2>

        {/* Project Card Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(280px, 30vw, 360px), 1fr))',
            gap: 24,
            maxWidth: 1200,
            margin: '0 auto',
            position: 'relative',
            zIndex: 2,
          }}
        >
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.name}
              project={project}
              prefersReduced={prefersReduced}
              index={i}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
