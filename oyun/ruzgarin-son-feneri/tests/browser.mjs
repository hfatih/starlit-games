import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdir, mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { extname, join, resolve, sep } from 'node:path'
import { chromium } from 'playwright'
import { build } from 'vite'

const SAVE_KEY = 'starlit-games:ruzgarin-son-feneri:save'
const SETTINGS_KEY = 'starlit-games:ruzgarin-son-feneri:settings'
const SCREENSHOTS = 'test-results'
const dist = resolve('dist')
const instrumented = await mkdtemp(join(tmpdir(), 'fener-test-'))
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
}
const routes = [
  ['/izleme/', instrumented],
  ['/oyun/ruzgarin-son-feneri/dist/', dist],
  ['/', dist],
]
const server = createServer(async (req, res) => {
  try {
    const pathname = new URL(req.url, 'http://localhost').pathname
    const [prefix, root] = routes.find(([prefix]) => pathname.startsWith(prefix))
    const path = resolve(root, decodeURIComponent(pathname.slice(prefix.length)) || 'index.html')
    if (!path.startsWith(root + sep)) throw new Error('Geçersiz yol')
    const bytes = await readFile(path)
    res.writeHead(200, { 'Content-Type': types[extname(path)] ?? 'application/octet-stream' })
    res.end(bytes)
  } catch {
    res.writeHead(404)
    res.end()
  }
})

function screen(page, name) {
  return page.waitForFunction(name => document.documentElement.dataset.screen === name, name, { timeout: 25_000 })
}
const snapshot = page => page.evaluate(() => window.__fenerTest())
const reach = (page, id) => page.waitForFunction(id => window.__fenerTest().target === id, id, { timeout: 3500 })
const flags = (page, wanted) => page.waitForFunction(values => {
  const { access } = window.__fenerTest()
  return values.every((value, i) => value === access[i])
}, wanted)
const shot = (page, name) => page.screenshot({ path: join(SCREENSHOTS, name + '.png') })
const click = (page, id) => page.locator('#' + id).click()

async function goAxis(page, axis, destination) {
  const index = axis === 'x' ? 0 : 2
  const start = (await snapshot(page)).coordinates[index]
  if (Math.abs(destination - start) < 0.16) return
  const sign = Math.sign(destination - start)
  const key = (axis === 'x' ? ['d', 'a'] : ['s', 'w'])[Number(sign > 0)]
  await page.keyboard.down(key)
  try {
    await page.waitForFunction(({ index, destination, sign }) => {
      return (window.__fenerTest().coordinates[index] - destination) * sign >= -0.10
    }, { index, destination, sign }, { timeout: 22_000 })
  } catch {
    throw new Error(`Yürüme hedefi ${axis}=${destination}, konum ${JSON.stringify(await snapshot(page))}`)
  } finally {
    await page.keyboard.up(key)
  }
}

async function go(page, x, z) {
  await goAxis(page, 'x', x)
  await goAxis(page, 'z', z)
}

async function tap(page, count = 1) {
  for (let i = 0; i < count; i++) await page.keyboard.press('e')
}

async function configure(page, reduced) {
  await click(page, 'title-settings')
  await page.locator('#muted').check()
  await page.locator('#reduced-motion').setChecked(reduced)
  await page.locator('#quality').selectOption('low')
  await click(page, 'settings-back')
}

async function play(page, base) {
  console.log('Masaüstü: iskele, giriş ve klavye')
  await page.goto(base + '/izleme/')
  await screen(page, 'title')
  await shot(page, '01-baslangic')
  await configure(page, true)
  await page.locator('#new-game').focus()
  await page.keyboard.press('Enter')
  await screen(page, 'playing')
  await flags(page, [false, false, false])
  assert.match(await page.locator('#tutorial-desktop').innerText(), /WASD/)
  await goAxis(page, 'x', -13.42)
  await reach(page, 'dock-sign')
  assert.match(await page.locator('#tutorial-desktop').innerText(), /E tuşuna/)
  await tap(page)
  await page.locator('#sign-panel').waitFor({ state: 'visible' })
  await tap(page)
  await page.locator('#sign-panel').waitFor({ state: 'hidden' })
  assert.equal(await page.locator('#tutorial').isVisible(), false)
  await page.keyboard.press('Escape')
  await screen(page, 'pause')
  const paused = (await snapshot(page)).coordinates
  await page.keyboard.press('w', { delay: 200 })
  assert.deepEqual((await snapshot(page)).coordinates, paused)
  await page.keyboard.press('Escape')
  await screen(page, 'playing')

  // The small unrailed edge at the stern exercises the same recovery as the ravine.
  await page.keyboard.down('s')
  try {
    await page.waitForFunction(() => document.querySelector('#toast-text')?.textContent?.includes('güvenli noktaya'), null, { timeout: 18_000 })
  } catch {
    await shot(page, 'hata-dusus')
    throw new Error('Düşüş doğrulanamadı. ' + JSON.stringify(await snapshot(page)))
  } finally {
    await page.keyboard.up('s')
  }
  assert.equal((await snapshot(page)).progress.wind, false)

  console.log('Masaüstü: kıyı patikası ve rüzgâr kapısı')
  await go(page, -14, -20)
  await go(page, -12.50, -15.2)
  await goAxis(page, 'x', -12)
  await goAxis(page, 'z', -8.1)
  await go(page, -10.35, -6.2)
  await go(page, -8.55, -4.8)
  await go(page, -8, 2.1)
  await go(page, -5, 2.55)
  await reach(page, 'wind-0')
  await tap(page, 1)
  assert.deepEqual((await snapshot(page)).wind, [1, 0, 0])
  await flags(page, [false, false, false])
  await tap(page, 2)
  await go(page, 0, 2.55)
  await reach(page, 'wind-1')
  await tap(page)
  await go(page, 5, 2.55)
  await reach(page, 'wind-2')
  await tap(page, 2)
  await flags(page, [true, false, false])
  assert.match(await page.locator('#objective-text').innerText(), /alıcıya/)
  await goAxis(page, 'x', 1.3)
  await goAxis(page, 'z', 6.0)
  await go(page, 0, 19.95)

  console.log('Masaüstü: ışık zinciri ve açılan köprü')
  await go(page, -4, 23.6)
  await reach(page, 'prism-0')
  await tap(page, 2) // The beam returns to its source.
  assert.deepEqual((await snapshot(page)).prism, [2, 0, 0])
  await flags(page, [true, false, false])
  await tap(page, 3)
  await go(page, -2.7, 28.7)
  await goAxis(page, 'x', -4)
  await reach(page, 'prism-1')
  await tap(page, 2)
  await go(page, 3, 28.7)
  await reach(page, 'prism-2')
  await tap(page, 3)
  await flags(page, [true, true, false])
  await shot(page, '02-isik-zinciri')
  await goAxis(page, 'x', 0)
  await goAxis(page, 'z', 44.8)
  await page.reload()
  await screen(page, 'title')
  await click(page, 'continue-game')
  await screen(page, 'playing')
  await flags(page, [true, true, false])
  assert.equal((await snapshot(page)).coordinates[2].toFixed(1), '44.6')

  console.log('Masaüstü: çanlar, fener ve kayıt yenileme')
  await go(page, 0, 47.1)
  await reach(page, 'bell-1')
  await tap(page)
  assert.equal((await snapshot(page)).bells, 1)
  await goAxis(page, 'x', 5)
  await reach(page, 'bell-0')
  await tap(page)
  assert.equal((await snapshot(page)).bells, 0)
  assert.match(await page.locator('#toast-text').innerText(), /Ses dağıldı/)
  await goAxis(page, 'x', 0)
  await reach(page, 'bell-1')
  await tap(page)
  await goAxis(page, 'x', -5)
  await reach(page, 'bell-2')
  await tap(page)
  await goAxis(page, 'x', 5)
  await reach(page, 'bell-0')
  await tap(page)
  await flags(page, [true, true, true])
  await go(page, 2.6, 53)
  await go(page, 0.65, 63.2)
  await reach(page, 'lever')
  await tap(page)
  await screen(page, 'ending')
  await shot(page, '03-yanan-fener')
  assert.equal((await snapshot(page)).progress.lighthouse, true)
  await click(page, 'return-to-coast')
  await screen(page, 'playing')
  await tap(page)
  await screen(page, 'playing')
  await page.reload()
  await screen(page, 'title')
  await click(page, 'continue-game')
  await screen(page, 'playing')
  await flags(page, [true, true, true])
  assert.equal((await snapshot(page)).progress.lighthouse, true)
  await page.keyboard.press('Escape')
  await click(page, 'pause-menu')
  await click(page, 'new-game')
  await page.locator('#confirm-new').waitFor({ state: 'visible' })
  await click(page, 'cancel-new')
  assert.equal(await page.locator('#continue-game').isVisible(), true)
  await click(page, 'new-game')
  await click(page, 'confirm-new')
  await flags(page, [false, false, false])
  const settings = await page.evaluate(key => JSON.parse(localStorage.getItem(key)), SETTINGS_KEY)
  assert.equal(settings.muted && settings.reducedMotion, true)

  await page.evaluate(key => localStorage.setItem(key, '{bozuk'), SAVE_KEY)
  await page.reload()
  await screen(page, 'title')
  assert.equal(await page.locator('#continue-game').isVisible(), false)

  // Use a completed courtyard checkpoint to exercise the optional cinematic controls.
  await page.evaluate(key => localStorage.setItem(key, JSON.stringify({
    version: 1, checkpoint: 'lighthouse', elapsedSeconds: 150,
    progress: { wind: true, light: true, bells: true, lighthouse: false },
  })), SAVE_KEY)
  await page.reload()
  await screen(page, 'title')
  await configure(page, false)
  await click(page, 'continue-game')
  await go(page, 0.7, 63.2)
  await reach(page, 'lever')
  await tap(page)
  await screen(page, 'cinematic')
  assert.equal(await page.evaluate(key => JSON.parse(localStorage.getItem(key)).progress.lighthouse, SAVE_KEY), true)
  await click(page, 'skip-final')
  await screen(page, 'ending')
}

async function mobile(browser, base) {
  console.log('Mobil: portre, yatay görünüm ve eşzamanlı dokunma')
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce',
  })
  const page = await context.newPage()
  await page.goto(base + '/izleme/')
  await screen(page, 'title')
  await configure(page, true)
  await click(page, 'new-game')
  await screen(page, 'playing')
  await page.locator('#move-pad').waitFor({ state: 'visible' })
  await shot(page, '04-mobil-portre')
  await page.locator('#touch-action[aria-disabled="false"]').waitFor()
  await page.locator('#touch-action').tap()
  await page.locator('#sign-panel').waitFor({ state: 'visible' })
  await click(page, 'close-sign')
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  const before = await snapshot(page)
  const stick = await page.locator('#move-pad').boundingBox()
  const client = await context.newCDPSession(page)
  const left = { x: Math.round(stick.x + stick.width * 0.5), y: Math.round(stick.y + stick.height * 0.22), id: 1 }
  const right = { x: 302, y: 534, id: 2 }
  await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [left, right] })
  await client.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [left, { ...right, x: 348 }] })
  try {
    await page.waitForFunction(({ coordinates, yaw }) => {
      const reading = window.__fenerTest()
      return reading.coordinates[2] > coordinates[2] + 0.30 && Math.abs(reading.yaw - yaw) > 0.05
    }, before, { timeout: 5000 })
  } finally {
    await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  }
  const running = await snapshot(page)
  await page.setViewportSize({ width: 844, height: 390 })
  await page.locator('#move-pad').waitFor({ state: 'visible' })
  await page.locator('#touch-action').waitFor({ state: 'visible' })
  await shot(page, '05-mobil-yatay')
  assert.deepEqual((await snapshot(page)).progress, running.progress)
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth === innerWidth), true)
  await click(page, 'pause-button')
  await click(page, 'pause-settings')
  await click(page, 'settings-back')
  await click(page, 'resume')
  await screen(page, 'playing')
  console.log(`Düşük profil, mobil örnek kadraj: ${running.drawCalls} çizim çağrısı, ${running.triangles} üçgen`)
  await context.close()
}

let browser
try {
  await mkdir(SCREENSHOTS, { recursive: true })
  await readFile(join(dist, 'index.html'))
  await build({ mode: 'test', build: { outDir: instrumented, emptyOutDir: true } })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const base = 'http://127.0.0.1:' + server.address().port
  browser = await chromium.launch({
    executablePath: process.env.FENER_CHROMIUM || undefined,
    args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-dev-shm-usage'],
  })
  const page = await browser.newPage({ viewport: { width: 1180, height: 680 }, deviceScaleFactor: 0.45 })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('response', response => {
    if (response.status() >= 400 && !response.url().endsWith('/favicon.ico')) errors.push(response.url())
  })
  for (const url of ['/', '/oyun/ruzgarin-son-feneri/dist/']) {
    await page.goto(base + url)
    await screen(page, 'title')
    assert.equal(await page.evaluate(() => typeof window.__fenerTest), 'undefined')
  }
  console.log('Üretim dosyaları kökte ve alt dizinde açıldı.')
  try {
    await play(page, base)
    await mobile(browser, base)
  } catch (error) {
    await shot(page, 'hata-son-kare')
    throw error
  }
  assert.deepEqual(errors, [])
  console.log('Tarayıcı kabul testleri geçti.')
} finally {
  await browser?.close()
  server.close()
  await rm(instrumented, { recursive: true, force: true })
}
