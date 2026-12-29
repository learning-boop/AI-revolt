import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { reducedMotion } from '../motion.js'

// three.js is a separate chunk: it downloads early but never blocks the headline.
const particles = import('../particles/ParticleField.js')
particles.catch(() => {}) // handled where it is used

const ease = gsap.parseEase('power2.inOut')

export default function Story() {
  const root = useRef(null)
  const canvas = useRef(null)
  const field = useRef(null)
  const progress = useRef(0)

  useEffect(() => {
    let dead = false
    particles
      .then(({ ParticleField }) => {
        if (dead) return
        field.current = new ParticleField(canvas.current, { still: reducedMotion })
        field.current.progress = progress.current
      })
      .catch((e) => console.warn('Particle scene unavailable:', e.message))
    return () => {
      dead = true
      field.current?.dispose()
      field.current = null
    }
  }, [])

  useGSAP(() => {
    if (reducedMotion) return
    const scenes = gsap.utils.toArray('.scene')
    const apply = (raw) => {
      // Hold on each scene, then travel to the next.
      const x = Math.min(raw * 3, 2.9999)
      const i = Math.floor(x)
      const p = i + ease(gsap.utils.clamp(0, 1, (x - i - 0.3) / 0.45))
      progress.current = p
      if (field.current) field.current.progress = p
      scenes.forEach((el, n) => {
        const d = p - n
        const o = gsap.utils.clamp(0, 1, 1 - Math.abs(d) * 2.6)
        el.style.opacity = o
        el.style.transform = `translate3d(0, ${-d * 90}px, 0)`
        el.style.visibility = o < 0.01 ? 'hidden' : 'visible'
      })
    }
    ScrollTrigger.create({
      trigger: root.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (s) => apply(s.progress),
      onRefresh: (s) => apply(s.progress),
    })
  }, { scope: root })

  return (
    <section ref={root} className={`story ${reducedMotion ? 'is-still' : ''}`} aria-label="Introduction">
      <div className="stage">
        <div className="field"><canvas ref={canvas} aria-hidden="true" /></div>

        <div className="scene scene-1">
          <h1>
            <span>AI must</span> <span>serve</span> <span className="stretch">humanity.</span>
          </h1>
          <p>We are an independent global movement for human-centred AI. Not against the technology. For the people it affects.</p>
          <div className="actions">
            <a className="btn btn-red" href="#join">Join the movement</a>
            <a className="link" href="#charter">Read the Charter</a>
          </div>
        </div>

        <div className="scene scene-2">
          <h2>Machines now help decide.</h2>
          <p>AI is changing how we work, learn, communicate, create and live. Much of it happens where nobody can see.</p>
        </div>

        <div className="scene scene-3">
          <h2>People must have the last word.</h2>
          <p>Citizens, students, scientists, workers and governments, shaping the rules together.</p>
        </div>

        <div className="scene scene-4">
          <h2>Humanity and technology, moving forward together.</h2>
          <p>Don’t fear AI. Shape its future.</p>
        </div>
      </div>
    </section>
  )
}
