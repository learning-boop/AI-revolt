import {
  BufferAttribute, BufferGeometry, Color, PerspectiveCamera, Points, Scene,
  ShaderMaterial, Vector2, WebGLRenderer,
} from 'three'
import { buildShapes } from './shapes.js'

const vertex = /* glsl */ `
attribute vec3 aCrowd;
attribute float aTone, aSeed;
uniform float uP, uTime, uSize, uScale;
uniform vec2 uOffset;
uniform vec3 uSky, uBlue, uInk, uGlow;
varying vec3 vColor;

mat2 rot(float a) { float s = sin(a), c = cos(a); return mat2(c, -s, s, c); }

void main() {
  float t = smoothstep(aSeed * .4, .6 + aSeed * .4, clamp(uP, 0., 1.));

  vec3 cube = position;
  cube.xz *= rot(.6 + uTime * .16);
  cube.yz *= rot(.5);

  vec3 people = aCrowd;
  people.y += sin(uTime * 1.1 + floor(aCrowd.x * 1.4) * 1.7) * .035;

  vec3 p = mix(cube, people, t);
  p += vec3(sin(aSeed * 91. + p.y * 2.), cos(aSeed * 57. + p.x * 2.), sin(aSeed * 133.)) * t * (1. - t) * 2.2;
  p = p * uScale + vec3(uOffset, 0.);

  vColor = mix(uGlow, aTone > 1.5 ? uBlue : aTone > .5 ? uSky : uInk, t);
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (.75 + aSeed * .5) * (1. + t * .3) * (10. / -mv.z);
}`

const fragment = /* glsl */ `
varying vec3 vColor;
void main() {
  float a = smoothstep(.5, .36, length(gl_PointCoord - .5));
  if (a < .02) discard;
  gl_FragColor = vec4(vColor, a);
}`

// [x offset, y offset, scale] of each scene, for wide and tall screens.
const WIDE = [[-2.75, -0.1, 0.8], [0, -1.95, 1.12]]
const TALL = [[0, 1.25, 0.5], [0, -1.55, 0.62]]

export class ParticleField {
  // onFail runs if the context is lost or the device cannot keep up,
  // so the caller can put the static pictures back.
  constructor(canvas, onFail) {
    this.canvas = canvas
    this.onFail = onFail
    this.progress = 0
    this.frames = 0
    const n = window.innerWidth < 760 ? 11000 : 26000
    this.renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, failIfMajorPerformanceCaveat: true })
    this.scene = new Scene()
    this.camera = new PerspectiveCamera(35, 1, 0.1, 50)
    this.camera.position.z = 10

    const s = buildShapes(n)
    const geo = new BufferGeometry()
    geo.setAttribute('position', new BufferAttribute(s.lattice, 3))
    geo.setAttribute('aCrowd', new BufferAttribute(s.crowd, 3))
    geo.setAttribute('aTone', new BufferAttribute(s.tones, 1))
    geo.setAttribute('aSeed', new BufferAttribute(s.seeds, 1))

    // Raw sRGB values: the custom shader skips three's colour conversion.
    const color = (r, g, b) => ({ value: new Color().setRGB(r / 255, g / 255, b / 255) })
    this.u = {
      uP: { value: 0 }, uTime: { value: 0 }, uSize: { value: 3 }, uScale: { value: 1 }, uOffset: { value: new Vector2() },
      uSky: color(138, 155, 255), uBlue: color(27, 52, 224), uInk: color(11, 12, 16), uGlow: color(112, 132, 255),
    }
    this.material = new ShaderMaterial({
      vertexShader: vertex, fragmentShader: fragment, uniforms: this.u, transparent: true, depthTest: false, depthWrite: false,
    })
    this.points = new Points(geo, this.material)
    this.points.frustumCulled = false
    this.scene.add(this.points)

    this.resize = this.resize.bind(this)
    this.tick = this.tick.bind(this)
    this.fail = this.fail.bind(this)
    canvas.addEventListener('webglcontextlost', this.fail)
    this.ro = new ResizeObserver(this.resize)
    this.ro.observe(canvas.parentElement)
    this.io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting
      if (this.visible && !this.frame) {
        this.last = 0
        this.frame = requestAnimationFrame(this.tick)
      }
    })
    this.io.observe(canvas)
  }

  fail() {
    if (this.dead) return
    this.dispose()
    this.onFail()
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
    this.render()
  }

  render() {
    const aspect = this.camera.aspect
    const tall = aspect < 0.95
    const [a, b] = tall ? TALL : WIDE
    const mix = (k) => a[k] + (b[k] - a[k]) * this.progress
    // Wide layouts are tuned at 16:9; pull shapes inwards on narrower ones.
    const k = tall ? 1 : Math.min(1.1, aspect / 1.78)
    const fit = tall ? Math.min(1, aspect / 0.46) : Math.min(1, 0.35 + 0.65 * k)
    this.u.uOffset.value.set(mix(0) * k, mix(1))
    this.u.uScale.value = mix(2) * fit
    this.u.uP.value = this.progress
    this.renderer.render(this.scene, this.camera)
  }

  tick(now) {
    this.frame = 0
    if (!this.visible || this.dead) return
    const dt = this.last ? (now - this.last) / 1000 : 0
    this.last = now
    // Average the first second of frames; below ~24 fps the pictures serve people better.
    if (dt && ++this.frames <= 40) {
      this.spent = (this.spent || 0) + dt
      if (this.frames === 40 && this.spent / 40 > 0.042) return this.fail()
    }
    this.u.uTime.value += Math.min(0.05, dt)
    this.render()
    this.frame = requestAnimationFrame(this.tick)
  }

  dispose() {
    this.dead = true
    cancelAnimationFrame(this.frame)
    this.canvas.removeEventListener('webglcontextlost', this.fail)
    this.ro.disconnect()
    this.io.disconnect()
    this.points.geometry.dispose()
    this.material.dispose()
    this.renderer.dispose()
  }
}
