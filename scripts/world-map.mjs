// Draws public/scenes/world.svg, the flat map in the Roadmap section, from the coastlines the globes use.
// Longitude 170 west to 180 east, latitude 84 north to 56 south. Run: node scripts/world-map.mjs
import { writeFileSync } from 'node:fs'
import COASTS from '../src/globe-land.js'

const shapes = COASTS.flatMap((c) => {
  // Land that crosses the edge of the map is drawn twice, once at each side, instead of as a line across.
  let turn = 0
  const ring = Array.from({ length: c.length / 2 }, (_, i) => {
    const step = i ? c[i * 2 + 1] - c[i * 2 - 1] : 0
    turn += step > 1800 ? -360 : step < -1800 ? 360 : 0
    return [c[i * 2 + 1] / 10 + turn + 170, 76 - c[i * 2] / 10]
  })
  return [-360, 0, 360].map((by) => ring.map(([x, y]) => [x + by, y])).filter((r) => r.some(([x]) => x > 0 && x < 350))
})
  .filter((ring) => ring.some(([, y]) => y < 132))
const d = shapes.map((ring) => `M${ring.map(([x, y]) => `${+x.toFixed(1)} ${+y.toFixed(1)}`).join('L')}Z`).join('')
writeFileSync('public/scenes/world.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -8 350 140"><path fill="#c3cdff" stroke="#c3cdff" stroke-width=".6" stroke-linejoin="round" d="${d}"/></svg>\n`)
