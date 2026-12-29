import { EMAIL, NAV } from '../content.js'
import useScene from '../lib/useScene.js'
import { LETTERS, POWER } from '../logo.js'
import { PHOTOS } from '../photos.js'
import Brand from './Brand.jsx'

export default function Footer() {
  const sign = useScene()
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <p className="footer-line"><span>AI must serve humanity.</span> <span>Humanity must shape AI.</span></p>
          <div className="footer-actions">
            <a className="btn btn-white" href="/#join">Join the movement</a>
            <a className="btn btn-outline" href="/#charter">Read the Charter</a>
          </div>
        </div>

        <div className="footer-row">
          <Brand white />
          <nav aria-label="Footer">
            {NAV.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
            <a href="/privacy/">Privacy</a>
          </nav>
          <a className="footer-mail" href={`mailto:${EMAIL}`}><span>Write to us</span>{EMAIL}</a>
        </div>
      </div>

      {/* The name in lights: it switches on when you reach the end of the page. */}
      <div className={`wrap lights ${sign.className}`} ref={sign.ref} aria-hidden="true">
        <svg viewBox="0 -14 910 128">
          <path className="lights-off" d={LETTERS} fillRule="evenodd" />
          <path className="lights-on" d={LETTERS} fillRule="evenodd" />
          <path className="lights-power" d={POWER} />
        </svg>
      </div>

      <div className="wrap footer-end">
        <p className="small">
          AI REVOLT is an independent civic movement powered by CHANGE NGO. It is an advocacy and research organisation, not a regulator, court or law-enforcement body, and nothing here is legal advice. © <span suppressHydrationWarning>{new Date().getFullYear()}</span> AI REVOLT.
        </p>
        <details className="credits small">
          <summary>Photo credits</summary>
          <p>The people in these photos are not members or supporters of AI REVOLT. All photos are from Unsplash.</p>
          <ul>
            {Object.values(PHOTOS).map((p) => <li key={p.file}><a href={p.page} target="_blank" rel="noreferrer">{p.alt}</a>, by {p.by}</li>)}
            <li>The dotted hands are drawn from photos by <a href="https://unsplash.com/photos/n95VMLxqM2I" target="_blank" rel="noreferrer">Cytonn Photography</a>, <a href="https://unsplash.com/photos/iLDmNZJ_cxQ" target="_blank" rel="noreferrer">Mishaal Zahed</a> and <a href="https://unsplash.com/photos/tPd_dtvKvrw" target="_blank" rel="noreferrer">Mathias Reding</a></li>
          </ul>
        </details>
      </div>
    </footer>
  )
}
