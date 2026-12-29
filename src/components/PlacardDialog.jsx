import { useEffect, useRef, useState } from 'react'
import { downloadCanvas, fontsReady } from '../lib/canvas.js'
import { H, paintPlacard, W } from '../lib/placard.js'
import { copyText, whatsappLink } from '../lib/share.js'

export default function PlacardDialog({ campaign, onClose, onSupport }) {
  const [id, slogan, text] = campaign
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
    const draw = () => live && paintPlacard(canvas.current, campaign, name.trim())
    draw()
    fontsReady().then(draw)
    return () => { live = false }
  }, [campaign, name])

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
