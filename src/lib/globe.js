// Shared by the two globes: the coastlines and the maths that turns them.
import COASTS from '../globe-land.js'

const RAD = Math.PI / 180
export const toVec = ([lat, lon]) => {
  const c = Math.cos(lat * RAD)
  return [c * Math.sin(lon * RAD), Math.sin(lat * RAD), c * Math.cos(lon * RAD)]
}
const LAND = COASTS.map((c) => Array.from({ length: c.length / 2 }, (_, i) => toVec([c[i * 2] / 10, c[i * 2 + 1] / 10])))

// Turns a point on the globe into [x, y, depth], looking at `lon`, `lat`. A depth below 0 is on the far side.
export function projector(lon, lat, size, R) {
  const [sl, cl, st, ct] = [Math.sin(lon * RAD), Math.cos(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD)]
  return ([x, y, z]) => {
    const x1 = x * cl - z * sl
    const z1 = x * sl + z * cl
    return [size / 2 + x1 * R, size / 2 - (y * ct - z1 * st) * R, y * st + z1 * ct]
  }
}

export function drawLand(g, project, size, R) {
  for (const coast of LAND) {
    const points = coast.map(project)
    if (points.every(([, , z]) => z < 0)) continue
    g.beginPath()
    for (const [x, y, z] of points) {
      // Points behind the globe slide out to its edge, so the land ends there.
      const k = z < 0 ? R / Math.hypot(x - size / 2, y - size / 2) : 1
      g.lineTo(size / 2 + (x - size / 2) * k, size / 2 + (y - size / 2) * k)
    }
    g.fill()
  }
}

// Lines between places around the world, lifted off the surface. Decoration, not real links.
export const LINKS = [
  [[16, 80], [51, 0]], [[16, 80], [36, 139]], [[16, 80], [-26, 28]], [[51, 0], [40, -74]], [[-26, 28], [-23, -46]],
  [[36, 139], [-34, 151]], [[40, -74], [-23, -46]], [[51, 0], [30, 31]], [[30, 31], [1, 104]], [[37, -122], [36, 139]],
].map((ends) => {
  const [a, b] = ends.map(toVec)
  const w = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2])
  return Array.from({ length: 41 }, (_, i) => {
    const t = i / 40
    const lift = 1 + Math.sin(t * Math.PI) * 0.13
    return a.map((v, k) => ((v * Math.sin((1 - t) * w) + b[k] * Math.sin(t * w)) / Math.sin(w)) * lift)
  })
})
