/**
 * Renders the static poster of every 3D scene to public/3d/ as WebP (1000, 800 and 480 px wide).
 * They are transparent, except the globe: its soft halo is flattened onto the white page, which keeps it smooth and small.
 * Run after changing anything in src/three:  npm run posters        (or: npm run posters -- globe peak)
 * Needs Google Chrome installed on this computer. Starts its own dev server.
 */
import { mkdirSync } from 'node:fs'
import { chromium } from 'playwright-core'
import sharp from 'sharp'
import { createServer } from 'vite'

const scenes = {
  globe: 'scene=globe', peak: 'scene=peak',
  ...Object.fromEntries(['web-development', 'software-development', 'mobile-app-development', 'ui-ux-design', 'e-commerce-development', 'branding', 'ai-automation', 'cloud-solutions', 'technical-solutions'].map((n) => [n, `scene=glyph&name=${n}`])),
}
const only = process.argv.slice(2)
const queue = Object.entries(scenes).filter(([n]) => !only.length || only.includes(n))
mkdirSync('public/3d', { recursive: true })

const server = await createServer({ server: { port: 5199 }, logLevel: 'error' })
await server.listen()
const base = server.resolvedUrls.local[0]
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-gpu', '--ignore-gpu-blocklist'] })
let failed = 0

async function render(page, [name, query]) {
  await page.goto(`${base}poster.html?${query}`)
  await page.waitForFunction(() => window.__ready, null, { timeout: 40000 })
  const png = await page.screenshot({ omitBackground: true })
  const flat = name === 'globe'
  await Promise.all([[1000, ''], [800, '-800'], [480, '-480']].map(([w, s]) => (flat ? sharp(png).flatten({ background: '#ffffff' }) : sharp(png)).resize(w).webp({ quality: flat ? 68 : 82, alphaQuality: 88, effort: 6 }).toFile(`public/3d/${name}${s}.webp`)))
  console.log('rendered', name)
}
async function worker() {
  const page = await browser.newPage({ viewport: { width: 1000, height: 1000 } })
  page.on('pageerror', (e) => console.error('page error:', e.message))
  while (queue.length) {
    const job = queue.shift()
    await render(page, job).catch((e) => { failed++; console.error(`failed ${job[0]}: ${e.message.split('\n')[0]}`) })
  }
}
try {
  // One scene first, so Vite finishes preparing dependencies. Three pages then share the rest.
  const warm = await browser.newPage({ viewport: { width: 1000, height: 1000 } })
  await render(warm, queue.shift())
  await warm.close()
  await Promise.all([worker(), worker(), worker()])
} finally {
  await browser.close()
  await server.close()
}
process.exit(failed ? 1 : 0)
