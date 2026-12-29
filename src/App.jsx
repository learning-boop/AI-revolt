import { useCallback, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { reducedMotion } from './motion.js'
import Nav from './components/Nav.jsx'
import Story from './components/Story.jsx'
import Tension from './components/Tension.jsx'
import Pillars from './components/Pillars.jsx'
import Charter from './components/Charter.jsx'
import LawWatch from './components/LawWatch.jsx'
import March from './components/March.jsx'
import Independence from './components/Independence.jsx'
import Roadmap from './components/Roadmap.jsx'
import Declaration from './components/Declaration.jsx'
import Join from './components/Join.jsx'
import Footer from './components/Footer.jsx'

gsap.registerPlugin(ScrollTrigger, useGSAP)

function useSmoothScroll() {
  useEffect(() => {
    if (reducedMotion) return
    const lenis = new Lenis({ anchors: { offset: -64 }, lerp: 0.12 })
    const raf = (t) => lenis.raf(t * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [])

  // Accordions and tabs change the page height, so trigger positions need a refresh.
  useEffect(() => {
    let timer
    let height = document.body.scrollHeight
    const ro = new ResizeObserver(() => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        if (Math.abs(document.body.scrollHeight - height) < 2) return
        ScrollTrigger.refresh()
        height = document.body.scrollHeight
      }, 250)
    })
    ro.observe(document.querySelector('main'))
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => {
      clearTimeout(timer)
      ro.disconnect()
    }
  }, [])
}

export default function App() {
  useSmoothScroll()
  const [chosen, setChosen] = useState([])
  const toggle = useCallback(
    (name) => setChosen((c) => (c.includes(name) ? c.filter((x) => x !== name) : [...c, name])),
    [],
  )

  return (
    <>
      <a className="skip" href="#pillars">Skip to content</a>
      <Nav />
      <main id="top">
        <Story />
        <Tension />
        <Pillars />
        <Charter chosen={chosen} toggle={toggle} />
        <LawWatch />
        <March />
        <Independence />
        <Roadmap />
        <Declaration />
        <Join chosen={chosen} toggle={toggle} />
      </main>
      <Footer />
    </>
  )
}
