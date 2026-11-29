import { catalog, createGame, storyQuests } from './simulation.js'

const dbName = 'starlit-games-evergreen-valley'
const backupKind = 'evergreen-valley'
const maxBytes = 4 * 1024 * 1024
const revisions = new Map()
const pending = new Map()
let connection

function database() {
  if (!connection) {
    connection = new Promise((resolve, reject) => {
      const open = indexedDB.open(dbName, 1)
      open.onupgradeneeded = () => {
        open.result.createObjectStore('saves')
        open.result.createObjectStore('summaries', { keyPath: 'slot' })
      }
      open.onsuccess = () => {
        const db = open.result
        db.onversionchange = () => { db.close(); connection = null }
        resolve(db)
      }
      open.onerror = () => reject(open.error)
      open.onblocked = () => reject(new Error('Kayıt alanını açmak için diğer Evergreen Valley sekmelerini kapat.'))
    }).catch(error => {
      connection = null
      throw error
    })
  }
  return connection
}

function invalid() {
  throw new Error('Kayıt eksik, bozuk veya bu oyun sürümüyle uyumsuz.')
}
function requireValue(condition) { if (!condition) invalid() }
const owns = (object, key) => Object.hasOwn(object, key)
const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value)
const finite = (value, min = 0, max = 1e250) => Number.isFinite(value) && value >= min && value <= max
const whole = (value, min = 0, max = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(value) && value >= min && value <= max
const keyId = value => typeof value === 'string' && /^[a-zA-Z][a-zA-Z0-9_-]{0,63}$/.test(value) && !owns(Object.prototype, value)
const catalogId = (table, value) => keyId(value) && owns(table, value)
const oneOf = choices => value => choices.includes(value)
const pct = number => finite(number, 0, 100)
const fraction = number => finite(number, 0, 1)
const coordinate = number => finite(number, -1024, 1024)
const angle = number => finite(number, -1e9, 1e9)
const fields = (object, keys, check) => isRecord(object) && keys.every(key => check(object[key]))
const list = (array, max, check) => Array.isArray(array) && array.length <= max && array.every(check)
const dict = (object, keyCheck, valueCheck) => isRecord(object) && Object.entries(object).every(([key, value]) => keyCheck(key) && valueCheck(value))

// Future optional fields survive a round trip, while bounded JSON prevents deeply
// nested input and unsafe object keys from reaching the simulation or renderer.
function checkJson(value, depth = 0) {
  requireValue(depth <= 12)
  if (value === null || typeof value === 'boolean') return
  if (typeof value === 'number') return requireValue(Number.isFinite(value))
  if (typeof value === 'string') return requireValue(value.length <= 512)
  requireValue(typeof value === 'object')
  if (Array.isArray(value)) {
    requireValue(value.length <= 4096)
    for (const child of value) checkJson(child, depth + 1)
    return
  }
  const keys = Object.keys(value)
  requireValue(keys.length <= 512)
  for (const key of keys) {
    requireValue(key.length <= 80 && !owns(Object.prototype, key) && key !== 'prototype')
    checkJson(value[key], depth + 1)
  }
}

function validated(state) {
  requireValue(isRecord(state) && state.version === 1)
  checkJson(state)
  const starter = createGame()
  const item = id => catalogId(catalog.items, id)
  const crop = id => catalogId(catalog.crops, id)
  const npc = id => catalogId(catalog.npcs, id)
  const goods = object => dict(object, item, n => whole(n))
  const safeCounter = n => whole(n)
  const nonnegative = n => finite(n)

  // Additive save fields can be absent in an earlier save of this version.
  for (const key of ['quality','storage','cargo','output','research','relationships','talkDays','giftDays','discovered','contracts','villageLevel','queue','market','story','lastGather','resources','notifications','debt','insured','tools','workshopLevel','selectedTool','driving']) {
    if (!owns(state, key)) state[key] = starter[key]
  }

  requireValue(whole(state.day, 1) && finite(state.minutes, 0, 1440) && state.minutes < 1440)
  requireValue(fields(state, ['sequence','worldSeed','villageLevel','workshopLevel'], safeCounter) && whole(state.nextId, 1))
  requireValue(fields(state, ['money','debt'], nonnegative) && pct(state.stamina) && typeof state.insured === 'boolean')
  requireValue(fields(state.player, ['x','z'], coordinate) && fields(state.player, ['yaw','pitch'], angle))
  requireValue(crop(state.selectedSeed) && oneOf(['hand','hoe','seed','water','harvest'])(state.selectedTool))

  for (const store of [state.inventory, state.storage, state.cargo, state.output]) requireValue(goods(store))
  requireValue(dict(state.quality, item, v => finite(v, 0, 3)) && dict(state.market, item, nonnegative))
  for (const map of [state.talkDays, state.giftDays, state.relationships]) requireValue(dict(map, npc, safeCounter))
  requireValue(dict(state.lastGather, keyId, nonnegative) && isRecord(state.resources))
  requireValue(dict(state.skills, keyId, nonnegative) && fields(state.skills, Object.keys(starter.skills), nonnegative))
  requireValue(dict(state.stats, keyId, nonnegative))
  for (const key of Object.keys(starter.stats)) if (!owns(state.stats, key)) state.stats[key] = 0
  requireValue(dict(state.tools, keyId, pct) && fields(state.tools, Object.keys(starter.tools), pct))
  requireValue(list(state.research, 64, id => catalogId(catalog.research, id)))
  requireValue(list(state.story, 128, id => storyQuests.some(q => q.id === id)))
  requireValue(list(state.discovered, 512, keyId))
  requireValue(list(state.contracts, 512, id => typeof id === 'string' && /^(day|week|season)\d{1,16}$/.test(id)))
  requireValue(list(state.notifications, 128, message => typeof message === 'string'))

  const entityIds = new Set()
  let largestId = 0
  function entity(value, spatial = true) {
    if (!isRecord(value) || !keyId(value.id) || entityIds.has(value.id)) return false
    entityIds.add(value.id)
    const match = /^[abpjv](\d+)$/.exec(value.id)
    if (match) largestId = Math.max(largestId, Number(match[1]))
    return !spatial || fields(value, ['x','z'], coordinate)
  }
  requireValue(list(state.plots, 2048, plot =>
    entity(plot) && typeof plot.tilled === 'boolean' && (plot.crop === null || crop(plot.crop)) &&
    (plot.previous === null || crop(plot.previous)) && fraction(plot.growth) && finite(plot.quality, 0, 3) &&
    fields(plot, ['moisture','fertility','nitrogen','phosphorus','potassium','organic'], pct) &&
    fields(plot, ['pests','weeds'], fraction) && finite(plot.ph, 0, 14) && oneOf(['tınlı','kumlu','killi'])(plot.soil)
  ) && state.plots.length > 0)
  requireValue(list(state.animals, 1024, animal =>
    entity(animal) && catalogId(catalog.animals, animal.species) &&
    fields(animal, ['hunger','thirst','health','happiness'], pct) && finite(animal.age) && whole(animal.product) &&
    finite(animal.genetics, .01, 4) && finite(animal.progress, 0, 2) && whole(animal.breedDay)
  ))
  requireValue(list(state.buildings, 1024, building =>
    entity(building) && catalogId(catalog.buildings, building.type) && angle(building.yaw) && whole(building.level, 1)
  ))
  const vehicles = catalog.vehicles || { tractor: true }
  requireValue(list(state.vehicles, 128, vehicle =>
    entity(vehicle) && catalogId(vehicles, vehicle.type) && angle(vehicle.yaw) && pct(vehicle.fuel) && pct(vehicle.condition) &&
    goods(vehicle.cargo) && (vehicle.attachment == null || keyId(vehicle.attachment))
  ) && state.vehicles.length > 0)
  requireValue(state.driving === null || state.vehicles.some(vehicle => vehicle.id === state.driving))
  requireValue(list(state.queue, 1028, job =>
    entity(job, false) && catalogId(catalog.recipes, job.recipe) && finite(job.remaining, 0, 1e7)
  ))
  requireValue(state.nextId > largestId)
  return state
}

function slotNumber(slot) {
  if (!whole(slot, 1, 3)) throw new Error('Geçersiz kayıt yuvası.')
  return slot
}

// Capture game data when Save is requested. Per-slot serialization and a
// single transaction for both stores keep the live HUD and disk in agreement.
function ordered(slot, fn) {
  const result = (pending.get(slot) || Promise.resolve()).catch(() => {}).then(fn)
  pending.set(slot, result)
  const clear = () => { if (pending.get(slot) === result) pending.delete(slot) }
  result.then(clear, clear)
  return result
}

function readRecord(db, name, key) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(name, 'readonly')
    const store = tx.objectStore(name)
    const request = key === undefined ? store.getAll() : store.get(key)
    tx.oncomplete = () => resolve(request.result)
    tx.onabort = () => reject(tx.error || new Error('Kayıt okunamadı.'))
  })
}

export async function listSaves() {
  await Promise.allSettled([...pending.values()])
  const rows = await readRecord(await database(), 'summaries')
  const validRows = rows.filter(row => row && whole(row.slot, 1, 3))
  for (const slot of [1, 2, 3]) {
    if (!revisions.has(slot)) revisions.set(slot, validRows.find(row => row.slot === slot)?.updated ?? null)
  }
  return validRows.sort((a, b) => a.slot - b.slot)
}

export async function readSave(slot) {
  slotNumber(slot)
  return ordered(slot, async () => {
    const row = await readRecord(await database(), 'saves', slot)
    revisions.set(slot, row?.updated ?? null)
    return row ? validated(row.state) : null
  })
}

export async function writeSave(slot, state) {
  slotNumber(slot)
  const snapshot = validated(structuredClone(state))
  return ordered(slot, async () => {
    const db = await database()
    return new Promise((resolve, reject) => {
      const tx = db.transaction(['saves','summaries'], 'readwrite')
      const summaries = tx.objectStore('summaries')
      const saved = summaries.get(slot)
      let summary, conflict = false
      saved.onsuccess = () => {
        const previous = saved.result?.updated ?? null
        if (revisions.has(slot) && revisions.get(slot) !== previous) {
          conflict = true
          tx.abort()
          return
        }
        const updated = Math.max(Date.now(), (previous ?? 0) + 1)
        summary = { slot, day: snapshot.day, money: snapshot.money, updated }
        tx.objectStore('saves').put({ updated, state: snapshot }, slot)
        summaries.put(summary)
      }
      tx.oncomplete = () => { revisions.set(slot, summary.updated); resolve(summary) }
      tx.onabort = () => reject(conflict
        ? new Error('Bu yuva başka sekmede değişti. Güncel kaydı tekrar yükle.')
        : tx.error || new Error('Çiftlik kaydedilemedi.'))
    })
  })
}

export function exportBackup(state) {
  const backup = { game: backupKind, format: 1, state: validated(structuredClone(state)) }
  const blob = new Blob([JSON.stringify(backup)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.download = 'evergreen-valley-gun-' + state.day + '.json'
  link.href = url
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export async function parseBackup(file) {
  if (!file || typeof file.text !== 'function' || !whole(file.size, 1, maxBytes)) {
    throw new Error('En fazla 4 MB boyutunda bir Evergreen Valley JSON yedeği seç.')
  }
  let data
  try { data = JSON.parse(await file.text()) } catch { invalid() }
  requireValue(isRecord(data) && data.game === backupKind && data.format === 1)
  return validated(data.state)
}
