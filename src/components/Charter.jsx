import { PROTECTIONS } from '../content.js'

export default function Charter({ chosen, toggle }) {
  const n = chosen.length
  return (
    <section className="charter" id="charter" aria-labelledby="charter-title">
      <div className="wrap charter-grid">
        <div className="charter-side">
          <h2 id="charter-title">The Humanity Charter</h2>
          <p>Twenty protections we want every person to have. Choose the ones that matter most to you, then add your name.</p>
          <p className="charter-count" aria-live="polite">
            <span>{n}</span> of 20 chosen
          </p>
          <a className="btn btn-white" href="#join">{n ? 'Support these' : 'Support the Charter'}</a>
          <p className="small">These are advocacy principles. Not every one is already a legal right in every country.</p>
        </div>
        <ul className="protections">
          {PROTECTIONS.map(([name, text]) => (
            <li key={name}>
              <button aria-pressed={chosen.includes(name)} onClick={() => toggle(name)}>
                <span className="tick" aria-hidden="true">
                  <svg viewBox="0 0 20 20"><path d="M4 10.5 8.5 15 16 5.5" pathLength="1" /></svg>
                </span>
                <span>
                  <strong>{name}</strong>
                  <span className="meaning">{text}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
