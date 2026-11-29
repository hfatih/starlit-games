'use strict';
const PanayirSesi = (() => {
  let ctx,
    master,
    muted = false,
    music = false,
    beat = 0,
    next = 0,
    lastWall = 0;
  function unlock() {
    if (muted) return;
    try {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain();
        master.gain.value = 0.4;
        master.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    } catch {}
  }
  function note(hz, end, duration = 0.17, level = 0.14, delay = 0, type = 'sine') {
    if (!ctx || muted || ctx.state !== 'running') return;
    const t = ctx.currentTime + delay,
      o = ctx.createOscillator(),
      v = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(hz, t);
    o.frequency.exponentialRampToValueAtTime(end, t + duration);
    v.gain.setValueAtTime(0.0001, t);
    v.gain.exponentialRampToValueAtTime(level, t + 0.007);
    v.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    o.connect(v);
    v.connect(master);
    o.start(t);
    o.stop(t + duration + 0.015);
    o.onended = () => {
      o.disconnect();
      v.disconnect();
    };
  }
  function play(e) {
    if (!ctx || muted) return;
    const t = ctx.currentTime;
    if (e.type === 'rail') {
      if (t - lastWall > 0.1) {
        lastWall = t;
        note(162, 93, 0.048, 0.045, 0, 'triangle');
      }
      return;
    }
    const tones = {
      launch: [132, 680, 0.24, 0.17, 'triangle'],
      flipper: [180, 48, 0.055, 0.18, 'triangle'],
      bumper: [
        { 125: 523.25, 290: 659.25, 208: 783.99 }[e.x] || 523.25,
        345,
        0.14,
        0.23,
        'triangle',
      ],
      gong: [220, 214, 0.55, 0.25, 'sine'],
      lane: [660, 780, 0.17, 0.15, 'sine'],
      gate: [510, 900, 0.16, 0.16, 'triangle'],
      drain: [213, 73, 0.36, 0.18, 'triangle'],
      sling: [143, 87, 0.065, 0.12, 'triangle'],
      target: [350, 300, 0.2, 0.17, 'sine'],
      nudge: [105, 52, 0.09, 0.18, 'triangle'],
      tilt: [130, 62, 0.55, 0.2, 'sawtooth'],
    };
    if (tones[e.type]) {
      const [a, b, d, v, w] = tones[e.type];
      note(a, b, d, v, 0, w);
    }
    if (['show', 'skill', 'jackpot', 'lanes', 'finale', 'over'].includes(e.type)) {
      const tune =
        e.type === 'over'
          ? [392, 329.63, 261.63]
          : e.type === 'finale'
            ? [261.63, 329.63, 392, 523.25, 659.26]
            : [392, 493.88, 587.33];
      tune.forEach((f, i) => note(f, f, 0.32, 0.14, i * 0.084, 'triangle'));
    }
  }
  const melody = [
    76, 0, 72, 74, 71, 0, 72, 76, 79, 77, 74, 0, 76, 72, 69, 71, 74, 0, 72, 67, 69, 71, 0, 74,
  ];
  function tick(active) {
    if (!ctx || muted || !music || !active) {
      next = 0;
      return;
    }
    if (ctx.state !== 'running' || ctx.currentTime < next) return;
    const k = beat++ % melody.length,
      m = melody[k],
      hz = (n) => 440 * Math.pow(2, (n - 69) / 12);
    if (m) note(hz(m), hz(m), 0.23, 0.077, 0, 'triangle');
    const bass = [48, 43, 45, 43][Math.floor(k / 6)];
    if (k % 3 === 0) note(hz(bass), hz(bass), 0.28, 0.1);
    else note(hz(bass + 12), hz(bass + 12), 0.12, 0.046);
    next = ctx.currentTime + 0.29;
  }
  function prefs(s) {
    muted = !s.sound;
    music = s.music;
    if (master) master.gain.setTargetAtTime(muted ? 0 : 0.4, ctx.currentTime, 0.045);
  }
  return { unlock, play, tick, prefs };
})();
