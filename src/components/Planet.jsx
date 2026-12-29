import { useEffect, useRef } from 'react'
import { drawLand, projector, toVec } from '../lib/globe.js'
import { reducedMotion } from '../motion.js'

const DAY = { sea: ['#2f6fd0', '#8db9ee', '#e4effd'], land: 'rgb(255 255 255 / 0.62)', edge: '#ffffff' }
const NIGHT = { sea: ['#1f5fd6', '#123a94', '#0d2360'], land: 'rgb(150 190 255 / 0.3)', edge: '#8fc2ff' }

// Lines between places around the world, lifted off the surface. Decoration, not real links.
const LINKS = [
  [[16, 80], [51, 0]], [[16, 80], [36, 139]], [[16, 80], [-26, 28]], [[51, 0], [40, -74]], [[-26, 28], [-23, -46]],
  [[36, 139], [-34, 151]], [[40, -74], [-23, -46]], [[51, 0], [30, 31]], [[30, 31], [1, 104]], [[37, -122], [36, 139]],
].map((ends) => {
  const [a, b] = ends.map(toVec)
  const w = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2])
  return Array.from({ length: 41 }, (_, i) => {
    const t = i / 40
    const lift = 1 + Math.sin(t * Math.PI) * 0.13
    return a.map((v, k) => ((v * Math.sin((1 - t) * w) + b[k] * Math.sin(t * w)) / Math.sin(w)) * lift)
  })
})

// A globe that turns once in two minutes while `moving`. The night one has lights travelling around it.
export default function Planet({ moving, night = false }) {
  const ref = useRef(null)
  const lon = useRef(night ? 60 : 30)

  useEffect(() => {
    const canvas = ref.current
    const g = canvas.getContext('2d')
    const look = night ? NIGHT : DAY
    let frame = 0
    let last = 0
    let size = 0
    let dpr = 1

    const drawLinks = (project, R) => {
      const seen = ([x, y, z]) => z > 0 || Math.hypot(x - size / 2, y - size / 2) > R
      LINKS.forEach((link, n) => {
        const points = link.map(project)
        const head = ((lon.current * -0.055 + n * 0.37) % 1 + 1) % 1 * 52
        for (let i = 1; i < points.length; i++) {
          if (!seen(points[i]) || !seen(points[i - 1])) continue
          const near = head - i
          const lit = near >= 0 && near < 10 ? 1 - near / 10 : 0
          g.strokeStyle = `rgb(190 220 255 / ${0.3 + lit * 0.7})`
          g.lineWidth = (size / 420) * (1 + lit * 1.6)
          g.beginPath()
          g.moveTo(points[i - 1][0], points[i - 1][1])
          g.lineTo(points[i][0], points[i][1])
          g.stroke()
        }
      })
    }
    const draw = () => {
      const R = size * (night ? 0.44 : 0.485)
      const project = projector(lon.current, 22, size, R)
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
      g.clearRect(0, 0, size, size)
      const sea = g.createLinearGradient(size * 0.1, size * 0.1, size * 0.85, size * 0.6)
      look.sea.forEach((c, i) => sea.addColorStop(i / 2, c))
      g.fillStyle = sea
      g.beginPath()
      g.arc(size / 2, size / 2, R, 0, 7)
      g.fill()
      g.fillStyle = look.land
      drawLand(g, project, size, R)
      g.strokeStyle = look.edge
      g.lineWidth = size / 130
      g.beginPath()
      g.arc(size / 2, size / 2, R, 0, 7)
      g.stroke()
      if (night) drawLinks(project, R)
    }
    const tick = (now) => {
      frame = requestAnimationFrame(tick)
      if (now - last < 32) return // 30 pictures a second are enough at this speed
      lon.current -= Math.min(100, now - last) * 0.003
      last = now
      draw()
    }
    const ro = new ResizeObserver(() => {
      size = canvas.clientWidth
      dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = canvas.height = size * dpr
      draw()
    })
    ro.observe(canvas)
    if (moving && !reducedMotion) frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
    }
  }, [moving, night])

  return <canvas ref={ref} className="planet" aria-hidden="true" />
}
