import { useEffect, useRef, useState } from 'react'
import { CAMPAIGNS } from '../content.js'
import { downloadCanvas, fontsReady } from '../lib/canvas.js'
import { H, paintPlacard, W } from '../lib/placard.js'
import useScene from '../lib/useScene.js'
import { ICONS, STROKE, TONES } from '../placard-icons.js'
import Brush from './Brush.jsx'
import Icon from './Icon.jsx'
import PauseButton from './PauseButton.jsx'
import PlacardDialog from './PlacardDialog.jsx'
import Rally from './Rally.jsx'

const TILTS = ['-4deg', '2.5deg', '-2deg', '3deg', '-3deg']
const SAVE = 'M12 4v11m-5-5 5 5 5-5M5 20h14'
const VALUES = [
  ['Global movement', 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18'],
  ['Human rights first', 'M12 3l8 3v6c0 5-3.5 8-8 9.5C7.5 20 4 17 4 12V6ZM8.5 12l2.5 2.5 4.5-5'],
  ['Responsible AI', 'm11 17 2 2a1 1 0 1 0 3-3M14 14l2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4M21 3l1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8'],
  ['Stronger together', 'M12 5a3 3 0 1 0 0 6a3 3 0 1 0 0-6M6 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M4.5 8a2 2 0 1 0 0 4M1.5 18v-1a3 3 0 0 1 2.5-3M19.5 8a2 2 0 1 1 0 4M22.5 18v-1a3 3 0 0 0-2.5-3'],
]

function Board({ id, slogan, tone, end }) {
  const t = TONES[tone]
  return (
    <>
      <svg className="stroke" viewBox="0 70 100 30" aria-hidden="true"><path d={STROKE} fill={t.accent} opacity="0.85" /></svg>
      <Icon parts={ICONS[id]} colours={{ ...t, back: t.back[0] }} />
      <strong>{slogan.slice(0, -end.length)}<span style={{ color: t.accent }}>{end}</span></strong>
    </>
  )
}

export default function March({ onSupport }) {
  const scene = useScene()
  const list = useRef(null)
  const [open, setOpen] = useState(null)
  const [status, setStatus] = useState('')

  // A shared link such as /#placard-my-job opens that placard.
  useEffect(() => {
    const fromHash = () => {
      const i = CAMPAIGNS.findIndex(([id]) => window.location.hash === `#placard-${id}`)
      if (i < 0) return
      list.current.children[i].scrollIntoView({ block: 'center', behavior: 'instant' })
      setOpen(i)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [])

  const save = async (campaign) => {
    setStatus('')
    const canvas = Object.assign(document.createElement('canvas'), { width: W, height: H })
    await fontsReady()
    paintPlacard(canvas, campaign)
    downloadCanvas(canvas, `ai-revolt-${campaign[0]}.png`).then(
      () => setStatus(`The placard “${campaign[1]}” has been downloaded.`),
      () => setStatus('The image could not be made. Please try again.'),
    )
  }

  return (
    <section className={`march ${scene.className}`} id="campaigns" aria-labelledby="march-title" ref={scene.ref}>
      <div className="rally">
        <div className="wrap">
          <div className="march-head">
            <h2 id="march-title">Pick up a <span>placard.<Brush /></span></h2>
            <p>Choose the one you believe in. Add your name, download it or share it.</p>
            <button type="button" className="btn btn-ink" aria-haspopup="dialog" onClick={() => setOpen(0)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={SAVE} /></svg>
              Download &amp; support
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6" /></svg>
            </button>
          </div>
        </div>
        <p className="rally-call">Together for a<br />human-centred AI future<Brush /></p>
        <Rally moving={scene.moving} />
        <PauseButton scene={scene} />
      </div>
      <div className="wrap">
        <ul className="picks" ref={list}>
          {CAMPAIGNS.map((campaign, i) => {
            const [id, slogan, , tone, end] = campaign
            const { back, main } = TONES[tone]
            return (
              <li key={id} id={`placard-${id}`} style={{ '--i': i, '--tilt': TILTS[(i + (i > 4 ? 1 : 0)) % 5] }}>
                <div className="pick">
                  <button
                    type="button" className="placard" aria-haspopup="dialog" onClick={() => setOpen(i)}
                    style={{ color: main, background: back[1] ? `linear-gradient(${back})` : back[0] }}
                  >
                    <Board id={id} slogan={slogan} tone={tone} end={end} />
                  </button>
                </div>
                <button type="button" className="pick-save" aria-label={`Download the placard: ${slogan}`} onClick={() => save(campaign)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={SAVE} /></svg>
                </button>
              </li>
            )
          })}
        </ul>
        <p className="small march-status" role="status">{status}</p>
        <ul className="values">
          {VALUES.map(([name, d]) => (
            <li key={name}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>{name}</li>
          ))}
        </ul>
      </div>
      {open !== null && (
        <PlacardDialog key={open} campaign={CAMPAIGNS[open]} onClose={() => setOpen(null)} onSupport={onSupport} />
      )}
    </section>
  )
}
