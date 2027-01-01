/*
 * Opens every public page in a real browser and checks what check_head.py cannot see.
 * Run from the repo root: node scripts/check_site.cjs
 *   BROWSER=firefox or webkit   use another browser (webkit is the engine in Safari)
 *   ONLY=tools                  only pages with this in their address
 *   EXPECTED='fonts.google'     leaves out problems that match, for a site where they are a choice
 * Needs playwright and axe-core. .github/workflows/check-site.yml shows how to install them.
 */
const fs = require('fs')
const http = require('http')
const path = require('path')
const playwright = require('playwright')
const AXE = fs.readFileSync(process.env.AXE || require.resolve('axe-core/axe.min.js'), 'utf8')
const ROOT = process.cwd()
const BROWSER = process.env.BROWSER || 'chromium'
const WIDTHS = [320, 375, 768, 1280]
const MOST_KB = 900
const MOST_SECONDS = 60
const TYPES = { html: 'text/html', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', woff2: 'font/woff2', mp4: 'video/mp4', xml: 'text/xml', json: 'application/json', webmanifest: 'application/json', ico: 'image/x-icon' }

/** What someone careless, curious or unkind might type. */
const NASTY = ['', '   ', '<img src=x onerror="window.hacked=1">', '"><script>window.hacked=1</script>', "'; DROP TABLE x; --", '😀'.repeat(300), 'W'.repeat(5000), '\u202Eevil\u0000', '-1', '99999999999999999999', '{"a":', '[[[[', '../../etc/passwd', 'javascript:window.hacked=1', '%%%', '${7*7}{{7*7}}']

const problems = []
const bad = (page, what) => problems.push(`${page}: ${what}`)

const server = http.createServer((request, response) => {
  const asked = decodeURIComponent(new URL(request.url, 'http://x').pathname)
  let file = path.join(ROOT, asked)
  if (!file.startsWith(ROOT)) return response.writeHead(403).end()
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html')
  if (!fs.existsSync(file)) return response.writeHead(404, { 'content-type': 'text/html' }).end(fs.readFileSync('404.html'))
  response.writeHead(200, { 'content-type': TYPES[path.extname(file).slice(1)] || 'text/plain' })
  fs.createReadStream(file).pipe(response)
})

const tooWide = () => {
  const over = document.documentElement.scrollWidth - innerWidth
  if (over <= 1) return ''
  const worst = [...document.body.querySelectorAll('*')].find((e) => e.getBoundingClientRect().right > innerWidth + 1)
  return `${over}px too wide (${worst ? worst.tagName.toLowerCase() + '.' + worst.className : 'unknown'})`
}

/** Words smaller than 15px as they really show, so words in a shrunken drawing count too. */
const tooSmall = () => {
  const small = new Set()
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  while (walk.nextNode()) {
    const e = walk.currentNode.parentElement
    if (!walk.currentNode.data.trim() || e.closest('script, style, noscript, .sr-only, title, desc')) continue
    const box = e.getBoundingClientRect()
    if (box.width < 2 || box.height < 2) continue
    let size = parseFloat(getComputedStyle(e).fontSize)
    const svg = e.closest('svg')
    if (svg) size *= svg.getScreenCTM().a
    if (size < 14.9) small.add(`${Math.round(size * 10) / 10}px "${walk.currentNode.data.trim().slice(0, 30)}"`)
  }
  return [...small].slice(0, 3).join(', ')
}

async function scan(page, name, where) {
  await page.evaluate(AXE)
  const found = await page.evaluate(() => axe.run(document, { rules: { 'color-contrast-enhanced': { enabled: true }, 'target-size': { enabled: true } } }))
  for (const v of found.violations) bad(name, `${where}: ${v.id}, ${v.nodes.length} place(s), such as ${v.nodes[0].target.join(' ')}`)
}

async function checkPage(browser, base, address) {
  const open = async (options = {}) => {
    const context = await browser.newContext({ reducedMotion: 'reduce', bypassCSP: true, ...options })
    const page = await context.newPage()
    page.setDefaultTimeout(10000)
    page.on('pageerror', (e) => bad(address, `script error: ${e.message}`))
    page.on('console', (m) => m.type() === 'error' && bad(address, `console: ${m.text()}`))
    let bytes = 0
    page.on('response', async (r) => {
      if (r.url().startsWith(base) && r.status() >= 400 && !address.includes('404')) bad(address, `missing file ${r.url().slice(base.length)}`)
      if (!r.url().startsWith(base) && !r.url().startsWith('data:') && !r.url().startsWith('blob:')) bad(address, `asks another website for ${r.url().slice(0, 80)}`)
      if (r.url().startsWith(base) && !/\.mp4/.test(r.url())) bytes += (await r.body().catch(() => '')).length
    })
    await page.goto(base + address)
    return { context, page, size: () => bytes }
  }

  for (const colorScheme of ['light', 'dark']) {
    const { context, page, size } = await open({ colorScheme, viewport: { width: 1280, height: 900 } })
    await scan(page, address, `${colorScheme}, 1280px`)
    if (colorScheme === 'light') {
      if (size() / 1024 > MOST_KB) bad(address, `loads ${Math.round(size() / 1024)} KB, more than ${MOST_KB}`)
      if ((await context.cookies()).length) bad(address, 'sets a cookie')
      // Keyboard: the first stop is the skip link, and every stop can be seen.
      const stops = []
      for (let n = 0; n < 12; n += 1) {
        await page.keyboard.press('Tab')
        stops.push(await page.evaluate(() => {
          const e = document.activeElement
          if (!e || e === document.body) return null
          const s = getComputedStyle(e)
          return { words: (e.innerText || e.ariaLabel || e.id || e.tagName).trim().slice(0, 40), seen: (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none' }
        }))
      }
      if (BROWSER === 'chromium') {
        if (!/skip/i.test(stops[0]?.words ?? '')) bad(address, `the first Tab stop is "${stops[0]?.words}", not the skip link`)
        // A video's own buttons draw their ring where the page cannot see it.
        for (const s of stops) if (s && !s.seen && s.words !== 'VIDEO') bad(address, `no focus ring on "${s.words}"`)
      }
    }
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 800 })
      const wide = await page.evaluate(tooWide)
      if (wide) bad(address, `${colorScheme}, ${width}px: ${wide}`)
      const small = colorScheme === 'light' && await page.evaluate(tooSmall)
      if (small) bad(address, `${width}px: words too small to read easily: ${small}`)
    }
    await page.setViewportSize({ width: 320, height: 800 })
    // The page's own scripts notice the new size a moment later in some browsers.
    await page.waitForTimeout(400)
    await scan(page, address, `${colorScheme}, 320px`)
    await page.setViewportSize({ width: 768, height: 800 })
    await page.addStyleTag({ content: 'html{font-size:200% !important}' })
    const wide = await page.evaluate(tooWide)
    if (wide) bad(address, `text at 200%: ${wide}`)
    await context.close()
  }

  // Without scripts the words must still be there.
  const plain = await open({ javaScriptEnabled: false })
  const words = (await plain.page.locator('main').innerText().catch(() => '')).length
  if (words < 80) bad(address, `only ${words} letters show without scripts`)
  await plain.context.close()

  // Trouble typed into every box.
  const { context, page } = await open({ viewport: { width: 390, height: 844 } })
  page.on('dialog', (d) => { bad(address, 'typed words opened a pop-up'); d.dismiss() })
  const boxes = page.locator('main :is(input:not([type=checkbox],[type=radio],[type=file],[type=range],[type=color],[type=date],[type=time],[type=datetime-local],[type=number]), textarea):visible')
  const many = Math.min(await boxes.count(), 6)
  for (const words of many ? NASTY : []) {
    for (let n = 0; n < many; n += 1) if (await boxes.nth(n).isEditable().catch(() => false)) await boxes.nth(n).fill(words)
    await page.waitForTimeout(20)
    const wide = await page.evaluate(tooWide)
    if (wide) bad(address, `after typing ${JSON.stringify(words.slice(0, 20))}: ${wide}`)
  }
  if (await page.evaluate(() => window.hacked)) bad(address, 'typed words ran as a script')
  await context.close()
}

server.listen(0, async () => {
  const base = `http://localhost:${server.address().port}`
  const listed = [...fs.readFileSync('sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
  const pages = [...listed, '/404.html'].filter((p) => !process.env.ONLY || p.includes(process.env.ONLY))
  const browser = await playwright[BROWSER].launch()
  const waiting = [...pages]
  await Promise.all(Array.from({ length: Number(process.env.AT_ONCE || 4) }, async () => {
    for (let page; (page = waiting.shift()); ) {
      const began = Date.now()
      const late = new Promise((_, no) => setTimeout(no, MOST_SECONDS * 1000, new Error(`it took more than ${MOST_SECONDS} seconds`)).unref())
      await Promise.race([checkPage(browser, base, page), late]).catch((e) => bad(page, `the check stopped: ${e.message.split('\n')[0]}`))
      if (Date.now() - began > 20000) console.log(`${page} took ${Math.round((Date.now() - began) / 1000)} seconds`)
    }
  }))
  await browser.close()
  server.close()
  server.closeAllConnections()
  const all = [...new Set(problems)].sort().filter((line) => !process.env.EXPECTED || !new RegExp(process.env.EXPECTED).test(line))
  console.log(all.join('\n'))
  console.log(all.length ? `\n${all.length} problem(s) on ${pages.length} pages in ${BROWSER}.` : `All good: ${pages.length} pages in ${BROWSER}.`)
  process.exitCode = all.length ? 1 : 0
})
