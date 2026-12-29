import { useEffect, useRef, useState } from 'react'
import { CONSULTATION, JURISDICTIONS, LAWS_CHECKED, LAW_AGENDA } from '../content.js'

export default function LawWatch() {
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
    <section className="laws wrap" id="laws" aria-labelledby="laws-title">
      <div className="split-head">
        <h2 id="laws-title">AI Law Watch</h2>
        <p>Who is protected, by what, and whether it is binding. Pick a place to see where its rules stand.</p>
      </div>

      {daysLeft > 0 && (
        <a className="consult" href={CONSULTATION.url} target="_blank" rel="noreferrer">
          <span className="consult-days"><b>{daysLeft}</b> {daysLeft === 1 ? 'day' : 'days'} left</span>
          <span>India is asking the public how AI should be regulated. Comments close on 31 January 2027.</span>
          <span className="link">Read the paper</span>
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

      <div className="law-panel" id="law-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} key={tab}>
        <p className="law-summary">{place.summary}</p>
        <div>
          <dl>
            {place.rows.map(([law, covers, status, force = 'full'], i) => (
              <div key={law} style={{ '--i': i }}>
                <dt>{law}</dt>
                <dd>{covers}</dd>
                <dd className="status"><i className={`force ${force}`} aria-hidden="true" />{status}</dd>
              </div>
            ))}
          </dl>
          <p className="key" aria-hidden="true">
            <span><i className="force full" />Binding</span>
            <span><i className="force partial" />Partly binding, or not yet</span>
            <span><i className="force soft" />Guidance only</span>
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
            <li key={name}><strong>{name}</strong> {goal}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
