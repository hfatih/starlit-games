'use strict';
const KasetSes = (() => {
  let ctx,
    master,
    bus,
    compressor,
    audioClock = false;
  const buffers = new Map(),
    nodes = new Set();
  let volume = 0.76,
    drumGain = 0.88,
    toneGain = 0.84;
  const now = () => (audioClock ? ctx.currentTime : performance.now() / 1000);
  async function unlock() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return false;
    try {
      if (!ctx) {
        ctx = new Audio({ latencyHint: 'interactive' });
        ctx.addEventListener('statechange', () => {
          if (audioClock && ctx.state !== 'running')
            window.dispatchEvent(new Event('kasetsesdurdu'));
        });
        master = ctx.createGain();
        compressor = ctx.createDynamicsCompressor();
        compressor.threshold.value = -14;
        compressor.ratio.value = 4;
        master.connect(compressor).connect(ctx.destination);
        master.gain.value = volume;
        newBus();
      }
      if (ctx.state !== 'running') await ctx.resume();
      audioClock = ctx.state === 'running';
      return audioClock;
    } catch {
      audioClock = false;
      return false;
    }
  }
  function newBus() {
    if (!ctx) return;
    bus = ctx.createGain();
    bus.connect(master);
  }
  function reset() {
    if (!ctx) return;
    const old = bus;
    old?.disconnect();
    for (const node of nodes) {
      try {
        node.stop();
      } catch {}
    }
    nodes.clear();
    newBus();
  }
  function mix(vol, drums, tones) {
    volume = vol;
    drumGain = drums;
    toneGain = tones;
    if (master) master.gain.setTargetAtTime(volume, ctx.currentTime, 0.012);
  }
  function play(source, to, when, until, cleanup = []) {
    source.connect(to);
    nodes.add(source);
    source.onended = () => {
      nodes.delete(source);
      source.disconnect();
      for (const n of cleanup) n.disconnect();
    };
    source.start(when);
    if (until) source.stop(until);
  }
  function buffer(ep, voice) {
    const key = ep * 8 + voice;
    if (buffers.has(key)) return buffers.get(key);
    const s = KasetBanka.readKit(ep)[voice],
      audio = ctx.createBuffer(2, s.left.length, s.hz);
    audio.copyToChannel(s.left, 0);
    audio.copyToChannel(s.right, 1);
    buffers.set(key, audio);
    return audio;
  }
  function drum(ep, voice, when, level = 1) {
    if (!ctx || ctx.state !== 'running') return;
    const g = ctx.createGain(),
      src = ctx.createBufferSource();
    g.gain.value = level * drumGain * 0.77;
    g.connect(bus);
    src.buffer = buffer(ep, voice);
    play(src, g, Math.max(when, ctx.currentTime), 0, [g]);
  }
  const leads = ['sawtooth', 'triangle', 'square', 'triangle', 'sine', 'sawtooth'];
  function note(ep, e, when, rate = 1) {
    if (!ctx || ctx.state !== 'running') return;
    if (e.voice < 8) {
      drum(ep, e.voice, when, e.level);
      return;
    }
    const start = Math.max(ctx.currentTime, when),
      dur = Math.max(0.04, e.duration / rate),
      chord = e.voice === 10,
      bass = e.voice === 8;
    const osc = ctx.createOscillator(),
      filter = ctx.createBiquadFilter(),
      env = ctx.createGain();
    osc.type = bass
      ? 'triangle'
      : chord
        ? ep % 2
          ? 'sine'
          : 'triangle'
        : e.voice === 11
          ? 'sine'
          : leads[ep];
    osc.frequency.value = 440 * 2 ** ((e.pitch - 69) / 12);
    filter.type = 'lowpass';
    filter.frequency.value = bass ? 980 : chord ? 1450 : 1800 + ep * 250;
    filter.Q.value = 0.45;
    filter.connect(env).connect(bus);
    const amp = Math.max(0.0002, e.level * toneGain * (bass ? 0.52 : chord ? 0.11 : 0.2)),
      attack = chord ? 0.035 : 0.009,
      tail = chord ? 0.12 : 0.055;
    env.gain.setValueAtTime(0.0001, start);
    env.gain.exponentialRampToValueAtTime(amp, start + attack);
    env.gain.exponentialRampToValueAtTime(amp * 0.62, start + Math.max(attack + 0.001, dur));
    env.gain.exponentialRampToValueAtTime(0.0001, start + dur + tail);
    play(osc, filter, start, start + dur + tail + 0.012, [filter, env]);
  }
  function click(when, strong = false) {
    if (!ctx || ctx.state !== 'running') return;
    const start = Math.max(ctx.currentTime, when),
      osc = ctx.createOscillator(),
      env = ctx.createGain();
    osc.frequency.value = strong ? 1120 : 790;
    env.gain.setValueAtTime(0.19, start);
    env.gain.exponentialRampToValueAtTime(0.0001, start + 0.055);
    env.connect(bus);
    play(osc, env, start, start + 0.06, [env]);
  }
  return { unlock, now, reset, mix, drum, note, click };
})();
