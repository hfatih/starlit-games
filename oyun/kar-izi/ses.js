'use strict';

/* All sounds are synthesized in the browser, including the ski edges and wind. */
const KarSes = (() => {
  let context = null;
  let output = null;
  let snowBuffer = null;
  let slope = null;
  let enabled = true;

  const unit = (value) => (Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0);

  function fade(parameter, value, seconds) {
    parameter.setTargetAtTime(value, context.currentTime, seconds);
  }

  function unlock() {
    if (!enabled) return;
    const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!Audio) return;
    try {
      if (!context || context.state === 'closed') {
        const next = new Audio();
        const gain = next.createGain();
        gain.gain.value = 0.72;
        gain.connect(next.destination);
        context = next;
        output = gain;
        snowBuffer = null;
        slope = null;
      }
      if (context.state !== 'running') {
        const pending = context.resume();
        if (pending) pending.catch(() => {});
      }
    } catch {
      // Browsers may refuse audio before the user activates this page.
    }
  }

  function enable(value) {
    enabled = Boolean(value);
    if (!enabled) quiet();
    if (output && context.state !== 'closed') {
      fade(output.gain, enabled ? 0.72 : 0, 0.014);
    }
  }

  function noise() {
    if (snowBuffer) return snowBuffer;
    const length = Math.round(context.sampleRate * 2.71);
    const buffer = context.createBuffer(1, length, context.sampleRate);
    const data = buffer.getChannelData(0);
    let seed = 29121;
    let brown = 0;
    for (let n = 0; n < length; n++) {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
      const white = seed / 2147483648 - 1;
      brown = 0.975 * brown + 0.025 * white;
      data[n] = 0.53 * white + 2.3 * brown;
    }
    // Blend the two ends so a steady traverse has no audible sample seam.
    const overlap = Math.round(context.sampleRate * 0.03);
    for (let n = 0; n < overlap; n++) {
      const i = length - overlap + n;
      data[i] = data[i] * (1 - n / overlap) + data[0] * (n / overlap);
    }
    snowBuffer = buffer;
    return buffer;
  }

  function branch(type, frequency, resonance) {
    const filter = context.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = resonance;
    const level = context.createGain();
    level.gain.value = 0;
    filter.connect(level);
    level.connect(output);
    return { filter, level };
  }

  function openSnow() {
    const wind = branch('lowpass', 440, 0.44);
    const edge = branch('bandpass', 1300, 0.6);
    const ice = branch('bandpass', 2600, 1.3);
    const layers = [wind, edge, ice];
    const sources = layers.map(({ filter, level }, i) => {
      const source = context.createBufferSource();
      source.buffer = noise();
      source.loop = true;
      source.connect(filter);
      source.start(0, i * 0.59);
      source.onended = () => {
        source.disconnect();
        filter.disconnect();
        level.disconnect();
      };
      return source;
    });
    return { wind, edge, ice, layers, sources };
  }

  function ride(speed01, edge01, ice01) {
    if (!enabled || !context || context.state !== 'running') return;
    const speed = unit(speed01);
    const carving = unit(Math.abs(edge01));
    const frost = unit(ice01);
    if (speed < 0.005 && !slope) return;
    if (!slope) slope = openSnow();
    const { wind, edge, ice } = slope;
    fade(wind.filter.frequency, 240 + 1400 * speed * speed, 0.14);
    fade(wind.level.gain, speed * (0.16 + speed * 0.34), 0.14);
    fade(edge.filter.frequency, 950 + 1250 * carving + 540 * frost, 0.045);
    fade(edge.level.gain, speed * (0.07 + carving * 0.56) * (1 - 0.38 * frost), 0.042);
    fade(ice.filter.frequency, 2200 + 970 * carving + 800 * speed, 0.057);
    fade(ice.level.gain, frost * speed * (0.08 + carving * 0.51), 0.055);
  }

  function quiet() {
    if (!slope) return;
    const { layers, sources } = slope;
    slope = null;
    if (context.state === 'closed') return;
    for (const { level } of layers) fade(level.gain, 0, 0.021);
    const stop = context.currentTime + 0.145;
    for (const source of sources) source.stop(stop);
  }

  function note(type, pitch, endPitch, seconds, volume, delay = 0, attack = 0.009) {
    const start = context.currentTime + delay;
    const end = start + seconds;
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(pitch, start);
    osc.frequency.exponentialRampToValueAtTime(endPitch, end);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, end);
    osc.connect(gain);
    gain.connect(output);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
    osc.start(start);
    osc.stop(end + 0.01);
  }

  function scrape(frequency, endFrequency, duration, volume, offset) {
    const now = context.currentTime;
    const source = context.createBufferSource();
    source.buffer = noise();
    const filter = context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.value = 0.85;
    filter.frequency.setValueAtTime(frequency, now);
    filter.frequency.exponentialRampToValueAtTime(endFrequency, now + duration);
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.009);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(output);
    source.onended = () => {
      source.disconnect();
      filter.disconnect();
      gain.disconnect();
    };
    source.start(now, offset, duration);
  }

  function bell(pitch, delay, duration, volume) {
    note('sine', pitch, pitch * 0.996, duration, volume, delay);
    note('sine', pitch * 2.51, pitch * 2.492, duration * 0.36, volume * 0.24, delay, 0.004);
  }

  function cue(name) {
    if (!enabled || !context || context.state === 'closed') return;
    switch (name) {
      case 'gate':
        bell(880, 0, 0.26, 0.19);
        bell(1320, 0.055, 0.2, 0.1);
        break;
      case 'miss':
        note('triangle', 362, 233, 0.17, 0.18);
        note('triangle', 207, 196, 0.22, 0.12, 0.115);
        break;
      case 'count':
        note('sine', 604, 596, 0.11, 0.21);
        break;
      case 'start':
        note('sine', 905, 910, 0.38, 0.23);
        bell(1360, 0.008, 0.24, 0.09);
        break;
      case 'finish':
        for (const [i, pitch] of [523.25, 659.26, 783.99].entries()) {
          bell(pitch, i * 0.11, 0.49, 0.16);
        }
        break;
      case 'medal':
        for (const [i, pitch] of [659.26, 783.99, 987.77, 1318.51].entries()) {
          bell(pitch, 0.09 + i * 0.105, i === 3 ? 0.9 : 0.5, 0.15);
        }
        break;
      case 'hit':
        scrape(2300, 220, 0.29, 0.72, 1.61);
        note('triangle', 132, 51, 0.23, 0.21);
        break;
      case 'click':
        note('sine', 720, 564, 0.046, 0.13, 0, 0.003);
        break;
    }
  }

  return { unlock, enable, ride, quiet, cue };
})();
