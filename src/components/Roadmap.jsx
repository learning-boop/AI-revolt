import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { reducedMotion } from '../motion.js'
import { ROADMAP } from '../content.js'

export default function Roadmap() {
  const root = useRef(null)
  useGSAP(() => {
    if (reducedMotion) return
    gsap.fromTo('.road-line', { scaleY: 0 }, {
      scaleY: 1, ease: 'none',
      scrollTrigger: { trigger: '.road', start: 'top 60%', end: 'bottom 60%', scrub: true },
    })
  }, { scope: root })

  return (
    <section className="roadmap wrap" id="roadmap" ref={root} aria-labelledby="road-title">
      <div className="road-side">
        <h2 id="road-title">From Vijayawada to 50 countries in 24 months.</h2>
        <p>These are our targets, not promises. They depend on funding, credible partners and people like you.</p>
      </div>
      <div className="road">
        <span className="road-line" aria-hidden="true" />
        <ol>
        {ROADMAP.map(([when, name, text]) => (
          <li key={name}>
            <p className="when">{when}</p>
            <h3>{name}</h3>
            <p>{text}</p>
          </li>
        ))}
        </ol>
      </div>
    </section>
  )
}
