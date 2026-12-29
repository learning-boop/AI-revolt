import { useMemo, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { CAMPAIGNS } from '../content.js'

const TILT = [-3, 2, -1.5, 3.5, -2.5, 1.5, -3.5, 2.5, -1, 3]

// Two rows of heads and shoulders carrying the placards.
function Crowd({ size, seed }) {
  const people = useMemo(
    () =>
      Array.from({ length: 110 }, (_, i) => {
        const r = Math.abs(Math.sin((i + 1) * seed) * 43758.5) % 1
        return { x: i * 62 + r * 22, y: 34 + r * 34, s: 25 + r * 6 }
      }),
    [seed],
  )
  return (
    <svg className={`crowd crowd-${size}`} viewBox="0 0 6800 170" aria-hidden="true">
      {people.map(({ x, y, s }) => (
        <path
          key={x}
          d={`M${x - s * 0.56} ${y}a${s * 0.56} ${s * 0.66} 0 1 1 ${s * 1.12} 0a${s * 0.56} ${s * 0.66} 0 1 1 ${-s * 1.12} 0ZM${x - s * 1.35} 180V${y + s * 1.9}q0 ${-s} ${s} ${-s}h${s * 0.7}q${s} 0 ${s} ${s}V180Z`}
        />
      ))}
    </svg>
  )
}

export default function March() {
  const root = useRef(null)
  const track = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)', () => {
      const distance = () => track.current.scrollWidth - window.innerWidth
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.current, start: 'top top', end: () => `+=${distance()}`,
          pin: true, scrub: 0.6, invalidateOnRefresh: true,
        },
      })
      tl.to(track.current, { x: () => -distance(), duration: 1 }, 0)
      tl.to('.crowd-back', { xPercent: -5, duration: 1 }, 0)
      tl.to('.crowd-front', { xPercent: -13, duration: 1 }, 0)
      // Each placard bobs as the march moves.
      gsap.utils.toArray('.placard').forEach((el, i) => {
        tl.to(el, {
          keyframes: { y: [0, -16, 6, -12, 4, -14, 0], rotation: [0, 1.6, -1.2, 1.4, -1.6, 1, 0].map((r) => r * (i % 2 ? -1 : 1) + TILT[i]) },
          duration: 1,
        }, 0)
      })
    })
  }, { scope: root })

  return (
    <section className="march" id="campaigns" ref={root} aria-labelledby="march-title">
      <h2 className="wrap" id="march-title">Pick up a placard.</h2>
      <div className="march-view" tabIndex={0} role="group" aria-label="Ten campaigns, scroll sideways">
        <ul className="march-track" ref={track}>
          {CAMPAIGNS.map(([slogan, text, tone], i) => (
            <li key={slogan} className={`placard tone-${tone}`} style={{ transform: `rotate(${TILT[i]}deg)` }}>
              <div className="board">
                <h3>{slogan}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <Crowd size="back" seed={12.9} />
      <Crowd size="front" seed={78.2} />
    </section>
  )
}
