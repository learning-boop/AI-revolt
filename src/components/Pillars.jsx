import { useState } from 'react'
import { PILLARS } from '../content.js'

export default function Pillars() {
  const [open, setOpen] = useState(0)
  return (
    <section className="pillars" id="pillars" aria-labelledby="pillars-title">
      <div className="wrap split-head">
        <h2 id="pillars-title">Seven pillars hold the movement up.</h2>
        <p>Each one has its own work and its own public campaign.</p>
      </div>
      <div className="strips">
        {PILLARS.map(([name, text, campaign], i) => (
          <div key={name} className={`strip ${open === i ? 'on' : ''}`} onClick={() => setOpen(i)}>
            <h3>
              <button aria-expanded={open === i} aria-controls={`pillar-${i}`}>{name}</button>
            </h3>
            <div className="strip-body" id={`pillar-${i}`} inert={open !== i}>
              <div>
                <p className="strip-name" aria-hidden="true">{name}</p>
                <p>{text}</p>
                <p className="strip-campaign">Campaign: <strong>{campaign}</strong></p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
