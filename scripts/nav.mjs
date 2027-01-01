// Opens the navbar on phone, tablet and desktop sizes and uses it with touch and keyboard.
// Usage: npm run generate && node scripts/nav.mjs
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { readFile, mkdir } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { join, extname } from 'node:path'
import axe from '@axe-core/playwright'
const { chromium } = createRequire(import.meta.url)('playwright')
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' }
const server = createServer(async (q, r) => {
  const p = decodeURIComponent(new URL(q.url, 'http://x').pathname)
  for (const f of [p, join(p, 'index.html')]) {
    try { const b = await readFile(join('.output/public', f)); r.writeHead(200, { 'content-type': types[extname(f)] ?? 'text/plain' }); return r.end(b) } catch {}
  }
  r.writeHead(404); r.end()
}).listen(0)
const base = `http://localhost:${server.address().port}`
await mkdir('shots', { recursive: true })
const browser = await chromium.launch()
const a11y = async (page, where) => {
  const { violations } = await new (axe.default ?? axe)({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze()
  assert.deepEqual(violations.map((v) => `${v.id} ${v.nodes[0].target}`), [], where)
}
const sideways = (page) => page.evaluate(() => document.documentElement.scrollWidth - innerWidth)

async function phone(width, height) {
  const page = await (await browser.newContext({ viewport: { width, height }, hasTouch: true, isMobile: true })).newPage()
  await page.goto(base, { waitUntil: 'networkidle' })
  const burger = page.locator('.burger'), nav = page.locator('#main-nav')
  assert.equal(await nav.isVisible(), false)
  assert.ok(await page.getByRole('button', { name: 'Menu' }).isVisible(), 'icon button has a name for screen readers')
  await page.screenshot({ path: `shots/nav-${width}-closed.png` })
  await burger.tap()
  assert.equal(await burger.getAttribute('aria-expanded'), 'true')
  assert.ok(await nav.isVisible())
  await page.screenshot({ path: `shots/nav-${width}-open.png` })
  await page.getByRole('button', { name: 'Services' }).tap()
  await page.screenshot({ path: `shots/nav-${width}-services.png` })
  await a11y(page, `phone menu ${width}`)
  assert.ok(await sideways(page) <= 0, `sideways scroll at ${width}`)
  for (const t of await nav.locator('a:visible, button:visible').all()) assert.ok((await t.boundingBox()).height >= 44, await t.innerText())
  // The last link can be scrolled into view and tapped
  const last = nav.locator('.extra a').last()
  await last.scrollIntoViewIfNeeded()
  const box = await last.boundingBox()
  assert.ok(box.y + box.height <= height, 'last link is reachable')
  await page.getByRole('button', { name: 'Departments' }).tap()
  assert.equal(await page.locator('#menu-services').isVisible(), false, 'one section at a time')
  await nav.getByRole('link', { name: 'Weed Control District' }).tap()
  await page.waitForURL('**/departments#weeds')
  await page.waitForTimeout(400)
  assert.equal(await nav.isVisible(), false, 'closes after choosing')
  const y = (await page.locator('#weeds').boundingBox()).y
  assert.ok(y >= (await page.locator('.site').boundingBox()).height - 1 && y < height, `target sits below the sticky bar (${y})`)
  // Opens while scrolled, and Escape closes one level at a time
  await burger.tap(); await page.getByRole('button', { name: 'Services' }).tap()
  await page.keyboard.press('Escape'); assert.ok(await nav.isVisible())
  await page.keyboard.press('Escape'); assert.equal(await nav.isVisible(), false)
  assert.equal(await page.evaluate(() => document.activeElement.className), 'burger')
  await burger.tap(); await page.setViewportSize({ width: 1200, height: 800 }); await page.waitForTimeout(150)
  assert.equal(await page.evaluate(() => getComputedStyle(document.body).overflowY), 'visible', 'page scrolls again after rotating')
  await page.close()
}
async function desktop(width) {
  const page = await (await browser.newContext({ viewport: { width, height: 800 } })).newPage()
  await page.goto(base, { waitUntil: 'networkidle' })
  assert.equal(await page.locator('.burger').isVisible(), false)
  const b = page.getByRole('button', { name: 'Departments' })
  await b.focus(); await page.keyboard.press('Enter')
  const menu = page.locator('#menu-departments')
  assert.ok(await menu.isVisible())
  await page.screenshot({ path: `shots/nav-${width}-departments.png` })
  await a11y(page, `desktop menu ${width}`)
  assert.ok(await sideways(page) <= 0)
  await page.keyboard.press('Tab')
  assert.equal(await page.evaluate(() => document.activeElement.innerText), 'All departments')
  await page.keyboard.press('Escape')
  assert.equal(await menu.isVisible(), false)
  assert.ok(await b.evaluate((e) => e === document.activeElement), 'focus returns to the button')
  await b.click(); await page.mouse.click(width / 2, 780); assert.equal(await menu.isVisible(), false, 'outside click closes')
  await page.getByRole('button', { name: 'Services' }).click()
  await page.locator('#menu-services').getByRole('link', { name: 'Get a burn permit' }).click()
  await page.waitForURL('**/services/burn-permit')
  assert.equal(await page.locator('#menu-services').isVisible(), false)
  await page.close()
}
async function noScript() {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } })
  const page = await ctx.newPage(); await page.goto(base)
  assert.ok(await page.locator('#main-nav').getByRole('link', { name: 'Meetings' }).isVisible(), 'links show without JavaScript')
  await ctx.close()
}
const jobs = { 'phone 320': () => phone(320, 568), 'phone 390': () => phone(390, 844), 'tablet 768': () => phone(768, 1024), 'desktop 900': () => desktop(900), 'desktop 1360': () => desktop(1360), 'no JavaScript': noScript }
let bad = 0
await Promise.all(Object.entries(jobs).map(async ([n, f]) => { try { await f(); console.log('ok  ', n) } catch (e) { bad++; console.log('FAIL', n, e.message.slice(0, 700)) } }))
await browser.close(); server.close(); process.exit(bad ? 1 : 0)
