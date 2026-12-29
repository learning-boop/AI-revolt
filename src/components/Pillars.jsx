import { useState } from 'react'
import { PILLARS } from '../content.js'
import FAMILY from '../family.js'
import useScene from '../lib/useScene.js'
import { PHOTOS, PILLAR_PHOTOS } from '../photos.js'
import ICONS from '../pillar-icons.js'
import Brush from './Brush.jsx'
import Icon from './Icon.jsx'
import PauseButton from './PauseButton.jsx'
import Photo from './Photo.jsx'
import Planet from './Planet.jsx'
import Wave from './Wave.jsx'

const BLUE = { main: '#1b34e0', accent: '#1b34e0', back: '#ffffff' }
const FEET = ['#1b34e0', '#0a746f', '#6a2fa3', '#177a35', '#b54a00', '#143c97'] // white text is readable on all of them

// The first pillar is the large scene on the left. The other six are cards that open to show more.
export default function Pillars() {
  const scene = useScene()
  const [open, setOpen] = useState(null)
  const [[, firstText, firstCampaign], ...rest] = PILLARS

  return (
    <section className={`pillars ${scene.className}`} id="pillars" aria-labelledby="pillars-title" ref={scene.ref}>
      <div className="wrap pillars-head">
        <h2 id="pillars-title">Seven pillars <span>hold the movement up.</span></h2>
        <p>Each one has its own work and its own public campaign.</p>
      </div>
      <Wave to="ink" shape={2} />
      <div className="pillars-band">
        <ol className="pillars-grid">
          <li className="first-pillar">
            <div className="first-scene" aria-hidden="true">
              <Planet moving={scene.moving} night />
              <div className="first-sun" />
              <svg className="family" viewBox="0 0 1470 660">
                <defs>
                  <linearGradient id="family-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#0a1238" /><stop offset="1" stopColor="#0b1136" />
                  </linearGradient>
                </defs>
                <path d={FAMILY} fill="url(#family-fill)" fillRule="evenodd" />
              </svg>
            </div>
            <div className="first-text">
              <span className="pillar-number" aria-hidden="true">1</span>
              <h3>Human rights <span>and AI<Brush /></span></h3>
              <p>{firstText}</p>
              <p>Campaign: <strong>{firstCampaign}</strong></p>
            </div>
          </li>
          {rest.map(([name, text, campaign, short], i) => (
            <li key={name} className={`pillar ${open === i ? 'on' : ''}`} style={{ '--i': i, '--foot': FEET[i] }}>
              <div className="pillar-front">
                <span className="pillar-number" aria-hidden="true">{i + 2}</span>
                <Icon parts={ICONS[i]} colours={BLUE} />
                <h3>{name}</h3>
                <p>{short}</p>
              </div>
              <Photo photo={PHOTOS[PILLAR_PHOTOS[i + 1]]} sizes="(max-width: 1179px) 50vw, 20rem" />
              <div className="pillar-more" id={`pillar-${i}`} inert={open !== i}>
                <p className="pillar-name" aria-hidden="true">{name}</p>
                <p>{text}</p>
                <p>Campaign: <strong>{campaign}</strong></p>
              </div>
              <button
                type="button" className="pillar-foot" aria-expanded={open === i} aria-controls={`pillar-${i}`}
                aria-label={`More about ${name}`} onClick={() => setOpen(open === i ? null : i)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6" /></svg>
              </button>
            </li>
          ))}
        </ol>
        <PauseButton scene={scene} />
      </div>
      <Wave to="white" shape={0} />
      <div className="wrap">
        <p className="pillars-line"><span>AI must serve humanity</span> <i aria-hidden="true" /> <span>Humanity must thrive</span></p>
      </div>
    </section>
  )
}
