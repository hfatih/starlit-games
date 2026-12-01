// A hand press has three voices: oak stops, metal guides and a rubber squeegee.
const PressAudio = (() => {
  let enabled = true;
  let awake = false;
  let context = null;
  let output = null;
  let stock = null;
  const voices = new Set();
  let guideAt = -1;
  const pentatonic = [220, 261.6256, 293.6648, 329.6276, 391.9954, 440, 523.2511];
  let grain = 0;

  function createContext() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return false;
    context = new Audio();
    output = context.createGain();
    output.gain.value = 0.46;
    output.connect(context.destination);
    stock = context.createBuffer(1, Math.ceil(context.sampleRate * 1.4), context.sampleRate);
    const samples = stock.getChannelData(0);
    let seed = 703133,
      brown = 0;
    for (let i = 0; i < samples.length; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const white = seed / 2147483648 - 1;
      brown = 0.79 * brown + 0.21 * white;
      samples[i] = 0.65 * white + 0.7 * brown;
    }
    return true;
  }

  function unlock() {
    if (!enabled || document.hidden) return false;
    const activation = navigator.userActivation;
    if (activation && !activation.isActive && !activation.hasBeenActive) return false;
    try {
      if (!context && !createContext()) return false;
      const waking = !awake;
      awake = true;
      output.gain.value = 0.46;
      if (waking || context.state === 'suspended' || context.state === 'interrupted') {
        context.resume().catch(() => {});
      }
      return true;
    } catch {
      return false;
    }
  }

  function retire(v) {
    if (!voices.delete(v)) return;
    v.source.onended = null;
    for (const node of v.nodes) node.disconnect();
  }

  function silence() {
    for (const v of voices) {
      v.source.onended = null;
      try {
        v.source.stop();
      } catch {}
      retire(v);
    }
    guideAt = -1;
    if (output) output.gain.value = 0;
  }

  function suspend() {
    awake = false;
    silence();
    if (context && context.state !== 'closed') context.suspend().catch(() => {});
  }

  function setEnabled(on) {
    enabled = Boolean(on);
    if (!enabled) suspend();
  }

  function envelope(source, filter, when, duration, peak, attack, tail, offset) {
    const gain = context.createGain();
    const floor = 0.0001;
    gain.gain.setValueAtTime(floor, when);
    gain.gain.exponentialRampToValueAtTime(peak, when + attack);
    if (tail > attack) {
      gain.gain.exponentialRampToValueAtTime(peak * 0.58, when + tail);
    }
    gain.gain.exponentialRampToValueAtTime(floor, when + duration);
    if (filter) source.connect(filter).connect(gain);
    else source.connect(gain);
    gain.connect(output);
    const v = { source, nodes: filter ? [source, filter, gain] : [source, gain] };
    voices.add(v);
    source.onended = () => retire(v);
    if (offset === undefined) source.start(when);
    else source.start(when, offset);
    source.stop(when + duration + 0.008);
  }

  function tone(when, from, to, duration, peak, type = 'sine') {
    const source = context.createOscillator();
    source.type = type;
    source.frequency.setValueAtTime(from, when);
    source.frequency.exponentialRampToValueAtTime(to, when + duration);
    envelope(source, null, when, duration, peak, 0.003, 0);
  }

  function friction(when, from, to, duration, peak, attack = 0.008) {
    const source = context.createBufferSource();
    source.buffer = stock;
    const filter = context.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 0.83;
    filter.frequency.setValueAtTime(from, when);
    filter.frequency.exponentialRampToValueAtTime(to, when + duration);
    grain = (grain + 0.173) % 0.82;
    envelope(source, filter, when, duration, peak, attack, duration * 0.55, grain);
  }

  function oak(when, pitch, force) {
    tone(when, pitch * 1.14, pitch * 0.87, 0.095, force);
    tone(when, pitch * 2.64, pitch * 2.38, 0.043, force * 0.3);
    friction(when, 2640, 880, 0.035, force * 0.88, 0.002);
  }

  function chime(when, index, duration, force) {
    const f = pentatonic[index];
    tone(when, f * 1.006, f, duration, force, 'triangle');
    tone(when, f * 2.015, f * 2, duration * 0.49, force * 0.28);
  }

  function pullSqueegee(when, full) {
    const span = full ? 0.39 : 0.2;
    oak(when, full ? 127 : 211, full ? 0.38 : 0.18);
    friction(when + 0.032, full ? 620 : 810, 2100, span, full ? 0.39 : 0.23, 0.025);
    tone(when + 0.038, full ? 133 : 168, 84, span, 0.075, 'triangle');
    friction(when + 0.064, 2300, 1350, span * 0.68, 0.1, 0.021);
    oak(when + span + 0.054, full ? 162 : 246, full ? 0.27 : 0.12);
  }

  function fx(kind) {
    if (!awake || !enabled || !context || document.hidden || context.state === 'closed') return;
    const t = context.currentTime + 0.004;
    switch (kind) {
      case 'nudge':
        if (t - guideAt < 0.048) break;
        guideAt = t;
        oak(t, 329, 0.1);
        break;
      case 'rotate':
        friction(t, 730, 1590, 0.105, 0.24);
        oak(t + 0.078, 235, 0.15);
        break;
      case 'flip':
        friction(t, 690, 2160, 0.1, 0.22);
        friction(t + 0.076, 2280, 810, 0.1, 0.17);
        oak(t + 0.15, 162, 0.2);
        break;
      case 'select':
        tone(t, 664, 539, 0.054, 0.11, 'triangle');
        break;
      case 'ink':
        friction(t, 480, 1120, 0.115, 0.27);
        tone(t + 0.045, 310, 166, 0.08, 0.13);
        break;
      case 'proof':
        pullSqueegee(t, false);
        break;
      case 'press':
        pullSqueegee(t, true);
        break;
      case 'good':
        chime(t, 2, 0.29, 0.16);
        chime(t + 0.092, 4, 0.4, 0.15);
        break;
      case 'miss':
        oak(t, 195, 0.23);
        friction(t + 0.064, 1380, 510, 0.13, 0.19);
        break;
      case 'undo':
        friction(t, 1770, 740, 0.089, 0.18);
        tone(t + 0.06, 395, 265, 0.08, 0.12, 'triangle');
        break;
      case 'complete':
        [0, 2, 4, 5].forEach((n, i) => chime(t + i * 0.104, n, 0.5, 0.15));
        break;
      case 'finish':
        [0, 2, 4, 5, 4, 6].forEach((n, i) => chime(t + i * 0.19, n, 0.62, 0.15));
        tone(t + 0.95, 130.8128, 130.8128, 0.9, 0.12);
        break;
    }
  }

  return { setEnabled, unlock, suspend, fx };
})();
