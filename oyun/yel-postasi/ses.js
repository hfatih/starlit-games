'use strict';

const YelSes = (() => {
  let audio = null;
  let bus = null;
  let water = null;
  let enabled = true;

  function unlock() {
    if (!enabled) return;
    const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!Audio) return;

    try {
      if (!audio || audio.state === 'closed') {
        audio = new Audio();
        bus = audio.createGain();
        bus.gain.value = 0.72;
        bus.connect(audio.destination);

        const count = Math.max(1, Math.floor(audio.sampleRate * 0.96));
        water = audio.createBuffer(1, count, audio.sampleRate);
        const channel = water.getChannelData(0);
        let bits = 1038709;
        let slow = 0;
        for (let i = 0; i < count; i++) {
          bits = (Math.imul(bits, 1664525) + 1013904223) >>> 0;
          const white = bits / 2147483648 - 1;
          slow = slow * 0.77 + white * 0.23;
          channel[i] = slow * 0.86 + white * 0.14;
        }
      }
      if (audio.state === 'suspended' || audio.state === 'interrupted') {
        const operation = audio.resume();
        if (operation && typeof operation.catch === 'function') operation.catch(() => {});
      }
    } catch {
      audio = null;
      bus = null;
      water = null;
    }
  }

  function enable(value) {
    enabled = Boolean(value);
    if (!audio || !bus || audio.state === 'closed') return;
    const at = audio.currentTime;
    bus.gain.cancelScheduledValues(at);
    bus.gain.setTargetAtTime(enabled ? 0.72 : 0, at, 0.009);
  }

  function envelope(at, duration, level, rise) {
    const gain = audio.createGain();
    const floor = 0.0001;
    gain.gain.setValueAtTime(floor, at);
    gain.gain.exponentialRampToValueAtTime(level, at + rise);
    gain.gain.exponentialRampToValueAtTime(floor, at + duration);
    gain.connect(bus);
    return gain;
  }

  function tone(type, startHz, endHz, at, duration, level, rise = 0.007) {
    const osc = audio.createOscillator();
    const gain = envelope(at, duration, level, rise);
    osc.type = type;
    osc.frequency.setValueAtTime(startHz, at);
    osc.frequency.exponentialRampToValueAtTime(endHz, at + duration);
    osc.connect(gain);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
    osc.start(at);
    osc.stop(at + duration + 0.008);
  }

  function wash(at, duration, fromHz, toHz, level, offset = 0) {
    const source = audio.createBufferSource();
    const filter = audio.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 0.68;
    filter.frequency.setValueAtTime(fromHz, at);
    filter.frequency.exponentialRampToValueAtTime(toHz, at + duration);
    const gain = envelope(at, duration, level, Math.min(0.045, duration * 0.18));
    source.buffer = water;
    source.connect(filter);
    filter.connect(gain);
    source.onended = () => {
      source.disconnect();
      filter.disconnect();
      gain.disconnect();
    };
    source.start(at, offset, duration);
  }

  function bell(at, root, level, decay) {
    tone('sine', root * 1.002, root, at, decay, level);
    tone('sine', root * 2.69, root * 2.66, at, decay * 0.49, level * 0.22);
    tone('sine', root * 3.94, root * 3.91, at, decay * 0.28, level * 0.105);
  }

  function plank(at, level) {
    tone('triangle', 263, 141, at, 0.102, level, 0.003);
    wash(at, 0.062, 1580, 450, level * 0.85, 0.12);
  }

  function sail(at) {
    wash(at, 0.42, 480, 1890, 0.32, 0.07);
    wash(at + 0.17, 0.29, 1320, 410, 0.25, 0.32);
    tone('triangle', 198, 334, at + 0.06, 0.11, 0.063, 0.012);
    plank(at + 0.14, 0.096);
    plank(at + 0.2, 0.045);
  }

  function dock(at) {
    plank(at, 0.225);
    wash(at + 0.02, 0.33, 370, 780, 0.25, 0.2);
    bell(at + 0.105, 523.25, 0.2, 0.78);
  }

  function wait(at) {
    wash(at, 0.52, 360, 1100, 0.34, 0.13);
    wash(at + 0.19, 0.42, 920, 290, 0.23, 0.32);
    tone('sine', 380, 520, at + 0.3, 0.085, 0.09);
  }

  function bottle(at) {
    bell(at, 1318.5, 0.125, 0.43);
    bell(at + 0.102, 1760, 0.095, 0.51);
    tone('sine', 760, 360, at + 0.19, 0.11, 0.064);
  }

  function finish(at) {
    const tune = [
      [0, 392],
      [0.18, 493.88],
      [0.36, 587.33],
      [0.62, 783.99],
    ];
    for (const [time, note] of tune) {
      bell(at + time, note, 0.14, time < 0.6 ? 0.43 : 0.92);
    }
    tone('triangle', 196, 196, at + 0.035, 0.56, 0.095, 0.086);
    tone('triangle', 293.66, 293.66, at + 0.6, 0.64, 0.07, 0.1);
  }

  function undo(at) {
    tone('sine', 622.25, 415.3, at, 0.145, 0.12);
    plank(at + 0.095, 0.07);
  }

  function click(at) {
    plank(at, 0.106);
  }

  const sounds = { sail, dock, wait, bottle, finish, undo, click };

  function cue(name) {
    if (!enabled || !Object.prototype.hasOwnProperty.call(sounds, name)) return;
    unlock();
    if (!audio || !bus || !water) return;
    sounds[name](audio.currentTime + 0.008);
  }

  return { unlock, enable, cue };
})();
