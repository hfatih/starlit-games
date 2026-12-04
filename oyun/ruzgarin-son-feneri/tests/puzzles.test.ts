import assert from 'node:assert/strict'
import test from 'node:test'
import {
  BELL_ORDER,
  CISTERN_WALLS,
  PRISM_SOLUTION,
  WIND_SOLUTION,
  createPuzzles,
  lightLighthouse,
  ringBell,
  stageOf,
  traceLight,
  turnPrism,
  turnWind,
} from '../src/puzzles.ts'

const initial = createPuzzles()
const windSolved = createPuzzles({ wind: true, light: false, bells: false, lighthouse: false })
const lightSolved = createPuzzles({ wind: true, light: true, bells: false, lighthouse: false })

test('üç mekanizma başlangıçta kapalı ve ileri bölgeler kilitli', () => {
  assert.deepEqual(initial.wind, [0, 0, 0])
  assert.deepEqual(initial.prism, [0, 0, 0])
  assert.equal(initial.bells, 0)
  assert.deepEqual(initial.progress, { wind: false, light: false, bells: false, lighthouse: false })
  assert.equal(stageOf(initial.progress), 'wind')
  assert.equal(turnPrism(initial, 0).moved, false)
  assert.equal(ringBell(initial, 'shell').moved, false)
  assert.equal(lightLighthouse(initial).moved, false)
})

test('kanat dört kademede döner ve yalnızca üçü doğruyken kilitlenir', () => {
  let state = initial
  const cycle: number[] = []
  for (let count = 0; count < 4; count += 1) {
    const move = turnWind(state, 0)
    assert.equal(move.solved, false)
    state = move.state
    cycle.push(state.wind[0])
  }
  assert.deepEqual(cycle, [1, 2, 3, 0])
  for (const [index, steps] of WIND_SOLUTION.entries()) {
    for (let step = 0; step < steps; step += 1) state = turnWind(state, index).state
  }
  assert.deepEqual(state.wind, [3, 1, 2])
  assert.equal(stageOf(state.progress), 'light')
  assert.equal(turnWind(state, 1).state, state)
  assert.equal(turnWind(initial, -1).moved, false)
  assert.deepEqual(initial.wind, [0, 0, 0])
})

test('64 ışık düzeninden yalnızca A1 B2 C3 alıcıyı besler', () => {
  const solutions: number[][] = []
  for (let a = 0; a < 4; a += 1) {
    for (let b = 0; b < 4; b += 1) {
      for (let c = 0; c < 4; c += 1) {
        const angles = [a, b, c]
        if (traceLight(angles).reachedReceiver) solutions.push(angles)
      }
    }
  }

  assert.deepEqual(solutions, [[1, 2, 3]])
  const path = traceLight(PRISM_SOLUTION)
  assert.deepEqual(path.segments.map(segment => segment.hit), ['A', 'B', 'C', 'receiver'])
  assert.deepEqual(path.segments.map(segment => segment.to), [[-4, 0], [-4, 5], [3, 5], [3, 2]])
})

test('ışın tekrar ziyaret ettiği prizmada, kaynakta veya oda duvarında durur', () => {
  assert.deepEqual(traceLight([1, 3, 0]).segments.map(segment => segment.hit), ['A', 'B', 'A'])
  assert.deepEqual(traceLight([1, 2, 2]).segments.map(segment => segment.hit), ['A', 'B', 'C', 'B'])
  assert.deepEqual(traceLight([2, 0, 0]).segments.map(segment => segment.hit), ['A', 'source'])
  const wall = traceLight([0, 2, 3])
  assert.deepEqual(wall.segments.map(segment => segment.hit), ['A', 'wall'])
  assert.deepEqual(wall.segments[1]?.to, [CISTERN_WALLS.east, 0])
  assert.equal(wall.reachedReceiver, false)
})

test('alıcı yalnızca son prizma doğru kademeye gelince açılır ve prizmaları kilitler', () => {
  let state = windSolved
  for (const [index, steps] of PRISM_SOLUTION.entries()) {
    for (let step = 0; step < steps; step += 1) {
      const result = turnPrism(state, index)
      assert.equal(result.solved, index === 2 && step === steps - 1)
      state = result.state
    }
  }
  assert.equal(stageOf(state.progress), 'bells')
  assert.equal(turnPrism(state, 1).state, state)
})

test('hatalı çan yalnızca diziyi sıfırlar ve hemen yeniden denenebilir', () => {
  const first = ringBell(lightSolved, 'shell')
  assert.equal(first.state.bells, 1)
  const wrong = ringBell(first.state, 'star')
  assert.equal(wrong.wrong, true)
  assert.equal(wrong.state.bells, 0)
  assert.deepEqual(wrong.state.progress, lightSolved.progress)
  let state = wrong.state
  for (const bell of BELL_ORDER) state = ringBell(state, bell).state
  assert.equal(state.bells, 3)
  assert.equal(stageOf(state.progress), 'lighthouse')
  assert.equal(ringBell(state, 'gull').moved, false)

  const final = lightLighthouse(state)
  assert.equal(final.solved, true)
  assert.equal(stageOf(final.state.progress), 'complete')
  assert.equal(lightLighthouse(final.state).moved, false)
})
