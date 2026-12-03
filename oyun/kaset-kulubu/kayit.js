'use strict';
const KasetKayit = (() => {
  const prefix = 'starlit-kaset-v1.';
  function get(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(prefix + key)) ?? fallback;
    } catch {
      return fallback;
    }
  }
  function set(key, value) {
    try {
      localStorage.setItem(prefix + key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }
  const bounded = (val, min, max, fallback) =>
    typeof val === 'number' && Number.isFinite(val) ? KasetBanka.clamp(val, min, max) : fallback;
  function settings() {
    let o = get('ayar', {}) || {};
    return {
      volume: bounded(o.volume, 0, 100, 76),
      drums: bounded(o.drums, 0, 100, 88),
      tones: bounded(o.tones, 0, 100, 84),
      offset: bounded(o.offset, -180, 180, 0),
      motion:
        typeof o.motion === 'boolean'
          ? o.motion
          : !matchMedia('(prefers-reduced-motion: reduce)').matches,
      metro: o.metro === true,
    };
  }
  function best(id, level, date = '') {
    const x = get((date ? 'gun.' + date + '.' : 'rekor.') + id + '.' + level, null);
    return x && Number.isFinite(x.score) && Number.isFinite(x.accuracy) ? x : null;
  }
  function record(id, level, r, date = '') {
    const old = best(id, level, date);
    if (old && (old.score > r.score || (old.score === r.score && old.accuracy >= r.accuracy)))
      return false;
    return set((date ? 'gun.' + date + '.' : 'rekor.') + id + '.' + level, {
      score: r.score,
      accuracy: r.accuracy,
      max: r.max,
      grade: r.grade,
    });
  }
  function daily(date = KasetBanka.date()) {
    const n = KasetBanka.hash(date);
    return { id: n % 24, level: Math.floor(n / 24) % 3, date };
  }
  return { get, set, best, record, settings, daily };
})();
