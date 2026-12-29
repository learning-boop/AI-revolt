import { EMAIL, NAV } from '../content.js'
import { PHOTOS } from '../photos.js'
import Brand from './Brand.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer-line">AI must serve humanity. Humanity must shape AI.</p>
        <div className="footer-row">
          <Brand white />
          <nav aria-label="Footer">
            {NAV.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
            <a href="/privacy/">Privacy</a>
            <a href={`mailto:${EMAIL}`}>Contact</a>
          </nav>
        </div>
        <details className="credits small">
          <summary>Photo credits</summary>
          <p>The people in these photos are not members or supporters of AI REVOLT. All photos are from Unsplash.</p>
          <ul>
            {Object.values(PHOTOS).map((p) => <li key={p.file}><a href={p.page} target="_blank" rel="noreferrer">{p.alt}</a>, by {p.by}</li>)}
            <li>The dotted hands are drawn from photos by <a href="https://unsplash.com/photos/n95VMLxqM2I" target="_blank" rel="noreferrer">Cytonn Photography</a>, <a href="https://unsplash.com/photos/iLDmNZJ_cxQ" target="_blank" rel="noreferrer">Mishaal Zahed</a> and <a href="https://unsplash.com/photos/tPd_dtvKvrw" target="_blank" rel="noreferrer">Mathias Reding</a></li>
          </ul>
        </details>
        <p className="small">
          AI REVOLT is an independent civic movement powered by CHANGE NGO. It is an advocacy and research organisation, not a regulator, court or law-enforcement body, and nothing here is legal advice. © <span suppressHydrationWarning>{new Date().getFullYear()}</span> AI REVOLT.
        </p>
      </div>
    </footer>
  )
}
