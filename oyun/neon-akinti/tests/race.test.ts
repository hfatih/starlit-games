import assert from 'node:assert/strict'
import test from 'node:test'
import { Vector3 } from 'three'
import { Race, formatTime } from '../src/race'
import { makeGhost, RECORD_KEY, RecordStore, sampleGhost, validGhost } from '../src/records'
import { track, type Gate } from '../src/track'
import { Drive } from '../src/drive'

function running(store = new RecordStore(null)) {
  const driver = new Drive(), race = new Race(store)
  race.start(driver)
  return { driver, race }
}

function sweep(race: Race, driver: Drive, gate: Gate, from = -1, to = 1, dt = 1 / 60, lateral = 0) {
  track.at(gate.s, driver.frame)
  driver.previous.copy(gate.center).addScaledVector(gate.tangent, from).addScaledVector(gate.right, lateral)
  driver.position.copy(gate.center).addScaledVector(gate.tangent, to).addScaledVector(gate.right, lateral)
  driver.previous.y += 0.8
  driver.position.y += 0.8
  return race.step(dt, driver)
}

function lap(race: Race, driver: Drive, lapSeconds = 34) {
  for (const gate of track.gates) sweep(race, driver, gate, -6, 6, lapSeconds / 9)
  return sweep(race, driver, track.finish, -6, 6, lapSeconds / 9)
}

function memoryStorage() {
  const data = new Map<string, string>()
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => { data.set(key, value) },
  }
}

test('standing start, missing gates, backward and outside crossings produce no lap', () => {
  const { race, driver } = running()
  race.step(1 / 60, driver)
  sweep(race, driver, track.finish, 0, 1)
  sweep(race, driver, track.gates[0], 1, -1)
  sweep(race, driver, track.gates[0], -2, 2, 1 / 60, track.gates[0].halfWidth + 1)
  sweep(race, driver, track.gates[1])
  assert.equal(race.nextGate, 1)
  assert.equal(race.missedGate, true)
  sweep(race, driver, track.finish)
  assert.equal(race.lap, 1)
  sweep(race, driver, track.gates[0], -8, 12)
  sweep(race, driver, track.gates[0])
  assert.equal(race.nextGate, 2)
  assert.equal(race.missedGate, false)
  assert.equal(race.ghostPose(), null)
})

test('ageing a timer requires a step and finish interpolates the exact crossing time', () => {
  const { race, driver } = running()
  for (const gate of track.gates) sweep(race, driver, gate, -6, 6)
  assert.equal(race.nextGate, 0)
  const { elapsed } = race
  assert.equal(race.elapsed, elapsed)
  assert.ok(sweep(race, driver, track.finish, -1, 3, 0.1).lapCompleted)
  const crossing = race.laps[0].time
  assert.ok(Math.abs(crossing - (elapsed + 0.025)) < 0.001)
  assert.ok(Math.abs(crossing + race.lapTime - race.elapsed) < 1e-10)
  sweep(race, driver, track.finish)
  assert.equal(race.laps.length, 1)
})

test('three valid laps persist separately, replay starts from zero and can be run again', () => {
  const storage = memoryStorage()
  const { race, driver } = running(new RecordStore(storage))
  lap(race, driver, 36)
  lap(race, driver, 32)
  assert.equal(storage.getItem(RECORD_KEY), null)
  assert.ok(lap(race, driver, 40).finished)
  const result = race.result!
  assert.equal(result.laps.length, 3)
  assert.equal(result.valid, true)
  assert.ok(result.newLapRecord && result.newRaceRecord)
  assert.ok(Math.abs(result.total - result.laps.reduce((sum, l) => sum + l.time, 0)) < 1e-8)
  assert.equal(result.bestLap, Math.min(...result.laps.map(l => l.time)))
  assert.equal(result.medal, 'Gümüş')
  const loaded = new RecordStore(storage)
  assert.equal(loaded.bestRace, result.total)
  assert.equal(loaded.bestLap, result.bestLap)
  assert.ok(validGhost(loaded.ghost, loaded.bestLap))
  assert.ok(Math.abs(loaded.ghost!.count - result.bestLap! * 20) < 3)
  const replay = running(loaded)
  assert.deepEqual(replay.race.ghostPose(), sampleGhost(loaded.ghost, 0))
  assert.ok(replay.race.ghostPose(1))
  assert.equal(replay.race.ghostPose(result.bestLap!), null)
  lap(replay.race, replay.driver, 43)
  assert.deepEqual(replay.race.ghostPose(), sampleGhost(loaded.ghost, replay.race.lapTime))
  race.start(driver)
  assert.equal(race.result, null)
  assert.equal(race.elapsed, 0)
  assert.equal(race.nextGate, 1)
  assert.equal(race.laps.length, 0)
  assert.ok(race.ghostPose())
})

test('recovery invalidates only this lap plus total, and never grants a gate or strip', () => {
  const { race, driver } = running()
  assert.deepEqual(race.recover(), 4)
  sweep(race, driver, track.gates[0])
  const distance = race.recover()
  assert.equal(distance, track.gates[0].s + 4)
  driver.recover(distance)
  const energy = driver.energy
  race.step(1 / 60, driver)
  assert.equal(race.nextGate, 2)
  assert.equal(energy, driver.energy)
  lap(race, driver, 26)
  assert.equal(race.lapValid, true)
  assert.equal(race.valid, false)
  lap(race, driver, 34)
  lap(race, driver, 38)
  assert.deepEqual(race.result!.laps.map(l => l.valid), [false, true, true])
  assert.equal(race.result!.bestLap, race.result!.laps[1].time)
  assert.equal(race.result!.medal, null)
  assert.equal(race.records.bestRace, null)
  assert.equal(race.records.bestLap, race.result!.bestLap)
})

test('strip confers energy once per lap, only inside its width and forward', () => {
  const { race, driver } = running()
  const { gate } = track.strips[0]
  sweep(race, driver, gate, -1, 1, 1 / 60, gate.halfWidth + 1)
  sweep(race, driver, gate, 1, -1)
  assert.equal(driver.energy, 45)
  assert.equal(sweep(race, driver, gate).charge, 25)
  sweep(race, driver, gate)
  race.recover()
  sweep(race, driver, gate)
  assert.equal(driver.energy, 70)
  lap(race, driver)
  assert.equal(race.usedStrips.size, 0)
  sweep(race, driver, gate)
  assert.equal(driver.energy, 95)
  sweep(race, driver, track.strips[1].gate)
  assert.equal(driver.energy, 100)
})

test('wrong direction has hysteresis and recovery clears its notice', () => {
  const { race, driver } = running()
  const gate = track.gates[0]
  for (let i = 0; i < 15; i++) sweep(race, driver, gate, 0.5, -0.5)
  assert.equal(race.wrongWay, false)
  for (let i = 0; i < 30; i++) sweep(race, driver, gate, 0.5, -0.5)
  assert.equal(race.wrongWay, true)
  sweep(race, driver, gate, -.5, .5)
  assert.equal(race.wrongWay, true)
  race.recover()
  assert.equal(race.wrongWay, false)
})

test('ghost interpolation follows the short yaw arc and corrupted metadata is rejected', () => {
  const ghost = makeGhost(2, [[0, 1, 2, 3, 3], [2, 3, 4, 7, -3]])
  assert.ok(validGhost(ghost, 2))
  const point = sampleGhost(ghost, 1)!
  assert.deepEqual(new Vector3(point.x, point.y, point.z).toArray(), [2, 3, 5])
  assert.ok(Math.abs(point.yaw - Math.PI) < 1e-8)
  assert.equal(sampleGhost(ghost, 2), null)
  for (const changes of [{ count: 5 }, { duration: 5 }, { trackVersion: -1 }, { physicsVersion: -1 },
    { samples: [[0, 0, 0, 0, 0], [0, 1, 2, 3, 4]] }, { samples: [[0, 0, 0, 0, 0], [2, NaN, 2, 3, 4]] }]) {
    assert.equal(validGhost({ ...ghost, ...changes }, 2), false)
  }
  assert.equal(formatTime(94.527), '01:34.527')
})

test('bad json, bad ghosts, unavailable storage and full quotas leave times usable', () => {
  const storage = memoryStorage()
  storage.setItem(RECORD_KEY, '{')
  assert.equal(new RecordStore(storage).bestLap, null)
  const unavailable = new RecordStore({ getItem() { throw Error('disabled') }, setItem() { throw Error('disabled') } })
  unavailable.finish(110, 35, null)
  assert.equal(unavailable.bestRace, 110)
  const ghost = makeGhost(2, [[0, 1, 0, 0, 0], [2, 3, 1, 0, 0]])
  const limited = new RecordStore({ ...storage, setItem(key, value) {
    if (value.includes('samples')) throw Error('quota')
    storage.setItem(key, value)
  } })
  limited.finish(100, 2, ghost)
  const saved = JSON.parse(storage.getItem(RECORD_KEY)!)
  assert.equal(saved.ghost, undefined)
  assert.equal(new RecordStore(storage).bestLap, 2)
  storage.setItem(RECORD_KEY, JSON.stringify({ ...saved, ghost: { ...ghost, count: 1 } }))
  const sanitized = new RecordStore(storage)
  assert.equal(sanitized.ghost, null)
  assert.equal(sanitized.bestRace, 100)
})
