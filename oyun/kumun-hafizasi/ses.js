'use strict';
const RasatSes = (() => {
  let ac = null,
    effectsBus = null,
    musicBus = null,
    enabled = true,
    ambient = false,
    next = 0,
    phrase = 0;
  function unlock() {
    if (!enabled && !ambient) return;
    try {
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        effectsBus = ac.createGain();
        musicBus = ac.createGain();
        effectsBus.gain.value = enabled ? 0.48 : 0;
        musicBus.gain.value = ambient ? 0.48 : 0;
        effectsBus.connect(ac.destination);
        musicBus.connect(ac.destination);
      }
      if (ac.state === 'suspended') ac.resume().catch(() => {});
    } catch {}
  }
  function pluck(hz, d = 0.35, v = 0.13, delay = 0, type = 'sine', glide = 1, bus = effectsBus) {
    if (!ac || !bus || ac.state !== 'running') return;
    const t = ac.currentTime + delay,
      o = ac.createOscillator(),
      g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(hz, t);
    o.frequency.exponentialRampToValueAtTime(hz * glide, t + d);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g);
    g.connect(bus);
    o.start(t);
    o.stop(t + d + 0.025);
    o.onended = () => {
      o.disconnect();
      g.disconnect();
    };
  }
  function play(event, t = 0) {
    if (!enabled) return;
    if (event === 'move') {
      pluck(170 + (t % 3) * 23, 0.095, 0.065, 0, 'triangle', 0.72);
      return;
    }
    if (event === 'wait') {
      pluck(340, 0.15, 0.09);
      return;
    }
    const notes =
      {
        cast: [659.3, 493.9, 369.99, 246.94],
        undo: [392, 293.66],
        seal: [392, 587.33, 783.99],
        moon: [440, 659.26, 880],
        mirror: [329.63, 493.88],
        win: [261.63, 329.63, 392, 523.25, 659.25],
        blocked: [116.54],
      }[event] || [];
    notes.forEach((n, i) => {
      pluck(n, event === 'win' ? 0.92 : 0.52, 0.15, i * 0.11);
      if (event === 'cast' || event === 'win') pluck(n * 2, 0.42, 0.035, i * 0.11 + 0.04);
    });
  }
  function tick(on, wing) {
    if (!ac || !ambient || !on) {
      next = 0;
      return;
    }
    if (ac.currentTime < next) return;
    const score = [0, 7, 12, 10, 7, 3, 5, 7, 0, 3, 7, 10],
      base = [146.83, 130.81, 164.81, 123.47][wing],
      hz = base * Math.pow(2, score[phrase % score.length] / 12);
    pluck(hz, 1.85, 0.067, 0, 'sine', 1, musicBus);
    pluck(hz * 2, 1.06, 0.028, 0.17, 'triangle', 1, musicBus);
    if (phrase % 4 === 0) pluck(base * 0.5, 2.8, 0.08, 0, 'sine', 1, musicBus);
    phrase++;
    next = ac.currentTime + 1.15;
  }
  function prefs(p) {
    enabled = p.sound;
    ambient = p.music;
    if (effectsBus) effectsBus.gain.setTargetAtTime(enabled ? 0.48 : 0, ac.currentTime, 0.05);
    if (musicBus) musicBus.gain.setTargetAtTime(ambient ? 0.48 : 0, ac.currentTime, 0.05);
  }
  return { unlock, play, tick, prefs };
})();
