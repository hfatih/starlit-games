import test from 'node:test';
import assert from 'node:assert/strict';
import { InputManager } from '../src/controls/input.js';
import { settingsFrom } from '../src/profile/settings.js';

function setup(t) {
  const window = new EventTarget(), document = new EventTarget();
  const pads = Array.from({length:2}, () => ({
    axes:[0], buttons:Array.from({length:16}, () => ({value:0, pressed:false})),
  }));
  const prior = new Map();
  for (const [name, value] of Object.entries({ window, document, navigator:{getGamepads:() => pads} })) {
    prior.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { configurable:true, value });
  }
  let pauses = 0, blurs = 0;
  const input = new InputManager({settings:settingsFrom(), onPause:() => pauses++, onBlur:() => blurs++});
  input.setActive(true);
  t.after(() => {
    input.dispose();
    for (const [name, descriptor] of prior) {
      if (descriptor) Object.defineProperty(globalThis, name, descriptor);
      else delete globalThis[name];
    }
  });
  const key = (code, type='keydown') => {
    window.dispatchEvent(Object.assign(new Event(type, {cancelable:true}), {code}));
  };
  return { input, pads, key, window, pauses:()=>pauses, blurs:()=>blurs };
}

test('keyboard aliases survive profile validation and remapping; taps and holds differ', t => {
  const {input,key,window,pauses,blurs} = setup(t);
  key('ArrowUp'); key('ArrowLeft'); key('ShiftRight'); key('Space');
  let frame = input.read();
  assert.equal(frame.throttle, 1); assert.equal(frame.steer, -1);
  assert.ok(frame.drift && frame.trick && frame.item && frame.itemHeld);
  frame = input.read();
  assert.ok(frame.drift && !frame.trick && !frame.item && frame.itemHeld);
  key('Escape'); key('Escape');
  assert.equal(pauses(), 1);
  window.dispatchEvent(new Event('blur'));
  assert.equal(blurs(), 1);
  assert.equal(input.read().throttle, 0);
  input.setSettings(settingsFrom({bindings:{throttle:'KeyT', item:'ArrowRight'}}));
  key('KeyW'); assert.equal(input.read().throttle, 0);
  key('KeyT'); assert.equal(input.read().throttle, 1);
  key('ArrowRight'); key('ArrowRight','keyup');
  frame = input.read(); assert.equal(frame.steer, 0); assert.ok(frame.item && !frame.itemHeld);
});

test('gamepads have independent analog commands, a rescaled deadzone, and release-gated one-shot buttons', t => {
  const {input,pads} = setup(t);
  input.setSettings(settingsFrom({deadzone:0.2, steeringSensitivity:0.9}));
  pads[0].axes[0] = 0.17; assert.equal(input.read().steer, 0);
  pads[0].axes[0] = 0.6; assert.ok(Math.abs(input.read().steer - 0.45) < 1e-8);
  pads[0].buttons[7].value = 0.37; assert.equal(input.read().throttle, 0.37);
  pads[0].buttons[0].value = 1; assert.ok(input.read().item); assert.equal(input.read().item, false);
  input.setActive(false); input.setActive(true); assert.equal(input.read().item, false);
  const second = new InputManager({keyboard:false, gamepadIndex:1, playerId:'p2'});
  second.setActive(true); pads[1].buttons[6].value = 0.25;
  assert.equal(second.read().brake, 0.25); assert.equal(input.read().brake, 0);
  second.dispose();
  input.setSettings(settingsFrom({autoAccelerate:true})); pads[0].buttons[7].value = 0;
  assert.equal(input.read().throttle, 1); pads[0].buttons[6].value = 0.2;
  assert.equal(input.read().throttle, 0);
});

test('two pointers can hold a touch action through independent releases and cancellations', t => {
  const {input,window} = setup(t);
  const root = new EventTarget(), classes = new Set();
  Object.assign(root, {dataset:{drive:'drift'}, closest:() => root,
    classList:{add:c => classes.add(c), remove:c => classes.delete(c)}, setPointerCapture() {}});
  input.bindTouch(root);
  const point = (element, type, pointerId) => {
    element.dispatchEvent(Object.assign(new Event(type, {cancelable:true}), {pointerType:'touch', pointerId}));
  };
  point(root,'pointerdown',3); point(root,'pointerdown',4);
  assert.ok(input.read().drift && classes.has('pressed'));
  point(window,'pointerup',3); assert.ok(input.read().drift && classes.has('pressed'));
  point(window,'pointercancel',4); assert.ok(!input.read().drift && !classes.has('pressed'));
});
