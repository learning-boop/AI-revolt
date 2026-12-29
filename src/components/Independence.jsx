import { useState } from 'react'
import { RULES, SEATS } from '../content.js'

const GROUPS = SEATS.flatMap(([name, count, colour], g) => Array.from({ length: count }, () => ({ name, colour, g })))
// The chairperson sits in the centre of the arc.
const ORDER = [...GROUPS.slice(1, 6), GROUPS[0], ...GROUPS.slice(6)]

export default function Independence() {
  const [active, setActive] = useState(null)
  return (
    <section className="independence" aria-labelledby="ind-title">
      <div className="wrap ind-grid">
        <div>
          <h2 id="ind-title">No one can buy this movement.</h2>
          <p>AI REVOLT is powered by CHANGE NGO, which helps it start. Decisions are planned to rest with an independent Global Governing Council, bound by four rules.</p>
          <ul className="rules">
            {RULES.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </div>
        <figure>
          <svg viewBox="0 0 520 290" aria-hidden="true">
            {ORDER.map((s, i) => {
              const a = Math.PI - (i / (ORDER.length - 1)) * Math.PI
              const x = 260 + Math.cos(a) * 215
              const y = 250 - Math.sin(a) * 205
              const dim = active !== null && active !== s.g
              return (
                <g key={i} className="seat" style={{ opacity: dim ? 0.18 : 1 }} fill={s.colour} onMouseEnter={() => setActive(s.g)} onMouseLeave={() => setActive(null)}>
                  <circle cx={x} cy={y - 15} r="11" />
                  <path d={`M${x - 22} ${y + 22}v-6q0-14 14-14h16q14 0 14 14v6Z`} />
                </g>
              )
            })}
            <text x="260" y="232" textAnchor="middle" className="seat-total">11</text>
            <text x="260" y="264" textAnchor="middle" className="seat-label">proposed seats</text>
          </svg>
          <figcaption>
            <ul>
              {SEATS.map(([name, count], g) => (
                <li key={name} className={active === g ? 'on' : ''} onMouseEnter={() => setActive(g)} onMouseLeave={() => setActive(null)}>
                  <span>{name}</span><span>{count}</span>
                </li>
              ))}
            </ul>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
