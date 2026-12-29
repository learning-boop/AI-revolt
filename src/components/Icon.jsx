// Draws an icon from src/placard-icons.js or src/pillar-icons.js. `colours` gives main, accent and back.
export default function Icon({ parts, colours }) {
  return (
    <svg className="icon" viewBox="0 0 100 100" aria-hidden="true">
      {parts.map(([part, d, width], i) => (width
        ? <path key={i} d={d} fill="none" stroke={colours[part]} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
        : <path key={i} d={d} fill={colours[part]} />))}
    </svg>
  )
}
