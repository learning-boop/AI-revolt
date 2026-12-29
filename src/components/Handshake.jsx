import { useEffect, useRef } from 'react'
import { reducedMotion } from '../motion.js'

const REACH = 1400 // ms for the open hands to come in until their fingertips meet
const JOIN = REACH + 900 // then they close into the grip
const SHAKE = 1900 // ms of shaking, then they rest
const FAR = 0.37 // how far each hand starts from the grip, as a share of the picture's width
const MEET = 0.2 // the same, when the fingertips meet
const TOP = 0.025 // room above for the shake
const GAP = 0.0045 // clear edge around the blue hand where it passes in front
const COLOURS = ['#1b34e0', '#0b1136']

const clamp = (v) => Math.max(0, Math.min(1, v))
const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)

// Rows of x, y, size for each place a dot has: one for arms, two for hands (open, then grip).
function decode(text, places, { RATIO, UNIT }) {
  const bytes = Uint8Array.from(atob(text), (c) => c.charCodeAt(0))
  const out = []
  for (let i = 0; i < bytes.length; i += 5 * places) {
    const dot = []
    for (let k = i; k < i + 5 * places; k += 5) {
      dot.push((bytes[k] | (bytes[k + 1] << 8)) / 65535, ((bytes[k + 2] | (bytes[k + 3] << 8)) / 65535) * RATIO, bytes[k + 4] / 20 / UNIT)
    }
    out.push(dot)
  }
  return out
}

// Two open dotted hands reach in from the sides, close into a grip, shake and rest.
export default function Handshake() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const g = canvas.getContext('2d')
    let sides = null
    let dead = false
    let width = 0
    let frame = 0
    let last = 0
    let time = reducedMotion ? JOIN + SHAKE : 0

    // Everything that keeps its shape is drawn once and then moved as a picture. Only closing fingers are redrawn.
    let still = null
    const dots = (ctx, side, close, extra, dx = 0, parts = ['arm', 'hand']) => {
      ctx.beginPath()
      const dot = (x, y, r) => {
        const px = (x + dx) * width
        const py = (y + TOP) * width
        const pr = (r + extra) * width
        ctx.moveTo(px + pr, py)
        ctx.arc(px, py, pr, 0, 6.2832)
      }
      if (parts.includes('arm')) for (const [x, y, r] of sides[side].arm) dot(x, y, r)
      if (parts.includes('hand')) {
        for (const [x, y, r, x2, y2, r2] of sides[side].hand) {
          const size = r + (r2 - r) * close
          if (size > 0.0002) dot(x + (x2 - x) * close, y + (y2 - y) * close, size)
        }
      }
      ctx.fill()
    }
    const picture = (paint) => {
      const c = document.createElement('canvas')
      c.width = canvas.width
      c.height = canvas.height
      paint(c.getContext('2d'))
      return c
    }
    const one = (side, close, extra, parts) => picture((ctx) => {
      ctx.fillStyle = COLOURS[side]
      dots(ctx, side, close, extra, 0, parts)
    })
    const prepare = () => {
      still = {
        open: [one(0, 0, 0), one(1, 0, 0)],
        arms: [one(0, 0, 0, ['arm']), one(1, 0, 0, ['arm'])],
        shadow: one(0, 0, GAP),
        grip: picture((ctx) => [1, 0].forEach((side) => {
          ctx.fillStyle = COLOURS[side]
          dots(ctx, side, 1, 0)
        })),
      }
    }

    const draw = () => {
      if (!sides || !width) return
      if (!still) prepare()
      g.clearRect(0, 0, canvas.width, canvas.height)

      if (time >= JOIN) {
        const s = clamp((time - JOIN) / SHAKE)
        const lift = -Math.sin(s * Math.PI * 6) * (1 - s) * Math.min(1, s * 8) * 0.026 * width // three shakes, fading out
        if (s === 1) return void g.drawImage(still.grip, 0, 0)
        // The grip moves most; the arms bend towards their still outer ends.
        const step = Math.ceil(width / 240)
        for (let x = 0; x < width; x += step) {
          const w = Math.min(step, canvas.width - x)
          if (w > 0) g.drawImage(still.grip, x, 0, w, canvas.height, x, lift * Math.sin((x / width) * Math.PI), w, canvas.height)
        }
        return
      }

      const t = clamp((time - REACH) / (JOIN - REACH))
      const apart = time < REACH ? MEET + (FAR - MEET) * (1 - time / REACH) ** 2 : MEET * (1 - easeInOut(t))
      const close = easeInOut(clamp((t - 0.42) / 0.58)) // the fingers close once the blue hand covers the other palm
      const dx = apart * width
      if (close === 0) {
        g.drawImage(still.open[1], dx, 0)
        g.globalCompositeOperation = 'destination-out'
        g.drawImage(still.shadow, -dx, 0)
        g.globalCompositeOperation = 'source-over'
        g.drawImage(still.open[0], -dx, 0)
        return
      }
      g.drawImage(still.arms[1], dx, 0)
      g.fillStyle = COLOURS[1]
      dots(g, 1, close, 0, apart, ['hand'])
      // Clear the dots behind the blue hand, so it passes in front.
      g.globalCompositeOperation = 'destination-out'
      dots(g, 0, close, GAP * (1 - close), -apart, ['hand'])
      g.globalCompositeOperation = 'source-over'
      g.drawImage(still.arms[0], -dx, 0)
      g.fillStyle = COLOURS[0]
      dots(g, 0, close, 0, -apart, ['hand'])
    }

    const tick = (now) => {
      // A busy page slows the movement down instead of skipping part of it.
      time = Math.min(time + (last ? Math.min(now - last, 50) : 0), JOIN + SHAKE)
      last = now
      draw()
      frame = time < JOIN + SHAKE ? requestAnimationFrame(tick) : 0
    }
    const play = (from) => {
      if (reducedMotion || frame || !sides) return
      time = from
      last = 0
      frame = requestAnimationFrame(tick)
    }
    const again = () => play(JOIN)

    const ro = new ResizeObserver(() => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      width = canvas.clientWidth * dpr
      canvas.width = width
      canvas.height = canvas.clientHeight * dpr
      still = null
      draw()
    })
    ro.observe(canvas)
    import('../handshake-dots.js').then((data) => {
      if (dead) return
      sides = data.default.map(({ arm, hand }) => ({ arm: decode(arm, 1, data), hand: decode(hand, 2, data) }))
      draw()
      play(0)
    }).catch(() => {}) // without the picture the hero still reads well
    canvas.addEventListener('pointerenter', again)
    return () => {
      dead = true
      cancelAnimationFrame(frame)
      ro.disconnect()
      canvas.removeEventListener('pointerenter', again)
    }
  }, [])

  return <canvas ref={ref} className="hero-hands" aria-hidden="true" />
}
