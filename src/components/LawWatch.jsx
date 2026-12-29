import { useEffect, useRef, useState } from 'react'
import ICONS from '../charter-icons.js'
import { CONSULTATION, JURISDICTIONS, LAWS_CHECKED, LAW_AGENDA } from '../content.js'
import useScene from '../lib/useScene.js'
import Brush from './Brush.jsx'
import LawGlobe from './LawGlobe.jsx'

// Each kind of rule has its own colour, sign and words, so no one has to rely on the colour.
const FORCE = [
  ['full', 'Binding', 'M5 12.5l4.5 4.5L19 7'],
  ['partial', 'Partly binding, or not yet', 'M12 6.5V12l3.5 2.5M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18'],
  ['soft', 'Guidance only', 'M12 6.5C9.5 5 7 4.5 3.5 4.5V18c3.5 0 6 .5 8.5 2c2.5-1.5 5-2 8.5-2V4.5C17 4.5 14.5 5 12 6.5ZM12 6.5V20'],
]
const Sign = ({ force }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={FORCE.find((f) => f[0] === force)[2]} /></svg>

// The icons are shared with the Charter. These asks have other names there, or an icon of their own.
const ASK_ICONS = {
  Deepfakes: ICONS.Identity,
  Employment: ICONS['Fair employment'],
  Discrimination: ICONS.Equality,
  'Safety standards': ICONS.Safety,
  Healthcare: 'M12 20C5 15 3 11.5 3 8.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 9 1.5C21 11.5 19 15 12 20ZM12 9.5v5M9.5 12h5',
  'Election integrity': ICONS['Democratic participation'],
  Consumers: 'M3 4h2.5l2.5 11h10l2-8H6.5M9.5 18.5v.1M16.5 18.5v.1',
  'Creative rights': ICONS['Intellectual property'],
}

export default function LawWatch() {
  const scene = useScene()
  const [tab, setTab] = useState(0)
  const tabs = useRef([])
  const place = JURISDICTIONS[tab]
  const [daysLeft, setDaysLeft] = useState(0) // worked out in the browser: the page itself is pre-rendered
  useEffect(() => setDaysLeft(Math.ceil((new Date(CONSULTATION.closes) - Date.now()) / 86400000)), [])

  const onKey = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (tab + step + JURISDICTIONS.length) % JURISDICTIONS.length
    setTab(next)
    tabs.current[next].focus()
  }

  return (
    <section className={`laws wrap ${scene.className}`} id="laws" aria-labelledby="laws-title" ref={scene.ref}>
      <div className="split-head">
        <h2 id="laws-title">AI Law <span>Watch<Brush /></span></h2>
        <p>Who is protected, by what, and whether it is binding. Pick a place to see where its rules stand.</p>
      </div>

      {daysLeft > 0 && (
        <a className="consult" href={CONSULTATION.url} target="_blank" rel="noreferrer">
          <span className="consult-days"><b>{daysLeft}</b> {daysLeft === 1 ? 'day' : 'days'} left</span>
          <span>India is asking the public how AI should be regulated. Comments close on 31 January 2027.</span>
          <span className="btn btn-white">Read the paper</span>
        </a>
      )}

      <div className="places" role="tablist" aria-label="Jurisdictions" onKeyDown={onKey}>
        {JURISDICTIONS.map((j, i) => (
          <button
            key={j.name} role="tab" id={`tab-${i}`} aria-selected={tab === i} aria-controls="law-panel"
            tabIndex={tab === i ? 0 : -1} ref={(el) => { tabs.current[i] = el }} onClick={() => setTab(i)}
          >
            {j.name}
          </button>
        ))}
      </div>

      <div className="law-grid">
        <LawGlobe at={place.at} name={place.name} go={scene.className.includes('seen')} />
        <div className="law-panel" id="law-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} key={tab}>
          <p className="law-summary">{place.summary}</p>
          <dl>
            {place.rows.map(([law, covers, status, force = 'full'], i) => (
              <div key={law} style={{ '--i': i }}>
                <dt>{law}</dt>
                <dd>{covers}</dd>
                <dd className={`status ${force}`}><Sign force={force} />{status}</dd>
              </div>
            ))}
          </dl>
          <p className="key" aria-hidden="true">
            {FORCE.map(([force, words]) => <span key={force}><i className={`status ${force}`}><Sign force={force} /></i>{words}</span>)}
          </p>
          <p className="small">
            Last checked {LAWS_CHECKED}. General information, not legal advice.
            {place.source && <> Source: <a href={place.source[1]} target="_blank" rel="noreferrer">{place.source[0]}</a>.</>}
          </p>
        </div>
      </div>

      <div className="agenda">
        <div>
          <h3>What we are asking lawmakers for</h3>
          <p>Twelve priorities. Some need a new law. Many need only a change to one that exists.</p>
        </div>
        <ul>
          {LAW_AGENDA.map(([name, goal]) => (
            <li key={name}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ASK_ICONS[name] ?? ICONS[name]} /></svg>
              <strong>{name}</strong> {goal}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
