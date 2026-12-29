import { useState } from 'react'
import { EMAIL, MEMBERSHIPS } from '../content.js'

export default function Join({ chosen, toggle }) {
  const [type, setType] = useState(MEMBERSHIPS[0])
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const body = [
      `Name: ${data.get('name')}`,
      `Country: ${data.get('country')}`,
      `Joining as: ${type}`,
      chosen.length ? `Protections that matter most to me: ${chosen.join(', ')}` : '',
      '',
      'I support the AI REVOLT Humanity Charter and would like to join the movement.',
    ].filter((l, i) => l || i === 4).join('\r\n')
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Join AI REVOLT')}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section className="join" id="join" aria-labelledby="join-title">
      <div className="wrap join-grid">
        <div>
          <h2 id="join-title">Stand for humanity.</h2>
          <p>We are looking for our first thousand signatories, from every profession and every country.</p>
        </div>
        <form onSubmit={submit}>
          <fieldset>
            <legend>I am joining as</legend>
            <div className="types">
              {MEMBERSHIPS.map((m) => (
                <label key={m}>
                  <input type="radio" name="type" value={m} checked={type === m} onChange={() => setType(m)} />
                  <span>{m}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="fields">
            <label>Name<input name="name" autoComplete="name" required /></label>
            <label>Country<input name="country" autoComplete="country-name" required /></label>
          </div>
          {chosen.length > 0 && (
            <div className="picked">
              <p>Protections you chose</p>
              <ul>
                {chosen.map((c) => (
                  <li key={c}><button type="button" onClick={() => toggle(c)} aria-label={`Remove ${c}`}>{c}<span aria-hidden="true">×</span></button></li>
                ))}
              </ul>
            </div>
          )}
          <button className="btn btn-ink" type="submit">Write my email</button>
          <p className="small" role="status">
            {sent
              ? <>Your email app should now be open. Press send there to finish. If nothing opened, write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>
              : 'This opens your email app with the message written. This website stores nothing.'}
          </p>
        </form>
      </div>
    </section>
  )
}
