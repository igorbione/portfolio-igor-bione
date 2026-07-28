import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  accent: boolean
}

const TEAL = '74, 158, 142'
const AMBER = '201, 147, 58'
const MAX_LINK_DISTANCE = 140
const FRAME_INTERVAL_MS = 1000 / 30

function createParticles(width: number, height: number): Particle[] {
  const area = width * height
  const count = Math.max(24, Math.min(80, Math.round(area / 14000)))

  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
    accent: Math.random() < 0.15,
  }))
}

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let particles: Particle[] = []
    let width = 0
    let height = 0
    let rafId = 0
    let lastFrameTime = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      particles = createParticles(width, height)
    }

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height)

      for (const particle of particles) {
        particle.x += particle.vx
        particle.y += particle.vy
        if (particle.x < 0 || particle.x > width) particle.vx *= -1
        if (particle.y < 0 || particle.y > height) particle.vy *= -1
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.hypot(dx, dy)
          if (dist < MAX_LINK_DISTANCE) {
            ctx.strokeStyle = `rgba(${TEAL}, ${0.18 * (1 - dist / MAX_LINK_DISTANCE)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      for (const particle of particles) {
        ctx.fillStyle = `rgba(${particle.accent ? AMBER : TEAL}, 0.7)`
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.accent ? 2 : 1.5, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    resize()

    if (prefersReducedMotion) {
      drawFrame()
      const resizeObserver = new ResizeObserver(() => {
        resize()
        drawFrame()
      })
      resizeObserver.observe(canvas)
      return () => resizeObserver.disconnect()
    }

    const loop = (time: number) => {
      rafId = requestAnimationFrame(loop)
      if (time - lastFrameTime < FRAME_INTERVAL_MS) return
      lastFrameTime = time
      drawFrame()
    }

    const start = () => {
      if (!rafId) rafId = requestAnimationFrame(loop)
    }
    const stop = () => {
      cancelAnimationFrame(rafId)
      rafId = 0
    }

    const handleVisibility = () => {
      if (document.hidden) stop()
      else start()
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    document.addEventListener('visibilitychange', handleVisibility)
    start()

    return () => {
      stop()
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [prefersReducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
