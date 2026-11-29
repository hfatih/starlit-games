import type { Vector3 } from 'three'
import { crossesGate, gateIntersection, track } from './track'
import { lerpYaw, makeGhost, MAX_GHOST_SAMPLES, RecordStore, sampleGhost } from './records'
import type { GhostLap, GhostSample } from './records'

type Frame = {
  position: Vector3
  previous: Vector3
  yaw: number
  previousYaw: number
  frame: { tangent: Vector3 }
  charge(amount: number): void
}
type StartPose = Pick<Frame, 'position' | 'yaw'>
export type LapResult = { time: number; valid: boolean }
export interface RaceResult {
  total: number
  laps: LapResult[]
  bestLap: number | null
  bestRace: number | null
  recordLap: number | null
  valid: boolean
  medal: 'Altın' | 'Gümüş' | 'Bronz' | null
  newLapRecord: boolean
  newRaceRecord: boolean
}
const SAMPLE_RATE = 20

export function formatTime(seconds: number | null | undefined): string {
  if (seconds == null || !Number.isFinite(seconds) || seconds < 0) return '—'
  const ms = Math.round(seconds * 1000)
  return String(Math.floor(ms / 60000)).padStart(2, '0') + ':' +
    String(Math.floor(ms / 1000) % 60).padStart(2, '0') + '.' + String(ms % 1000).padStart(3, '0')
}

function medalFor(total: number): RaceResult['medal'] {
  if (total <= 95) return 'Altın'
  if (total <= 110) return 'Gümüş'
  return total <= 135 ? 'Bronz' : null
}

function interpolatedSample(frame: Frame, fraction: number, time: number): GhostSample {
  const a = frame.previous, b = frame.position
  // Millimetre precision for coordinates, enough angular precision for a smooth silhouette.
  const mm = (value: number) => Math.round(value * 1000) / 1000
  return [time, mm(a.x + (b.x - a.x) * fraction), mm(a.y + (b.y - a.y) * fraction),
    mm(a.z + (b.z - a.z) * fraction), Math.round(lerpYaw(frame.previousYaw, frame.yaw, fraction) * 10000) / 10000]
}

export class Race {
  readonly records: RecordStore
  lap = 1
  elapsed = 0
  lapTime = 0
  nextGate = 1
  wrongWay = false
  missedGate = false
  lapValid = true
  valid = true
  usedStrips = new Set<number>()
  result: RaceResult | null = null
  laps: LapResult[] = []

  private active = false
  private lapStart = 0
  private lastGateDistance = 0
  private reverseSeconds = 0
  private warningUntil = 0
  private referenceGhost: GhostLap | null = null
  private samples: GhostSample[] | null = []
  private nextSampleTick = 1
  private fastestLap: number | null = null
  private fastestGhost: GhostLap | null = null

  constructor(records = new RecordStore()) { this.records = records }

  start(pose: StartPose) {
    this.active = true
    this.lap = 1
    this.lapStart = this.elapsed = this.lapTime = 0
    this.nextGate = 1
    this.lapValid = this.valid = true
    this.lastGateDistance = this.reverseSeconds = this.warningUntil = 0
    this.wrongWay = this.missedGate = false
    this.usedStrips.clear()
    this.result = null
    this.fastestLap = null
    this.fastestGhost = null
    this.laps = []
    this.referenceGhost = this.records.ghost
    this.nextSampleTick = 1
    const p = pose.position
    this.samples = [[0, p.x, p.y, p.z, pose.yaw]]
  }

  recover(): number {
    if (this.active) {
      this.valid = this.lapValid = false
      this.samples = null
      this.wrongWay = this.missedGate = false
      this.reverseSeconds = this.warningUntil = 0
    }
    return this.lastGateDistance + 4
  }

  ghostPose(time = this.lapTime) {
    return this.active ? sampleGhost(this.referenceGhost, time) : null
  }

  private sampleUntil(frame: Frame, stepStart: number, dt: number, until: number) {
    if (!this.samples) return
    // Index-derived times avoid accumulating 20 Hz sampling error on long laps.
    while (this.nextSampleTick / SAMPLE_RATE <= until - this.lapStart + 1e-10) {
      if (this.nextSampleTick >= MAX_GHOST_SAMPLES - 1) {
        this.samples = null
        return
      }
      const time = this.nextSampleTick++ / SAMPLE_RATE
      const fraction = Math.min(1, Math.max(0, (time + this.lapStart - stepStart) / dt))
      this.samples.push(interpolatedSample(frame, fraction, time))
    }
  }

  private finishLap(frame: Frame, fraction: number, time: number) {
    const duration = time - this.lapStart
    this.laps.push({ time: duration, valid: this.lapValid })
    const end = interpolatedSample(frame, fraction, duration)
    if (this.lapValid && (this.fastestLap === null || duration < this.fastestLap)) {
      this.fastestLap = duration
      this.fastestGhost = null
      if (this.samples) {
        if (this.samples[this.samples.length - 1][0] >= duration - 1e-8) this.samples.pop()
        this.samples.push(end)
        this.fastestGhost = makeGhost(duration, this.samples)
      }
    }
    if (this.lap === 3) {
      this.active = false
      this.elapsed = time
      this.lapTime = duration
      const newRecords = this.records.finish(this.valid ? time : null, this.fastestLap, this.fastestGhost)
      this.result = { total: time, laps: [...this.laps], bestLap: this.fastestLap,
        bestRace: this.records.bestRace, recordLap: this.records.bestLap,
        valid: this.valid, medal: this.valid ? medalFor(time) : null, ...newRecords }
      return
    }

    this.lap++
    this.lapStart = time
    this.nextGate = 1
    this.lastGateDistance = 0
    this.lapValid = true
    this.usedStrips.clear()
    this.missedGate = false
    this.warningUntil = 0
    this.nextSampleTick = 1
    this.samples = [[0, end[1], end[2], end[3], end[4]]]
  }

  step(dt: number, frame: Frame) {
    const events = { lapCompleted: false, finished: false, charge: 0 }
    if (!this.active || dt <= 0 || !Number.isFinite(dt)) return events
    const stepStart = this.elapsed
    const stepEnd = stepStart + dt
    const a = frame.previous, b = frame.position
    const tangent = frame.frame.tangent
    const forwardSpeed = ((b.x - a.x) * tangent.x + (b.y - a.y) * tangent.y + (b.z - a.z) * tangent.z) / dt
    if (forwardSpeed < -2.5) this.reverseSeconds = Math.min(1, this.reverseSeconds + dt)
    else this.reverseSeconds = Math.max(0, this.reverseSeconds - dt * 2)
    if (this.reverseSeconds >= 0.65) this.wrongWay = true
    if (this.reverseSeconds <= 0.1) this.wrongWay = false

    for (const strip of track.strips) {
      if (!this.usedStrips.has(strip.id) && crossesGate(a, b, strip.gate)) {
        this.usedStrips.add(strip.id)
        frame.charge(25)
        events.charge += 25
      }
    }
    for (let index = 0; index < track.gates.length; index++) {
      const gate = track.gates[index]
      if (!crossesGate(a, b, gate)) continue
      if (index + 1 === this.nextGate) {
        this.lastGateDistance = gate.s
        this.nextGate = index + 1 === track.gates.length ? 0 : index + 2
        this.warningUntil = 0
      } else if (this.nextGate !== 0 && index + 1 > this.nextGate) {
        this.warningUntil = stepEnd + 4
      }
    }
    const fraction = gateIntersection(a, b, track.finish)
    if (fraction !== null) {
      if (this.nextGate === 0) {
        const time = stepStart + dt * fraction
        this.sampleUntil(frame, stepStart, dt, time)
        this.finishLap(frame, fraction, time)
        events.lapCompleted = true
        events.finished = !this.active
        if (events.finished) return events
      } else if (stepStart > 2) {
        this.warningUntil = stepEnd + 4
      }
    }
    this.sampleUntil(frame, stepStart, dt, stepEnd)
    this.elapsed = stepEnd
    this.lapTime = stepEnd - this.lapStart
    this.missedGate = this.warningUntil > stepEnd
    return events
  }
}
