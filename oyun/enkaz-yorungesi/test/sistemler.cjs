const fs = require('node:fs'),
  vm = require('node:vm'),
  path = require('node:path'),
  assert = require('node:assert/strict'),
  os = require('node:os'),
  cp = require('node:child_process');
const root = path.join(__dirname, '..'),
  context = vm.createContext({}),
  load = (f) =>
    vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), context, { filename: f });
for (const f of [
  'seferler.js',
  'kilavuz.js',
  ...fs
    .readdirSync(path.join(root, 'kontrol'))
    .sort()
    .map((f) => 'kontrol/' + f),
  'ucus.js',
  'kara-kutu.js',
])
  load(f);
const [V, U, G, B] = vm.runInContext('[EnkazVeri,EnkazUcus,EnkazKilavuz,EnkazKayit]', context);
function accuracy() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'enkaz-test-')),
    exe = path.join(dir, 'pilot'),
    rnd = V.rng(443019);
  const cuts = [0, 18, 40, 78, 138, 230, 385, 650, 1600],
    samples = [];
  for (let p = 0; p < 9; p++)
    for (let slab = 0; slab < 8; slab++)
      for (let i = 0; i < 40; i++) {
        const d = (cuts[slab] + rnd() * (cuts[slab + 1] - cuts[slab])) / 1600;
        samples.push([p, d, rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1]);
      }
  let ref;
  try {
    cp.execFileSync('c++', [
      '-std=c++17',
      '-O3',
      path.join(root, 'atolye/ucus_derleyici.cpp'),
      '-o',
      exe,
    ]);
    ref = cp
      .execFileSync(exe, ['--probe'], {
        input: samples.map((s) => s.join(' ')).join('\n') + '\n',
        encoding: 'utf8',
      })
      .trim()
      .split('\n');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
  const errors = [[], [], []];
  samples.forEach(([p, d, v, r, w, f], i) => {
    const truth = ref[i].split(' ').map(Number),
      o = G.axis(p, d * 1600, v * 265, r * 132, w * 160, f * 32);
    [o.thrust, o.speed / 265, o.risk].forEach((val, j) => {
      assert(Number.isFinite(val));
      const target = V.clamp(truth[j], j === 2 ? 0 : j === 1 ? -1.2 : -1, j === 1 ? 1.2 : 1);
      errors[j].push(Math.abs(val - target));
    });
    const opposite = G.axis(p, -d * 1600, -v * 265, -r * 132, -w * 160, -f * 32);
    assert(Math.abs(o.thrust + opposite.thrust) < 1e-9);
  });
  const stats = errors.map((a) => {
    a.sort((x, y) => x - y);
    return { mean: a.reduce((s, v) => s + v, 0) / a.length, p95: a[Math.floor(a.length * 0.95)] };
  });
  console.log('Independent guidance samples', samples.length, stats);
  assert(stats[0].mean < 0.13 && stats[1].mean < 0.065 && stats[2].mean < 0.085);
  return stats;
}
accuracy();
let flights = 0;
for (let id = 0; id < 16; id++)
  for (let ship = 0; ship < 3; ship++) {
    const m = V.mission(id),
      s = U.fresh(m, ship);
    for (let k = 0; k < 60 * 220 && s.status === 'flight'; k++) {
      s.auto = true;
      if (k % 10 === 0 && s.tow === -1) {
        const q = s.pods[s.target];
        if (!q.seen && V.distance(q, s) < 220) U.scan(s);
        if (q.seen && V.distance(q, s) < 55 && Math.hypot(s.vx, s.vy) < 75) U.hook(s);
      }
      U.step(s);
      s.events = [];
      assert(s.x >= 0 && s.x <= m.w && s.y >= 0 && s.y <= m.h);
      assert(s.energy >= 0 && s.energy <= 100);
    }
    assert.equal(s.status, 'success', 'mission ' + id + ' hull ' + ship + ' at ' + s.x + ',' + s.y);
    assert(s.delivered === m.pods.length);
    assert(U.result(s).stars > 0);
    flights++;
  }
const m = V.mission(0),
  s = U.fresh(m, 0);
assert(!U.hook(s));
s.x = s.pods[0].x - 44;
s.y = s.pods[0].y;
s.vx = 150;
assert(!U.hook(s));
s.vx = 0;
assert(U.hook(s));
s.pods[0].x += 210;
U.step(s);
assert.equal(s.breaks, 1);
assert.equal(s.tow, -1);
const h = U.fresh(V.mission(5), 1),
  q = h.pods.find((o) => !o.seen);
h.x = q.x;
h.y = q.y;
assert(U.scan(h));
assert(q.seen);
assert(!U.scan(h));
assert.equal(h.energy, 88);
const rock = U.rocksAt(m, s.t)[0];
s.x = rock.x - rock.r - 13;
s.y = rock.y;
s.vx = 170;
s.vy = 0;
s.grace = 0;
U.step(s);
assert(s.shield < 35);
s.hp = 0;
U.step(s);
assert.equal(s.status, 'lost');
const p = U.fresh(m, 2),
  film = { interval: 2, rows: [] };
B.capture(film, p, true);
for (let k = 0; k < 720; k++) {
  U.step(p, { x: k < 130 ? 1 : 0, brake: k > 130 });
  B.capture(film, p);
}
B.save(p, film);
const saved = B.resume();
assert(saved);
assert.equal(saved.s.ship, 2);
assert.equal(saved.s.x, p.x);
assert.equal(saved.film.rows.length, film.rows.length);
const replay = U.fresh(m, 2),
  first = film.rows[0],
  last = film.rows.at(-1);
B.project(replay, first, last, 1);
assert.equal(replay.x, last[1]);
p.status = 'success';
p.delivered = 1;
p.quality = 100;
p.t = 30;
assert.equal(B.finish(p, film), 3);
assert.equal(B.finish(p, film), 0);
assert.equal(B.profile().credit, 3);
assert(B.buy(0));
assert.equal(B.profile().credit, 1);
assert(!B.buy(0));
assert(B.recording(0));
assert(!B.resume());
const survey = U.fresh(V.mission(8), 0);
survey.x = survey.m.beacon.x;
survey.y = survey.m.beacon.y;
assert(U.scan(survey) && survey.survey);
survey.status = 'success';
survey.delivered = 1;
survey.quality = 100;
const surveyFilm = { interval: 2, rows: [] };
B.capture(surveyFilm, survey, true);
assert.equal(B.finish(survey, surveyFilm), 4);
assert.equal(B.finish(survey, surveyFilm), 0);
const cold = U.fresh(V.mission(8), 0),
  coldPod = cold.pods[0];
assert.equal(coldPod.kind, 'cryo');
coldPod.seen = true;
cold.x = coldPod.x - 44;
cold.y = coldPod.y;
assert(U.hook(cold));
cold.ropeGoal = 70;
coldPod.heat = 85;
const startingRope = cold.rope;
U.step(cold, { x: 1, boost: true });
assert(cold.rope > startingRope);
assert(coldPod.hp < 100);
const damaged = U.fresh(m, 0);
B.put('aktif', { id: 0, state: { ...damaged, tow: 100 }, film });
assert.equal(B.resume(), null);
console.log(
  flights +
    ' full mission/hull combinations passed. Tether, impact, scanner, checkpoint, upgrades, medals and black box verified.',
);
