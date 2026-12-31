import { LETTERS, PERSON, POWER, SHIELD } from '../logo.js'

export default function Logo() {
  return (
    <svg className="logo" viewBox="0 0 1132 200" role="img" aria-label="AI REVOLT">
      <g transform="translate(-10 -4) scale(2.04)" fill="currentColor">
        <path d={SHIELD} fill="none" stroke="currentColor" strokeWidth="8" strokeLinejoin="round" />
        <path d={PERSON} />
      </g>
      <g transform="translate(222 50)">
        <path d={LETTERS} fill="currentColor" fillRule="evenodd" />
        <path d={POWER} fill="currentColor" />
      </g>
    </svg>
  )
}
