import { useEffect, useRef } from 'react'
import { drawLand, LINKS, projector } from '../lib/globe.js'
import { reducedMotion } from '../motion.js'

const TURN = 1500 // ms to turn to a new place
const WORLD = [16, 40] // the view for "International", with lines between places
const LINES = Array.from({ length: 12 }, (_, i) => Array.from({ length: 37 }, (_, k) => [(k - 18) * 5, i * 30 - 180]))
  .concat([-60, -30, 0, 30, 60].map((lat) => Array.from({ length: 73 }, (_, k) => [lat, k * 5 - 180])))
  .map((line) => line.map(([lat, lon]) => {
    const [a, b] = [(lat * Math.PI) / 180, (lon * Math.PI) / 180]
    return [Math.cos(a) * Math.sin(b), Math.sin(a), Math.cos(a) * Math.cos(b)]
  }))

// A globe that turns to the chosen place and rests there, so the place is always in the middle.
export default function LawGlobe({ at, name, go }) {
  const ref = useRef(null)
  const view = useRef({ lat: 0, lon: -60, links: 0 })

  useEffect(() => {
    const canvas = ref.current
    const g = canvas.getContext('2d')
    let frame = 0
    let size = 0
    let dpr = 1

    const stroke = (points, seen) => {
      g.beginPath()
      points.forEach((p, i) => (i && seen(p) && seen(points[i - 1]) ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])))
      g.stroke()
    }
    const draw = () => {
      const { lat, lon, links } = view.current
      const R = size * 0.44
      const project = projector(lon, lat, size, R)
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
      g.clearRect(0, 0, size, size)
      const sea = g.createRadialGradient(size * 0.36, size * 0.3, 0, size / 2, size / 2, R)
      sea.addColorStop(0, '#4f6bff')
      sea.addColorStop(0.55, '#1b34e0')
      sea.addColorStop(1, '#0f1f9c')
      g.fillStyle = sea
      g.beginPath()
      g.arc(size / 2, size / 2, R, 0, 7)
      g.fill()
      g.strokeStyle = 'rgb(255 255 255 / 0.14)'
      g.lineWidth = 1
      for (const line of LINES) stroke(line.map(project), (p) => p[2] > 0)
      g.fillStyle = '#c7d0ff'
      drawLand(g, project, size, R)
      if (links > 0) {
        g.strokeStyle = '#ff4456'
        g.lineWidth = size / 170
        g.lineCap = 'round'
        for (const link of LINKS) {
          const points = link.slice(0, 1 + Math.round(links * 40)).map(project)
          stroke(points, ([x, y, z]) => z > 0 || Math.hypot(x - size / 2, y - size / 2) > R)
        }
      }
    }

    const [lat, lon] = at ?? WORLD
    const from = { ...view.current }
    const to = { lat, lon: from.lon + ((((lon - from.lon) % 360) + 540) % 360) - 180, links: at ? 0 : 1 }
    const set = (t) => {
      const e = t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2
      view.current = Object.fromEntries(Object.keys(to).map((k) => [k, from[k] + (to[k] - from[k]) * e]))
      draw()
    }
    let start = 0
    const tick = (now) => {
      start ||= now
      const t = Math.min(1, (now - start) / TURN)
      set(t)
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    const ro = new ResizeObserver(() => {
      size = canvas.clientWidth
      dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = canvas.height = size * dpr
      draw()
    })
    ro.observe(canvas)
    if (reducedMotion) set(1)
    else if (go) frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
    }
  }, [at, go])

  return (
    <div className="law-globe" aria-hidden="true">
      <canvas ref={ref} />
      {at && <span className="law-pin" key={name}><b>{name}</b></span>}
    </div>
  )
}
