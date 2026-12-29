import { useEffect, useImperativeHandle, useRef } from 'react'
import { downloadCanvas, fitText, FONT, fontsReady } from '../lib/canvas.js'
import { PERSON, SHIELD } from '../logo.js'

const W = 1080
const H = 1350
const MID = W / 2
const PEN = '"Caveat Brush", cursive'
const BRUSH = 'M2 14C70 3 190 0 298 17C292 20 286 18 279 20C200 9 120 8 60 15C40 17 18 21 6 21C12 18 8 16 2 14Z'

function emblem(g, x, y, scale, colour, line) {
  g.save()
  g.translate(x, y)
  g.scale(scale, scale)
  g.translate(-50, -51)
  g.fillStyle = g.strokeStyle = colour
  g.lineWidth = line
  g.lineJoin = 'round'
  g.stroke(new Path2D(SHIELD))
  g.fill(new Path2D(PERSON))
  g.restore()
}

function seal(g, x, y, r) {
  g.save()
  g.translate(x, y)
  g.rotate(0.16)
  g.fillStyle = '#d5142a'
  g.beginPath()
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2
    g.lineTo(Math.cos(a) * r * (i % 2 ? 1 : 0.92), Math.sin(a) * r * (i % 2 ? 1 : 0.92))
  }
  g.fill()
  g.strokeStyle = '#ffffff'
  g.lineWidth = r * 0.035
  g.beginPath()
  g.arc(0, 0, r * 0.77, 0, 7)
  g.stroke()
  emblem(g, 0, 0, r * 0.0104, '#ffffff', 7)
  g.restore()
}

function paint(canvas, { name, country, type, sealed }) {
  const g = canvas.getContext('2d')
  g.fillStyle = '#ffffff'
  g.fillRect(0, 0, W, H)
  g.strokeStyle = '#0b1136'
  g.lineWidth = 7
  g.strokeRect(38, 38, W - 76, H - 76)
  g.lineWidth = 2.5
  g.strokeRect(54, 54, W - 108, H - 108)

  emblem(g, MID, 222, 2.5, '#1b34e0', 8)
  g.textAlign = 'center'
  g.textBaseline = 'alphabetic'
  g.fillStyle = '#0b1136'
  g.letterSpacing = '4px'
  g.font = `800 46px ${FONT}`
  g.fillText('AI REVOLT', MID, 410)
  g.letterSpacing = '-5px'
  g.font = `800 142px ${FONT}`
  g.fillText('I stand for', MID, 570)
  g.fillStyle = '#d5142a'
  g.font = `800 172px ${FONT}`
  g.fillText('humanity.', MID, 718)
  g.letterSpacing = '0px'
  g.save()
  g.translate(MID - 370, 742)
  g.scale(2.47, 2)
  g.fill(new Path2D(BRUSH))
  g.restore()

  // The name is written on the line like a signature.
  const words = name.trim() || 'Your name'
  let size = 150
  do { g.font = `400 ${size}px ${PEN}`; size -= 4 } while (g.measureText(words).width > W - 220 && size > 40)
  g.fillStyle = name.trim() ? '#1b34e0' : '#8f9bd6'
  g.fillText(words, MID, 962)
  g.fillStyle = '#0b1136'
  g.fillRect(110, 990, W - 220, 4)
  const line = [type, country.trim()].filter(Boolean).join(', ')
  fitText(g, line, W - 220, 42, 560)
  g.fillText(line, MID, 1050)

  g.textAlign = 'left'
  g.font = `800 48px ${FONT}`
  g.fillText('The Humanity', 110, 1186)
  g.fillText('Charter', 110, 1238)
  g.globalAlpha = sealed ? 1 : 0.14
  seal(g, 862, 1168, 112)
  g.globalAlpha = 1
}

export default function PledgeCard({ name, country, type, sealed, ref }) {
  const canvas = useRef(null)

  useEffect(() => {
    let live = true
    const draw = () => live && paint(canvas.current, { name, country, type, sealed })
    draw()
    fontsReady().then(draw)
    return () => { live = false }
  }, [name, country, type, sealed])

  useImperativeHandle(ref, () => ({
    download: () => downloadCanvas(canvas.current, 'i-stand-for-humanity.png'),
  }), [])

  return (
    <canvas
      ref={canvas} width={W} height={H} className="pledge" role="img"
      aria-label={`Pledge card: I stand for humanity. ${name || 'Your name'}, ${type}`}
    />
  )
}
