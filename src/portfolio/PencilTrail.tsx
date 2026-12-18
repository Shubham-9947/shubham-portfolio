import { useEffect, useRef } from 'react'

/**
 * A small blue pencil line follows the cursor and fades away,
 * like a note drawn after the mouse.
 */
export function PencilTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(window.innerWidth * dpr)
      canvas.height = Math.round(window.innerHeight * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    type Point = { x: number; y: number; t: number }
    let points: Point[] = []
    const life = 620

    const onMove = (event: PointerEvent) => {
      points.push({ x: event.clientX, y: event.clientY, t: performance.now() })
      if (points.length > 120) points.shift()
    }

    let raf = 0
    const draw = () => {
      const now = performance.now()
      points = points.filter((point) => now - point.t < life)
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.strokeStyle = '#5b57ef'

      for (let i = 1; i < points.length; i += 1) {
        const from = points[i - 1]
        const to = points[i]
        const age = 1 - (now - to.t) / life
        if (age <= 0) continue
        ctx.globalAlpha = age * 0.5
        ctx.lineWidth = 0.7 + age * 1.7
        ctx.beginPath()
        ctx.moveTo(from.x, from.y)
        ctx.lineTo(to.x, to.y)
        ctx.stroke()
      }

      ctx.globalAlpha = 1
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={canvasRef} className="pencil-trail" aria-hidden />
}
