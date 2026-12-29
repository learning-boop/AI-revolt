// Paints the placard that people download. It matches the boards on the page.
import { LETTERS, PERSON, POWER, SHIELD } from '../logo.js'
import { ICONS, STROKE, TONES } from '../placard-icons.js'
import { fitText, FONT, wrapLines } from './canvas.js'

export const W = 1080
export const H = 1350

export function paintPlacard(canvas, [id, slogan, text, tone, end], name = '') {
  const g = canvas.getContext('2d')
  const t = TONES[tone]
  const inner = W - 180
  const back = g.createLinearGradient(0, 0, 0, H)
  t.back.forEach((c, i) => back.addColorStop(i, c))
  g.fillStyle = back
  g.fillRect(0, 0, W, H)

  g.save()
  g.translate(0, H - 1080)
  g.scale(10.8, 10.8)
  g.globalAlpha = 0.16
  g.fillStyle = t.accent
  g.fill(new Path2D(STROKE))
  g.restore()

  g.save()
  g.translate(W / 2 - 190, 90)
  g.scale(3.8, 3.8)
  g.lineCap = g.lineJoin = 'round'
  for (const [part, d, width] of ICONS[id]) {
    g.fillStyle = g.strokeStyle = part === 'back' ? t.back[0] : t[part]
    g.lineWidth = width
    g[width ? 'stroke' : 'fill'](new Path2D(d))
  }
  g.restore()

  // The slogan is as large as the space between the icon and the footer allows.
  g.textBaseline = 'alphabetic'
  g.textAlign = 'center'
  let size = 176
  let start
  let lines
  do {
    size -= 6
    g.font = `800 ${size}px ${FONT}`
    g.letterSpacing = `${-size * 0.035}px`
    start = wrapLines(g, slogan.slice(0, -end.length).trim(), inner)
    lines = [...start, ...wrapLines(g, end, inner)]
  } while (size > 70 && (lines.length * size > 440 || lines.some((l) => g.measureText(l).width > inner)))
  const top = 750 - (lines.length * size) / 2
  lines.forEach((l, i) => {
    g.fillStyle = i < start.length ? t.main : t.accent
    g.fillText(l, W / 2, top + size * (0.8 + i))
  })

  g.fillStyle = t.main
  g.letterSpacing = '0px'
  g.font = `500 40px ${FONT}`
  const small = wrapLines(g, text, inner)
  small.forEach((l, i) => g.fillText(l, W / 2, 1096 - (small.length - 1 - i) * 50))

  g.fillRect(80, 1138, W - 160, 4)
  if (name) {
    fitText(g, name, 480, 60, 780)
    g.textAlign = 'right'
    g.fillText(name, W - 80, 1242)
  }
  g.textAlign = 'left'
  g.save()
  g.translate(72, 1164)
  g.strokeStyle = t.main
  g.lineWidth = 8
  g.lineJoin = 'round'
  g.stroke(new Path2D(SHIELD))
  g.fill(new Path2D(PERSON))
  g.translate(116, 32)
  g.scale(0.4, 0.4)
  g.fill(new Path2D(LETTERS), 'evenodd')
  g.fillStyle = t.accent
  g.fill(new Path2D(POWER))
  g.restore()

  if (t.back[0] === '#ffffff') {
    g.strokeStyle = t.main
    g.lineWidth = 16
    g.strokeRect(8, 8, W - 16, H - 16)
  }
}
