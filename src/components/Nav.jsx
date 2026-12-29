import { useEffect, useState } from 'react'
import { NAV } from '../content.js'
import Brand from './Brand.jsx'

export default function Nav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`nav ${open ? 'is-open' : ''}`}>
      <Brand onClick={() => setOpen(false)} />
      <nav id="menu" aria-label="Main">
        {NAV.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="menu-join" href="/#join" onClick={() => setOpen(false)}>Join</a>
      </nav>
      <a className="btn btn-ink nav-join" href="/#join" onClick={() => setOpen(false)}>Join</a>
      <button className="nav-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
    </header>
  )
}
