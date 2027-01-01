// Usage: npm run generate && npm run check
// Serves the built site, then checks every page for WCAG A/AA problems and sideways scroll.
import { createServer } from 'node:http'
import { readFile, readdir, mkdir } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { join, extname } from 'node:path'
import axe from '@axe-core/playwright'
const { chromium } = createRequire(import.meta.url)('playwright')
const root = '.output/public'
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.wasm': 'application/wasm' }
const server = createServer(async (q, r) => {
  const p = decodeURIComponent(new URL(q.url, 'http://x').pathname)
  for (const f of [p, join(p, 'index.html')]) {
    try { const b = await readFile(join(root, f)); r.writeHead(200, { 'content-type': types[extname(f)] ?? 'text/plain' }); return r.end(b) } catch {}
  }
  r.writeHead(404, { 'content-type': 'text/html' }); r.end(await readFile(join(root, '404.html')))
}).listen(0)
const base = `http://localhost:${server.address().port}`
const services = (await readdir('content/services')).map((f) => `/services/${f.replace('.md', '')}`)
const pages = ['/', '/services', '/departments', '/meetings', '/contact', '/search?q=couch', '/nope', ...services]
const browser = await chromium.launch()
let bad = 0
const fail = (...a) => { bad++; console.log('FAIL', ...a) }
await mkdir('shots', { recursive: true })
const run = async (path) => {
  const ctx = await browser.newContext({ viewport: { width: 1360, height: 900 } })
  const page = await ctx.newPage()
  page.on('pageerror', (e) => fail(path, e.message))
  page.on('console', (m) => { if (m.type() === 'error' && path !== '/nope') fail(path, m.text()) })
  await page.goto(base + path, { waitUntil: 'networkidle' })
  const { violations } = await new (axe.default ?? axe)({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze()
  for (const v of violations) fail(path, v.id, v.nodes.slice(0, 2).map((n) => n.target + ' ' + n.failureSummary).join(' | '))
  const name = path.replace(/\W+/g, '-') || '-'
  const shot = ['/', '/services', '/departments', '/search?q=couch', '/meetings', '/services/trash-and-recycling'].includes(path)
  if (shot) await page.screenshot({ path: `shots/wide${name}.png`, fullPage: true })
  for (const width of [720, 390, 320]) {
    await page.setViewportSize({ width, height: 840 })
    const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    if (over > 0) fail(path, `scrolls sideways by ${over}px at ${width}px`)
    if (shot && width === 390) await page.screenshot({ path: `shots/phone${name}.png`, fullPage: true })
  }
  await ctx.close()
}
const queue = [...pages]
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await run(queue.shift()) }))
await browser.close(); server.close()
console.log(`${pages.length} pages checked, ${bad} problems`)
process.exit(bad ? 1 : 0)
