import { useState } from 'react'
import { PILLARS } from '../content.js'
import { PHOTOS, PILLAR_PHOTOS } from '../photos.js'
import Photo from './Photo.jsx'

export default function Pillars() {
  const [open, setOpen] = useState(0)
  return (
    <section className="pillars" id="pillars" aria-labelledby="pillars-title">
      <div className="wrap">
        <div className="split-head">
          <h2 id="pillars-title">Seven pillars hold the movement up.</h2>
          <p>Each one has its own work and its own public campaign.</p>
        </div>
        <div className="pillar-grid">
          <div className="pillar-picture">
            {PILLAR_PHOTOS.map((name, i) => (
              <Photo key={name} photo={PHOTOS[name]} hidden={open !== i} className={open === i ? 'on' : ''} sizes="(max-width: 899px) 100vw, 50vw" />
            ))}
          </div>
          <ol className="pillar-list">
            {PILLARS.map(([name, text, campaign], i) => (
              <li key={name} className={open === i ? 'on' : ''}>
                <h3>
                  <button type="button" aria-expanded={open === i} aria-controls={`pillar-${i}`} onClick={() => setOpen(i)}>{name}</button>
                </h3>
                <div className="pillar-body" id={`pillar-${i}`} inert={open !== i}>
                  <div>
                    <p>{text}</p>
                    <p className="pillar-campaign">Campaign: <strong>{campaign}</strong></p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
