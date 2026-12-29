// Runs after `vite build`: writes each page's HTML into dist, so the content
// shows before any JavaScript has loaded.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { build } from 'vite'

const out = 'node_modules/.prerender'
await build({
  logLevel: 'error',
  build: { ssr: 'src/prerender.jsx', outDir: out, emptyOutDir: true, copyPublicDir: false, rollupOptions: { input: 'src/prerender.jsx' } },
})
const { render } = await import(new URL(`../${out}/prerender.js`, import.meta.url))

for (const [page, file] of [['home', 'dist/index.html'], ['privacy', 'dist/privacy/index.html']]) {
  const html = await readFile(file, 'utf8')
  const slot = `<div id="root" data-page="${page}"></div>`
  if (!html.includes(slot)) throw new Error(`${file} has no ${slot}`)
  await writeFile(file, html.replace(slot, () => `<div id="root" data-page="${page}">${render(page)}</div>`))
}
await rm(out, { recursive: true, force: true })
console.log('Pre-rendered 2 pages')
