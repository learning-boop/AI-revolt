// One icon for each of pillars 2 to 7, on a 100 x 100 square. Same format as src/placard-icons.js.
import { ICONS } from './placard-icons.js'

const dot = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const child = (x, y, s, skirt) =>
  `${dot(x, y, 10 * s)}M${x - 9 * s} ${y + 13 * s}H${x + 9 * s}L${x + 21 * s} ${y + 33 * s}L${x + 15 * s} ${y + 36 * s}L${x + 9 * s} ${y + 27 * s}`
  + `L${x + (skirt ? 16 : 9) * s} ${y + 46 * s}H${x + 8 * s}V${y + 66 * s}H${x + 1.5 * s}V${y + 48 * s}H${x - 1.5 * s}V${y + 66 * s}H${x - 8 * s}V${y + 46 * s}`
  + `H${x - (skirt ? 16 : 9) * s}L${x - 9 * s} ${y + 27 * s}L${x - 15 * s} ${y + 36 * s}L${x - 21 * s} ${y + 33 * s}Z`
const bust = (x, y, s) => `${dot(x, y, 8 * s)}M${x - 15 * s} ${y + 30 * s}V${y + 22 * s}C${x - 15 * s} ${y + 14 * s} ${x - 9 * s} ${y + 11 * s} ${x} ${y + 11 * s}S${x + 15 * s} ${y + 14 * s} ${x + 15 * s} ${y + 22 * s}V${y + 30 * s}Z`

export default [
  ICONS['my-job'],
  [['main', child(18, 34, 0.86, true)], ['main', child(82, 34, 0.86, true)], ['main', child(50, 20, 1.05)]],
  [
    ['main', 'M50 88C22 68 8 52 8 34C8 20 18 11 30 11C39 11 46 16 50 23C54 16 61 11 70 11C82 11 92 20 92 34C92 52 78 68 50 88Z'],
    ['back', 'M44 30H56V42H68V54H56V66H44V54H32V42H44Z'],
  ],
  ICONS['know-when-ai-decides'],
  [
    ['main', `${dot(50, 38, 32)}M18 38H82M50 6C32 24 32 52 50 70M50 6C68 24 68 52 50 70M24 21H76`, 4.5],
    ['back', `${bust(22, 60, 1.1)}${bust(78, 60, 1.1)}${bust(50, 54, 1.4)}`, 7],
    ['main', bust(22, 60, 1.1)], ['main', bust(78, 60, 1.1)], ['back', bust(50, 54, 1.4), 6], ['main', bust(50, 54, 1.4)],
  ],
  [
    ['main', dot(46, 50, 38), 5],
    ['main', 'M20 32C30 20 40 24 44 30C46 38 36 40 34 48C32 56 24 52 18 44ZM30 62C38 60 44 66 42 74C40 82 34 82 32 76Z'],
    ['back', 'M46 82C40 56 58 34 95 30C98 64 78 88 50 80Z', 8],
    ['main', 'M46 82C40 56 58 34 95 30C98 64 78 88 50 80Z'],
    ['back', 'M42 92C50 70 62 56 80 45', 4],
  ],
]
