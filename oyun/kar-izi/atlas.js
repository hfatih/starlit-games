'use strict';
const KarAtlas = (() => {
  const builders = new Map(),
    cache = new Map(),
    loading = new Map();
  const side = 64;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  function rand(seed) {
    let k = seed >>> 0;
    return () => {
      k = (Math.imul(k, 1664525) + 1013904223) >>> 0;
      return k / 4294967296;
    };
  }
  const courses = KarDaglari.flatMap((region, r) =>
    region.courses.map((course, i) => {
      const id = r * 5 + i;
      return {
        ...course,
        id,
        region: r,
        number: i + 1,
        seed: 7319 + id * 1871,
        length: 780 + r * 135 + i * 108,
        grade: 0.126 + r * 0.022 + i * 0.007,
        altitude: [2120, 3190, 2840, 2710][r] + i * 61,
        gates: 8 + i + r * 2,
        difficulty: ['Başlangıç', 'Orta', 'İleri', 'Uzman'][Math.min(3, Math.floor((id + 2) / 6))],
      };
    }),
  );
  function add(id, builder) {
    builders.set(id, builder);
  }
  function load(id) {
    if (!courses[id]) return Promise.reject(new Error('Pist bulunamadı.'));
    if (builders.has(id)) return Promise.resolve();
    if (loading.has(id)) return loading.get(id);
    const promise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'pistler/pist-' + String(id + 1).padStart(2, '0') + '.js';
      const fail = () => {
        loading.delete(id);
        script.remove();
        reject(new Error('Pist yüklenemedi.'));
      };
      script.onload = () => (builders.has(id) ? resolve() : fail());
      script.onerror = fail;
      document.head.append(script);
    });
    loading.set(id, promise);
    return promise;
  }
  function compile(id) {
    if (cache.has(id)) return cache.get(id);
    const track = courses[id],
      rows = [];
    let row, cursor;
    builders.get(id)(
      (center, drop, width, n) => {
        row = {
          center: center / 100,
          drop: drop / 100,
          width: width / 100,
          height: new Int16Array(n),
          material: new Uint32Array(n),
          n,
        };
        rows.push(row);
        cursor = 0;
      },
      (height, material) => {
        row.height[cursor] = height;
        row.material[cursor++] = material;
      },
    );
    const spacing = track.length / (rows.length - 1);
    function position(s) {
      const u = clamp(s / spacing, 0, rows.length - 1.000001);
      const idx = Math.floor(u);
      return [rows[idx], rows[idx + 1], u - idx];
    }
    function line(s) {
      const [a, b, t] = position(s);
      return {
        center: lerp(a.center, b.center, t),
        drop: lerp(a.drop, b.drop, t) + (s - clamp(s, 0, track.length)) * track.grade,
        width: lerp(a.width, b.width, t),
      };
    }
    function vertex(row, x) {
      const u = clamp(((x + side) / (2 * side)) * (row.n - 1), 0, row.n - 1.000001),
        i = Math.floor(u),
        f = u - i;
      const m = row.material[i],
        n = row.material[i + 1];
      return [
        lerp(row.height[i], row.height[i + 1], f) / 100,
        lerp(m & 255, n & 255, f) / 255,
        lerp((m >>> 8) & 255, (n >>> 8) & 255, f) / 255,
        lerp(m >>> 16, n >>> 16, f) / 255,
      ];
    }
    function surface(s, x) {
      const [a, b, t] = position(s);
      const v = vertex(a, x),
        w = vertex(b, x);
      return {
        height: lerp(v[0], w[0], t),
        light: lerp(v[1], w[1], t),
        ice: lerp(v[2], w[2], t),
        powder: lerp(v[3], w[3], t),
      };
    }
    const mesh = { track, spacing, rows, line, surface };
    if (cache.size >= 3) cache.delete(cache.keys().next().value);
    cache.set(id, mesh);
    return mesh;
  }
  function hash(s) {
    let h = 2166136261;
    for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return h >>> 0;
  }
  function dayKey(date = new Date()) {
    return new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'Europe/Istanbul',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date);
  }
  return { add, load, compile, courses, side, clamp, lerp, rand, hash, dayKey };
})();
