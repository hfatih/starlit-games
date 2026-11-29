export const DEFAULT_SETTINGS = {
  graphics: 'high', resolution: 1, shadows: 'medium', particles: 'high',
  antialias: true, postProcessing: true, fps: 60, vsync: true,
  master: .75, music: .45, effects: .8, mute: false,
  camera: 'standard', cameraSensitivity: 1, steeringSensitivity: 1, vibration: true,
  assist: true, minimap: true, deadzone: .15, invertCamera: false,
  colorblind: false, hudScale: 1, shake: .5, reducedMotion: false, autoAccelerate: false, debug: false,
  bindings: {throttle: 'KeyW', brake: 'KeyS', left: 'KeyA', right: 'KeyD', drift: 'Space',
    item: 'ShiftLeft', lookBack: 'KeyE', respawn: 'KeyR', pause: 'Escape', horn: 'KeyH'},
  gamepad: {left: 14, right: 15, throttle: 7, brake: 6, drift: 5, item: 0, lookBack: 3, respawn: 2, pause: 9, horn: 10, steerAxis: 0}
};

const choices = {
  graphics:['low','medium','high','ultra'], shadows:['off','low','medium','high','ultra'],
  particles:['off','low','medium','high','ultra'], camera:['standard','close','wide']
};
const ranges = {
  master:[0,1], music:[0,1], effects:[0,1], resolution:[.4,2], fps:[24,240],
  cameraSensitivity:[.25,2], steeringSensitivity:[.35,1.7], deadzone:[0,.9], shake:[0,1],
  hudScale:[.6,1.6]
};
export function settingsFrom(raw = {}) {
  const out = {...DEFAULT_SETTINGS};
  raw = raw && typeof raw === 'object' ? raw : {};
  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
    if (choices[key] && choices[key].includes(raw[key])) out[key] = raw[key];
    if (ranges[key] && Number.isFinite(raw[key])) {
      const [min,max] = ranges[key];
      out[key] = Math.min(max,Math.max(min,raw[key]));
    }
    if (typeof value === 'boolean' && typeof raw[key] === 'boolean') out[key] = raw[key];
  }
  out.bindings = {...DEFAULT_SETTINGS.bindings};
  const bindings = raw.bindings || raw.keys || {};
  const validKey = code => typeof code === 'string' && /^[A-Za-z0-9]{1,30}$/.test(code);
  for (const key of Object.keys(out.bindings)) {
    const value = bindings[key];
    if (validKey(value)) out.bindings[key] = value;
    else if (Array.isArray(value)) {
      const codes = [...new Set(value.filter(validKey))].slice(0,5);
      if (codes.length) out.bindings[key] = codes;
    }
  }
  out.gamepad = {...DEFAULT_SETTINGS.gamepad};
  const gamepad = raw.gamepad || raw.buttons || {};
  for (const key of Object.keys(out.gamepad)) {
    if (Number.isInteger(gamepad[key]) && gamepad[key] >= 0 && gamepad[key] < 32) out.gamepad[key] = gamepad[key];
  }
  return out;
}
