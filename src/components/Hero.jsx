import Handshake from './Handshake.jsx'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-text">
        <h1 id="hero-title">
          <span>AI must serve</span> <span className="blue">humanity.</span>
        </h1>
        <p>We are an independent global movement for human-centred AI. Not against the technology. For the people it affects.</p>
        <div className="actions">
          <a className="btn btn-blue" href="#join">Sign the Charter</a>
          <a className="link" href="#charter">Read the Charter</a>
        </div>
      </div>
      <Handshake />
    </section>
  )
}
