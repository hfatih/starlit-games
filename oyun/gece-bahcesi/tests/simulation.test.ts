import assert from 'node:assert/strict'
import test from 'node:test'
import { PLANTS, SLOTS, WAVES, type Lane, type PlantType, type SlotId } from '../src/data.ts'
import { Simulation, attackInterval, sellValue, STEP_SECONDS } from '../src/simulation.ts'

test('harita yolları, yuvalar, başlangıç ekonomisi ve dalga takvimi sabittir', () => {
  const game = new Simulation()
  assert.deepEqual([game.state.seeds, game.state.core, game.state.wave, game.state.mirror], [160, 20, 1, 'A'])
  assert.equal(SLOTS.length, 12)
  assert.equal(WAVES.length, 7)
  assert.equal(WAVES.reduce((sum, wave) => sum + wave.groups.reduce((count, group) => count + group.count, 0), 0), 135)
})

test('ekim, yükseltme, sökme, yetersiz bakiye ve ayna çarpanı hesaplanır', () => {
  const game = new Simulation()
  assert.equal(game.plant('Y2', 'needle'), true)
  assert.equal(game.state.seeds, 100)
  assert.equal(game.plant('Y2', 'fern'), false)
  assert.equal(game.upgrade('Y2'), true)
  assert.equal(game.state.seeds, 52)
  assert.equal(game.sell('Y2'), true)
  assert.equal(game.state.seeds, 122)
  assert.equal(sellValue({ invested: 108 }), 70)
  assert.equal(game.plant('Y1', 'mushroom'), true)
  assert.equal(game.state.seeds, 37)
  assert.equal(game.plant('Y3', 'mushroom'), false)
  assert.ok(Math.abs(attackInterval('needle', 1, 'Y2', 'A') - 0.56) < 1e-9)
  assert.equal(attackInterval('needle', 1, 'Y9', 'A'), 0.7)
  assert.equal(game.setMirror('B'), true)
  assert.ok(Math.abs(attackInterval('needle', 1, 'Y2', 'B') - 0.7) < 1e-9)
  assert.ok(Math.abs(attackInterval('needle', 1, 'Y7', 'B') - 0.56) < 1e-9)
})

test('hazırlık durumu bir dalga başında donar ve çift başlatma kabul edilmez', () => {
  const game = new Simulation()
  game.plant('Y2', 'needle')
  const prep = game.snapshot()
  assert.equal(game.startWave(), true)
  assert.equal(game.startWave(), false)
  for (let i = 0; i < 90; i++) game.step()
  assert.equal(game.state.mode, 'wave')
  assert.deepEqual(game.snapshot(), prep)
  assert.equal(game.setMirror('B'), false)
  assert.equal(game.plant('Y1', 'fern'), false)
})

test('düşman türü başına ödül ve çekirdek kaybı yalnızca bir kez işlenir', () => {
  const game = new Simulation()
  game.state.mode = 'wave'
  game.state.pending = 0
  game.state.robots = [{
    id: 1, type: 'B', lane: 'A', hp: 1, distance: 28, remaining: 0, x: 20, z: 10,
    yaw: 0, slow: 0, slowTime: 0, phaseTwo: false,
  }]
  // The public simulation keeps robot resolution inside a fixed tick.
  game.step()
  const events = game.drainEvents()
  assert.equal(events.filter(event => event.type === 'escaped').length, 1)
  assert.equal(game.state.core, 19)
  assert.equal(game.state.stats.escaped, 1)
})

const reference: Record<number, { mirror: Lane; plant: [SlotId, PlantType][]; upgrades: SlotId[] }> = {
  1: { mirror: 'A', plant: [['Y2', 'needle'], ['Y7', 'needle']], upgrades: [] },
  2: { mirror: 'A', plant: [['Y10', 'needle'], ['Y9', 'fern']], upgrades: [] },
  3: { mirror: 'B', plant: [['Y11', 'mushroom']], upgrades: [] },
  4: { mirror: 'A', plant: [['Y4', 'mushroom']], upgrades: ['Y2'] },
  5: { mirror: 'B', plant: [['Y5', 'needle']], upgrades: ['Y11', 'Y10'] },
  6: { mirror: 'B', plant: [['Y1', 'needle'], ['Y12', 'mushroom']], upgrades: ['Y9'] },
  7: { mirror: 'A', plant: [], upgrades: ['Y4', 'Y12', 'Y7'] },
}

test('referans yerleşimle yedi dalganın tamamı kazanılır', () => {
  const game = new Simulation()
  let previous = 0
  for (let wave = 1; wave <= 7; wave++) {
    assert.equal(game.state.wave, wave)
    assert.equal(game.state.mode, 'preparation')
    const plan = reference[wave]
    game.setMirror(plan.mirror)
    for (const [slot, type] of plan.plant) {
      assert.equal(game.plant(slot, type), true, `Dalga ${wave}, ${slot} ekilemedi, kalan ${game.state.seeds}`)
    }
    for (const slot of plan.upgrades) {
      assert.equal(game.upgrade(slot), true, `Dalga ${wave}, ${slot} geliştirilemedi, kalan ${game.state.seeds}`)
    }
    assert.ok(game.state.seeds >= 0)
    assert.equal(game.startWave(), true)
    for (let seconds = 0; seconds < 280 && game.state.mode === 'wave'; seconds += STEP_SECONDS) game.step()
    assert.notEqual(game.state.mode, 'wave', `Dalga ${wave} zaman aşımına uğradı`)
    if (wave < 7) {
      assert.equal(game.state.mode, 'preparation')
      assert.equal(game.state.seeds >= 25, true)
    } else assert.equal(game.state.mode, 'won')
    assert.ok(game.state.stats.stopped >= previous)
    previous = game.state.stats.stopped
  }
  assert.equal(game.state.stats.escaped, 0)
  assert.equal(game.state.core, 20)
  assert.equal(game.drainEvents().filter(event => event.type === 'won').length, 1)
})

test('savunmasız oyun çekirdeği söndürür ve simülasyonu durdurur', () => {
  const game = new Simulation()
  for (let wave = 1; wave <= 7 && game.state.mode !== 'lost'; wave++) {
    game.startWave()
    for (let i = 0; i < 30000 && game.state.mode === 'wave'; i++) game.step()
  }
  assert.equal(game.state.mode, 'lost')
  const core = game.state.core
  for (let i = 0; i < 400; i++) game.step()
  assert.equal(game.state.core, core)
  assert.equal(game.state.core, 0)
})

test('1× ve 2× aynı sayıda sabit adımla aynı sonucu üretir',()=>{
  const run=(speed:1|2)=>{
    const game=new Simulation()
    game.plant('Y2','needle');game.plant('Y7','fern');game.startWave()
    const frames=3000/speed
    for(let frame=0;frame<frames;frame++)for(let step=0;step<speed;step++)game.step()
    return game.state
  }
  assert.deepEqual(run(2),run(1))
})
