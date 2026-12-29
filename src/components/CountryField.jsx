import { useEffect, useRef, useState } from 'react'
import { searchCountries } from '../lib/countries.js'

// A text box that filters the country list as you type (ARIA combobox pattern).
export default function CountryField({ value, onChange, error, ref }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const [typed, setTyped] = useState(false) // show the full list until the person types
  const list = useRef(null)
  const options = open ? searchCountries(typed ? value : '') : []

  useEffect(() => {
    if (active >= 0) list.current?.children[active]?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }, [active])

  const pick = (name) => {
    onChange(name)
    setOpen(false)
    setActive(-1)
  }
  const show = () => {
    setTyped(false)
    setActive(-1)
    setOpen(true)
  }
  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!open) return show()
      if (options.length) setActive((a) => (a + (e.key === 'ArrowDown' ? 1 : a < 0 ? 0 : -1) + options.length) % options.length)
    } else if (e.key === 'Enter' && open && options.length && (active >= 0 || typed)) {
      e.preventDefault()
      pick(options[Math.max(active, 0)].name)
    } else if (e.key === 'Escape' && open) {
      e.preventDefault()
      setOpen(false)
    }
  }

  return (
    <div className="field-box combo">
      <label htmlFor="f-country">Country</label>
      <input
        id="f-country" ref={ref} role="combobox" type="text" autoComplete="off" placeholder="Search or choose" required
        aria-expanded={open} aria-controls="country-list" aria-autocomplete="list"
        aria-activedescendant={open && active >= 0 ? `country-${options[active]?.code}` : undefined}
        aria-invalid={Boolean(error)} aria-describedby={error ? 'e-country' : undefined}
        value={value} onClick={() => !open && show()} onKeyDown={onKeyDown}
        onChange={(e) => { onChange(e.target.value); setTyped(true); setOpen(true); setActive(-1) }}
        onBlur={() => {
          setOpen(false)
          if (typed && value.trim()) {
            const hits = searchCountries(value)
            if (hits.length === 1) onChange(hits[0].name)
          }
        }}
      />
      <ul id="country-list" role="listbox" aria-label="Countries" ref={list} hidden={!open}>
        {options.map((c, i) => (
          <li
            key={c.code} id={`country-${c.code}`} role="option" aria-selected={i === active}
            onPointerDown={(e) => e.preventDefault()} onClick={() => pick(c.name)}
          >
            {c.name}
          </li>
        ))}
        {open && !options.length && <li className="none">No country matches</li>}
      </ul>
      {error && <p className="error" id="e-country">{error}</p>}
    </div>
  )
}
