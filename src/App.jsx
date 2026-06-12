import { useState, useEffect } from 'react'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import useLenis from './hooks/useLenis'

export default function App() {
  const [prefersReduced, setPrefersReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReduced(mq.matches)
    const handler = (e) => setPrefersReduced(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // Initialize Lenis smooth scroll (skipped if prefers-reduced-motion)
  useLenis(prefersReduced)

  return (
    <>
      <CustomCursor prefersReduced={prefersReduced} />
      <ScrollProgress prefersReduced={prefersReduced} />
      <Navbar prefersReduced={prefersReduced} />
      <main>
        <Hero prefersReduced={prefersReduced} />
        <About prefersReduced={prefersReduced} />
        <Skills prefersReduced={prefersReduced} />
        <Experience prefersReduced={prefersReduced} />
        <Projects prefersReduced={prefersReduced} />
        <Contact prefersReduced={prefersReduced} />
      </main>
    </>
  )
}

