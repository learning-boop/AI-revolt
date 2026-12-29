import { useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { reducedMotion } from '../motion.js'
import { PHOTOS } from '../photos.js'
import Photo from './Photo.jsx'

const clamp = (v) => Math.max(0, Math.min(1, v))

// A face covered in projected characters fades into raised hands as the visitor scrolls.
export default function Story() {
  const root = useRef(null)

  useGSAP(() => {
    const texts = root.current.querySelectorAll('.scene')
    // With reduced motion nothing is pinned: both photos and both texts are shown.
    if (reducedMotion) return
    const hands = root.current.querySelector('.stage-picture img:last-child')
    const apply = ({ progress }) => {
      const t = clamp((progress - 0.25) / 0.45)
      hands.style.opacity = t
      texts.forEach((el, i) => {
        const seen = clamp(1 - Math.abs(t - i) * 2)
        el.style.opacity = seen
        el.style.visibility = seen < 0.01 ? 'hidden' : 'visible'
        el.style.transform = `translateY(${(i - t) * 60}px)`
      })
    }
    ScrollTrigger.create({ trigger: root.current, start: 'top top', end: 'bottom bottom', onUpdate: apply, onRefresh: apply })
  }, { scope: root })

  return (
    <section className="story" ref={root} aria-label="Why this movement exists">
      <div className="stage">
        <div className="stage-picture">
          <Photo photo={{ ...PHOTOS.scan, focus: '50% 22%' }} sizes="(max-width: 899px) 100vw, 68vw" />
          <Photo photo={{ ...PHOTOS.hands, focus: '72% 30%' }} sizes="(max-width: 899px) 100vw, 68vw" />
        </div>
        <div className="wrap stage-text">
          <div className="scene">
            <h2>Machines now help decide.</h2>
            <p>AI is changing how we work, learn, communicate, create and live. Much of it happens where nobody can see.</p>
          </div>
          <div className="scene">
            <h2>People must have the last word.</h2>
            <p>Citizens, students, scientists, workers and governments, shaping the rules together.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
