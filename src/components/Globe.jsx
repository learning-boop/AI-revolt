import { useEffect, useRef } from 'react'
import COASTS from '../globe-land.js'
import { reducedMotion } from '../motion.js'

const HOME = [16.5, 80.6] // Vijayawada
// Ten Indian cities, then fifty capitals. Illustrative: no chapter exists yet.
const PLACES = [
  HOME, [17.4, 78.5], [13.1, 80.3], [13, 77.6], [19.1, 72.9], [28.6, 77.2], [22.6, 88.4], [23, 72.6], [26.9, 75.8], [26.1, 91.7],
  [27.7, 85.3], [6.9, 79.9], [23.8, 90.4], [1.35, 103.8], [25.2, 55.3], [-1.3, 36.8], [51.5, -0.1], [52.5, 13.4],
  [35.7, 139.7], [37.6, 127], [-6.2, 106.8], [13.8, 100.5], [14.6, 121], [21, 105.8], [3.1, 101.7], [30, 31.2], [6.5, 3.4], [5.6, -0.2],
  [-25.7, 28.2], [9, 38.7], [48.9, 2.35], [40.4, -3.7], [41.9, 12.5], [52.4, 4.9], [59.3, 18.1],
  [-35.3, 149.1], [-41.3, 174.8], [38.9, -77], [45.4, -75.7], [19.4, -99.1], [-15.8, -47.9], [-34.6, -58.4], [-33.4, -70.7], [4.7, -74.1],
  [-12, -77], [14.7, -17.4], [34, -6.8], [36.8, 10.2], [-6.8, 39.3], [0.3, 32.6], [-1.9, 30.1], [39.9, 32.9], [38, 23.7], [52.2, 21],
  [60.2, 24.9], [47.9, 106.9], [41.3, 69.2], [24.7, 46.7], [53.3, -6.3], [38.7, -9.1],
]
const LIT = [0, 1, 10, 18, 35, PLACES.length] // places lit as each phase completes

const RAD = Math.PI / 180
const toVec = ([lat, lon]) => {
  const c = Math.cos(lat * RAD)
  return [c * Math.sin(lon * RAD), Math.sin(lat * RAD), c * Math.cos(lon * RAD)]
}
const LAND = COASTS.map((c) => Array.from({ length: c.length / 2 }, (_, i) => toVec([c[i * 2] / 10, c[i * 2 + 1] / 10])))
const NODES = PLACES.map(toVec)

// Great-circle arc from Vijayawada, lifted off the surface.
const ARCS = NODES.map((to) => {
  const from = NODES[0]
  const w = Math.acos(Math.min(1, from[0] * to[0] + from[1] * to[1] + from[2] * to[2])) || 1e-4
  return Array.from({ length: 33 }, (_, i) => {
    const t = i / 32
    const a = Math.sin((1 - t) * w) / Math.sin(w)
    const b = Math.sin(t * w) / Math.sin(w)
    const lift = 1 + Math.sin(t * Math.PI) * Math.min(w * 0.16, 0.18)
    return from.map((v, k) => (v * a + to[k] * b) * lift)
  })
})

// `progress` is a ref holding 0 to 5, one unit per roadmap phase.
export default function Globe({ progress }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const g = canvas.getContext('2d')
    let size = 0
    let dpr = 1
    let frame = 0
    let visible = false
    let shown = reducedMotion ? 5 : 0

    const draw = (time) => {
      const p = shown
      const e = Math.min(1, p / 4)
      const R = size * (0.42 + 0.06 * (1 - e))
      const lon = (80 - 48 * e + (reducedMotion ? 0 : Math.sin(time / 6000) * 5)) * RAD
      const lat = 17 * RAD
      const [sl, cl, st, ct] = [Math.sin(lon), Math.cos(lon), Math.sin(lat), Math.cos(lat)]
      const project = ([x, y, z]) => {
        const x1 = x * cl - z * sl
        const z1 = x * sl + z * cl
        return [size / 2 + x1 * R, size / 2 - (y * ct - z1 * st) * R, y * st + z1 * ct]
      }
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
      g.clearRect(0, 0, size, size)
      g.globalAlpha = 1
      g.fillStyle = '#0b1136'
      g.beginPath()
      g.arc(size / 2, size / 2, R, 0, 7)
      g.fill()
      g.fillStyle = '#3a4684'
      for (const coast of LAND) {
        const points = coast.map(project)
        if (points.every(([, , z]) => z < 0)) continue
        g.beginPath()
        for (const [x, y, z] of points) {
          // Points behind the globe slide out to its edge, so the land ends there.
          const k = z < 0 ? R / Math.hypot(x - size / 2, y - size / 2) : 1
          g.lineTo(size / 2 + (x - size / 2) * k, size / 2 + (y - size / 2) * k)
        }
        g.fill()
      }

      const phase = Math.min(4, Math.floor(p))
      const lit = LIT[phase] + (LIT[phase + 1] - LIT[phase]) * (p - phase)
      g.globalAlpha = 1
      g.lineWidth = Math.max(1.3, size / 380)
      for (let i = 0; i < NODES.length; i++) {
        const grow = Math.max(0, Math.min(1, (lit - i) / 2 + (i === 0 ? 1 : 0)))
        if (!grow) break
        g.strokeStyle = g.fillStyle = i < 10 || i % 2 ? '#8093ff' : '#c7d0ff'
        if (i) {
          g.beginPath()
          let pen = false
          for (let k = 0; k <= Math.floor(32 * grow); k++) {
            const [x, y, z] = project(ARCS[i][k])
            const hidden = z < 0 && Math.hypot(x - size / 2, y - size / 2) < R
            if (hidden) pen = false
            else if (pen) g.lineTo(x, y)
            else { g.moveTo(x, y); pen = true }
          }
          g.stroke()
        }
        const [x, y, z] = project(NODES[i])
        if (z > 0 && grow === 1) {
          g.beginPath()
          g.arc(x, y, (i ? 3.4 : 7) * Math.max(0.8, size / 640), 0, 7)
          g.fill()
        }
      }
    }

    const tick = (time) => {
      frame = 0
      if (!visible) return
      shown += (progress.current - shown) * 0.09
      draw(time)
      frame = requestAnimationFrame(tick)
    }
    const ro = new ResizeObserver(() => {
      size = canvas.clientWidth
      dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = canvas.height = size * dpr
      draw(0)
    })
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !reducedMotion && !frame) frame = requestAnimationFrame(tick)
    })
    io.observe(canvas)
    return () => {
      visible = false
      cancelAnimationFrame(frame)
      ro.disconnect()
      io.disconnect()
    }
  }, [progress])

  return <canvas ref={ref} className="globe" role="img" aria-label="Globe with lines spreading from Vijayawada to cities around the world" />
}
