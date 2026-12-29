import RIDGES from './ridges.js'

// Builds the four point clouds the hero morphs between. Every shape returns
// `n` points as a flat xyz Float32Array, in units where the view is ~6.3 tall.

function rng(seed) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

// Fingerprint ridges are traced ahead of time by scripts/make-fingerprint.mjs.
function fingerprint(n, rand) {
  const count = RIDGES.length / 2
  const out = new Float32Array(n * 3)
  const S = 2.45
  for (let i = 0; i < n; i++) {
    const k = Math.floor((i / n) * count) * 2
    const x = RIDGES[k] / 1000
    const y = RIDGES[k + 1] / 1000
    const j = 0.045
    out[i * 3] = x * S + (rand() - 0.5) * j
    out[i * 3 + 1] = y * S + (rand() - 0.5) * j
    out[i * 3 + 2] = 0.55 * (1 - x * x - y * y * 0.6) + (rand() - 0.5) * 0.04
  }
  return out
}

// Machine: the edges of a cubic lattice.
function lattice(n, rand) {
  const out = new Float32Array(n * 3)
  const CELLS = 5
  const SIZE = 3
  for (let i = 0; i < n; i++) {
    const axis = i % 3
    const node = () => (Math.floor(rand() * (CELLS + 1)) / CELLS - 0.5) * SIZE
    const p = [node(), node(), node()]
    p[axis] = (rand() - 0.5) * SIZE
    out.set(p, i * 3)
  }
  return out
}

// Crowd: silhouettes painted back to front on a canvas, then sampled.
// `tones` marks which people stand out in red (1) or blue (2).
function crowd(n, rand) {
  const W = 900
  const H = 460
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const g = c.getContext('2d', { willReadFrequently: true })
  const person = (x, y, s) => {
    g.beginPath()
    g.ellipse(x, y, s * 0.38, s * 0.48, 0, 0, 7)
    g.moveTo(x - s * 0.92, H + 20)
    g.lineTo(x - s * 0.92, y + s * 1.3)
    g.quadraticCurveTo(x - s * 0.88, y + s * 0.66, x - s * 0.2, y + s * 0.58)
    g.lineTo(x + s * 0.2, y + s * 0.58)
    g.quadraticCurveTo(x + s * 0.88, y + s * 0.66, x + s * 0.92, y + s * 1.3)
    g.lineTo(x + s * 0.92, H + 20)
    g.closePath()
  }
  for (let row = 0; row < 5; row++) {
    const s = 34 + row * 13
    const count = Math.ceil(W / (s * 2)) + 1
    for (let i = 0; i < count; i++) {
      const x = (i + (row % 2) * 0.5) * s * 2 + (rand() - 0.5) * s * 0.4
      const y = 46 + row * 70 + (rand() - 0.5) * s * 0.6
      const r = rand()
      person(x, y, s)
      g.globalCompositeOperation = 'destination-out'
      g.lineWidth = 9
      g.stroke()
      g.fill()
      g.globalCompositeOperation = 'source-over'
      g.fillStyle = r < 0.16 ? '#f00' : r < 0.32 ? '#00f' : '#000'
      g.fill()
    }
  }
  const data = g.getImageData(0, 0, W, H).data
  const hits = []
  for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (data[(y * W + x) * 4 + 3] > 200) hits.push(x, y)
  const total = hits.length / 2
  const pos = new Float32Array(n * 3)
  const tones = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    const h = Math.floor(((i + rand()) / n) * total)
    const x = hits[h * 2]
    const y = hits[h * 2 + 1]
    const o = (y * W + x) * 4
    pos[i * 3] = (x / W - 0.5) * 9.4
    pos[i * 3 + 1] = (0.5 - y / H) * 4.8
    pos[i * 3 + 2] = (y / H) * 0.6
    tones[i] = data[o] > 120 ? 1 : data[o + 2] > 120 ? 2 : 0
  }
  return { pos, tones }
}

// Together: an infinity band with a head above it, the movement's mark.
function infinity(n, rand) {
  const out = new Float32Array(n * 3)
  const A = 2.5
  for (let i = 0; i < n; i++) {
    if (i < n * 0.1) {
      const r = 0.42 * Math.sqrt(rand())
      const a = rand() * Math.PI * 2
      out.set([Math.cos(a) * r, 1.15 + Math.sin(a) * r, (rand() - 0.5) * 0.3], i * 3)
      continue
    }
    const t = rand() * Math.PI * 2
    const d = 1 + Math.sin(t) ** 2
    const a = rand() * Math.PI * 2
    const r = 0.24 * Math.sqrt(rand())
    out[i * 3] = (A * Math.cos(t)) / d + Math.cos(a) * r
    out[i * 3 + 1] = (A * 1.25 * Math.sin(t) * Math.cos(t)) / d + Math.sin(a) * r - 0.25
    out[i * 3 + 2] = Math.sin(t) * 0.5 + (rand() - 0.5) * 0.3
  }
  return out
}

export function buildShapes(n) {
  const rand = rng(7)
  const { pos, tones } = crowd(n, rand)
  // Shuffle so particles cross paths instead of sliding in blocks.
  const order = Array.from({ length: n }, (_, i) => i)
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  const print = fingerprint(n, rand)
  const shuffled = new Float32Array(n * 3)
  order.forEach((from, to) => shuffled.set(print.subarray(from * 3, from * 3 + 3), to * 3))
  const seeds = new Float32Array(n)
  for (let i = 0; i < n; i++) seeds[i] = rand()
  return { print: shuffled, lattice: lattice(n, rand), crowd: pos, tones, infinity: infinity(n, rand), seeds }
}
