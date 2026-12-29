import { EMAIL, NAV } from '../content.js'
import Logo from './Logo.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer-line">AI must serve humanity. Humanity must shape AI.</p>
        <div className="footer-row">
          <Logo />
          <nav aria-label="Footer">
            {NAV.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
            <a href={`mailto:${EMAIL}`}>Contact</a>
          </nav>
        </div>
        <p className="small">
          AI REVOLT is an independent civic movement powered by CHANGE NGO. It is an advocacy and research organisation, not a regulator, court or law-enforcement body, and nothing here is legal advice. © {new Date().getFullYear()} AI REVOLT.
        </p>
      </div>
    </footer>
  )
}
