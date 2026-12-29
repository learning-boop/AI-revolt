import { useState } from 'react'
import ICONS from '../charter-icons.js'
import { PROTECTIONS } from '../content.js'
import useScene from '../lib/useScene.js'
import { PERSON, SHIELD } from '../logo.js'
import Brush from './Brush.jsx'

// Phones and tablets show the first few, so the most important ones come first.
const FIRST = ['Human dignity', 'Privacy', 'Human review', 'Transparency', 'Child protection', 'Accountability']
const SORTED = [...FIRST.map((name) => PROTECTIONS.find((p) => p[0] === name)), ...PROTECTIONS.filter((p) => !FIRST.includes(p[0]))]
const EDGE = Array.from({ length: 48 }, (_, i) => {
  const r = i % 2 ? 48 : 44
  const a = (i / 48) * Math.PI * 2
  return `${(50 + r * Math.cos(a)).toFixed(1)} ${(50 + r * Math.sin(a)).toFixed(1)}`
}).join(' ')

export default function Charter({ chosen, toggle }) {
  const scene = useScene()
  const [all, setAll] = useState(false)
  const n = chosen.length
  return (
    <section className={`charter ${scene.className}`} id="charter" aria-labelledby="charter-title" ref={scene.ref}>
      <div className="wrap charter-grid">
        <div>
          <div className="sheet">
            <h2 id="charter-title">The Humanity <span>Charter<Brush /></span></h2>
            <p className="sheet-lead">Twenty protections we want every person to have. Choose the ones that matter most to you, then add your name.</p>
            <div className="sheet-list">
              {n ? (
                <ul aria-label="The protections you chose">{chosen.map((name) => <li key={name}>{name}</li>)}</ul>
              ) : (
                <p className="sheet-hint">Your choices will be written here.</p>
              )}
            </div>
            <div className="sheet-sign">
              <div>
                <p className="count" aria-live="polite"><strong>{n}</strong> of 20 chosen</p>
                <a className="btn btn-blue" href="#join">{n ? 'Support these' : 'Support the Charter'}</a>
              </div>
              <svg key={n} className={`seal ${n ? 'on' : ''}`} viewBox="0 0 100 100" aria-hidden="true">
                <polygon points={EDGE} fill="#d5142a" />
                <circle cx="50" cy="50" r="37" fill="none" stroke="#fff" strokeWidth="1.8" />
                <g transform="translate(24.5 24) scale(0.51)" fill="#fff" stroke="none">
                  <path d={SHIELD} fill="none" stroke="#fff" strokeWidth="7" strokeLinejoin="round" />
                  <path d={PERSON} />
                </g>
              </svg>
            </div>
          </div>
        </div>
        <div>
          <ul className={`protections ${all ? 'all' : ''}`} id="protections">
            {SORTED.map(([name, text], i) => (
              <li key={name} style={{ '--i': i }}>
                <button type="button" aria-pressed={chosen.includes(name)} onClick={() => toggle(name)}>
                  <span className="badge" aria-hidden="true"><svg viewBox="0 0 24 24"><path d={ICONS[name]} /></svg></span>
                  <strong>{name}</strong>
                  <span className="meaning">{text}</span>
                </button>
              </li>
            ))}
            <li className="charter-note" style={{ '--i': 20 }}>These are advocacy principles. Not every one is already a legal right in every country.</li>
          </ul>
          <button type="button" className="btn btn-outline charter-more" aria-expanded={all} aria-controls="protections" onClick={() => setAll(!all)}>
            {all ? 'Show fewer' : 'See all 20 protections'}
          </button>
          {n > 0 && (
            <div className="charter-bar">
              <span>{n} of 20 chosen</span>
              <a className="btn btn-blue" href="#join">Sign</a>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
