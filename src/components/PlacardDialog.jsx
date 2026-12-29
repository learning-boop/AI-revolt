import { useEffect, useRef, useState } from 'react'
import { downloadCanvas, fitText, FONT, fontsReady, wrapLines } from '../lib/canvas.js'
import { copyText, whatsappLink } from '../lib/share.js'
import { LETTERS, PERSON, POWER, SHIELD } from '../logo.js'

const W = 1080
const H = 1350
const TONES = {
  red: ['#e3172d', '#ffffff', '#ffffff'], blue: ['#1b34e0', '#ffffff', '#ffffff'], sky: ['#c7d0ff', '#0b1136', '#1b34e0'],
  ink: ['#0b1136', '#ffffff', '#e3172d'], white: ['#ffffff', '#0b1136', '#e3172d'],
}

function paint(canvas, slogan, text, tone, name) {
  const g = canvas.getContext('2d')
  const [back, front, mark] = TONES[tone]
  const inner = W - 160
  g.fillStyle = back
  g.fillRect(0, 0, W, H)
  if (tone === 'white') {
    g.strokeStyle = front
    g.lineWidth = 16
    g.strokeRect(8, 8, W - 16, H - 16)
  }
  g.fillStyle = front
  g.textBaseline = 'alphabetic'

  // The slogan is as large as the space above the footer allows.
  let size = 220
  let lines
  do {
    size -= 6
    g.font = `800 ${size}px ${FONT}`
    g.letterSpacing = `${-size * 0.035}px`
    lines = wrapLines(g, slogan.replace(/\bMy /g, 'My\u00a0'), inner) // keep "My future." on one line
  } while (size > 80 && (lines.length * size * 0.96 > 800 || lines.some((l) => g.measureText(l).width > inner)))
  lines.forEach((l, i) => g.fillText(l, 76, 80 + size * (0.8 + i * 0.96)))

  g.letterSpacing = '0px'
  g.font = `500 40px ${FONT}`
  const small = wrapLines(g, text, inner)
  small.forEach((l, i) => g.fillText(l, 80, 1086 - (small.length - 1 - i) * 52))

  g.fillRect(80, 1130, inner, 4)
  if (name) {
    fitText(g, name, 480, 60, 780)
    g.textAlign = 'right'
    g.fillText(name, W - 80, 1238)
    g.textAlign = 'left'
  }
  g.save()
  g.translate(72, 1160)
  g.fillStyle = front
  g.strokeStyle = front
  g.lineWidth = 8
  g.lineJoin = 'round'
  g.stroke(new Path2D(SHIELD))
  g.fill(new Path2D(PERSON))
  g.translate(116, 32)
  g.scale(0.4, 0.4)
  g.fill(new Path2D(LETTERS), 'evenodd')
  g.fillStyle = mark
  g.fill(new Path2D(POWER))
  g.restore()
}

export default function PlacardDialog({ campaign: [id, slogan, text, tone], onClose, onSupport }) {
  const dialog = useRef(null)
  const canvas = useRef(null)
  const [name, setName] = useState('')
  const [status, setStatus] = useState('')

  // showModal() traps focus, closes on Escape and gives focus back on close.
  useEffect(() => {
    const el = dialog.current
    if (!el.open) el.showModal()
    return () => el.close()
  }, [])

  useEffect(() => {
    let live = true
    const draw = () => live && paint(canvas.current, slogan, text, tone, name.trim())
    draw()
    fontsReady().then(draw)
    return () => { live = false }
  }, [slogan, text, tone, name])

  const link = () => `${window.location.origin}/#placard-${id}`
  const download = () =>
    downloadCanvas(canvas.current, `ai-revolt-${id}.png`).then(
      () => setStatus('Your placard has been downloaded.'),
      () => setStatus('The image could not be made. Please try again.'),
    )
  const copy = async () => setStatus((await copyText(link())) ? 'Link copied.' : `Copy this link: ${link()}`)

  return (
    <dialog
      ref={dialog} className="placard-dialog" aria-labelledby="placard-title" aria-describedby="placard-text"
      onClose={onClose} onClick={(e) => e.target === dialog.current && dialog.current.close()}
    >
      <div className="dialog-body">
        <canvas ref={canvas} width={W} height={H} role="img" aria-label={`Placard preview: ${slogan}${name ? `, with the name ${name}` : ''}`} />
        <div className="dialog-side">
          <button type="button" className="dialog-close" aria-label="Close" onClick={() => dialog.current.close()}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" /></svg>
          </button>
          <h3 id="placard-title">{slogan}</h3>
          <p id="placard-text">{text}</p>
          <label>
            Your first name on the placard (optional)
            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" maxLength={24} />
          </label>
          <a className="btn btn-blue" href="#join" onClick={() => { onSupport(id); dialog.current.close() }}>Add my name</a>
          <button type="button" className="btn btn-line" onClick={download}>Download placard</button>
          <button
            type="button" className="btn btn-line"
            onClick={() => window.open(whatsappLink(`${slogan} ${link()}`), '_blank', 'noopener')}
          >
            Share on WhatsApp
          </button>
          <button type="button" className="btn btn-line" onClick={copy}>Copy link</button>
          <p className="small" role="status">{status || 'Your name stays on your device. The image is made in your browser.'}</p>
        </div>
      </div>
    </dialog>
  )
}
