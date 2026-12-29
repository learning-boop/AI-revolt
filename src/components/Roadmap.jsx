import { useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ROADMAP } from '../content.js'
import Globe from './Globe.jsx'

export default function Roadmap() {
  const root = useRef(null)
  const progress = useRef(0)

  // The globe's lines spread as the list of phases scrolls past.
  useGSAP(() => {
    const set = (s) => { progress.current = s.progress * 5 }
    ScrollTrigger.create({ trigger: '.road', start: 'top 80%', end: 'bottom 80%', onUpdate: set, onRefresh: set })
  }, { scope: root })

  return (
    <section className="roadmap" id="roadmap" ref={root} aria-labelledby="road-title">
      <div className="wrap split-head">
        <h2 id="road-title">From Vijayawada to 50 countries in 24 months.</h2>
        <p>These are our targets, not promises. They depend on funding, credible partners and people like you.</p>
      </div>
      <div className="wrap road-grid">
        <div className="road-globe">
          <Globe progress={progress} />
          <p className="small">Cities shown are illustrative. Chapters are not open yet.</p>
        </div>
        <ol className="road">
          {ROADMAP.map(([when, name, text, figure, unit]) => (
            <li key={name}>
              <div>
                <p className="when">{when}</p>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
              <p className="target"><b>{figure}</b> {unit}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
