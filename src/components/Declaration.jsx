import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { reducedMotion } from '../motion.js'
import { DECLARATION } from '../content.js'
import useScene from '../lib/useScene.js'
import Brush from './Brush.jsx'
import PauseButton from './PauseButton.jsx'

// The five sentences: two we welcome, one question, one "not", one answer.
const [PROGRESS, INNOVATION, QUESTION, NOT, ANSWER] = DECLARATION.match(/[^.?]+[.?]/g).map((s) => s.trim())

// `strong` words get a brush stroke under them.
function Words({ text, strong }) {
  const words = (t) => t.split(' ').filter(Boolean).map((w, i) => <span className="word" key={i}>{w} </span>)
  if (!strong) return words(text)
  const [before, after] = text.split(strong)
  return <>{words(before)}<em>{words(strong)}<Brush /></em> {words(after)}</>
}

// A folded paper dove carrying a small olive branch.
function Dove({ branch }) {
  return (
    <svg viewBox="0 0 400 290" aria-hidden="true">
      <g className="wing far">
        <path d="M128 160L104 14L196 122Z" fill="#8c9cf5" />
        <path d="M104 14L196 122L212 150L222 84Z" fill="#7286f2" />
      </g>
      {branch && (
        <g>
          <path d="M24 150C22 172 28 190 42 206" fill="none" stroke="#22795a" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M24 164C8 160 2 168 0 178C12 180 22 176 24 164ZM27 178C42 170 52 174 58 184C46 190 34 190 27 178ZM32 192C18 190 12 198 12 208C24 208 32 204 32 192ZM42 206C40 216 44 226 52 230C56 220 52 210 42 206Z" fill="#2f9a73" />
        </g>
      )}
      <path d="M16 150L66 120L96 168Z" fill="#1b34e0" />
      <path d="M66 120L166 160L96 168Z" fill="#4a62f5" />
      <path d="M96 168L166 160L168 240Z" fill="#1b34e0" />
      <path d="M166 160L268 212L168 240Z" fill="#1427b0" />
      <path d="M262 209L388 196L300 226Z" fill="#6f84f7" />
      <path d="M300 226L388 196L396 262L250 217Z" fill="#2c45e6" />
      <circle cx="62" cy="139" r="4" fill="#fff" />
      <g className="wing near">
        <path d="M130 162L296 6L222 184Z" fill="#5b72ff" />
        <path d="M296 6L222 184L266 210L318 92Z" fill="#3a53f0" />
        <path d="M296 6L318 92L352 74Z" fill="#8c9cf5" />
      </g>
    </svg>
  )
}

export default function Declaration() {
  const root = useRef(null)
  const scene = useScene()
  useGSAP(() => {
    if (reducedMotion) return
    gsap.fromTo('.word', { opacity: 0.2 }, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom 75%', scrub: true },
    })
  }, { scope: root })

  return (
    <section className={`declaration ${scene.className}`} ref={scene.ref} aria-label="Founding declaration">
      <div className="wrap dec-grid">
        <div className="doves" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => <div className="dove" key={i} style={{ '--d': i }}><div className="glide"><Dove branch={i === 0} /></div></div>)}
        </div>
        <div className="dec-text" ref={root}>
          <p className="dec-welcome"><Words text={PROGRESS} /><br /><Words text={INNOVATION} /></p>
          <p className="dec-question"><Words text={QUESTION} strong="future of humanity?" /></p>
          <p className="dec-not"><Words text={NOT} /></p>
          <p className="dec-answer"><Words text={ANSWER} strong="peaceful revolution" /></p>
        </div>
        <PauseButton scene={scene} />
      </div>
    </section>
  )
}
