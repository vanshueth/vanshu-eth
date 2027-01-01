// Puts the rendered page into dist/index.html so Google and AI crawlers,
// which often don't run JavaScript, can read it.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'

const { render } = await import('../dist-ssr/entry-server.js')
const file = 'dist/index.html'
const marker = '<div id="root"></div>'
const html = readFileSync(file, 'utf8')
if (!html.includes(marker)) throw new Error('prerender: root element not found')
writeFileSync(file, html.replace(marker, () => `<div id="root">${render()}</div>`))
rmSync('dist-ssr', { recursive: true })
console.log('prerendered', file)
