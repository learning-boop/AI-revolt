import { useEffect, useRef, useState } from 'react'
import { TENSIONS } from '../content.js'

export default function Tension() {
  const list = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    // The row crossing the middle of the screen is the active one.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.i))),
      { rootMargin: '-50% 0px -49% 0px' },
    )
    list.current.querySelectorAll('li').forEach((li) => io.observe(li))
    return () => io.disconnect()
  }, [])

  return (
    <section className="tension wrap" aria-labelledby="tension-title">
      <div className="split-head">
        <h2 id="tension-title">Every promise has a price.</h2>
        <p>We want the promise. We work so that people never have to pay the price.</p>
      </div>
      <ul ref={list}>
        {TENSIONS.map(([gain, cost], i) => (
          <li key={gain} data-i={i} className={active === i ? 'on' : ''}>
            <span className="gain">{gain}</span>
            <span className="cost">{cost}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
