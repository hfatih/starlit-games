import { TRACK_VERSION, track, type CourseId } from './track'
import { PHYSICS_VERSION } from './drive'

// Seconds and metres, with yaw in radians. The compact format keeps long laps small.
export type GhostSample = [time: number, x: number, y: number, z: number, yaw: number]
export type GhostPose = { x: number; y: number; z: number; yaw: number }
export interface GhostLap {
  courseId: CourseId
  trackVersion: number
  physicsVersion: number
  count: number
  duration: number
  samples: GhostSample[]
}
export const recordKey = (courseId: CourseId) => 'starlit.neon-akinti.circuit.v2.' + courseId
export const RECORD_KEY = recordKey('sahil')
export const MAX_GHOST_SAMPLES = 12_002
type RecordStorage = Pick<Storage, 'getItem' | 'setItem'>

function browserStorage(): RecordStorage | null {
  try { return globalThis.localStorage ?? null } catch { return null }
}

function validTime(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
}

export function makeGhost(duration: number, samples: GhostSample[]): GhostLap {
  return { courseId: track.course.id, trackVersion: TRACK_VERSION, physicsVersion: PHYSICS_VERSION, count: samples.length, duration, samples }
}

export function validGhost(value: unknown, bestTime: number | null, courseId: CourseId = track.course.id): value is GhostLap {
  if (!value || typeof value !== 'object' || bestTime === null) return false
  const g = value as Partial<GhostLap>
  if (g.courseId !== courseId || g.trackVersion !== TRACK_VERSION || g.physicsVersion !== PHYSICS_VERSION ||
    !validTime(g.duration) || Math.abs(g.duration - bestTime) > 0.0005 ||
    !Array.isArray(g.samples) || g.count !== g.samples.length ||
    g.samples.length < 2 || g.samples.length > MAX_GHOST_SAMPLES) return false

  let previousTime = -1
  for (const sample of g.samples) {
    if (!Array.isArray(sample) || sample.length !== 5 ||
      !sample.every(n => typeof n === 'number' && Number.isFinite(n))) return false
    const [time, x, y, z, yaw] = sample
    if (time < 0 || time <= previousTime || time > g.duration + 0.0005 ||
      Math.max(Math.abs(x), Math.abs(z), Math.abs(y)) > 5000 || Math.abs(yaw) > 1e5) return false
    previousTime = time
  }
  return g.samples[0][0] === 0 && Math.abs(previousTime - g.duration) <= 0.0005
}

export function lerpYaw(a: number, b: number, fraction: number): number {
  const difference = Math.atan2(Math.sin(b - a), Math.cos(b - a))
  return a + difference * fraction
}

export function sampleGhost(g: GhostLap | null, time: number): GhostPose | null {
  if (!g || !Number.isFinite(time) || time < 0 || time >= g.duration) return null
  const samples = g.samples
  let lo = 0, hi = samples.length - 1
  while (hi - lo > 1) {
    const mid = (lo + hi) >>> 1
    if (samples[mid][0] <= time) lo = mid
    else hi = mid
  }
  const a = samples[lo], b = samples[hi]
  const u = (time - a[0]) / (b[0] - a[0])
  return {
    x: a[1] + (b[1] - a[1]) * u, y: a[2] + (b[2] - a[2]) * u,
    z: a[3] + (b[3] - a[3]) * u, yaw: lerpYaw(a[4], b[4], u),
  }
}

export class RecordStore {
  bestRace: number | null = null
  bestLap: number | null = null
  ghost: GhostLap | null = null
  private storage: RecordStorage | null

  constructor(storage = browserStorage(), private readonly courseId: CourseId = track.course.id) {
    this.storage = storage
    try {
      const json = storage?.getItem(recordKey(this.courseId))
      if (!json || json.length > 3_000_000) return
      const saved = JSON.parse(json)
      if (saved?.trackVersion !== TRACK_VERSION || saved?.physicsVersion !== PHYSICS_VERSION) return
      if (validTime(saved.bestRace)) this.bestRace = saved.bestRace
      if (validTime(saved.bestLap)) this.bestLap = saved.bestLap
      if (validGhost(saved.ghost, this.bestLap, this.courseId)) this.ghost = saved.ghost
    } catch { /* Private browsing and malformed JSON both leave the game playable. */ }
  }

  finish(total: number | null, lap: number | null, ghost: GhostLap | null) {
    const newRaceRecord = validTime(total) && (this.bestRace === null || total < this.bestRace)
    const newLapRecord = validTime(lap) && (this.bestLap === null || lap < this.bestLap)
    if (newRaceRecord) this.bestRace = total
    if (newLapRecord) {
      this.bestLap = lap
      this.ghost = validGhost(ghost, lap, this.courseId) ? ghost : null
    }
    if ((newRaceRecord || newLapRecord) && this.storage) {
      const base = { trackVersion: TRACK_VERSION, physicsVersion: PHYSICS_VERSION, bestLap: this.bestLap, bestRace: this.bestRace }
      try {
        this.storage.setItem(recordKey(this.courseId), JSON.stringify({ ...base, ghost: this.ghost }))
      } catch {
        try { this.storage.setItem(recordKey(this.courseId), JSON.stringify(base)) } catch { /* Session records stay in memory. */ }
      }
    }
    return { newRaceRecord, newLapRecord }
  }
}
