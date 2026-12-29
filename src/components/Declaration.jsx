import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { reducedMotion } from '../motion.js'
import { DECLARATION } from '../content.js'

export default function Declaration() {
  const root = useRef(null)
  useGSAP(() => {
    if (reducedMotion) return
    gsap.fromTo('.word', { opacity: 0.2 }, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top 55%', end: 'bottom 85%', scrub: true },
    })
  }, { scope: root })

  return (
    <section className="declaration" ref={root} aria-label="Founding declaration">
      <div className="wrap">
        <p>
          {DECLARATION.split(' ').map((w, i) => <span className="word" key={i}>{w} </span>)}
        </p>
      </div>
    </section>
  )
}
