'use strict';
const MakasIstasyon = (() => {
  const prefix = 'starlit.gece-makasi.v1.';
  const temp = new Map();
  function get(k, d) {
    try {
      const raw = localStorage.getItem(prefix + k);
      return raw === null ? (temp.get(k) ?? d) : JSON.parse(raw);
    } catch {
      return temp.get(k) ?? d;
    }
  }
  function set(k, v) {
    temp.set(k, v);
    try {
      localStorage.setItem(prefix + k, JSON.stringify(v));
    } catch {}
  }
  function validate(job, v) {
    const y = MakasSahalar.yards[job.yard],
      valid = (n, max) => Number.isInteger(n) && n >= 0 && n < max,
      pair = (p) =>
        Array.isArray(p) &&
        p.length === 2 &&
        valid(p[0], 1 << y.points.length) &&
        valid(p[1], 1 << y.entry.length);
    if (
      !v ||
      !Array.isArray(v.path) ||
      v.path.length > job.limit ||
      !v.path.every(pair) ||
      !pair([v.bits, v.gates])
    )
      return null;
    return {
      path: v.path.map((p) => [...p]),
      bits: v.bits,
      gates: v.gates,
      selected: valid(v.selected, job.trains.length) ? v.selected : 0,
    };
  }
  const records = (k) => get('medal.' + k, null);
  function record(k, result) {
    const old = records(k);
    if (
      old &&
      (old.stars > result.stars || (old.stars === result.stars && old.score >= result.score))
    )
      return;
    set('medal.' + k, { stars: result.stars, score: result.score });
  }
  let sound = get('sound', false) === true,
    ambience = null,
    gesture = false;
  const samples = new Map();
  function url(k) {
    return typeof MakasGomulu === 'object' && MakasGomulu[k]
      ? MakasGomulu[k]
      : 'varlik/ses/' + k + '.ogg';
  }
  function soundOn(v) {
    sound = v;
    set('sound', v);
    ambient();
  }
  function ambient() {
    if (!sound || !gesture || document.hidden) {
      ambience?.pause();
      return;
    }
    if (!ambience) {
      ambience = new Audio(url('istasyon'));
      ambience.loop = true;
      ambience.volume = 0.28;
    }
    ambience.play().catch(() => {});
  }
  function play(k, volume = 0.7) {
    if (!sound || !gesture || document.hidden) return;
    let a = samples.get(k);
    if (!a) {
      a = new Audio(url(k));
      samples.set(k, a);
    }
    a.currentTime = 0;
    a.volume = volume;
    a.play().catch(() => {});
  }
  const unlock = () => {
    gesture = true;
    ambient();
  };
  document.addEventListener('pointerdown', unlock, { once: true });
  document.addEventListener('keydown', unlock, { once: true });
  document.addEventListener('visibilitychange', ambient);
  return { get, set, validate, record, records, sound: () => sound, soundOn, play };
})();
