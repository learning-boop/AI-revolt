import { useEffect, useRef, useState } from 'react'
import { CAMPAIGNS } from '../content.js'
import { PERSON_ALONE } from '../logo.js'
import PlacardDialog from './PlacardDialog.jsx'

// A crowd made of the person from the logo, each holding up one placard.
export default function March({ onSupport }) {
  const crowd = useRef(null)
  const [open, setOpen] = useState(null)

  // A shared link such as /#placard-my-job opens that placard.
  useEffect(() => {
    const fromHash = () => {
      const i = CAMPAIGNS.findIndex(([id]) => window.location.hash === `#placard-${id}`)
      if (i < 0) return
      crowd.current.children[i].scrollIntoView({ block: 'center', behavior: 'instant' })
      setOpen(i)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [])

  return (
    <section className="march" id="campaigns" aria-labelledby="march-title">
      <div className="wrap">
        <div className="march-head">
          <h2 id="march-title">Pick up a placard.</h2>
          <p>Choose the one you believe in. Add your name, download it or share it.</p>
        </div>
        <ul className="crowd" ref={crowd}>
          {CAMPAIGNS.map(([id, slogan, , tone], i) => (
            <li key={id} id={`placard-${id}`}>
              <button type="button" className={`placard tone-${tone}`} aria-haspopup="dialog" onClick={() => setOpen(i)}>
                <span className="board"><strong>{slogan}</strong></span>
                <svg viewBox="0 0 100 95" aria-hidden="true"><path d={PERSON_ALONE} /></svg>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {open !== null && (
        <PlacardDialog key={open} campaign={CAMPAIGNS[open]} onClose={() => setOpen(null)} onSupport={onSupport} />
      )}
    </section>
  )
}
