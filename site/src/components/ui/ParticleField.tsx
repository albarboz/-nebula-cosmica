import { useEffect, useRef } from 'react'

interface Particle {
  x: number; y: number
  radius: number
  opacity: number
  speed: number
  phase: number
  color: string
}

// RGB string color palette — warm white (majority), rose gold, magenta, violet, amethyst
const COLORS = [
  '240,232,224',  // warm white
  '240,232,224',
  '240,232,224',
  '240,232,224',
  '212,149,106',  // rose gold
  '212,149,106',
  '192, 96,144',  // magenta
  '123, 79,160',  // violet
  '160,112,200',  // amethyst
]

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const c = ctx
    const COUNT = 300

    const particles: Particle[] = Array.from({ length: COUNT }, () => ({
      x:       Math.random() * canvas.width,
      y:       Math.random() * canvas.height,
      radius:  Math.random() * 1.5 + 0.15,
      opacity: Math.random() * 0.55 + 0.05,
      speed:   Math.random() * 0.35 + 0.05,
      phase:   Math.random() * Math.PI * 2,
      color:   COLORS[Math.floor(Math.random() * COLORS.length)],
    }))

    let t = 0
    let rafId: number

    function draw() {
      c.clearRect(0, 0, canvas!.width, canvas!.height)

      for (const p of particles) {
        const twinkle = p.opacity * (0.3 + 0.7 * Math.sin(t * p.speed + p.phase))

        // Soft glow halo for larger / colored particles
        if (p.radius > 1.0) {
          c.beginPath()
          c.arc(p.x, p.y, p.radius * 3.5, 0, Math.PI * 2)
          c.fillStyle = `rgba(${p.color},${twinkle * 0.18})`
          c.fill()
        }

        // Core star
        c.beginPath()
        c.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        c.fillStyle = `rgba(${p.color},${twinkle})`
        c.fill()
      }

      t += 0.018
      rafId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  )
}
