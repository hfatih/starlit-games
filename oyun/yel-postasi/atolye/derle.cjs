// Compile bathymetry and all-phase navigation tables for the postal archipelago.
const fs = require('node:fs'),
  path = require('node:path'),
  vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const D = vm.runInNewContext(fs.readFileSync(path.join(root, 'deniz.js'), 'utf8') + ';YelDeniz');
const sin = Math.sin,
  cos = Math.cos,
  clamp = D.clamp;
const archipelagos = [
  [
    [0.18, 0.33],
    [0.47, 0.72],
    [0.69, 0.27],
    [0.92, 0.69],
  ],
  [
    [0.24, 0.18],
    [0.18, 0.77],
    [0.58, 0.42],
    [0.83, 0.77],
  ],
  [
    [0.14, 0.43],
    [0.4, 0.16],
    [0.5, 0.7],
    [0.83, 0.42],
  ],
  [
    [0.19, 0.2],
    [0.35, 0.68],
    [0.71, 0.29],
    [0.91, 0.85],
  ],
  [
    [0.13, 0.73],
    [0.31, 0.28],
    [0.64, 0.63],
    [0.89, 0.19],
  ],
  [
    [0.12, 0.28],
    [0.35, 0.77],
    [0.59, 0.33],
    [0.89, 0.59],
  ],
];
function survey(id, attempt = 0) {
  const reg = Math.floor(id / 4),
    job = id % 4,
    w = id === 0 ? 7 : id < 8 ? 8 : id < 16 ? 9 : 10,
    h = id < 4 ? 5 : id < 12 ? 6 : 7;
  const seed = 14953 + id * 2003 + attempt * 6679,
    rand = D.rng(seed),
    phase = rand() * 6;
  const peaks = archipelagos[reg].map(([nx, ny], i) => {
    let x = job % 2 ? 1 - nx : nx,
      y = job >= 2 ? 1 - ny : ny;
    return {
      x: (w - 1) * (x + (rand() - 0.5) * 0.09),
      y: (h - 1) * 0.866 * (y + (rand() - 0.5) * 0.11),
      rx: 0.98 + rand() * 0.6,
      ry: 0.83 + rand() * 0.57,
      tilt: rand() * 3,
      strength: 192 + rand() * 60,
    };
  });
  const shoals = Array.from({ length: 2 + (reg % 2) }, () => ({
    x: rand() * (w - 1),
    y: rand() * (h - 1) * 0.866,
    rx: 0.8 + rand() * 0.85,
    ry: 0.65 + rand() * 0.65,
  }));
  function seabed(x, y) {
    const u = x + 0.094 * sin(3.15 * y + phase) + 0.056 * cos(5.3 * x + 2.2 * y),
      v = y + 0.085 * cos(x * 3.4 + phase) + 0.045 * sin(y * 4.5 - x);
    let pressure = 0;
    for (const p of peaks) {
      const dx = u - p.x,
        dy = v - p.y,
        a = dx * cos(p.tilt) + dy * sin(p.tilt),
        b = -dx * sin(p.tilt) + dy * cos(p.tilt);
      const k = (a / p.rx) ** 2 + (b / p.ry) ** 2;
      pressure += p.strength * Math.exp(-k * 0.93);
    }
    for (const s of shoals)
      pressure += 56 * Math.exp(-(((u - s.x) / s.rx) ** 2 + ((v - s.y) / s.ry) ** 2));
    const depth = Math.round(
      129 + 9 * sin(u * 0.96 + v * 0.62 + phase) + 7 * cos(v * 1.81 - phase) - pressure,
    );
    const tone = Math.round(
      clamp(
        124 +
          39 * sin(u * 4 + v * 2) +
          22 * cos(6 * v - u) +
          17 * sin(12 * u - 4 * v) +
          8 * sin(27 * v + 3 * u),
        0,
        255,
      ),
    );
    return [depth, tone];
  }
  const n = w * h,
    depth = Array.from({ length: n }, (_, i) => {
      const p = D.point(w, i);
      return seabed(p.x, p.y)[0];
    });
  const land = depth.filter((v) => v <= 0).length;
  if (land < 4 || land > n * 0.48) return survey(id, attempt + 1);
  const start = depth.findIndex((v) => v >= 76),
    sea = new Set([start]),
    q = [start];
  for (let j = 0; j < q.length; j++)
    for (let d = 0; d < 6; d++) {
      const to = D.neighbor(w, h, q[j], d);
      if (to >= 0 && !sea.has(to) && depth[to] > 0) {
        q.push(to);
        sea.add(to);
      }
    }
  if (sea.size < n * 0.53) return survey(id, attempt + 1);
  const coast = (i) =>
    Array.from({ length: 6 }, (_, d) => D.neighbor(w, h, i, d)).some(
      (t) => t >= 0 && depth[t] <= 0,
    );
  const distance = (a, b) => {
    const u = D.point(w, a),
      v = D.point(w, b);
    return Math.hypot(u.x - v.x, u.y - v.y);
  };
  const candidates = [...sea].filter((i) => coast(i) && depth[i] >= 13);
  if (candidates.length < 4) return survey(id, attempt + 1);
  const ports = [candidates[Math.floor(rand() * candidates.length)]];
  while (ports.length < 4) {
    const scored = candidates
      .filter((i) => !ports.includes(i))
      .map((i) => ({ i, score: Math.min(...ports.map((p) => distance(p, i))) + rand() * 0.35 }));
    scored.sort((a, b) => b.score - a.score);
    ports.push(scored[0].i);
  }
  // The approach channel of a working pier is dredged and safe in all tides.
  ports.forEach((i) => (depth[i] = Math.max(91, depth[i])));
  const bottles = [...sea]
    .filter((i) => !ports.includes(i) && depth[i] >= 25)
    .map((i) => ({ i, score: Math.min(...ports.map((p) => distance(p, i))) + rand() * 0.7 }));
  bottles.sort((a, b) => b.score - a.score);
  const bottle = bottles[0].i;
  const current = depth.map((v, i) =>
    reg >= 2 && v > 0 && v < 115 && !ports.includes(i) && i !== bottle && rand() < 0.17
      ? Math.floor(rand() * 6)
      : -1,
  );
  const base = Math.floor(rand() * 6),
    wind = [0, 0, 1, 2, 1, 0].map(
      (v, i) => (base + v + (reg >= 3 && i === 4 ? 1 : 0) + (job % 2 && i === 5 ? 5 : 0)) % 6,
    );
  const meta = { w, h, ports, bottle, wind, seed };
  return { ...meta, meta, depth, current, seabed };
}
function navigation(chart) {
  const { w, h, depth, ports, bottle } = chart,
    n = w * h * 6,
    reverse = Array.from({ length: n }, () => []);
  for (let pos = 0; pos < w * h; pos++)
    if (depth[pos] > 0) {
      for (let phase = 0; phase < 6; phase++)
        for (let d = 0; d <= 6; d++) {
          const m = D.transition(chart, pos, phase, d);
          if (m) reverse[m.pos * 6 + m.phase].push([pos * 6 + phase, m.cost, d]);
        }
    }
  return [...ports, bottle].flatMap((target, goal) => {
    const dist = new Uint16Array(n).fill(65535),
      dir = new Int8Array(n).fill(-1);
    const buckets = [[]];
    for (let p = 0; p < 6; p++) {
      const k = target * 6 + p;
      dist[k] = 0;
      buckets[0].push(k);
    }
    for (let t = 0; t < buckets.length; t++)
      for (const k of buckets[t] || []) {
        if (dist[k] !== t) continue;
        for (const [from, cost, d] of reverse[k]) {
          const alt = t + cost;
          if (alt < dist[from]) {
            dist[from] = alt;
            dir[from] = d;
            (buckets[alt] ||= []).push(from);
          } else if (alt === dist[from] && d < dir[from]) dir[from] = d;
        }
      }
    if (ports.some((p) => dist[p * 6] === 65535)) throw Error('Bağlantısız iskele');
    return [...dir].flatMap((d, k) =>
      d < 0 ? [] : [[goal, Math.floor(k / 6), k % 6, d, dist[k]]],
    );
  });
}
const authored = [
  ...fs
    .readdirSync(root)
    .filter((f) => /\.(js|html|css)$/.test(f))
    .map((f) => path.join(root, f)),
  ...fs
    .readdirSync(__dirname)
    .filter((f) => /\.(cjs|py)$/.test(f))
    .map((f) => path.join(__dirname, f)),
];
const count = (f) => fs.readFileSync(f, 'utf8').trimEnd().split('\n').length;
const own = authored.reduce((n, f) => n + count(f), 0);
const all = Array.from({ length: 24 }, (_, id) => survey(id));
let overhead = own,
  routeCount = 0;
const rows = [];
for (const [id, c] of all.entries()) {
  c.paths = navigation(c);
  routeCount += c.paths.length;
  const height = 44 + c.h * 2;
  c.scan = [];
  for (let y = 0; y < height; y++) {
    const v = -1 + ((c.h * 0.8660254 + 1.28) * y) / (height - 1);
    let metric = 0;
    for (let x = -0.5; x < c.w; x += 0.5) {
      const a = c.seabed(x - 0.18, v)[0],
        b = c.seabed(x, v)[0],
        d = c.seabed(x + 0.18, v)[0];
      metric += Math.abs(a + d - 2 * b) + (Math.abs(b) < 24 ? 2 : 0);
    }
    const rec = { y: v, metric, n: 0 };
    rows.push(rec);
    c.scan.push(rec);
  }
  overhead += 2 + c.depth.length + c.paths.length + height;
}
// The sounding budget is spent first on rows with sharply changing coastal relief.
const budget = 150000 - overhead,
  base = Math.floor(budget / rows.length),
  extra = budget - base * rows.length;
if (base < 32) throw Error('Yetersiz iskandil çözünürlüğü.');
rows.sort((a, b) => b.metric - a.metric).forEach((r, i) => (r.n = base + Number(i < extra)));
const out = path.join(root, 'atlas');
fs.mkdirSync(out, { recursive: true });
for (const [id, c] of all.entries()) {
  const lines = [
    'YelAtlas.register(' +
      id +
      ', ' +
      JSON.stringify(c.meta) +
      ', (cell, route, scan, sounding) => {',
  ];
  c.depth.forEach((v, i) => lines.push('  cell(' + v + ', ' + c.current[i] + ');'));
  for (const a of c.paths) lines.push('  route(' + a.join(', ') + ');');
  for (const r of c.scan) {
    lines.push('  scan(' + r.n + ');');
    for (let k = 0; k < r.n; k++) {
      const a = c.seabed(-1 + ((c.w + 1.7) * k) / (r.n - 1), r.y);
      lines.push('  sounding(' + a.join(', ') + ');');
    }
  }
  lines.push('});');
  fs.writeFileSync(
    path.join(out, 'harita-' + String(id + 1).padStart(2, '0') + '.js'),
    lines.join('\n') + '\n',
  );
}
console.log(
  JSON.stringify({ authored: own, routes: routeCount, soundings: budget, total: 150000 }),
);
