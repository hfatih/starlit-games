'use strict';
const BaskiKaydi = (() => {
  const prefix = 'starlit.son-baski.v1.',
    cache = new Map(),
    unsaved = new Set();
  let persistent = true;
  function get(k, fallback = null) {
    try {
      const raw = unsaved.has(k) ? cache.get(k) : localStorage.getItem(prefix + k);
      if (raw === null) {
        if (persistent) cache.delete(k);
      } else cache.set(k, raw);
    } catch {
      persistent = false;
    }
    try {
      return cache.has(k) ? JSON.parse(cache.get(k)) : fallback;
    } catch {
      return fallback;
    }
  }
  function set(k, v) {
    const raw = JSON.stringify(v);
    cache.set(k, raw);
    try {
      localStorage.setItem(prefix + k, raw);
      unsaved.delete(k);
    } catch {
      unsaved.add(k);
      persistent = false;
    }
  }
  function list(starts) {
    const out = new Set([...cache.keys()].filter((k) => k.startsWith(starts)));
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k?.startsWith(prefix + starts)) out.add(k.slice(prefix.length));
      }
    } catch {
      persistent = false;
    }
    return [...out];
  }
  const validId = (n) => Number.isInteger(n) && n >= 0 && n < 24;
  function validEdition(e) {
    return (
      e &&
      validId(e.id) &&
      ['story', 'daily', 'free'].includes(e.mode) &&
      Number.isInteger(e.pal) &&
      !!MatbaaKatalog.palettes[e.pal] &&
      Tezgah.validateState(e.state) &&
      Array.isArray(e.pressure) &&
      e.pressure.length === 3 &&
      e.pressure.every((v) => Number.isFinite(v) && v >= 0 && v <= 1)
    );
  }
  function edition(k) {
    const e = get(k);
    if (!validEdition(e)) return null;
    const j = Tezgah.ticket(e.id, e.mode, e.day || '');
    const grade = Tezgah.grade(j, e.state, e.pressure);
    return grade.pass ? { ...e, ...grade, storageKey: k } : null;
  }
  const story = (id) => edition('story.' + id);
  function next() {
    let i = 0;
    while (i < 24 && story(i)) i++;
    return i;
  }
  function record(job, state, pressure, pal) {
    let key =
      job.mode === 'daily'
        ? 'daily.' + job.key
        : job.mode === 'story'
          ? 'story.' + job.id
          : 'free.' +
            (globalThis.crypto?.randomUUID?.() ||
              Date.now().toString(36) + Math.random().toString(36).slice(2));
    const v = {
      id: job.id,
      mode: job.mode,
      day: job.key,
      state: Tezgah.clone(state),
      pressure: [...pressure],
      pal,
      time: Date.now(),
    };
    const old = edition(key),
      grade = Tezgah.grade(job, state, pressure);
    if (grade.pass && (!old || grade.score >= old.score)) set(key, v);
    return { ...v, ...grade, storageKey: key };
  }
  return { get, set, list, validId, edition, story, next, record, persistent: () => persistent };
})();
