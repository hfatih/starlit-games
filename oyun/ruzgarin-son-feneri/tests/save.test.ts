import assert from 'node:assert/strict'
import test from 'node:test'
import { createPuzzles } from '../src/puzzles.ts'
import {
  GameStorage,
  SAVE_KEY,
  SAVE_VERSION,
  SETTINGS_KEY,
  canReachCheckpoint,
  checkpointFor,
  defaultSettings,
  validateSave,
  validateSettings,
  type SaveData,
} from '../src/save.ts'

const cleanProgress = { wind: false, light: false, bells: false, lighthouse: false }
const twoSolved = { wind: true, light: true, bells: false, lighthouse: false }
const complete = { wind: true, light: true, bells: true, lighthouse: true }

const courtyard: SaveData = {
  version: SAVE_VERSION,
  progress: twoSolved,
  checkpoint: 'courtyard',
  elapsedSeconds: 356.5,
}

function storage() {
  const contents = new Map<string, string>()
  return {
    getItem: (key: string) => contents.get(key) ?? null,
    setItem: (key: string, value: string) => { contents.set(key, value) },
    removeItem: (key: string) => { contents.delete(key) },
  }
}

test('her çözüm sıradaki güvenli konuma geçer', () => {
  const first = { ...cleanProgress, wind: true }
  const third = { ...twoSolved, bells: true }
  assert.equal(checkpointFor(cleanProgress), 'dock')
  assert.equal(checkpointFor(first), 'cistern')
  assert.equal(checkpointFor(twoSolved), 'courtyard')
  assert.equal(checkpointFor(third), 'lighthouse')
  assert.equal(checkpointFor(complete), 'lighthouse')
  assert.equal(canReachCheckpoint('terrace', cleanProgress), true)
  assert.equal(canReachCheckpoint('cistern', cleanProgress), false)
  assert.equal(canReachCheckpoint('lighthouse', twoSolved), false)
})

test('hatalı konum kimlikleri çözülmüş son kapının girişine düşer', () => {
  assert.equal(validateSave({ ...courtyard, checkpoint: 'lighthouse' })?.checkpoint, 'courtyard')
  assert.equal(validateSave({ ...courtyard, checkpoint: 'harita-dışı' })?.checkpoint, 'courtyard')
  assert.equal(validateSave({ ...courtyard, checkpoint: 'terrace' })?.checkpoint, 'terrace')
  const inconsistent = validateSave({ ...courtyard, progress: { ...complete, light: false } })
  assert.deepEqual(inconsistent?.progress, { wind: true, light: false, bells: false, lighthouse: false })
  assert.equal(inconsistent?.checkpoint, 'cistern')
})

test('iki çözüm ve biten oyunun mekanizmaları kayıttan kurulabilir', () => {
  const persistent = storage()
  const session = new GameStorage(persistent)
  assert.equal(session.save(courtyard), true)

  const reloaded = new GameStorage(persistent)
  assert.deepEqual(reloaded.getSave(), courtyard)
  const restored = createPuzzles(reloaded.getSave()?.progress)
  assert.deepEqual(restored.wind, [3, 1, 2])
  assert.deepEqual(restored.prism, [1, 2, 3])
  assert.equal(restored.bells, 0)

  assert.equal(reloaded.save({ ...courtyard, progress: complete, checkpoint: 'lighthouse' }), true)
  const final = new GameStorage(persistent).getSave()
  assert.equal(final?.progress.lighthouse, true)
  assert.equal(final?.checkpoint, 'lighthouse')
  assert.equal(final?.elapsedSeconds, 356.5)
  assert.equal(createPuzzles(final?.progress).bells, 3)
})

test('bozuk, eski sürümlü ve yanlış türdeki kayıtlar açılışı bozmaz', () => {
  const persistent = storage()
  const session = new GameStorage(persistent)
  persistent.setItem(SAVE_KEY, '{bozuk')
  assert.equal(session.getSave(), null)
  persistent.setItem(SAVE_KEY, JSON.stringify({ ...courtyard, version: 2 }))
  assert.equal(session.getSave(), null)
  assert.equal(validateSave({ ...courtyard, elapsedSeconds: -1 }), null)
  assert.equal(validateSave({ ...courtyard, progress: { ...courtyard.progress, wind: 'evet' } }), null)
})

test('yeni oyun kayıtları temizler, ayarları korur ve hareket tercihini kullanır', () => {
  const persistent = storage()
  const session = new GameStorage(persistent, true)
  assert.equal(session.getSettings().reducedMotion, true)
  const settings = { ...defaultSettings(true), quality: 'low' as const, muted: true, sensitivity: 1.6 }
  session.save(courtyard)
  session.saveSettings(settings)
  session.clearSave()
  assert.equal(new GameStorage(persistent).getSave(), null)
  assert.deepEqual(new GameStorage(persistent).getSettings(), settings)

  const sanitized = validateSettings({ volume: 90, sensitivity: -5, quality: 'ultra' }, settings)
  assert.deepEqual(sanitized, { ...settings, volume: 1, sensitivity: 0.25 })
})

test('depolama kapanırsa kayıt ve ayarlar oturum belleğinde tutulur', () => {
  const persistent = storage()
  persistent.setItem(SETTINGS_KEY, JSON.stringify({ ...defaultSettings(), muted: true }))
  const session = new GameStorage({ ...persistent, setItem: () => { throw new Error('depolama dolu') } })
  assert.equal(session.available, true)
  assert.equal(session.save(courtyard), false)
  assert.equal(session.available, false)
  assert.deepEqual(session.getSave(), courtyard)
  assert.equal(session.getSettings().muted, true)

  const disabled = new GameStorage(null)
  assert.equal(disabled.available, false)
  assert.equal(disabled.save(courtyard), false)
  assert.deepEqual(disabled.getSave(), courtyard)
})
