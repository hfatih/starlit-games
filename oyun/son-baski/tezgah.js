'use strict';
const Tezgah = (() => {
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
  const freshPlate = () => ({ x: 0, y: 0, r: 0, flip: false });
  const fresh = () => ({ plates: Array.from({ length: 3 }, freshPlate), order: [0, 1, 2] });
  const clone = (v) => JSON.parse(JSON.stringify(v));
  const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
  function hash(s) {
    let n = 2166136261;
    for (const c of String(s)) n = Math.imul(n ^ c.charCodeAt(0), 16777619);
    return n >>> 0;
  }
  function rng(seed) {
    let v = seed >>> 0;
    return () => {
      v = (Math.imul(v, 1664525) + 1013904223) >>> 0;
      return v / 4294967296;
    };
  }
  function dateKey(date = new Date()) {
    return new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'Europe/Istanbul',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date);
  }
  function perm(n) {
    return [
      [0, 1, 2],
      [2, 0, 1],
      [1, 2, 0],
      [2, 1, 0],
      [1, 0, 2],
      [0, 2, 1],
    ][n % 6].slice();
  }
  function ticket(id, mode = 'story', key = '') {
    const info = MatbaaKatalog.jobs[id],
      day = mode === 'daily',
      free = mode === 'free';
    const seed = hash(day ? key + '-gazete' : 'siparis-' + id),
      hard = free ? 23 : day ? Math.max(8, id) : id;
    const active = hard === 0 ? [1] : hard < 3 ? [1, 2] : [0, 1, 2];
    const order = hard < 8 ? [0, 1, 2] : perm(1 + (seed % 5));
    return {
      ...info,
      mode,
      key,
      seed,
      active,
      rotate: hard >= 4,
      stack: hard >= 8,
      mirror: hard >= 12,
      linked: !free && hard >= 16,
      order,
      pal: day ? seed % MatbaaKatalog.palettes.length : info.pal,
      band: hard < 4 ? 0.19 : hard < 12 ? 0.158 : 0.135,
      pressure: [0, 1, 2].map((_, i) => 0.33 + (hash(seed + 'p' + i) % 33) / 100),
    };
  }
  function transform(job, state, ink, op) {
    if (!job.active.includes(ink)) return false;
    const p = state.plates[ink],
      d = { left: ['x', -1], right: ['x', 1], up: ['y', -1], down: ['y', 1] }[op];
    if (d) {
      const [k, n] = d,
        other = state.plates[1],
        shift = (k === 'x' ? -1 : 1) * n;
      if (Math.abs(p[k] + n) > 6 || (job.linked && ink === 0 && Math.abs(other[k] + shift) > 6))
        return false;
      p[k] += n;
      if (job.linked && ink === 0) other[k] += shift;
      return true;
    }
    if (op === 'cw' || op === 'ccw') {
      if (!job.rotate) return false;
      const n = op === 'cw' ? 1 : -1;
      p.r = (p.r + n + 24) % 24;
      return true;
    }
    if (op === 'mirror') {
      if (!job.mirror) return false;
      p.flip = !p.flip;
      return true;
    }
    return false;
  }
  function exchange(job, state, pos) {
    if (!job.stack || pos < 0 || pos > 1) return false;
    [state.order[pos], state.order[pos + 1]] = [state.order[pos + 1], state.order[pos]];
    return true;
  }
  function setup(job) {
    const s = fresh(),
      rand = rng(job.seed);
    s.order = job.order.slice();
    if (job.mode === 'free') return s;
    for (const i of job.active) {
      const p = s.plates[i],
        sgn = () => (rand() < 0.5 ? -1 : 1);
      p.x = sgn() * (1 + Math.floor(rand() * 3));
      p.y = sgn() * (1 + Math.floor(rand() * 3));
      p.r = job.rotate ? (sgn() * (1 + Math.floor(rand() * 3)) + 24) % 24 : 0;
      p.flip = job.mirror && (rand() < 0.5 || i === job.id % 3);
    }
    if (job.stack) {
      const n = rand() < 0.5 ? 0 : 1;
      exchange(job, s, n);
      if (job.id % 3 === 0) exchange(job, s, 1 - n);
    }
    return s;
  }
  function validateState(s) {
    return (
      s &&
      (s.design == null ||
        (typeof s.design.title === 'string' &&
          s.design.title.length <= 32 &&
          Array.isArray(s.design.sources) &&
          s.design.sources.length === 3 &&
          s.design.sources.every((id) => Number.isInteger(id) && id >= 0 && id < 24))) &&
      Array.isArray(s.order) &&
      s.order.length === 3 &&
      new Set(s.order).size === 3 &&
      s.order.every((n) => Number.isInteger(n) && n >= 0 && n < 3) &&
      Array.isArray(s.plates) &&
      s.plates.length === 3 &&
      s.plates.every(
        (p) =>
          p &&
          Number.isInteger(p.x) &&
          Math.abs(p.x) <= 6 &&
          Number.isInteger(p.y) &&
          Math.abs(p.y) <= 6 &&
          Number.isInteger(p.r) &&
          p.r >= 0 &&
          p.r < 24 &&
          typeof p.flip === 'boolean',
      )
    );
  }
  function ringDiff(r) {
    return r > 12 ? r - 24 : r;
  }
  function fit(p) {
    return Math.round(
      clamp(
        100 - Math.hypot(p.x, p.y) * 6.6 - Math.abs(ringDiff(p.r)) * 10 - (p.flip ? 44 : 0),
        0,
        100,
      ),
    );
  }
  function alignment(job, s) {
    return Math.round(
      job.active.map((i) => fit(s.plates[i])).reduce((a, b) => a + b, 0) / job.active.length,
    );
  }
  function advice(job, s, i) {
    const p = s.plates[i];
    if (job.linked && i === 1 && (s.plates[0].x || s.plates[0].y))
      return 'Ortak kızak hâlâ kayık. Önce birinci kalıbı hizala.';
    if (p.flip) return 'Bu kalıbın çentiği ters tarafta. Ayna koluna bir kez bas.';
    const angle = ringDiff(p.r);
    if (angle)
      return (
        'Kalıbı ' +
        Math.abs(angle) +
        ' çentik ' +
        (angle > 0 ? 'saat yönünün tersine' : 'saat yönünde') +
        ' döndür.'
      );
    if (p.x) return 'Kalıbı ' + Math.abs(p.x) + ' diş ' + (p.x > 0 ? 'sola' : 'sağa') + ' kaydır.';
    if (p.y)
      return 'Kalıbı ' + Math.abs(p.y) + ' diş ' + (p.y > 0 ? 'yukarı' : 'aşağı') + ' kaydır.';
    if (job.active.some((n) => fit(s.plates[n]) !== 100))
      return 'Bu kalıp hizalı. Sıradaki hareketli kalıbı seç.';
    return same(s.order, job.order)
      ? 'Kalıplar ve sıra hazır. Baskıya geçebilirsin.'
      : 'Kalıplar hizalı. İş emrindeki sırayı alttan üste kur.';
  }
  function grade(job, s, pressure) {
    const fits = s.plates.map(fit),
      reg = alignment(job, s),
      orderOK = same(job.order, s.order);
    const press = pressure.map((v, i) =>
      Math.round(
        clamp(100 - Math.max(0, Math.abs(v - job.pressure[i]) - job.band / 2) * 175, 0, 100),
      ),
    );
    const mean = Math.round(press.reduce((a, b) => a + b, 0) / 3),
      score = clamp(Math.round(reg * 0.7 + mean * 0.3) - (orderOK ? 0 : 14), 0, 100);
    const pass =
      job.mode === 'free' ||
      (reg >= 85 && job.active.every((i) => fits[i] >= 77) && orderOK && mean >= 63);
    const stars = pass ? 1 + Number(score >= 92) + Number(score >= 98) : 0;
    return { fits, reg, orderOK, press, mean, score, pass, stars };
  }
  return {
    fresh,
    clone,
    clamp,
    hash,
    rng,
    ticket,
    setup,
    transform,
    exchange,
    validateState,
    fit,
    alignment,
    grade,
    advice,
    dateKey,
    same,
    ringDiff,
  };
})();
