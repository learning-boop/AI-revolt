// The wavy edge between two sections. `to` is the colour of the section below.
const SHAPES = [
  'M0 90C240 170 480 10 760 60S1240 150 1440 50V161H0Z',
  'M0 50C220 -10 420 110 700 110S1180 10 1440 80V161H0Z',
  'M0 110C320 20 560 30 800 90S1260 130 1440 30V161H0Z',
]

export default function Wave({ to, shape = 0 }) {
  return (
    <div className="wave" aria-hidden="true" style={{ color: `var(--${to})` }}>
      <svg viewBox="0 0 1440 160" preserveAspectRatio="none">
        <path d={SHAPES[(shape + 1) % 3]} opacity="0.4" />
        <path d={SHAPES[shape]} />
      </svg>
    </div>
  )
}
