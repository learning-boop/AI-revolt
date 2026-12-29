import { CHANGE_URL } from '../content.js'
import Logo from './Logo.jsx'

// The AI REVOLT logo beside the CHANGE logo. `white` is for dark backgrounds.
export default function Brand({ white, onClick }) {
  return (
    <div className="brand">
      <a href="/#top" aria-label="AI REVOLT, back to top" onClick={onClick}><Logo /></a>
      <a className="brand-change" href={CHANGE_URL} target="_blank" rel="noreferrer">
        <img src={white ? '/change-ngo-white.webp' : '/change-ngo.webp'} width="328" height="119" alt="CHANGE NGO website (opens in a new tab)" />
      </a>
      <p>Initiative of <b>CHANGE</b> NGO</p>
    </div>
  )
}
