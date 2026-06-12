import { useEffect, useRef, useState } from 'react'

const TRANSITION = '0.25s cubic-bezier(0.34, 1.56, 0.64, 1)'

export default function CustomCursor({ prefersReduced }) {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const ringPos = useRef({ x: -100, y: -100 })
  const targetPos = useRef({ x: -100, y: -100 })
  const rafRef = useRef(null)
  const [cursorState, setCursorState] = useState('default')
  const [isPointerFine, setIsPointerFine] = useState(false)

  useEffect(() => {
    setIsPointerFine(window.matchMedia('(pointer: fine)').matches)
  }, [])

  useEffect(() => {
    if (!isPointerFine || prefersReduced) return

    const dot = dotRef.current
    const ring = ringRef.current

    const onMouseMove = (e) => {
      targetPos.current = { x: e.clientX, y: e.clientY }
      if (dot) {
        dot.style.left = `${e.clientX}px`
        dot.style.top = `${e.clientY}px`
      }
    }

    const lerp = (a, b, t) => a + (b - a) * t

    const animate = () => {
      ringPos.current.x = lerp(ringPos.current.x, targetPos.current.x, 0.1)
      ringPos.current.y = lerp(ringPos.current.y, targetPos.current.y, 0.1)
      if (ring) {
        ring.style.left = `${ringPos.current.x}px`
        ring.style.top = `${ringPos.current.y}px`
      }
      rafRef.current = requestAnimationFrame(animate)
    }

    const onMouseOver = (e) => {
      const el = e.target.closest('[data-cursor]')
      setCursorState(el ? el.dataset.cursor : 'default')
    }

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseover', onMouseOver)
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseOver)
      cancelAnimationFrame(rafRef.current)
    }
  }, [isPointerFine, prefersReduced])

  if (!isPointerFine || prefersReduced) return null

  const getRingStyle = () => {
    const base = {
      position: 'fixed',
      pointerEvents: 'none',
      zIndex: 9999,
      transform: 'translate(-50%, -50%)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: `width ${TRANSITION}, height ${TRANSITION}, background ${TRANSITION}, border-color ${TRANSITION}, transform ${TRANSITION}, opacity ${TRANSITION}`,
    }
    switch (cursorState) {
      case 'card':
        return {
          ...base,
          width: 72,
          height: 72,
          background: 'var(--accent)',
          border: 'none',
          fontSize: 11,
          color: 'white',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 500,
          letterSpacing: '0.02em',
        }
      case 'link':
        return {
          ...base,
          width: 20,
          height: 20,
          background: 'var(--accent)',
          border: 'none',
          boxShadow: '0 0 12px var(--accent)',
        }
      case 'nav':
        return {
          ...base,
          width: 36,
          height: 36,
          background: 'transparent',
          border: '1.5px solid var(--ink)',
          transform: 'translate(-50%, -50%) scaleX(1.6) scaleY(0.6)',
        }
      default:
        return {
          ...base,
          width: 36,
          height: 36,
          background: 'transparent',
          border: '1px solid var(--accent-dim)',
          boxShadow: '0 0 8px rgba(0,212,255,0.15)',
        }
    }
  }

  const dotStyle = {
    position: 'fixed',
    width: 5,
    height: 5,
    background: 'var(--accent)',
    borderRadius: '50%',
    pointerEvents: 'none',
    zIndex: 10000,
    transform: 'translate(-50%, -50%)',
    transition: `opacity ${TRANSITION}`,
    opacity: cursorState === 'card' ? 0 : 1,
    boxShadow: '0 0 8px var(--accent)',
  }

  return (
    <>
      <div ref={dotRef} style={dotStyle} />
      <div ref={ringRef} style={getRingStyle()}>
        {cursorState === 'card' && <span>Open →</span>}
      </div>
    </>
  )
}
