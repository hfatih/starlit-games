'use strict';
const YelDefter = (() => {
  const base = 'starlit.yel-postasi.1.',
    memory = new Map(),
    dirty = new Set();
  let persistent = true;
  function get(key, fallback = null) {
    if (!dirty.has(key))
      try {
        const s = localStorage.getItem(base + key);
        if (s === null) memory.delete(key);
        else memory.set(key, s);
      } catch {
        persistent = false;
      }
    try {
      return memory.has(key) ? JSON.parse(memory.get(key)) : fallback;
    } catch {
      return fallback;
    }
  }
  function set(key, value) {
    const s = JSON.stringify(value);
    memory.set(key, s);
    try {
      localStorage.setItem(base + key, s);
      dirty.delete(key);
    } catch {
      dirty.add(key);
      persistent = false;
    }
  }
  function keys(prefix) {
    const k = new Set([...memory.keys()].filter((s) => s.startsWith(prefix)));
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const s = localStorage.key(i);
        if (s?.startsWith(base + prefix)) k.add(s.slice(base.length));
      }
    } catch {
      persistent = false;
    }
    return [...k];
  }
  const validId = (id) => Number.isInteger(id) && id >= 0 && id < 24;
  function valid(e) {
    return (
      e &&
      validId(e.id) &&
      ['story', 'daily', 'open'].includes(e.mode) &&
      typeof e.day === 'string' &&
      Array.isArray(e.steps) &&
      e.steps.every((v) => Number.isInteger(v) && v >= 0 && v <= 6)
    );
  }
  function entry(key) {
    const e = get(key);
    return valid(e) && Number.isInteger(e.time) && e.time > 0 && [1, 2, 3].includes(e.grade)
      ? e
      : null;
  }
  const recordKey = (id, mode, day = '') => (mode === 'daily' ? 'day.' + day : mode + '.' + id);
  function best(id, mode, day = '') {
    return entry(recordKey(id, mode, day));
  }
  function next() {
    for (let i = 0; i < 24; i++) if (!best(i, 'story')) return i;
    return 24;
  }
  function saveDraft(run) {
    if (!run.steps.length || YelSefer.done(run.chart, run.job, run.state)) return;
    const { id, mode, day } = run.job;
    set('draft', { id, mode, day, steps: run.steps.slice() });
  }
  function draft() {
    const d = get('draft');
    return valid(d) && (d.mode !== 'daily' || d.day === YelDeniz.dayKey()) ? d : null;
  }
  function finish(run, par) {
    const { id, mode, day } = run.job,
      key = recordKey(id, mode, day),
      old = entry(key);
    const e = {
      id,
      mode,
      day,
      steps: run.steps.slice(),
      par,
      time: run.state.elapsed,
      grade: YelSefer.grade(par, run.state.elapsed),
      bottle: run.state.bottle,
    };
    const pb = !old || e.time < old.time || (e.time === old.time && e.bottle && !old.bottle);
    if (pb) set(key, e);
    if (e.bottle) set('bottle.' + key, true);
    set('draft', null);
    return { e, pb };
  }
  function specimens() {
    return keys('bottle.').filter((k) => get(k) === true);
  }
  return {
    get,
    set,
    keys,
    entry,
    best,
    next,
    validId,
    draft,
    saveDraft,
    finish,
    recordKey,
    specimens,
    persistent: () => persistent,
  };
})();
