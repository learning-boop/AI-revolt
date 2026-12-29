import {
  BufferAttribute, BufferGeometry, Color, PerspectiveCamera, Points, Scene,
  ShaderMaterial, Vector2, WebGLRenderer,
} from 'three'
import { buildShapes } from './shapes.js'

const vertex = /* glsl */ `
attribute vec3 aLattice, aCrowd, aInfinity;
attribute float aTone, aSeed;
uniform float uP, uTime, uIntro, uSize, uScale;
uniform vec2 uOffset, uMouse;
uniform vec3 uRed, uBlue, uInk;
varying vec3 vColor;
varying float vAlpha;

float step_(float p) { return smoothstep(aSeed * .4, .6 + aSeed * .4, clamp(p, 0., 1.)); }
mat2 rot(float a) { float s = sin(a), c = cos(a); return mat2(c, -s, s, c); }

void main() {
  float a = step_(uP), b = step_(uP - 1.), c = step_(uP - 2.);

  vec3 print = position;
  print.xz *= rot(sin(uTime * .35) * .22);

  vec3 cube = aLattice;
  cube.xz *= rot(uTime * .16 + uP * .9);
  cube.yz *= rot(.5);

  vec3 people = aCrowd;
  people.y += sin(uTime * 1.1 + floor(aCrowd.x * 1.4) * 1.7) * .035;

  vec3 band = aInfinity;
  band.xz *= rot(sin(uTime * .3) * .35);

  vec3 p = mix(mix(mix(print, cube, a), people, b), band, c);
  float moving = (a * (1. - a) + b * (1. - b) + c * (1. - c)) * 4.;
  float scatter = 1. - smoothstep(aSeed * .5, .5 + aSeed * .5, uIntro);
  vec3 drift = vec3(sin(aSeed * 91. + p.y * 2.), cos(aSeed * 57. + p.x * 2.), sin(aSeed * 133.));
  p += drift * moving * .55 + drift * scatter * 3.5;

  p = p * uScale + vec3(uOffset, 0.);
  vec2 away = p.xy - uMouse;
  float d = length(away);
  p.xy += normalize(away + .0001) * smoothstep(.75, 0., d) * .32;

  vec3 crowdColor = aTone > 1.5 ? uBlue : aTone > .5 ? uRed : uInk;
  vec3 bandColor = aInfinity.y > .72 && abs(aInfinity.x) < .5 ? uInk : aInfinity.x < 0. ? uRed : uBlue;
  vColor = mix(mix(mix(uRed, uBlue, a), crowdColor, b), bandColor, c);
  vAlpha = 1. - scatter * .8;

  vec4 mv = modelViewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (.75 + aSeed * .5) * (10. / -mv.z);
}`

const fragment = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - .5);
  float a = smoothstep(.5, .36, d) * vAlpha;
  if (a < .02) discard;
  gl_FragColor = vec4(vColor, a);
}`

// [x offset, y offset, scale] of each scene, for wide and tall screens.
const WIDE = [[2.45, -0.15, 1], [-2.75, -0.1, 0.8], [0, -1.95, 1.12], [0, 0.85, 1]]
const TALL = [[0, -1.88, 0.47], [0, 1.25, 0.5], [0, -1.55, 0.62], [0, 1.2, 0.5]]

export class ParticleField {
  constructor(canvas, { still = false } = {}) {
    this.canvas = canvas
    this.still = still
    this.progress = 0
    this.visible = true
    this.mouse = new Vector2(99, 99)
    const small = window.innerWidth < 760
    const n = small ? 9000 : 20000
    this.renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' })
    this.scene = new Scene()
    this.camera = new PerspectiveCamera(35, 1, 0.1, 50)
    this.camera.position.z = 10

    const s = buildShapes(n)
    const geo = new BufferGeometry()
    const attr = (name, data, size) => geo.setAttribute(name, new BufferAttribute(data, size))
    attr('position', s.print, 3)
    attr('aLattice', s.lattice, 3)
    attr('aCrowd', s.crowd, 3)
    attr('aInfinity', s.infinity, 3)
    attr('aTone', s.tones, 1)
    attr('aSeed', s.seeds, 1)

    // Raw sRGB values: the custom shader skips three's colour conversion.
    const color = (r, g, b) => new Color().setRGB(r / 255, g / 255, b / 255)
    this.u = {
      uP: { value: 0 }, uTime: { value: 0 }, uIntro: { value: still ? 1 : 0 },
      uSize: { value: 3 }, uScale: { value: 1 },
      uOffset: { value: new Vector2() }, uMouse: { value: new Vector2(99, 99) },
      uRed: { value: color(227, 23, 45) }, uBlue: { value: color(27, 52, 224) }, uInk: { value: color(11, 12, 16) },
    }
    this.material = new ShaderMaterial({
      vertexShader: vertex, fragmentShader: fragment, uniforms: this.u, transparent: true, depthTest: false, depthWrite: false,
    })
    this.points = new Points(geo, this.material)
    this.points.frustumCulled = false
    this.scene.add(this.points)

    this.resize = this.resize.bind(this)
    this.tick = this.tick.bind(this)
    this.move = this.move.bind(this)
    this.ro = new ResizeObserver(this.resize)
    this.ro.observe(canvas.parentElement)
    this.io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting
      if (this.visible && !this.still && !this.frame) {
        this.last = performance.now()
        this.frame = requestAnimationFrame(this.tick)
      }
    })
    this.io.observe(canvas)
    if (!still && matchMedia('(hover: hover)').matches) window.addEventListener('pointermove', this.move, { passive: true })
  }

  move(e) {
    const r = this.canvas.getBoundingClientRect()
    const h = 2 * 10 * Math.tan((35 * Math.PI) / 360)
    this.mouse.set(((e.clientX - r.left) / r.width - 0.5) * h * this.camera.aspect, (0.5 - (e.clientY - r.top) / r.height) * h)
  }

  resize() {
    const { clientWidth: w, clientHeight: h } = this.canvas.parentElement
    if (!w || !h) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    this.renderer.setPixelRatio(dpr)
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    this.u.uSize.value = Math.max(2.7, h / 225) * dpr
    this.place()
    this.renderer.render(this.scene, this.camera)
  }

  place() {
    const aspect = this.camera.aspect
    const table = aspect < 0.95 ? TALL : WIDE
    const i = Math.min(2, Math.floor(this.progress))
    const f = this.progress - i
    const mix = (k) => table[i][k] + (table[i + 1][k] - table[i][k]) * f
    // Wide layouts are tuned at 16:9; pull shapes inwards on narrower ones.
    const k = aspect < 0.95 ? 1 : Math.min(1.1, aspect / 1.78)
    const fit = aspect < 0.95 ? Math.min(1, aspect / 0.46) : Math.min(1, 0.35 + 0.65 * k)
    this.u.uOffset.value.set(mix(0) * k, mix(1))
    this.u.uScale.value = mix(2) * fit
    this.u.uP.value = this.progress
  }

  tick(now) {
    this.frame = 0
    if (!this.visible || this.dead) return
    const dt = Math.min(0.05, (now - (this.last || now)) / 1000)
    this.last = now
    this.u.uTime.value += dt
    this.born ??= now
    this.u.uIntro.value = Math.min(1, (now - this.born) / 1900) // real time, so slow devices finish too
    this.u.uMouse.value.lerp(this.mouse, 1 - Math.exp(-dt * 9))
    this.place()
    this.renderer.render(this.scene, this.camera)
    this.frame = requestAnimationFrame(this.tick)
  }

  dispose() {
    this.dead = true
    cancelAnimationFrame(this.frame)
    window.removeEventListener('pointermove', this.move)
    this.ro.disconnect()
    this.io.disconnect()
    this.points.geometry.dispose()
    this.material.dispose()
    this.renderer.dispose()
  }
}
