import { INITIAL_CORE, INITIAL_SEEDS, PLANTS, SLOTS, WAVES, type Lane, type PlantType, type SlotId } from './data.ts'
import type { Preparation } from './simulation.ts'

export const STORAGE_KEYS = {
  preparation: 'starlit-games:gece-bahcesi:preparation',
  settings: 'starlit-games:gece-bahcesi:settings',
  best: 'starlit-games:gece-bahcesi:best',
} as const
export interface Settings {
  volume: number
  muted: boolean
  quality: 'auto' | 'high' | 'low'
  reducedMotion: boolean
}
export interface BestVictory { core: number; stopped: number }
const defaultSettings: Settings = { volume: .64, muted: false, quality: 'auto', reducedMotion: false }
const defaults = (): Preparation => ({ wave: 1, seeds: INITIAL_SEEDS, core: INITIAL_CORE, mirror: 'A', plants: {}, stats: { stopped: 0, escaped: 0 } })

function parse(value: string | null) {
  if (!value) return null
  try { return JSON.parse(value) as unknown } catch { return null }
}
function object(value: unknown): Record<string, unknown> | null {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : null
}
function finite(value: unknown): value is number { return typeof value === 'number' && Number.isFinite(value) }

export function validatePreparation(value: unknown): Preparation | null {
  const data = object(value)
  if (!data || !Number.isInteger(data.wave) || (data.wave as number) < 1 || (data.wave as number) > WAVES.length
    || !finite(data.seeds) || data.seeds < 0 || data.seeds > 100000
    || !finite(data.core) || data.core <= 0 || data.core > INITIAL_CORE
    || (data.mirror !== 'A' && data.mirror !== 'B')) return null
  const stats = object(data.stats)
  const sourcePlants = object(data.plants)
  if (!stats || !finite(stats.stopped) || !finite(stats.escaped) || !sourcePlants) return null
  const plants: Preparation['plants'] = {}
  for (const slot of SLOTS) {
    const candidate = object(sourcePlants[slot.id])
    if (!candidate) continue
    if ((candidate.type !== 'needle' && candidate.type !== 'fern' && candidate.type !== 'mushroom')
      || (candidate.level !== 1 && candidate.level !== 2)) return null
    plants[slot.id] = { type: candidate.type, level: candidate.level }
  }
  if (Object.keys(sourcePlants).some(id => !SLOTS.some(slot => slot.id === id))) return null
  return {
    wave: data.wave as number, seeds: Math.floor(data.seeds), core: data.core,
    mirror: data.mirror as Lane, plants,
    stats: { stopped: Math.max(0, Math.floor(stats.stopped)), escaped: Math.max(0, Math.floor(stats.escaped)) },
  }
}

export function validateSettings(value: unknown): Settings {
  const data = object(value)
  if (!data) return { ...defaultSettings }
  return {
    volume: finite(data.volume) ? Math.max(0, Math.min(1, data.volume)) : defaultSettings.volume,
    muted: typeof data.muted === 'boolean' ? data.muted : defaultSettings.muted,
    quality: data.quality === 'auto' || data.quality === 'high' || data.quality === 'low' ? data.quality : defaultSettings.quality,
    reducedMotion: typeof data.reducedMotion === 'boolean' ? data.reducedMotion : defaultSettings.reducedMotion,
  }
}

function decodeEnvelope<T>(raw: string | null, validate: (value: unknown) => T | null): T | null {
  const wrapper = object(parse(raw))
  return wrapper?.version === 1 ? validate(wrapper.data) : null
}

export class GardenStorage {
  private storage: Storage | null
  private memory = new Map<string, string>()
  private saveEnabled = true

  constructor(storage?: Storage | null) {
    if (storage !== undefined) this.storage = storage
    else {
      try { this.storage = typeof window === 'undefined' ? null : window.localStorage }
      catch { this.storage = null }
    }
  }
  get persistent(): boolean { return this.storage !== null }

  loadPreparation(): Preparation | null {
    if (!this.saveEnabled) return null
    return decodeEnvelope(this.read(STORAGE_KEYS.preparation), validatePreparation)
  }
  savePreparation(value: Preparation): boolean {
    const safe = validatePreparation(value)
    return safe ? this.write(STORAGE_KEYS.preparation, { version: 1, data: safe }) : false
  }
  clearPreparation(): boolean {
    this.saveEnabled = true
    this.memory.delete(STORAGE_KEYS.preparation)
    if (!this.storage) return false
    try { this.storage.removeItem(STORAGE_KEYS.preparation); return true }
    catch { this.storage = null; return false }
  }
  loadSettings(): Settings { return decodeEnvelope(this.read(STORAGE_KEYS.settings), validateSettings) ?? { ...defaultSettings } }
  saveSettings(settings: Settings): boolean { return this.write(STORAGE_KEYS.settings, { version: 1, data: validateSettings(settings) }) }
  loadBest(): BestVictory | null {
    return decodeEnvelope(this.read(STORAGE_KEYS.best), value => {
      const data = object(value)
      if (!data || !finite(data.core) || data.core < 1 || data.core > INITIAL_CORE || !finite(data.stopped) || data.stopped < 0) return null
      return { core: Math.floor(data.core), stopped: Math.floor(data.stopped) }
    })
  }
  recordVictory(best: BestVictory) {
    const previous = this.loadBest()
    if (previous && (previous.core > best.core || (previous.core === best.core && previous.stopped >= best.stopped))) return
    this.write(STORAGE_KEYS.best, { version: 1, data: best })
  }
  startNewGame(): Preparation {
    this.clearPreparation()
    return defaults()
  }
  private read(key: string): string | null {
    try {
      const value = this.storage?.getItem(key)
      if (value !== null && value !== undefined) return value
    } catch { this.storage = null }
    return this.memory.get(key) ?? null
  }
  private write(key: string, value: unknown): boolean {
    const serialized = JSON.stringify(value)
    this.memory.set(key, serialized)
    if (!this.storage) return false
    try { this.storage.setItem(key, serialized); return true }
    catch { this.storage = null; return false }
  }
}
