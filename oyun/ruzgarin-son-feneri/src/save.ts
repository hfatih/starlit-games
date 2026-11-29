import type { Progress } from './puzzles.ts'

export const SAVE_KEY = 'starlit-games:ruzgarin-son-feneri:save'
export const SETTINGS_KEY = 'starlit-games:ruzgarin-son-feneri:settings'
export const SAVE_VERSION = 1

export type Checkpoint = 'dock' | 'terrace' | 'cistern' | 'courtyard' | 'lighthouse'
export type Quality = 'auto' | 'high' | 'low'

export interface Settings {
  volume: number
  muted: boolean
  sensitivity: number
  quality: Quality
  reducedMotion: boolean
}

export interface SaveData {
  version: typeof SAVE_VERSION
  progress: Progress
  checkpoint: Checkpoint
  elapsedSeconds: number
}

type StorageAccess = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>
type StorageKey = typeof SAVE_KEY | typeof SETTINGS_KEY

export function checkpointFor(progress: Readonly<Progress>): Checkpoint {
  if (!progress.wind) return 'dock'
  if (!progress.light) return 'cistern'
  return progress.bells ? 'lighthouse' : 'courtyard'
}

export function canReachCheckpoint(id: unknown, progress: Readonly<Progress>): id is Checkpoint {
  switch (id) {
    case 'dock':
    case 'terrace': return true
    case 'cistern': return progress.wind
    case 'courtyard': return progress.wind && progress.light
    case 'lighthouse': return progress.wind && progress.light && progress.bells
    default: return false
  }
}

export function defaultSettings(reduceMotion = prefersReducedMotion()): Settings {
  return { volume: 0.65, muted: false, sensitivity: 1, quality: 'auto', reducedMotion: reduceMotion }
}

function object(value: unknown): Record<string, unknown> | null {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return null
  return value as Record<string, unknown>
}

function parse(value: string | null): unknown {
  if (value === null) return null
  try {
    return JSON.parse(value) as unknown
  } catch {
    return null
  }
}

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function clamp(value: unknown, minimum: number, maximum: number, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.min(maximum, Math.max(minimum, value))
    : fallback
}

export function validateSettings(value: unknown, defaults = defaultSettings()): Settings {
  const data = object(value)
  if (!data) return { ...defaults }

  const { volume, muted, sensitivity, quality, reducedMotion } = data
  return {
    volume: clamp(volume, 0, 1, defaults.volume),
    muted: typeof muted === 'boolean' ? muted : defaults.muted,
    sensitivity: clamp(sensitivity, 0.25, 2.5, defaults.sensitivity),
    quality: quality === 'auto' || quality === 'high' || quality === 'low' ? quality : defaults.quality,
    reducedMotion: typeof reducedMotion === 'boolean' ? reducedMotion : defaults.reducedMotion,
  }
}

export function validateSave(value: unknown): SaveData | null {
  const data = object(value)
  if (!data || data.version !== SAVE_VERSION) return null
  const flags = object(data.progress)
  if (!flags) return null
  const { wind, light, bells, lighthouse } = flags
  const elapsedSeconds = data.elapsedSeconds
  if (typeof wind !== 'boolean' || typeof light !== 'boolean' || typeof bells !== 'boolean' ||
    typeof lighthouse !== 'boolean' || typeof elapsedSeconds !== 'number' ||
    !Number.isFinite(elapsedSeconds) || elapsedSeconds < 0) return null

  const progress = {
    wind,
    light: wind && light,
    bells: wind && light && bells,
    lighthouse: wind && light && bells && lighthouse,
  }

  const checkpoint = canReachCheckpoint(data.checkpoint, progress) ? data.checkpoint : checkpointFor(progress)
  return { version: SAVE_VERSION, progress, checkpoint, elapsedSeconds }
}

function openBrowserStorage(): StorageAccess | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage
  } catch {
    return null
  }
}

export class GameStorage {
  private store: StorageAccess | null
  private readonly cache = new Map<StorageKey, string | null>()
  private readonly defaults: Settings

  constructor(store = openBrowserStorage(), reduceMotion = prefersReducedMotion()) {
    this.store = store
    this.defaults = defaultSettings(reduceMotion)
    this.read(SAVE_KEY)
    this.read(SETTINGS_KEY)
  }

  get available(): boolean {
    return this.store !== null
  }

  getSave(): SaveData | null {
    return validateSave(parse(this.read(SAVE_KEY)))
  }

  save(data: SaveData): boolean {
    const validated = validateSave(data)
    return validated !== null && this.write(SAVE_KEY, JSON.stringify(validated))
  }

  clearSave(): boolean {
    return this.write(SAVE_KEY, null)
  }

  getSettings(): Settings {
    return validateSettings(parse(this.read(SETTINGS_KEY)), this.defaults)
  }

  saveSettings(settings: Settings): boolean {
    return this.write(SETTINGS_KEY, JSON.stringify(validateSettings(settings, this.defaults)))
  }

  private read(key: StorageKey): string | null {
    if (this.store) {
      try {
        this.cache.set(key, this.store.getItem(key))
      } catch {
        this.store = null
      }
    }
    return this.cache.get(key) ?? null
  }

  private write(key: StorageKey, value: string | null): boolean {
    this.cache.set(key, value)
    if (!this.store) return false

    try {
      if (value === null) this.store.removeItem(key)
      else this.store.setItem(key, value)
      return true
    } catch {
      this.store = null
      return false
    }
  }
}
