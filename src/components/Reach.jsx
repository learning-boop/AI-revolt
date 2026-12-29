import { useEffect, useRef } from 'react'
import { reducedMotion } from '../motion.js'

const COUNT = 110

// Lines of light that fly out from the point between the two fingertips.
function Rays({ moving }) {
  const ref = useRef(null)
  const rays = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const g = canvas.getContext('2d')
    rays.current ??= Array.from({ length: COUNT }, (_, i) => ({
      // More rays run sideways than up and down, so the words above stay calm.
      angle: (i % 2 ? Math.PI : 0) + (Math.random() - 0.5) * (i % 5 ? 1.1 : 3),
      at: Math.random(),
      speed: 0.05 + Math.random() * 0.1,
      long: 0.05 + Math.random() * 0.12,
      dash: Math.random() < 0.5,
    }))
    let frame = 0
    let last = 0
    let w = 0
    let h = 0
    let dpr = 1

    const draw = () => {
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
      g.clearRect(0, 0, w, h)
      g.lineCap = 'round'
      for (const { angle, at, long, dash } of rays.current) {
        const reach = w * 0.62
        const from = 0.05 + at ** 2 * 0.95
        const to = from + long * (0.2 + at)
        const [c, s] = [Math.cos(angle), Math.sin(angle)]
        g.strokeStyle = `rgb(120 215 255 / ${0.55 * Math.min(1, at * 5) * (1 - at)})`
        g.lineWidth = 0.6 + at * 1.6
        g.setLineDash(dash ? [2 + at * 6, 4 + at * 7] : [])
        g.beginPath()
        g.moveTo(w / 2 + c * from * reach, h / 2 + s * from * reach)
        g.lineTo(w / 2 + c * to * reach, h / 2 + s * to * reach)
        g.stroke()
      }
    }
    const tick = (now) => {
      frame = requestAnimationFrame(tick)
      if (now - last < 32) return
      const dt = Math.min(100, now - last) / 1000
      last = now
      for (const ray of rays.current) ray.at = (ray.at + ray.speed * dt) % 1
      draw()
    }
    const ro = new ResizeObserver(() => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      dpr = Math.min(1.5, window.devicePixelRatio || 1)
      canvas.width = w * dpr
      canvas.height = h * dpr
      draw()
    })
    ro.observe(canvas)
    if (moving && !reducedMotion) frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
    }
  }, [moving])

  return <canvas ref={ref} className="reach-rays" />
}

const Hand = ({ name, width, height }) => (
  <div className={`reach-hand ${name}`}>
    <img
      src={`/hero/${name}-${width}.webp`} srcSet={`/hero/${name}-520.webp 520w, /hero/${name}-${width}.webp ${width}w`}
      sizes="(max-width: 899px) 95vw, 34vw" width={width} height={height} alt="" fetchPriority="high"
    />
  </div>
)

// A robot hand and a human hand reach for each other. Light grows where they almost touch.
export default function Reach({ moving }) {
  return (
    <div className="reach" role="img" aria-label="A robot hand and a human hand reaching towards each other, with light between their fingertips">
      <div className="reach-stage">
        <Rays moving={moving} />
        <div className="reach-glow" />
        <Hand name="robot" width={960} height={750} />
        <Hand name="human" width={870} height={550} />
        <div className="reach-spark" />
      </div>
    </div>
  )
}
