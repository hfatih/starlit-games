import { test } from 'node:test'
import assert from 'node:assert/strict'
import { PerspectiveCamera, Vector3 } from 'three'
import { Player, type CollisionBounds } from '../src/player.ts'

const step = 1 / 120
const still = { orbitX: 0, orbitY: 0, turn: 0 }
const settings = { sensitivity: 1, reducedMotion: false }
const gate: CollisionBounds = { minX: -4, maxX: 4, minY: 0.65, maxY: 3.8, minZ: 2, maxZ: 2.35 }

function setup(floorAt: (x: number, z: number) => number | undefined, solids: CollisionBounds[] = []) {
  const camera = new PerspectiveCamera(50, 1, 0.1, 250)
  const player = new Player(camera, { floorAt, solids })
  player.reset(0, 0.65, 0)
  return { player, camera }
}

function walk(player: Player, seconds: number, moveX: number, moveY: number) {
  for (let tick = 0; tick < Math.round(seconds / step); tick++) player.step(step, { moveX, moveY })
}

test('walking follows the orbit and normalizes diagonal input', () => {
  const { player } = setup(() => 0.65)
  walk(player, 1, 0, 1)
  const direct = player.position.length()
  assert.ok(player.position.z > 3.4)
  assert.ok(Math.abs(player.position.x) < 1e-8)
  player.reset(0, 0.65, 0, 0)
  walk(player, 1, 1, 1)
  assert.ok(player.position.x > 2.4 && player.position.z < -2.4)
  assert.ok(Math.abs(player.position.length() - direct) < 1e-8)
  player.dispose()
})

test('a gate blocks the capsule, the orbit camera and a target beyond it until opened', () => {
  const solids = [gate]
  const { player, camera } = setup(() => 0.65, solids)
  walk(player, 2, 0, 1)
  assert.ok(player.position.z > 1.67 && player.position.z < 1.72)
  assert.equal(player.canSee(new Vector3(0, 1.65, 3.1)), false)
  player.yaw = 0
  player.render(step, still, settings, true, true)
  assert.ok(camera.position.z < gate.minZ)
  const constrained = camera.position.z
  solids.length = 0
  player.render(step, still, settings)
  assert.ok(camera.position.z > constrained && camera.position.z < 3)
  assert.equal(player.canSee(new Vector3(0, 1.65, 3.1)), true)
  player.yaw = Math.PI
  walk(player, 1, 0, 1)
  assert.ok(player.position.z > 4.9)
  player.dispose()
})

test('walkable steps and bridge landings meet the capsule, and drops are detected within a second', () => {
  const { player } = setup((_x, z) => {
    if (z < 1) return 0.65
    if (z < 2) return 0.85
    if (z < 3) return 1
    if (z < 4) return 0.92
  })
  walk(player, 1, 0, 1)
  assert.equal(player.position.y, 0.92)
  assert.equal(player.grounded, true)
  walk(player, 0.9, 0, 1)
  assert.equal(player.fell, true)
  player.reset(0, 0.65, 0)
  assert.equal(player.fell, false)
  assert.equal(player.grounded, true)
  player.dispose()
})
