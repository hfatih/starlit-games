export const ACTIONS = Object.freeze({
  throttle: 'Gaz', brake: 'Fren / geri', left: 'Sola dön', right: 'Sağa dön',
  drift: 'Drift / havada akrobasi', item: 'Eşya kullan', lookBack: 'Arkaya bak',
  respawn: 'Piste dön', pause: 'Duraklat', horn: 'Korna',
});

export const DEFAULT_KEYS = Object.freeze({
  throttle: ['KeyW', 'ArrowUp'], brake: ['KeyS', 'ArrowDown'],
  left: ['KeyA', 'ArrowLeft'], right: ['KeyD', 'ArrowRight'],
  drift: ['Space'], item: ['ShiftLeft', 'ShiftRight'], lookBack: ['KeyE'],
  respawn: ['KeyR'], pause: ['Escape'], horn: ['KeyH'],
});

export const DEFAULT_BUTTONS = Object.freeze({
  throttle: 7, brake: 6, left: 14, right: 15, drift: 5, item: 0,
  lookBack: 3, respawn: 2, pause: 9, horn: 10, steerAxis: 0,
});

export function keyLabel(code) {
  const symbols = {
    ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', Space: 'Boşluk',
    ShiftLeft: 'Sol Shift', ShiftRight: 'Sağ Shift', ControlLeft: 'Sol Ctrl',
    ControlRight: 'Sağ Ctrl', AltLeft: 'Sol Alt', AltRight: 'Sağ Alt', Escape: 'Esc',
  };
  return symbols[code] || String(code || '').replace(/^(Key|Digit)/, '');
}

const actions = Object.keys(ACTIONS);
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const numberSetting = (value, fallback, min, max) =>
  Number.isFinite(value) ? clamp(value, min, max) : fallback;

function neutral() {
  return {
    throttle: 0, brake: 0, steer: 0, drift: false, item: false, itemHeld: false,
    lookBack: false, respawn: false, trick: false, horn: false,
  };
}

function availablePads() {
  // Some browsers block access in untrusted embeds or when running from a file.
  try { return navigator.getGamepads?.() ?? []; }
  catch { return []; }
}

function buttonValue(pad, index) {
  const button = pad?.buttons[index];
  return button ? (button.value || Number(button.pressed)) : 0;
}

export class InputManager {
  // Assign each local player an independent manager and a specific gamepadIndex.
  // The primary player can combine keyboard, touch and the first available pad.
  constructor({ settings = {}, playerId = 'player', keyboard = true,
    gamepadIndex = 'auto', onPause = () => {}, onBlur = () => {} } = {}) {
    this.playerId = playerId;
    this.gamepadIndex = gamepadIndex;
    this.onPause = onPause;
    this.onBlur = onBlur;
    this.active = false;
    this.keysDown = new Set();
    this.touches = new Map();
    this.pending = new Set();
    this.padDown = new Set();
    this.listeners = new AbortController();
    this.touchListeners = null;
    this.setSettings(settings);

    const options = { signal: this.listeners.signal };
    if (keyboard) {
      window.addEventListener('keydown', event => this.keyDown(event), options);
      window.addEventListener('keyup', event => this.keysDown.delete(event.code), options);
    }
    window.addEventListener('blur', () => this.loseFocus(), options);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.loseFocus();
    }, options);
  }

  setSettings(settings = {}) {
    this.settings = settings;
    this.bindings = {};
    this.buttons = { ...DEFAULT_BUTTONS, ...settings.gamepad };
    this.keyActions = new Map();
    const explicit = [];
    for (const action of actions) {
      const configured = settings.bindings?.[action];
      const useDefault = !configured || configured === DEFAULT_KEYS[action][0];
      const codes = useDefault ? DEFAULT_KEYS[action] : [].concat(configured);
      this.bindings[action] = codes;
      for (const code of codes) {
        if (useDefault) this.keyActions.set(code, action);
        else explicit.push([code, action]);
      }
    }
    // A custom assignment takes precedence over another action's default alternate key.
    for (const [code, action] of explicit) this.keyActions.set(code, action);
  }

  setActive(active) {
    if (this.active === Boolean(active)) return;
    this.active = Boolean(active);
    this.clear();
    // A button held to dismiss a dialog must be released before firing in the race.
    const pad = this.pad();
    for (const action of actions) {
      if (buttonValue(pad, this.buttons[action]) > 0.5) this.padDown.add(action);
    }
  }

  clear() {
    this.keysDown.clear();
    this.pending.clear();
    this.padDown.clear();
    for (const { button } of this.touches.values()) button.classList.remove('pressed');
    this.touches.clear();
  }

  loseFocus() {
    this.clear();
    if (this.active) this.onBlur();
  }

  pad() {
    if (this.gamepadIndex === null || this.gamepadIndex === false) return null;
    const pads = availablePads();
    if (this.gamepadIndex !== 'auto') return pads[this.gamepadIndex] || null;
    for (let i = 0; i < pads.length; i++) {
      if (pads[i]?.connected !== false && pads[i]) return pads[i];
    }
    return null;
  }

  press(action) {
    if (action === 'pause') this.onPause();
    else this.pending.add(action);
  }

  keyDown(event) {
    if (!this.active || event.metaKey || event.ctrlKey && !event.code.startsWith('Control')) return;
    if (event.target?.closest?.('input,textarea,select,[contenteditable="true"]')) return;
    const action = this.keyActions.get(event.code);
    if (!action) return;
    event.preventDefault();
    if (event.repeat || this.keysDown.has(event.code)) return;
    const alreadyHeld = this.isHeld(action);
    this.keysDown.add(event.code);
    if (!alreadyHeld) this.press(action);
  }

  // Button delegation keeps controls usable after HUD panels are replaced.
  bindTouch(root) {
    this.touchListeners?.abort();
    this.clear();
    this.touchListeners = new AbortController();
    const options = { signal: this.touchListeners.signal };
    root.addEventListener('pointerdown', event => {
      const button = event.target.closest?.('[data-drive]');
      const action = button?.dataset.drive;
      if (!this.active || !button || !Object.hasOwn(ACTIONS, action)) return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      event.preventDefault();
      const alreadyHeld = this.isHeld(action);
      this.touches.set(event.pointerId, { action, button });
      button.classList.add('pressed');
      try { button.setPointerCapture(event.pointerId); } catch { /* A detached button releases normally. */ }
      if (!alreadyHeld) this.press(action);
    }, options);
    const release = event => {
      const touch = this.touches.get(event.pointerId);
      if (!touch) return;
      this.touches.delete(event.pointerId);
      for (const other of this.touches.values()) if (other.button === touch.button) return;
      touch.button.classList.remove('pressed');
    };
    window.addEventListener('pointerup', release, options);
    window.addEventListener('pointercancel', release, options);
    root.addEventListener('lostpointercapture', release, options);
  }

  isHeld(action) {
    for (const key of this.keysDown) if (this.keyActions.get(key) === action) return true;
    for (const touch of this.touches.values()) if (touch.action === action) return true;
    return this.padDown.has(action);
  }

  read() {
    if (!this.active) return neutral();
    const pad = this.pad();
    for (const action of actions) {
      const down = buttonValue(pad, this.buttons[action]) > 0.5;
      if (down && !this.padDown.has(action)) {
        this.padDown.add(action);
        this.press(action);
        if (!this.active) return neutral();
      } else if (!down) this.padDown.delete(action);
    }
    const values = action => {
      for (const code of this.keysDown) if (this.keyActions.get(code) === action) return 1;
      for (const touch of this.touches.values()) if (touch.action === action) return 1;
      return buttonValue(pad, this.buttons[action]);
    };
    const deadzone = numberSetting(this.settings.deadzone, 0.15, 0, 0.9);
    const axis = pad?.axes[this.buttons.steerAxis] || 0;
    const stick = Math.sign(axis) * Math.max(0, Math.abs(axis) - deadzone) / (1 - deadzone);
    const digitalSteer = values('right') - values('left');
    const sensitivity = numberSetting(this.settings.steeringSensitivity, 1, 0.35, 1.7);
    const brake = values('brake');
    const state = {
      throttle: Math.max(values('throttle'), this.settings.autoAccelerate && brake < 0.05 ? 1 : 0),
      brake, steer: clamp((digitalSteer || stick) * sensitivity, -1, 1),
      drift: this.isHeld('drift'), item: this.pending.has('item'), itemHeld: this.isHeld('item'),
      lookBack: this.isHeld('lookBack'), respawn: this.pending.has('respawn'),
      trick: this.pending.has('drift'), horn: this.pending.has('horn'),
    };
    this.pending.clear();
    return state;
  }

  vibrate(strength = 0.4, durationMs = 140) {
    if (!this.active || this.settings.vibration === false) return;
    const pad = this.pad();
    const motor = pad?.vibrationActuator ?? pad?.hapticActuators?.[0];
    if (!motor) return;
    const intensity = clamp(strength, 0, 1);
    try {
      const pulse = typeof motor.playEffect === 'function'
        ? motor.playEffect('dual-rumble', { duration: durationMs, strongMagnitude: intensity, weakMagnitude: intensity * 0.55 })
        : motor.pulse?.(intensity, durationMs);
      pulse?.catch?.(() => {});
    } catch { /* Browsers may reject haptics without a recent device gesture. */ }
  }

  dispose() {
    this.setActive(false);
    this.listeners.abort();
    this.touchListeners?.abort();
  }
}
