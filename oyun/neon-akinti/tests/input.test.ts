import { strict as assert } from 'node:assert'
import test from 'node:test'
import { createInput } from '../src/input'

test('dokunmatik gaz, çoklu parmak, klavye geçişi ve odak temizliği', () => {
  class Button {
    dataset: { drive: string }
    classList = { toggle() {} }
    constructor(drive: string) { this.dataset = { drive } }
    closest() { return this }
    hasPointerCapture() { return false }
    setPointerCapture() {}
  }
  const buttons = ['left', 'right', 'turbo', 'brake'].map(id => new Button(id))
  const [left, right, turbo, brake] = buttons
  const win = Object.assign(new EventTarget(), { matchMedia: () => ({ matches: true }) })
  const doc = Object.assign(new EventTarget(), {
    hidden: false, documentElement: { classList: { toggle() {} } },
    querySelectorAll: () => buttons
  })
  const previous = new Map<string, PropertyDescriptor | undefined>()
  for (const [key, value] of Object.entries({window:win, document:doc, navigator:{ maxTouchPoints:5 }, HTMLButtonElement:Button})) {
    previous.set(key, Object.getOwnPropertyDescriptor(globalThis, key))
    Object.defineProperty(globalThis, key, { configurable:true, value })
  }
  function key(type: string, code: string, repeat = false) {
    win.dispatchEvent(Object.assign(new Event(type, {cancelable:true}), {code, repeat}))
  }
  function pointer(type: string, id: number, button?: Button) {
    const event = Object.assign(new Event(type, {cancelable:true}), {pointerId:id})
    if (button) Object.defineProperty(event, 'target', {value:button})
    const receiver = type === 'pointerdown' || type === 'lostpointercapture' ? doc : win
    receiver.dispatchEvent(event)
  }
  try {
    let paused = 0
    const input = createInput({isDriving:()=>true, pause(){}, recover(){}, blur(){paused++}})
    assert.equal(input.read().gas, true)
    pointer('pointerdown', 1, left)
    pointer('pointerdown', 2, turbo)
    assert.deepEqual(input.read(), { gas:true, brake:false, steer:-1, turbo:true })
    pointer('pointerdown', 3, brake)
    assert.deepEqual(input.read(), { gas:false, brake:true, steer:-1, turbo:true })
    pointer('pointerup', 1)
    pointer('pointerup', 3)
    assert.deepEqual(input.read(), { gas:true, brake:false, steer:0, turbo:true })
    pointer('pointerdown', 4, right)
    pointer('pointercancel', 2)
    assert.deepEqual(input.read(), { gas:true, brake:false, steer:0, turbo:false })
    key('keydown', 'KeyW')
    key('keydown', 'Space')
    assert.equal(input.read().turbo, true)
    win.dispatchEvent(new Event('blur'))
    key('keydown', 'Space', true)
    assert.deepEqual(input.read(), { gas:false, brake:false, steer:0, turbo:false })
    assert.equal(paused, 1)
    key('keyup', 'Space')
    key('keydown', 'KeyA')
    assert.equal(input.read().steer, -1)
    doc.hidden = true
    doc.dispatchEvent(new Event('visibilitychange'))
    assert.equal(input.read().steer, 0)
    assert.equal(paused, 2)
  } finally {
    for (const [key, descriptor] of previous) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor)
      else Reflect.deleteProperty(globalThis, key)
    }
  }
})
