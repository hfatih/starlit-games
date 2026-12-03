// Build a searchable archive of complete, verified shifts and their actual dispatch replays.
const fs = require('node:fs'),
  path = require('node:path'),
  vm = require('node:vm');
const root = path.join(__dirname, '..'),
  dir = path.join(root, 'arsiv'),
  ctx = vm.createContext({});
for (const name of ['sahalar.js', 'kule.js'])
  vm.runInContext(fs.readFileSync(path.join(root, name), 'utf8'), ctx);
const K = vm.runInContext('MakasKule', ctx),
  perFile = 80;
const files = fs
  .readdirSync(root)
  .filter((n) => /\.(js|css|html)$/.test(n) && n !== 'dizin.js')
  .map((n) => path.join(root, n));
for (const group of ['test', 'atolye'])
  for (const n of fs.readdirSync(path.join(root, group)))
    if (/\.(cjs|py)$/.test(n)) files.push(path.join(root, group, n));
const lines = (f) => fs.readFileSync(f, 'utf8').trimEnd().split('\n').length;
const authored = files.reduce((s, f) => s + lines(f), 0),
  budget = 250000 - authored - 1;
function mix(a) {
  a = Math.imul(a ^ (a >>> 16), 0x85ebca6b);
  a = Math.imul(a ^ (a >>> 13), 0xc2b2ae35);
  return (a ^ (a >>> 16)) >>> 0;
}
function candidate(id, variant = 0) {
  const j = K.archiveCandidate(id, mix(id + variant * 65537)),
    rows = ['  MakasArsiv.ekle(' + [id, j.yard, j.start, j.phase].join(', ') + ', ['];
  for (const t of j.trains)
    rows.push('    [' + [t.entry, t.target, t.type, t.ready, t.depart, t.due].join(', ') + '],');
  rows.push('  ], [');
  for (const c of j.path) rows.push('    [' + c.join(', ') + '],');
  rows.push('  ]);');
  return {
    rows,
    count: j.trains.length,
    turns: j.path.length,
    cost: rows.length + ((id - 1) % perFile === 0 ? 2 : 0),
  };
}
let left = budget;
const records = [];
function append(r) {
  records.push(r);
  left -= r.cost;
}
while (left > 190) append(candidate(records.length + 1));
// Fit the last volume using whole timetables of different natural lengths.
const pool = new Map(),
  failed = new Set();
function finish(id, remaining, depth) {
  if (!remaining) return [];
  if (depth === 0 || remaining < 16) return null;
  const key = [id, remaining, depth].join('/');
  if (failed.has(key)) return null;
  if (!pool.has(id)) {
    const options = new Map();
    for (let i = 0; i < 100; i++) {
      const r = candidate(id, i);
      if (!options.has(r.cost)) options.set(r.cost, r);
    }
    pool.set(
      id,
      [...options.values()].sort((a, b) => b.cost - a.cost),
    );
  }
  for (const r of pool.get(id)) {
    if (r.cost > remaining) continue;
    const rest = finish(id + 1, remaining - r.cost, depth - 1);
    if (rest) return [r, ...rest];
  }
  failed.add(key);
  return null;
}
const last = finish(records.length + 1, left, 8);
if (!last) throw Error('Tam tarifeler için bir son cilt bulunamadı');
last.forEach(append);
fs.mkdirSync(dir, { recursive: true });
const current = new Set();
for (let i = 0; i < records.length; i += perFile) {
  const group = Math.floor(i / perFile),
    name = 'defter-' + String(group + 1).padStart(3, '0') + '.js';
  const out = ['MakasArsiv.kume(' + group + ', () => {'];
  for (const r of records.slice(i, i + perFile)) out.push(...r.rows);
  out.push('});');
  fs.writeFileSync(path.join(dir, name), out.join('\n') + '\n');
  current.add(name);
}
for (const n of fs.readdirSync(dir))
  if (/^defter-\d+\.js$/.test(n) && !current.has(n)) fs.unlinkSync(path.join(dir, n));
fs.writeFileSync(
  path.join(root, 'dizin.js'),
  'const MakasDizin = Object.freeze({ total: ' + records.length + ', size: ' + perFile + ' });\n',
);
console.log(
  JSON.stringify({
    authored,
    index: 1,
    archive: budget,
    shifts: records.length,
    trains: records.reduce((s, r) => s + r.count, 0),
    minutes: records.reduce((s, r) => s + r.turns, 0),
    parts: current.size,
    total: authored + 1 + budget,
  }),
);
