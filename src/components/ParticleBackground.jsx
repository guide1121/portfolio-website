import { useEffect, useRef } from 'react'

const PARTICLE_COUNT = 70
const CONNECTION_DIST = 120
const REPEL_DIST = 100
const REPEL_FORCE = 0.18
const FRICTION = 0.88

function randomBetween(a, b) {
  return a + Math.random() * (b - a)
}

class Particle {
  constructor(w, h) {
    this.reset(w, h)
  }

  reset(w, h) {
    this.x = randomBetween(0, w)
    this.y = randomBetween(0, h)
    this.vx = randomBetween(-0.3, 0.3)
    this.vy = randomBetween(-0.3, 0.3)
    this.baseR = randomBetween(1, 2.5)
    this.r = this.baseR
    this.opacity = randomBetween(0.3, 0.8)
  }

  update(w, h, mx, my) {
    // Mouse repulsion
    const dx = this.x - mx
    const dy = this.y - my
    const dist = Math.sqrt(dx * dx + dy * dy)

    if (dist < REPEL_DIST && dist > 0) {
      const force = (REPEL_DIST - dist) / REPEL_DIST
      this.vx += (dx / dist) * force * REPEL_FORCE
      this.vy += (dy / dist) * force * REPEL_FORCE
      this.r = this.baseR + force * 2
    } else {
      this.r += (this.baseR - this.r) * 0.05
    }

    // Friction
    this.vx *= FRICTION
    this.vy *= FRICTION

    // Clamp velocity
    const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy)
    if (speed > 2) {
      this.vx = (this.vx / speed) * 2
      this.vy = (this.vy / speed) * 2
    }

    this.x += this.vx
    this.y += this.vy

    // Wrap around edges
    if (this.x < 0) this.x = w
    if (this.x > w) this.x = 0
    if (this.y < 0) this.y = h
    if (this.y > h) this.y = 0
  }

  draw(ctx) {
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(0, 212, 255, ${this.opacity})`
    ctx.fill()
  }
}

export default function ParticleBackground({ interactive = true }) {
  const canvasRef = useRef(null)
  const mouseRef = useRef({ x: -9999, y: -9999 })
  const particlesRef = useRef([])
  const rafRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      // Re-initialize particles on resize
      particlesRef.current = Array.from(
        { length: PARTICLE_COUNT },
        () => new Particle(canvas.width, canvas.height)
      )
    }

    resize()
    window.addEventListener('resize', resize)

    const onMouseMove = (e) => {
      if (!interactive) return
      const rect = canvas.getBoundingClientRect()
      // Only track when cursor is inside the canvas bounds
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        mouseRef.current = { x, y }
      } else {
        mouseRef.current = { x: -9999, y: -9999 }
      }
    }

    // Use window listener so canvas never blocks pointer events
    window.addEventListener('mousemove', onMouseMove)

    const draw = () => {
      const { width, height } = canvas
      ctx.clearRect(0, 0, width, height)

      const particles = particlesRef.current
      const mx = mouseRef.current.x
      const my = mouseRef.current.y

      // Update all particles
      particles.forEach((p) => p.update(width, height, mx, my))

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < CONNECTION_DIST) {
            const alpha = (1 - dist / CONNECTION_DIST) * 0.25
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }

      // Draw particles on top
      particles.forEach((p) => p.draw(ctx))

      // Draw mouse glow
      if (mx > 0 && my > 0) {
        const gradient = ctx.createRadialGradient(mx, my, 0, mx, my, REPEL_DIST)
        gradient.addColorStop(0, 'rgba(0, 212, 255, 0.06)')
        gradient.addColorStop(1, 'rgba(0, 212, 255, 0)')
        ctx.beginPath()
        ctx.arc(mx, my, REPEL_DIST, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()
      }

      rafRef.current = requestAnimationFrame(draw)
    }

    rafRef.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [interactive])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        display: 'block',
      }}
    />
  )
}
