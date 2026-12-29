import { useState } from 'react'
import { PROTECTIONS } from '../content.js'

const FIRST = ['Human dignity', 'Privacy', 'Human review', 'Transparency', 'Child protection', 'Accountability']
const SORTED = [...FIRST.map((name) => PROTECTIONS.find((p) => p[0] === name)), ...PROTECTIONS.filter((p) => !FIRST.includes(p[0]))]

export default function Charter({ chosen, toggle }) {
  const [all, setAll] = useState(false)
  const n = chosen.length
  return (
    <section className="charter" id="charter" aria-labelledby="charter-title">
      <div className="wrap charter-grid">
        <div className="charter-side">
          <h2 id="charter-title">The Humanity Charter</h2>
          <p className="lead">Twenty protections we want every person to have. Choose the ones that matter most to you, then add your name.</p>
          <p className="charter-count" aria-live="polite"><strong>{n}</strong> of 20 chosen</p>
          <a className="btn btn-white" href="#join">{n ? 'Support these' : 'Support the Charter'}</a>
          <p className="small">These are advocacy principles. Not every one is already a legal right in every country.</p>
        </div>
        <div>
          <ul className="protections" id="protections">
            {(all ? SORTED : SORTED.slice(0, 6)).map(([name, text]) => (
              <li key={name}>
                <button aria-pressed={chosen.includes(name)} onClick={() => toggle(name)}>
                  <span className="tick" aria-hidden="true">
                    <svg viewBox="0 0 20 20"><path d="M4 10.5 8.5 15 16 5.5" pathLength="1" /></svg>
                  </span>
                  <span>
                    <strong>{name}</strong>
                    <span className="meaning">{text}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <button className="btn btn-outline charter-more" aria-expanded={all} aria-controls="protections" onClick={() => setAll(!all)}>
            {all ? 'Show fewer' : 'See all 20 protections'}
          </button>
        </div>
      </div>
    </section>
  )
}
