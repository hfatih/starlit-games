'use strict';
const YelDeniz = (() => {
  const dirs = ['Doğu', 'Güneydoğu', 'Güneybatı', 'Batı', 'Kuzeybatı', 'Kuzeydoğu'];
  const tides = [0, 1, 2, 2, 1, 0];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const wave = (y) => tides[((y % 6) + 6) % 6];
  function hash(s) {
    let n = 2166136261;
    for (const c of String(s)) n = Math.imul(n ^ c.charCodeAt(0), 16777619);
    return n >>> 0;
  }
  function rng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }
  function dayKey(d = new Date()) {
    return new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'Europe/Istanbul',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(d);
  }
  const point = (w, i) => {
    const r = Math.floor(i / w);
    return { x: (i % w) + (r % 2) * 0.5, y: (r * Math.sqrt(3)) / 2 };
  };
  function neighbor(w, h, i, d) {
    const c = i % w,
      r = Math.floor(i / w),
      o = r % 2;
    const nc = c + [1, o, o - 1, -1, o - 1, o][d],
      nr = r + [0, 1, 1, 0, -1, -1][d];
    return nc >= 0 && nc < w && nr >= 0 && nr < h ? nr * w + nc : -1;
  }
  function difference(a, b) {
    const n = Math.abs(a - b);
    return Math.min(n, 6 - n);
  }
  function transition(chart, pos, phase, d) {
    if (d === 6) return { pos, cost: 1, phase: (phase + 1) % 6 };
    if (!Number.isInteger(d) || d < 0 || d > 5) return null;
    const i = neighbor(chart.w, chart.h, pos, d);
    if (i < 0 || chart.depth[i] <= 0) return null;
    const wind = difference(d, chart.wind[phase]);
    let cost = wind <= 1 ? 1 : wind === 2 ? 2 : 3;
    const flow = chart.current[i];
    if (flow >= 0) {
      const diff = difference(flow, d);
      if (diff <= 1) cost = Math.max(1, cost - 1);
      else if (diff === 3) cost++;
    }
    const next = (phase + cost) % 6;
    if (chart.depth[i] + 36 * wave(next) < 64) return null;
    return { pos: i, cost, phase: next };
  }
  const stateKey = (pos, phase) => pos * 6 + phase;
  const tideName = (phase) =>
    ['Alçak', 'Yükseliyor', 'Yüksek', 'Yüksek', 'Çekiliyor', 'Alçak'][phase];
  function explain(chart, state, d) {
    if (d === 6) return 'Demirde bir vardiya bekle.';
    const n = neighbor(chart.w, chart.h, state.pos, d);
    if (n < 0) return 'Haritanın sınırı.';
    if (chart.depth[n] <= 0) return 'Burada kara var.';
    const move = transition(chart, state.pos, state.phase, d);
    if (!move) return 'Varışta su sığ kalır. Gelgiti bekle veya başka bir geçit seç.';
    return dirs[d] + ' · ' + move.cost + ' vardiya';
  }
  return {
    dirs,
    wave,
    clamp,
    lerp,
    rng,
    hash,
    dayKey,
    point,
    neighbor,
    difference,
    transition,
    stateKey,
    tideName,
    explain,
  };
})();
