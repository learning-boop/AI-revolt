// Draws the static "machines" lattice: node scripts/make-machines.mjs
import { writeFileSync } from 'node:fs'

const rot = (a, b, t) => [a * Math.cos(t) - b * Math.sin(t), a * Math.sin(t) + b * Math.cos(t)]
const at = (p) => {
  let [x, y, z] = p.map((v) => (v / 5 - 0.5) * 3)
  ;[x, z] = rot(x, z, -0.6)
  ;[y, z] = rot(y, z, -0.5)
  const f = 1650 / (10 - z)
  return `${Math.round(450 + x * f)} ${Math.round(450 - y * f)}`
}
let d = ''
for (let axis = 0; axis < 3; axis++) for (let i = 0; i < 36; i++) {
  const [a, b] = [0, 5].map((v) => { const p = [i % 6, Math.floor(i / 6)]; p.splice(axis, 0, v); return at(p) })
  d += `M${a}L${b}`
}
writeFileSync('public/scenes/machines.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 900"><path d="${d}" fill="none" stroke="#7084ff" stroke-width="2.6"/></svg>\n`)
