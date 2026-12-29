// Writes public/favicon.svg and the logo files in brand/ from src/logo.js.
import { mkdirSync, writeFileSync } from 'node:fs'
import { LETTERS, PERSON, PERSON_ALONE, POWER, SHIELD } from '../src/logo.js'

const [INK, RED, BLUE, WHITE] = ['#0b1136', '#e3172d', '#1b34e0', '#ffffff']
const symbol = (c) => `<path d="${SHIELD}" fill="none" stroke="${c}" stroke-width="8" stroke-linejoin="round"/><path d="${PERSON}" fill="${c}"/>`
const name = (c, power) => `<path d="${LETTERS}" fill="${c}" fill-rule="evenodd"/><path d="${POWER}" fill="${power}"/>`
const file = (box, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}"><title>AI REVOLT</title>${body}</svg>\n`
const across = (c, power) => file('0 0 1132 200', `<g transform="translate(-10 -4) scale(2.04)">${symbol(c)}</g><g transform="translate(222 50)">${name(c, power)}</g>`)
const stacked = (c, power) => file('0 0 910 640', `<g transform="translate(250 -8) scale(4.1)">${symbol(c)}</g><g transform="translate(0 520)">${name(c, power)}</g>`)

mkdirSync('brand', { recursive: true })
const files = {
  'public/favicon.svg': file('0 0 100 100', `<rect width="100" height="100" rx="20" fill="${BLUE}"/><g transform="translate(14 13) scale(.72)"><path d="${PERSON_ALONE}" fill="${WHITE}"/></g>`),
  'brand/logo.svg': across(INK, RED),
  'brand/logo-white.svg': across(WHITE, '#ff4456'),
  'brand/logo-one-colour.svg': across(INK, INK),
  'brand/logo-stacked.svg': stacked(INK, RED),
  'brand/logo-stacked-white.svg': stacked(WHITE, '#ff4456'),
  'brand/symbol.svg': file('0 0 100 100', symbol(INK)),
  'brand/symbol-white.svg': file('0 0 100 100', symbol(WHITE)),
  'brand/profile-picture.svg': file('0 0 100 100', `<rect width="100" height="100" fill="${BLUE}"/><g transform="translate(20 19.4) scale(.6)">${symbol(WHITE)}</g>`),
}
for (const [path, svg] of Object.entries(files)) writeFileSync(path, svg)
console.log(`Wrote ${Object.keys(files).length} files`)
