import { useEffect, useRef } from 'react'

export default function MandalaCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const c = ctx
    const S = 800
    canvas.width  = S
    canvas.height = S

    let angle = 0
    let rafId: number

    /** Petal ring: circle outline + bezier petals */
    function drawPetals(
      radius: number,
      petals: number,
      colorA: string,
      colorB: string,
      lineW = 0.5
    ) {
      c.beginPath()
      c.arc(0, 0, radius, 0, Math.PI * 2)
      c.strokeStyle = colorA
      c.lineWidth = lineW * 0.7
      c.stroke()

      for (let i = 0; i < petals; i++) {
        const a = (i / petals) * Math.PI * 2
        c.save()
        c.rotate(a)
        c.beginPath()
        c.moveTo(0, 0)
        c.bezierCurveTo(
          radius * 0.28, -radius * 0.20,
          radius * 0.72, -radius * 0.20,
          radius, 0
        )
        c.bezierCurveTo(
          radius * 0.72,  radius * 0.20,
          radius * 0.28,  radius * 0.20,
          0, 0
        )
        c.strokeStyle = i % 2 === 0 ? colorA : colorB
        c.lineWidth = lineW
        c.stroke()
        c.restore()
      }
    }

    /** Spokes radiating from center */
    function drawSpokes(radius: number, count: number, color: string) {
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2
        c.beginPath()
        c.moveTo(0, 0)
        c.lineTo(radius * Math.cos(a), radius * Math.sin(a))
        c.strokeStyle = color
        c.lineWidth = 0.3
        c.stroke()
      }
    }

    /** Ring of small dots */
    function drawDotRing(radius: number, count: number, color: string, dotR: number) {
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2
        c.beginPath()
        c.arc(radius * Math.cos(a), radius * Math.sin(a), dotR, 0, Math.PI * 2)
        c.fillStyle = color
        c.fill()
      }
    }

    /** Regular polygon */
    function drawPolygon(radius: number, sides: number, color: string, lineW = 0.4) {
      c.beginPath()
      for (let i = 0; i <= sides; i++) {
        const a = (i / sides) * Math.PI * 2 - Math.PI / 2
        if (i === 0) c.moveTo(radius * Math.cos(a), radius * Math.sin(a))
        else         c.lineTo(radius * Math.cos(a), radius * Math.sin(a))
      }
      c.closePath()
      c.strokeStyle = color
      c.lineWidth = lineW
      c.stroke()
    }

    /** Two overlapping triangles = hexagram (Star of David) */
    function drawHexagram(radius: number, color: string, lineW = 0.5) {
      for (let t = 0; t < 2; t++) {
        c.beginPath()
        for (let i = 0; i <= 3; i++) {
          const a = (i / 3) * Math.PI * 2 - Math.PI / 2 + (t * Math.PI) / 3
          if (i === 0) c.moveTo(radius * Math.cos(a), radius * Math.sin(a))
          else         c.lineTo(radius * Math.cos(a), radius * Math.sin(a))
        }
        c.closePath()
        c.strokeStyle = color
        c.lineWidth = lineW
        c.stroke()
      }
    }

    function draw(rot: number) {
      c.clearRect(0, 0, S, S)
      const R = S * 0.44

      c.save()
      c.translate(S / 2, S / 2)

      // Outer soft aura halos (drawn before main rotation so they stay fixed)
      for (let i = 4; i >= 1; i--) {
        c.beginPath()
        c.arc(0, 0, R * (0.98 + i * 0.045), 0, Math.PI * 2)
        c.strokeStyle = `rgba(123,79,160,${0.05 - i * 0.008})`
        c.lineWidth = 3 - i * 0.5
        c.stroke()
      }

      c.rotate(rot)

      // Main petal layers
      const layers = [
        { r: R * 0.14, p: 6,  alpha: 0.55, cA: '212,149,106', cB: '192,96,144',  lw: 0.70 },
        { r: R * 0.26, p: 8,  alpha: 0.45, cA: '192,96,144',  cB: '212,149,106', lw: 0.60 },
        { r: R * 0.40, p: 12, alpha: 0.35, cA: '212,149,106', cB: '123,79,160',  lw: 0.55 },
        { r: R * 0.54, p: 8,  alpha: 0.27, cA: '123,79,160',  cB: '212,149,106', lw: 0.50 },
        { r: R * 0.68, p: 16, alpha: 0.20, cA: '192,96,144',  cB: '123,79,160',  lw: 0.45 },
        { r: R * 0.81, p: 8,  alpha: 0.14, cA: '212,149,106', cB: '192,96,144',  lw: 0.40 },
        { r: R * 0.93, p: 24, alpha: 0.09, cA: '123,79,160',  cB: '212,149,106', lw: 0.35 },
      ]
      for (const { r, p, alpha, cA, cB, lw } of layers) {
        drawPetals(r, p, `rgba(${cA},${alpha})`, `rgba(${cB},${alpha})`, lw)
      }

      // Spokes at multiple radii
      drawSpokes(R * 0.93, 24, 'rgba(123,79,160,0.14)')
      drawSpokes(R * 0.54, 12, 'rgba(212,149,106,0.12)')
      drawSpokes(R * 0.26,  8, 'rgba(192,96,144,0.14)')

      // Dot rings
      drawDotRing(R * 0.26, 12, 'rgba(212,149,106,0.45)', 1.4)
      drawDotRing(R * 0.54, 24, 'rgba(192,96,144,0.32)', 0.9)
      drawDotRing(R * 0.81, 36, 'rgba(123,79,160,0.22)', 0.65)

      // Outer polygon ring
      drawPolygon(R * 0.96, 12, 'rgba(212,149,106,0.10)', 0.4)

      // Counter-rotating inner sacred layer
      c.rotate(-rot * 2.8)
      drawPetals(R * 0.18, 6, 'rgba(192,96,144,0.50)', 'rgba(212,149,106,0.50)', 0.65)
      drawHexagram(R * 0.13, 'rgba(212,149,106,0.38)', 0.5)

      // Tertiary slow inner hexagon
      c.rotate(rot * 1.8)
      drawPolygon(R * 0.08, 6, 'rgba(160,112,200,0.42)', 0.5)

      // Reset to absolute for center
      c.rotate(-rot * 1.8 + rot * 2.8 - rot)

      // Center orb with radial gradient
      const grad = c.createRadialGradient(0, 0, 0, 0, 0, 7)
      grad.addColorStop(0,   'rgba(245,210,170,1)')
      grad.addColorStop(0.5, 'rgba(212,149,106,0.85)')
      grad.addColorStop(1,   'rgba(192,96,144,0)')
      c.beginPath()
      c.arc(0, 0, 7, 0, Math.PI * 2)
      c.fillStyle = grad
      c.fill()

      // Center halo rings
      c.beginPath()
      c.arc(0, 0, 14, 0, Math.PI * 2)
      c.strokeStyle = 'rgba(212,149,106,0.30)'
      c.lineWidth = 0.6
      c.stroke()
      c.beginPath()
      c.arc(0, 0, 22, 0, Math.PI * 2)
      c.strokeStyle = 'rgba(192,96,144,0.18)'
      c.lineWidth = 0.4
      c.stroke()

      c.restore()
    }

    function animate() {
      angle += 0.0014
      draw(angle)
      rafId = requestAnimationFrame(animate)
    }

    animate()
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        opacity: 0.75,
        pointerEvents: 'none',
        width: '82vmin',
        height: '82vmin',
      }}
    />
  )
}
