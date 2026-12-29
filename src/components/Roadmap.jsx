import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ROADMAP } from '../content.js'
import useScene from '../lib/useScene.js'
import { PERSON_ALONE } from '../logo.js'
import { reducedMotion } from '../motion.js'
import Brush from './Brush.jsx'

const ICONS = [
  'M6 3h9l4 4v14H6ZM9 11h7M9 14.5h7M9 18h3',
  'M4 10v4h3l8 4.5v-13L7 10ZM18 9c1.5 1.5 1.5 4.5 0 6M7.5 14.5l1.5 5h2.5l-1.2-4',
  'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c3 3 3.5 6 3.5 9s-.5 6-3.5 9c-3-3-3.5-6-3.5-9s.5-6 3.5-9',
  'M3 9l9-6 9 6ZM5.5 9v9M10 9v9M14 9v9M18.5 9v9M3 20.5h18',
  'M5 21V4M5 4.5c5-3 8 3 14 0v9c-6 3-9-3-14 0',
]

// On the flat map, one unit is one degree. Vijayawada, then places without names: no chapter exists yet.
const HOME = [250.6, 59.5]
const PLACES = [
  [170, 24.5], [183, 23.5], [172, 27], [207, 78], [201, 46], [173, 70], [198, 102], [225, 51], [274, 74.6], [309.7, 40.3], [297, 38],
  [277, 82], [321, 111], [93, 37], [71, 57], [122, 92], [111.6, 110.6], [152.6, 61], [234, 28], [48, 38],
]
const ARCS = PLACES.map(([x, y]) => {
  const lift = Math.hypot(x - HOME[0], y - HOME[1]) * 0.22
  return `M${HOME}Q${(x + HOME[0]) / 2} ${(Math.min(y, HOME[1]) + (y + HOME[1]) / 2) / 2 - lift} ${x} ${y}`
})

// Every stage draws its own piece of road, so it fits whatever height the words need.
// It swings to one side, where the stage's sign stands, and back. The last piece ends at its sign.
const side = (i) => (i % 2 ? 62 : 38)
const last = ROADMAP.length - 1
const piece = (i) => `M50 -1C50 25 ${side(i)} 25 ${side(i)} 50${i < last ? `C${side(i)} 75 50 75 50 101` : ''}`
const place = (i, y) => {
  // Finds how far along the curve a given height is, then the matching distance from the left.
  const [from, to, v] = y < 0.5 ? [50, side(i), y * 2] : [side(i), 50, y * 2 - 1]
  let [a, b] = [0, 1]
  for (let k = 0; k < 14; k++) {
    const t = (a + b) / 2
    if (1.5 * t * (1 - t) + t ** 3 < v) a = t
    else b = t
  }
  return from + (to - from) * (3 * a * a - 2 * a ** 3)
}

const Road = ({ d, className = '' }) => (
  <svg className={`road-piece ${className}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <path d={d} /><path d={d} className="line" />
  </svg>
)

export default function Roadmap() {
  const scene = useScene()
  const list = useRef(null)
  const marker = useRef(null)
  const [live, setLive] = useState(false) // without scripts or motion, the whole road simply shows
  const [reached, setReached] = useState(ROADMAP.length)
  useEffect(() => setLive(!reducedMotion), [])

  // The marker follows the reader down the road.
  useGSAP(() => {
    if (!live) return
    const go = ({ progress }) => {
      const stages = [...list.current.children]
      const end = stages[last].offsetTop + stages[last].offsetHeight / 2
      const y = progress * end
      let now = 0
      stages.forEach((li, i) => {
        const part = Math.max(0, Math.min(1, (y - li.offsetTop) / li.offsetHeight))
        li.style.setProperty('--go', `${part * 100}%`)
        if (part >= 0.44) now = i + 1
        if (y >= li.offsetTop && part < 1) {
          const width = li.querySelector('.road-piece').getBoundingClientRect().width
          marker.current.style.transform = `translate(${(width * place(i, part)) / 100}px, ${y}px)`
        }
      })
      setReached(now)
    }
    ScrollTrigger.create({ trigger: list.current, start: 'top 62%', end: 'bottom 72%', onUpdate: go, onRefresh: go })
  }, { dependencies: [live] })

  return (
    <section className={`roadmap ${scene.className}`} id="roadmap" ref={scene.ref} aria-labelledby="road-title">
      <div className="wrap">
        <div className="road-head">
          <h2 id="road-title">From Vijayawada to <span>50 countries<Brush /></span> in 24 months.</h2>
          <p>These are our targets, not promises. They depend on funding, credible partners and people like you.</p>
        </div>
        <div className="road-map">
          <svg viewBox="0 -8 350 140" role="img" aria-label="Flat world map with lines spreading from Vijayawada to places around the world">
            <image href="/scenes/world.svg" y="-8" width="350" height="140" />
            {ARCS.map((d, i) => <path key={d} d={d} pathLength="1" style={{ '--i': i }} />)}
            {PLACES.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.1" style={{ '--i': i }} />)}
          </svg>
          <Road d="M71.6 48.2C71.6 77 50 72 50 101" className="from-map wide" />
          <Road d="M100 48.2C100 82 0 62 0 101" className="from-map narrow" />
          <span className="road-home"><b>Vijayawada</b></span>
        </div>
        <div className="road-box">
          <ol className="road" ref={list}>
            {ROADMAP.map(([when, name, text, figure, unit], i) => (
              <li key={name} className={i < reached ? 'reached' : ''} style={{ '--x': side(i) }}>
                <Road d={piece(i)} />
                <Road d={piece(i)} className="done" />
                <span className="road-stop" aria-hidden="true"><svg viewBox="0 0 24 24"><path d={ICONS[i]} /></svg></span>
                <div className="road-card">
                  <p className="when">{when}</p>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </div>
                <p className="target"><b>{figure}</b> {unit}</p>
              </li>
            ))}
          </ol>
          {live && (
            <span className="road-marker" ref={marker} aria-hidden="true"><svg viewBox="0 0 100 100"><path d={PERSON_ALONE} /></svg></span>
          )}
        </div>
        <p className="small road-note">Cities shown are illustrative. Chapters are not open yet.</p>
      </div>
    </section>
  )
}
