import { TENSIONS } from '../content.js'

export default function Tension() {
  return (
    <section className="tension" aria-labelledby="tension-title">
      <div className="wrap">
        <div className="split-head">
          <h2 id="tension-title">Every promise has a price.</h2>
          <p>We want the promise. We work so that people never have to pay the price.</p>
        </div>
        <ul className="pairs">
          {TENSIONS.map(([gain, cost]) => (
            <li key={gain}>
              <p className="gain"><span className="tag">Promise</span> {gain}</p>
              <p className="cost"><span className="tag">Price</span> <span className="cost-text">{cost}</span></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
