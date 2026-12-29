import { useEffect, useRef, useState } from 'react'
import { reducedMotion } from '../motion.js'

// For sections with moving scenes: things come in the first time the section is seen,
// rest while it is off screen, and can be paused by the visitor.
export default function useScene() {
  const ref = useRef(null)
  const [phase, setPhase] = useState('') // '' until scripts run, then 'waiting', then 'seen'
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (reducedMotion) return
    const io = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting)
      setPhase((p) => (e.isIntersecting ? 'seen' : p || 'waiting'))
    }, { rootMargin: '0px 0px -15% 0px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  const moving = visible && !paused
  return { ref, moving, paused, setPaused, ready: phase !== '', className: `${phase} ${moving ? '' : 'still'}` }
}
