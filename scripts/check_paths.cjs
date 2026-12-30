/*
 * Walks through the site as a visitor would, clicking and typing.
 * Run from the repo root: node scripts/check_paths.cjs   (BROWSER=firefox or webkit for another browser)
 */
const assert = require('assert/strict')
const fs = require('fs')
const http = require('http')
const path = require('path')
const playwright = require('playwright')
const TYPES = { html: 'text/html', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', woff2: 'font/woff2' }
const BROWSER = process.env.BROWSER || 'chromium'
const ROOT = process.cwd()

const server = http.createServer((request, response) => {
  const asked = decodeURIComponent(new URL(request.url, 'http://x').pathname)
  const file = path.join(ROOT, asked.endsWith('/') ? `${asked}index.html` : asked)
  if (!file.startsWith(ROOT) || !fs.existsSync(file)) return response.writeHead(404).end()
  response.writeHead(200, { 'content-type': TYPES[path.extname(file).slice(1)] || 'text/plain' })
  fs.createReadStream(file).pipe(response)
})
const at = (page) => new URL(page.url()).pathname

const PATHS = {
  async 'phone menu to every page in it'(page, base) {
    await page.setViewportSize({ width: 375, height: 800 })
    const count = await page.locator('#nav-links a:not([target])').count()
    assert.ok(count >= 4)
    for (let n = 0; n < count; n += 1) {
      await page.goto(base)
      await page.locator('#nav-toggle').click()
      const link = page.locator('#nav-links a:not([target])').nth(n)
      const to = await link.getAttribute('href')
      await link.click()
      if (to.startsWith('#')) assert.ok(await page.locator(to).isVisible())
      else await page.waitForURL(`**/${to}`)
      assert.equal(await page.locator('#nav-toggle').getAttribute('aria-expanded'), 'false')
    }
  },
  async 'search, open a result, and search for nothing'(page) {
    await page.keyboard.press('Control+k')
    await page.locator('#search-input').fill('odata')
    const first = page.locator('.search-results a').first()
    await first.waitFor()
    await first.click()
    await page.waitForURL(/odata/)
    await page.keyboard.press('Control+k')
    await page.locator('#search-input').fill('zzzzqqq')
    await page.waitForTimeout(300)
    assert.equal(await page.locator('.search-results a').count(), 0)
    assert.ok((await page.locator('.search-status').innerText()).length > 5, 'says nothing when there are no results')
    await page.keyboard.press('Escape')
    assert.equal(await page.locator('#search-input').isVisible(), false)
  },
  async 'dark mode is remembered on the next page'(page, base) {
    const paper = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor)
    const before = await paper()
    await page.locator('#theme-toggle').click()
    await page.waitForTimeout(400)
    const after = await paper()
    assert.notEqual(before, after)
    await page.goto(`${base}blog.html`)
    assert.equal(await paper(), after)
  },
  async 'read a post from the homepage and use its contents list'(page) {
    await page.locator('.latest a').first().click()
    await page.locator('h1').waitFor()
    const jump = page.locator('main a[href^="#"]:visible, aside a[href^="#"]:visible').first()
    if (await jump.count()) {
      const to = await jump.getAttribute('href')
      await jump.click()
      assert.ok(await page.locator(`[id="${to.slice(1)}"]`).isVisible())
    }
  },
  async 'every tool gives an answer and copies it'(page, base) {
    await page.goto(`${base}tools.html`)
    const tools = await page.locator('main a[href*="tools/"]').evaluateAll((links) => [...new Set(links.map((a) => a.href))])
    assert.ok(tools.length >= 13)
    const silent = []
    for (const tool of tools) {
      await page.goto(tool)
      await page.evaluate(() => {
        window.copied = []
        Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (words) => void window.copied.push(words) } })
      })
      const copy = page.locator('main button:visible').filter({ hasText: /^copy/i })
      if (!(await copy.count())) silent.push(`${at(page)}: no copy button`)
      else {
        await copy.first().click()
        await page.waitForTimeout(50)
        const copied = await page.evaluate(() => window.copied.join(''))
        if (copied.length < 5 || /undefined|NaN|\[object/.test(copied)) silent.push(`${at(page)}: copied ${JSON.stringify(copied.slice(0, 80))}`)
      }
    }
    assert.deepEqual(silent, [])
  },
  async 'from the Maps & Songs page into the app'(page, base) {
    await page.goto(`${base}maps-and-songs/`)
    await page.locator('a[href*="app"]').first().click()
    await page.getByRole('heading', { name: 'Pick your music' }).waitFor()
  },
  async 'every video has a picture, a file and controls'(page, base) {
    for (const file of fs.readdirSync('.').filter((f) => f.endsWith('.html')).concat('maps-and-songs/index.html')) {
      const html = fs.readFileSync(file, 'utf8')
      if (!html.includes('<video')) continue
      await page.goto(base + file.replace('index.html', ''))
      for (const video of await page.locator('video').evaluateAll((all) => all.map((v) => ({ controls: v.controls, files: [v.poster, ...[...v.querySelectorAll('source')].map((s) => s.src), v.src].filter(Boolean) })))) {
        assert.ok(video.controls, file)
        assert.ok(video.files.length >= 2, `${file}: a video has no file or picture`)
        for (const url of video.files) assert.ok(fs.existsSync(path.join(ROOT, new URL(url).pathname)), url)
      }
    }
  },
}

server.listen(0, async () => {
  const base = `http://localhost:${server.address().port}/`
  const browser = await playwright[BROWSER].launch()
  let failed = 0
  for (const [name, walk] of Object.entries(PATHS)) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce', colorScheme: 'light', serviceWorkers: 'block' })
    await context.route(/^https?:\/\/(?!localhost)/, (route) => route.abort())
    const page = await context.newPage()
    page.setDefaultTimeout(8000)
    try {
      await page.goto(base)
      await walk(page, base)
      console.log(`ok    ${name}`)
    } catch (error) {
      failed += 1
      console.log(`FAIL  ${name}\n      ${error.message.split('\n').slice(0, 12).join('\n      ')}`)
    }
    await context.close()
  }
  await browser.close()
  server.close()
  server.closeAllConnections()
  console.log(failed ? `\n${failed} path(s) failed in ${BROWSER}.` : `\nAll ${Object.keys(PATHS).length} paths work in ${BROWSER}.`)
  process.exitCode = failed ? 1 : 0
})
