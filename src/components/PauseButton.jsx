export default function PauseButton({ scene: { ready, paused, setPaused } }) {
  if (!ready) return null
  return (
    <button type="button" className="pause" aria-label={paused ? 'Play the animation' : 'Pause the animation'} onClick={() => setPaused(!paused)}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paused ? 'M6 3l15 9-15 9Z' : 'M5 3h5v18H5ZM14 3h5v18h-5Z'} /></svg>
    </button>
  )
}
