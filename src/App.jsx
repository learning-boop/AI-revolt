import { useCallback, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Story from './components/Story.jsx'
import Tension from './components/Tension.jsx'
import Pillars from './components/Pillars.jsx'
import March from './components/March.jsx'
import Charter from './components/Charter.jsx'
import LawWatch from './components/LawWatch.jsx'
import Independence from './components/Independence.jsx'
import Roadmap from './components/Roadmap.jsx'
import Declaration from './components/Declaration.jsx'
import Join from './components/Join.jsx'
import Footer from './components/Footer.jsx'
import Wave from './components/Wave.jsx'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// Accordions and tabs change the page height, so trigger positions need a refresh.
function useTriggerRefresh() {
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
  useTriggerRefresh()
  const [chosen, setChosen] = useState([])
  const [campaign, setCampaign] = useState('')
  const toggle = useCallback(
    (name) => setChosen((c) => (c.includes(name) ? c.filter((x) => x !== name) : [...c, name])),
    [],
  )

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Wave to="ink" shape={0} />
        <Story />
        <Wave to="white" shape={2} />
        <Tension />
        <Pillars />
        <Wave to="mist" shape={2} />
        <March onSupport={setCampaign} />
        <Wave to="blue" shape={0} />
        <Charter chosen={chosen} toggle={toggle} />
        <Wave to="white" shape={1} />
        <LawWatch />
        <Wave to="ink" shape={2} />
        <Independence />
        <Wave to="mist" shape={0} />
        <Roadmap />
        <Wave to="white" shape={1} />
        <Declaration />
        <Wave to="blue" shape={2} />
        <Join chosen={chosen} toggle={toggle} campaign={campaign} setCampaign={setCampaign} />
        <Wave to="ink" shape={0} />
      </main>
      <Footer />
    </>
  )
}
