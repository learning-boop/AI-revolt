import { useEffect, useRef, useState } from 'react'
import { FAR, FIRST, FRONT, MID, SECOND } from '../crowd.js'
import { CAMPAIGNS, EMAIL, MEMBERSHIPS, PROTECTIONS } from '../content.js'
import { copyText, whatsappLink } from '../lib/share.js'
import { fetchCount, LIMITS, sendSignature, SIGN_ENDPOINT, validateSignature } from '../lib/signature.js'
import useScene from '../lib/useScene.js'
import Brush from './Brush.jsx'
import CountryField from './CountryField.jsx'
import PledgeCard from './PledgeCard.jsx'

const ORDER = ['name', 'email', 'country', 'consent']
const SHOW_COUNT_FROM = 50
const TYPE_ICONS = {
  'Global citizen': 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c3 3 3.5 6 3.5 9s-.5 6-3.5 9c-3-3-3.5-6-3.5-9s.5-6 3.5-9',
  Student: 'M2 9l10-5 10 5-10 5ZM6 11.5V17c3 2.5 9 2.5 12 0v-5.5M22 9v6',
  Professional: 'M3 8h18v12H3ZM9 8V5h6v3M3 13h18M12 12v2.5',
  Institution: 'M3 9l9-6 9 6ZM5.5 9v9M10 9v9M14 9v9M18.5 9v9M3 20.5h18',
  'Partner organisation': 'M8 5a3 3 0 1 0 0 6a3 3 0 1 0 0-6M16 5a3 3 0 1 0 0 6a3 3 0 1 0 0-6M2.5 19c0-4 2-5.5 5.5-5.5 1.5 0 3 .4 4 1.3 1-.9 2.5-1.3 4-1.3 3.5 0 5.5 1.5 5.5 5.5',
}

function mailto({ name, email, country, type, protections, campaign, updates }) {
  const slogan = CAMPAIGNS.find(([id]) => id === campaign)?.[1]
  const body = [
    `Name: ${name}`, `Email: ${email}`, `Country: ${country}`, `Joining as: ${type}`,
    ...(protections.length ? [`Protections that matter most to me: ${protections.join(', ')}`] : []),
    ...(slogan ? [`Campaign: ${slogan}`] : []),
    `Email updates: ${updates ? 'yes' : 'no'}`,
    '', 'I support the AI REVOLT Humanity Charter. I agree to AI REVOLT storing my details to record my support.',
  ].join('\r\n')
  return `mailto:${EMAIL}?subject=${encodeURIComponent('Sign the Humanity Charter')}&body=${encodeURIComponent(body)}`
}

export default function Join({ chosen, toggle, campaign, setCampaign }) {
  const scene = useScene()
  const [type, setType] = useState(MEMBERSHIPS[0])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [country, setCountry] = useState('')
  const [consent, setConsent] = useState(false)
  const [updates, setUpdates] = useState(false)
  const [trap, setTrap] = useState('') // hidden field; only bots fill it in
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle') // idle | sending | mailed | signed | duplicate
  const [failure, setFailure] = useState('')
  const [count, setCount] = useState(null)
  const [copied, setCopied] = useState('')
  const card = useRef(null)
  const thanks = useRef(null)
  const fields = useRef({})
  const started = useRef(0)
  const done = state === 'signed' || state === 'duplicate'

  useEffect(() => { fetchCount().then(setCount) }, [])
  useEffect(() => { if (done) thanks.current.focus() }, [done])

  const submit = async (e) => {
    e.preventDefault()
    if (state === 'sending') return
    const data = { name: name.trim(), email: email.trim(), country: country.trim(), type, protections: chosen, campaign: campaign || null, consent, updates }
    const found = validateSignature(data)
    setErrors(found)
    setFailure('')
    const first = ORDER.find((k) => found[k])
    if (first) return fields.current[first].focus()

    if (!SIGN_ENDPOINT) {
      window.location.href = mailto(data)
      return setState('mailed')
    }
    setState('sending')
    try {
      setState(await sendSignature({ ...data, website: trap, elapsed: Date.now() - started.current }))
    } catch (err) {
      setFailure(err.message)
      setState('idle')
    }
  }

  // Clear a field's error as soon as the person edits it.
  const edit = (key, set) => (v) => {
    set(v)
    if (errors[key]) setErrors((all) => ({ ...all, [key]: undefined }))
  }
  const box = (key, label, value, set, props) => (
    <div className="field-box">
      <label htmlFor={`f-${key}`}>{label}</label>
      <input
        id={`f-${key}`} ref={(el) => { fields.current[key] = el }} value={value} required maxLength={LIMITS[key]}
        onChange={(e) => edit(key, set)(e.target.value)} aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `e-${key}` : undefined} {...props}
      />
      {errors[key] && <p className="error" id={`e-${key}`}>{errors[key]}</p>}
    </div>
  )
  const site = () => `${window.location.origin}/`

  return (
    <section className={`join ${done ? 'is-done' : ''} ${scene.className}`} id="join" aria-labelledby="join-title" ref={scene.ref}>
      <div className="wrap join-grid">
        {done ? (
          <div className="thanks">
            <h2 id="join-title" ref={thanks} tabIndex={-1}>Thank you, {name.trim()}.</h2>
            <p>
              {state === 'signed'
                ? 'Your name is on the Humanity Charter. Now carry it further: share your card and ask one more person to sign.'
                : 'This email address has already signed the Humanity Charter, so nothing new was recorded. You can still share your card.'}
            </p>
            <div className="thanks-actions">
              <button className="btn btn-white" type="button" onClick={() => card.current.download()}>Download my card</button>
              <a className="btn btn-outline" href={whatsappLink('I signed the Humanity Charter. AI must serve humanity. Add your name: https://ai-revolt.vercel.app/')} target="_blank" rel="noreferrer">Share on WhatsApp</a>
              <button className="btn btn-outline" type="button" onClick={async () => setCopied((await copyText(site())) ? 'Link copied.' : `Copy this link: ${site()}`)}>Copy link</button>
            </div>
            <p className="small" role="status">{copied}</p>
          </div>
        ) : (
          <div>
            <h2 id="join-title">Stand for <span>humanity.<Brush /></span></h2>
            <p>{count >= SHOW_COUNT_FROM ? `${count.toLocaleString('en-IN')} people have signed. Add your name.` : 'Be one of our first thousand signatories.'}</p>
            <form onSubmit={submit} onFocus={() => { started.current ||= Date.now() }} noValidate>
              <fieldset>
                <legend>I am joining as</legend>
                <div className="types">
                  {MEMBERSHIPS.map((m) => (
                    <label key={m}>
                      <input type="radio" name="type" value={m} checked={type === m} onChange={() => setType(m)} />
                      <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d={TYPE_ICONS[m]} /></svg>{m}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="fields">
                {box('name', 'Full name', name, setName, { autoComplete: 'name' })}
                {box('email', 'Email', email, setEmail, { type: 'email', autoComplete: 'email', inputMode: 'email' })}
                <CountryField value={country} onChange={edit('country', setCountry)} error={errors.country} ref={(el) => { fields.current.country = el }} />
                <div className="field-box">
                  <label htmlFor="f-campaign">Campaign (optional)</label>
                  <select id="f-campaign" value={campaign} onChange={(e) => setCampaign(e.target.value)}>
                    <option value="">No campaign chosen</option>
                    {CAMPAIGNS.map(([id, slogan]) => <option key={id} value={id}>{slogan}</option>)}
                  </select>
                </div>
              </div>

              <details className="picked">
                <summary>Protections I care about most <span>{chosen.length} of {PROTECTIONS.length} chosen</span></summary>
                <ul>
                  {PROTECTIONS.map(([p]) => (
                    <li key={p}><label className="check"><input type="checkbox" checked={chosen.includes(p)} onChange={() => toggle(p)} /><span>{p}</span></label></li>
                  ))}
                </ul>
              </details>

              <div className="trap" aria-hidden="true">
                <label>Leave this empty<input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} /></label>
              </div>

              <div className="checks">
                <label className="check">
                  <input
                    type="checkbox" checked={consent} required ref={(el) => { fields.current.consent = el }}
                    onChange={(e) => edit('consent', setConsent)(e.target.checked)}
                    aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'e-consent' : undefined}
                  />
                  <span>I agree to AI REVOLT storing my details to record my support.</span>
                </label>
                {errors.consent && <p className="error" id="e-consent">{errors.consent}</p>}
                <label className="check">
                  <input type="checkbox" checked={updates} onChange={(e) => setUpdates(e.target.checked)} />
                  <span>Send me email updates (optional).</span>
                </label>
                <p className="small">Read <a href="/privacy/">how we handle your details</a>.</p>
              </div>

              <button className="btn btn-blue" type="submit" aria-disabled={state === 'sending'}>{state === 'sending' ? 'Signing…' : 'Sign the Charter'}</button>
              {failure && <p className="error" role="alert">{failure}</p>}
              {!SIGN_ENDPOINT && (
                <p className="small" role="status">
                  {state === 'mailed'
                    ? <>Your email app should now be open. Press send there to finish. If nothing opened, write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>
                    : 'Online signing is being set up. For now this button opens your email app with your details written, and you press send.'}
                </p>
              )}
            </form>
          </div>
        )}
        <div className="card-side">
          <p>Your card, made with your name.</p>
          <div className="pledge-sign">
            <PledgeCard ref={card} name={name} country={country} type={type} sealed={consent || done} />
          </div>
        </div>
      </div>
      <svg className="join-crowd" viewBox="0 0 2224 460" aria-hidden="true">
        {[[FAR, '#3049ea'], [MID, '#2238c4'], [FRONT, '#182891'], [SECOND, '#101b5e'], [FIRST, '#0b1136']].map(([d, fill], i) => (
          <path key={fill} d={d} fill={fill} style={{ '--d': i }} />
        ))}
      </svg>
    </section>
  )
}
