import { useEffect, useImperativeHandle, useRef } from 'react'
import { downloadCanvas, fitText, FONT, fontsReady } from '../lib/canvas.js'
import { PERSON, SHIELD } from '../logo.js'

const W = 1080
const H = 1350

function paint(canvas, { name, country, type }) {
  const g = canvas.getContext('2d')
  g.fillStyle = '#0b1136'
  g.fillRect(0, 0, W, H)

  // The logo's person and shield, above the words.
  g.save()
  g.translate(355, 150)
  g.scale(6.8, 6.8)
  g.fillStyle = g.strokeStyle = '#1b34e0'
  g.lineWidth = 8
  g.lineJoin = 'round'
  g.stroke(new Path2D(SHIELD))
  g.fill(new Path2D(PERSON))
  g.restore()

  g.fillStyle = '#ffffff'
  g.textBaseline = 'alphabetic'
  g.font = `800 40px ${FONT}`
  g.fillText('AI REVOLT', 72, 110)
  g.letterSpacing = '-4px'
  g.font = `800 124px ${FONT}`
  g.fillText('I stand for', 66, 1050)
  g.fillText('humanity.', 66, 1160)
  g.letterSpacing = '-1px'
  fitText(g, name.trim() || 'Your name', W - 144, 52, 700)
  g.fillText(name.trim() || 'Your name', 72, 1240)
  g.letterSpacing = '0px'
  const line = [type, country.trim()].filter(Boolean).join(', ')
  fitText(g, line, W - 144, 36, 500)
  g.fillText(line, 72, 1290)
}

export default function PledgeCard({ name, country, type, ref }) {
  const canvas = useRef(null)

  useEffect(() => {
    let live = true
    const draw = () => live && paint(canvas.current, { name, country, type })
    draw()
    fontsReady().then(draw)
    return () => { live = false }
  }, [name, country, type])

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
