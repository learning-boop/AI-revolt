import useScene from '../lib/useScene.js'
import PauseButton from './PauseButton.jsx'
import Reach from './Reach.jsx'

export default function Hero() {
  const scene = useScene()
  return (
    <section className={`hero ${scene.moving ? '' : 'still'}`} aria-labelledby="hero-title" ref={scene.ref}>
      <div className="wrap hero-grid">
        <div className="hero-text">
          <h1 id="hero-title">
            <span>Humanity First.</span> <span className="blue">Not Against AI.</span>
          </h1>
          <p>We believe artificial intelligence should advance human progress, protect human dignity and serve the interests of people everywhere.</p>
          <div className="actions">
            <a className="btn btn-white" href="#join">Join the Global Movement</a>
            <a className="btn btn-outline" href="#charter">Read the Humanity Charter</a>
          </div>
          <p className="hero-motto">AI must serve humanity. <span>Humanity must shape AI.</span></p>
        </div>
      </div>
      <Reach moving={scene.moving} />
      <PauseButton scene={scene} />
    </section>
  )
}
