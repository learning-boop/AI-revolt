import { FAR, FIRST, FRONT, MID, SECOND } from '../crowd.js'
import Planet from './Planet.jsx'

// Signs held above the crowd: middle x, middle y, width, height, tilt, hand x, hand y, colour.
const BACK_SIGNS = [
  [115, 267, 80, 68, -8, 125, 345, '#c3d3f3'],
  [499, 170, 98, 80, -4, 503, 290, '#8fadea'],
  [609, 204, 80, 62, 2, 606, 290, '#8fadea'],
  [1538, 170, 120, 84, 2, 1518, 290, '#9db6ea'],
]
const FRONT_SIGNS = [
  [724, 172, 108, 82, -4, 722, 280, '#5f83d8'],
  [1764, 130, 142, 94, 3, 1710, 245, '#5276cf'],
  [2084, 138, 112, 82, 15, 2048, 240, '#143c97'],
]

const Signs = ({ list }) => list.map(([x, y, w, h, tilt, hx, hy, colour], i) => (
  <g key={x} className="sign" style={{ transformOrigin: `${hx}px ${hy}px`, '--t': `${1.9 + (i % 3) * 0.45}s` }}>
    <path d={`M${hx} ${hy}L${hx + (x - hx) * 0.4} ${y}`} stroke={colour} strokeWidth="9" />
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="7" fill={colour} transform={`rotate(${tilt} ${x} ${y})`} />
  </g>
))

const Layer = ({ d, time, delay, children }) => (
  <g style={{ '--d': delay }}><g className="bob" style={{ '--t': time }}>{children}{d}</g></g>
)

// People with raised hands and signs in front of the globe. Decoration only.
export default function Rally({ moving }) {
  return (
    <div className="rally-scene" aria-hidden="true">
      <Planet moving={moving} />
      <div className="rally-sun" />
      <svg className="rally-crowd" viewBox="0 -320 2224 780">
        <Layer delay={0} time="2.9s" d={<path d={FAR} fill="#b3c8f0" />}><Signs list={BACK_SIGNS} /></Layer>
        <Layer delay={1} time="2.3s" d={<path d={MID} fill="#6d92dd" />} />
        <Layer delay={2} time="2.6s" d={<path d={FRONT} fill="#1f489f" />}><Signs list={FRONT_SIGNS} /></Layer>
        <Layer delay={3} time="3.4s" d={<path d={SECOND} fill="#143782" />} />
        <Layer delay={4} time="3.1s" d={<path d={FIRST} fill="#0c2766" />} />
      </svg>
    </div>
  )
}
