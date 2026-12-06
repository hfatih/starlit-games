'use strict';
const EnkazKayit = (() => {
  const key = 'starlit.enkaz.v1.',
    memory = new Map(),
    V = EnkazVeri,
    U = EnkazUcus;
  function get(k, def) {
    if (memory.has(k)) return memory.get(k) ?? def;
    try {
      const v = localStorage.getItem(key + k);
      return v === null ? (memory.get(k) ?? def) : JSON.parse(v);
    } catch {
      return memory.get(k) ?? def;
    }
  }
  function put(k, v) {
    try {
      if (v === null) localStorage.removeItem(key + k);
      else localStorage.setItem(key + k, JSON.stringify(v));
      memory.delete(k);
      return true;
    } catch {
      memory.set(k, v);
      return false;
    }
  }
  const cap = (v, a, b, d = a) =>
    typeof v === 'number' && Number.isFinite(v) ? V.clamp(v, a, b) : d;
  function profile() {
    const p = get('tersane', {}) || {},
      r = p.records && typeof p.records === 'object' ? p.records : {};
    return {
      ship: Math.floor(cap(p.ship, 0, 2)),
      mods: [0, 1, 2].map((i) => Math.floor(cap(p.mods?.[i], 0, 2))),
      credit: Math.floor(cap(p.credit, 0, 500)),
      records: r,
      surveys: p.surveys && typeof p.surveys === 'object' ? p.surveys : {},
    };
  }
  function hull(i) {
    const p = profile();
    p.ship = i;
    put('tersane', p);
  }
  function cost(level) {
    return level === 0 ? 2 : 4;
  }
  function buy(i) {
    const p = profile(),
      n = p.mods[i];
    if (n >= 2 || p.credit < cost(n)) return false;
    p.credit -= cost(n);
    p.mods[i]++;
    put('tersane', p);
    return true;
  }
  function frame(s) {
    const rnd = Math.round;
    return [
      rnd(s.t * 10),
      rnd(s.x),
      rnd(s.y),
      rnd(s.angle * 100),
      rnd(s.vx),
      rnd(s.vy),
      rnd(s.hp),
      rnd(s.shield),
      rnd(s.energy),
      s.tow,
      s.target,
      rnd(s.stress * 100),
      rnd(s.throttle * 100),
      s.delivered,
      rnd(s.scan * 10),
      s.cells.reduce((m, b, i) => m + (b ? 1 << i : 0), 0) + (s.survey ? 4 : 0),
      Math.round(s.rope),
      Math.round(s.pods[s.tow]?.heat || 0),
      ...s.pods.flatMap((p) => [
        rnd(p.x),
        rnd(p.y),
        rnd(p.hp),
        (p.safe ? 2 : 0) + (p.seen ? 1 : 0),
      ]),
    ];
  }
  function capture(film, s, force = false) {
    const now = Math.round(s.t * 10),
      last = film.rows.at(-1);
    if (last?.[0] === now) {
      if (force) film.rows[film.rows.length - 1] = frame(s);
      return;
    }
    if (!force && last && now - last[0] < film.interval) return;
    film.rows.push(frame(s));
    if (film.rows.length >= 1200) {
      film.rows = film.rows.filter((_, i) => i % 2 === 0 || i === 1199);
      film.interval *= 2;
    }
  }
  function project(s, a, b, ratio) {
    const val = (k) => a[k] + (b[k] - a[k]) * ratio;
    s.t = val(0) / 10;
    s.x = val(1);
    s.y = val(2);
    s.angle =
      a[3] / 100 + Math.atan2(Math.sin((b[3] - a[3]) / 100), Math.cos((b[3] - a[3]) / 100)) * ratio;
    s.vx = val(4);
    s.vy = val(5);
    s.hp = val(6);
    s.shield = val(7);
    s.energy = val(8);
    s.tow = a[9];
    s.target = a[10];
    s.stress = val(11) / 100;
    s.throttle = val(12) / 100;
    s.delivered = a[13];
    s.scan = val(14) / 10;
    s.cells = s.cells.map((_, i) => !!(a[15] & (1 << i)));
    s.survey = !!(a[15] & 4);
    s.rope = val(16);
    for (let i = 0; i < s.pods.length; i++) {
      const j = 18 + i * 4,
        p = s.pods[i];
      p.x = val(j);
      p.y = val(j + 1);
      p.hp = val(j + 2);
      p.safe = !!(a[j + 3] & 2);
      p.seen = !!(a[j + 3] & 1);
      p.heat = i === s.tow ? val(17) : 0;
    }
  }
  function save(s, film) {
    if (s.status !== 'flight') return;
    const { m, events, ...state } = s;
    put('aktif', { id: m.id, state, film });
  }
  function validFilm(f, m) {
    return (
      f &&
      Number.isFinite(f.interval) &&
      Array.isArray(f.rows) &&
      f.rows.length > 0 &&
      f.rows.length <= 1200 &&
      f.rows.every(
        (a, i) =>
          Array.isArray(a) &&
          a.length === 18 + m.pods.length * 4 &&
          a.every(Number.isFinite) &&
          (!i || a[0] >= f.rows[i - 1][0]),
      )
    );
  }
  function resume() {
    const v = get('aktif', null);
    if (!v || !Number.isInteger(v.id) || v.id < 0 || v.id > 15) return null;
    const m = V.mission(v.id),
      a = v.state;
    if (
      !a ||
      !Array.isArray(a.pods) ||
      a.pods.length !== m.pods.length ||
      !a.pods.every((p) => p && [p.x, p.y, p.hp, p.vx, p.vy].every(Number.isFinite)) ||
      ![a.x, a.y, a.t, a.hp, a.energy, a.vx, a.vy, a.ship].every(Number.isFinite) ||
      a.ship % 1 ||
      a.ship < 0 ||
      a.ship > 2 ||
      a.status !== 'flight' ||
      !validFilm(v.film, m) ||
      !Number.isInteger(a.tow) ||
      a.tow < -1 ||
      a.tow >= m.pods.length ||
      !Number.isInteger(a.target) ||
      a.target < 0 ||
      a.target >= m.pods.length ||
      !Array.isArray(a.mods) ||
      a.mods.length !== 3 ||
      !a.mods.every((v) => Number.isInteger(v) && v >= 0 && v <= 2) ||
      !Array.isArray(a.cells) ||
      a.cells.length !== m.cells.length
    )
      return null;
    const s = Object.assign(U.fresh(m, a.ship, a.mods), a, {
      m,
      events: [],
      guideTick: 0,
      auto: false,
      waypoint: null,
    });
    return { s, film: v.film };
  }
  function finish(s, film) {
    put('aktif', null);
    const result = U.result(s),
      p = profile(),
      old = p.records[s.m.id];
    if (s.status !== 'success') return 0;
    const bonus = s.survey && !p.surveys[s.m.id] ? 1 : 0,
      earned = Math.max(0, result.stars - (old?.stars || 0)) + bonus;
    if (
      !old ||
      result.stars > old.stars ||
      (result.stars === old.stars && result.score > old.score)
    ) {
      p.records[s.m.id] = result;
      put('film.' + s.m.id, { ship: s.ship, mods: s.mods, film });
    }
    if (s.survey) p.surveys[s.m.id] = true;
    p.credit += earned;
    put('tersane', p);
    return earned;
  }
  function recording(id) {
    const m = V.mission(id),
      r = get('film.' + id, null);
    return r && Number.isInteger(r.ship) && r.ship >= 0 && r.ship < 3 && validFilm(r.film, m)
      ? r
      : null;
  }
  return {
    get,
    put,
    profile,
    hull,
    cost,
    buy,
    frame,
    capture,
    project,
    save,
    resume,
    finish,
    recording,
  };
})();
