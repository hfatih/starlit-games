'use strict';
const KarDefter = (() => {
  const prefix = 'starlit.kar-izi.v1.',
    memory = new Map(),
    dirty = new Set();
  let durable = true;
  function read(key, fallback = null) {
    try {
      const raw = dirty.has(key) ? memory.get(key) : localStorage.getItem(prefix + key);
      if (raw == null) memory.delete(key);
      else memory.set(key, raw);
    } catch {
      durable = false;
    }
    try {
      return memory.has(key) ? JSON.parse(memory.get(key)) : fallback;
    } catch {
      return fallback;
    }
  }
  function write(key, value) {
    const raw = JSON.stringify(value);
    memory.set(key, raw);
    try {
      localStorage.setItem(prefix + key, raw);
      dirty.delete(key);
    } catch {
      dirty.add(key);
      durable = false;
    }
  }
  const defaults = { audio: true, line: true, ghost: true };
  function options() {
    return { ...defaults, ...read('options', {}) };
  }
  function validTrace(v) {
    return (
      Array.isArray(v) &&
      v.length >= 2 &&
      v.length < 1000 &&
      v.every(
        (a, i) =>
          Array.isArray(a) &&
          a.length === 5 &&
          a.every(Number.isFinite) &&
          (i === 0 || (a[0] > v[i - 1][0] && a[2] > v[i - 1][2])),
      )
    );
  }
  const key = (id, day) => (day ? 'day.' + day : 'pist.' + id);
  function record(id, day = '') {
    const v = read(key(id, day));
    return v &&
      v.id === id &&
      Number.isFinite(v.total) &&
      v.total > 0 &&
      Array.isArray(v.events) &&
      validTrace(v.trace)
      ? v
      : null;
  }
  function medals() {
    const list = read('kupa', []);
    return KarAtlas.courses.map((_, i) => ([1, 2, 3].includes(list?.[i]) ? list[i] : 0));
  }
  function opened() {
    const a = medals().indexOf(0);
    return a < 0 ? 20 : a;
  }
  function finish(result, mode) {
    const k = key(result.id, result.day),
      prior = record(result.id, result.day);
    const pb = !prior || result.total < prior.total;
    if (pb) write(k, result);
    if (mode === 'cup') {
      const a = medals();
      a[result.id] = Math.max(a[result.id], result.medal);
      write('kupa', a);
    }
    if (result.day) {
      const dates = read('tarihler', []);
      write(
        'tarihler',
        [result.day, ...(Array.isArray(dates) ? dates : []).filter((v) => v !== result.day)]
          .sort()
          .reverse(),
      );
    }
    write('taslak', null);
    return { pb, prior };
  }
  function saveRace(r, mode) {
    if (r.done || r.s < 0.1) return;
    const keys = [
      's',
      'x',
      'v',
      'vx',
      'lean',
      'brake',
      'tuck',
      't',
      'penalty',
      'next',
      'hits',
      'clean',
      'streak',
      'maxStreak',
      'maxSpeed',
      'collisions',
      'nextMark',
      'trace',
      'gateTimes',
      'events',
    ];
    const data = {};
    for (const k of keys) data[k] = r[k];
    write('taslak', {
      id: r.track.id,
      day: r.day,
      mode,
      data,
      status: r.gates.map((g) => g.status),
    });
  }
  function draft() {
    const d = read('taslak');
    if (
      !d ||
      !KarAtlas.courses[d.id] ||
      !['cup', 'free', 'daily'].includes(d.mode) ||
      (d.mode === 'daily' && d.day !== KarAtlas.dayKey()) ||
      !Array.isArray(d.status) ||
      !d.data
    )
      return null;
    const v = d.data;
    if (
      !Number.isFinite(v.s) ||
      v.s < 0 ||
      v.s >= KarAtlas.courses[d.id].length ||
      !Number.isFinite(v.t) ||
      !Array.isArray(v.trace) ||
      !v.trace.length ||
      !Array.isArray(v.gateTimes)
    )
      return null;
    return d;
  }
  function restore(r, d) {
    if (!d || d.id !== r.track.id || d.day !== r.day || r.gates.length !== d.status.length)
      return false;
    for (const [k, v] of Object.entries(d.data)) {
      if (
        k in r &&
        (['trace', 'gateTimes', 'events'].includes(k) ? Array.isArray(v) : Number.isFinite(v))
      )
        r[k] = v;
    }
    r.gates.forEach((g, i) => (g.status = d.status[i]));
    r.obstacles.forEach((o) => (o.used = o.z <= r.s));
    r.surface = r.mesh.surface(r.s, r.x);
    return true;
  }
  return {
    read,
    write,
    record,
    medals,
    opened,
    finish,
    options,
    draft,
    restore,
    saveRace,
    durable: () => durable,
  };
})();
