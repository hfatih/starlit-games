import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { once } from 'node:events'
import { setTimeout as delay } from 'node:timers/promises'
import { chromium } from 'playwright'

const root = new URL('../', import.meta.url)
const cwd = new URL(root).pathname
const port = 4177
const address = `http://127.0.0.1:${port}/`
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd, stdio: 'ignore' })
let browser

async function waitForServer() {
  for (let attempt = 0; attempt < 80; attempt++) {
    if (server.exitCode !== null) throw new Error(`Önizleme sunucusu ${server.exitCode} koduyla kapandı.`)
    try { const response = await fetch(address); if (response.ok) return } catch {}
    await delay(100)
  }
  throw new Error('Önizleme sunucusu zamanında başlamadı.')
}

try {
  await waitForServer()
  console.log('Önizleme sunucusu hazır.')
  const systemChromium = ['/usr/bin/chromium', '/usr/bin/chromium-browser'].find(existsSync)
  browser = await chromium.launch({
    headless: true,
    ...(systemChromium ? { executablePath: systemChromium } : {}),
    args: ['--no-sandbox', '--enable-webgl', '--ignore-gpu-blocklist', '--use-gl=angle', '--use-angle=swiftshader'],
  })
  console.log('Chromium açıldı.')
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })
  const pageErrors = []
  page.on('pageerror', error => pageErrors.push(error.message))
  await page.goto(address, { waitUntil: 'networkidle' })
  await page.locator('#title-screen').waitFor({ state: 'visible' })
  console.log('Ana menü açıldı.')
  assert.equal(await page.locator('#game-canvas').evaluate(canvas => Boolean(canvas.getContext('webgl2'))), true, 'Sahne WebGL 2 bağlamı oluşturmalı.')

  await page.locator('#new-game').click()
  await page.locator('#game-hud').waitFor({ state: 'visible' })
  assert.equal(await page.locator('#core-value').textContent(), '20 / 20')
  assert.equal(await page.locator('#seeds-value').textContent(), '160')
  assert.equal(await page.locator('#placement-hint').isVisible(), true)

  await page.locator('#slots-button').click()
  await page.locator('#game-dialog').waitFor({ state: 'visible' })
  await page.locator('#slots-list .slot-choice').filter({ hasText: 'Y2' }).click()
  await page.locator('[data-type="needle"]').click()
  await page.locator('#plant-confirm').click()
  assert.equal(await page.locator('#seeds-value').textContent(), '100')
  assert.equal(await page.locator('#placement-hint').isVisible(), false)

  await page.locator('#start-wave').click()
  await page.locator('#active-wave').waitFor({ state: 'visible' })
  await page.locator('#speed-2').click()
  assert.equal(await page.locator('#speed-2').getAttribute('aria-pressed'), 'true')
  await page.locator('#pause-button').click()
  await page.locator('#pause-panel').waitFor({ state: 'visible' })
  const frozenRobots = await page.locator('#remaining-value').textContent()
  await delay(600)
  assert.equal(await page.locator('#remaining-value').textContent(), frozenRobots, 'Duraklatma doğuşları ve robot sayısını dondurmalı.')
  await page.locator('#resume').click()

  await page.reload({ waitUntil: 'networkidle' })
  await page.locator('#title-screen').waitFor({ state: 'visible' })
  assert.equal(await page.locator('#continue-game').isVisible(), true)
  await page.locator('#continue-game').click()
  console.log('Yenileme sonrası kayıt yüklendi.')
  assert.equal(await page.locator('#wave-value').textContent(), '1 / 7', 'Aktif dalga yenilemede dalga başı kaydına dönmeli.')
  assert.equal(await page.locator('#seeds-value').textContent(), '100', 'Aktif dalga yenilemede baştaki tohumlar korunmalı.')
  await page.close()

  for (const viewport of [{ width: 390, height: 844 }, { width: 844, height: 390 }]) {
    console.log(`Mobil görünüm hazırlanıyor: ${viewport.width}×${viewport.height}`)
    const mobile = await browser.newPage({ viewport, reducedMotion: 'reduce' })
    mobile.on('pageerror', error => pageErrors.push(error.message))
    await mobile.goto(address, { waitUntil: 'networkidle' })
    await mobile.locator('#title-screen').waitFor({ state: 'visible' })
    await mobile.locator('#new-game').click()
    console.log(`Yeni oyun açıldı: ${viewport.width}×${viewport.height}`)
    const layout = await mobile.evaluate(() => {
      const ids = ['game-stage', 'control-deck', 'start-wave']
      return Object.fromEntries(ids.map(id => {
        const rect = document.getElementById(id).getBoundingClientRect()
        return [id, { left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom, width: rect.width, height: rect.height }]
      }))
    })
    for (const [id, rect] of Object.entries(layout)) {
      assert.ok(rect.left >= 0 && rect.top >= 0 && rect.right <= viewport.width + 1 && rect.bottom <= viewport.height + 1, `${viewport.width}×${viewport.height} görünümünde ${id} ekran içinde kalmalı: ${JSON.stringify(rect)}`)
    }
    assert.ok(layout['start-wave'].height >= 44, 'Dokunma düğmesi en az 44 CSS px yüksekliğinde olmalı.')
    await mobile.close()
    console.log(`Görünüm yerleşimi geçti: ${viewport.width}×${viewport.height}`)
  }

  assert.deepEqual(pageErrors, [], `Tarayıcı çalışma zamanı hatası: ${pageErrors.join(' | ')}`)
  console.log('Tarayıcı akışı geçti: WebGL 2, yeni oyun, ekim, dalga, duraklatma, kayıt ve iki mobil yön.');
} finally {
  if (browser) await browser.close()
  server.kill('SIGTERM')
  await Promise.race([once(server, 'exit'), delay(1000)])
}
