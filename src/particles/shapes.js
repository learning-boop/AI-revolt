// Builds the two point clouds of the scroll story. Each is a flat xyz
// Float32Array of `n` points, in units where the view is ~6.3 tall.

export function rng(seed) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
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

const W = 900
const H = 460

// Silhouettes painted back to front on a 900 x 460 canvas.
export function paintCrowd(g, rand, [ink, sky, blue]) {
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
      g.fillStyle = r < 0.16 ? sky : r < 0.32 ? blue : ink
      g.fill()
    }
  }
}

// Crowd: the painted silhouettes, sampled into points.
// `tones` marks which people stand out in light blue (1) or blue (2).
function crowd(n, rand) {
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const g = c.getContext('2d', { willReadFrequently: true })
  paintCrowd(g, rand, ['#000', '#f00', '#00f'])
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

export function buildShapes(n) {
  const rand = rng(7)
  const { pos, tones } = crowd(n, rand)
  const seeds = new Float32Array(n)
  for (let i = 0; i < n; i++) seeds[i] = rand()
  return { lattice: lattice(n, rand), crowd: pos, tones, seeds }
}
