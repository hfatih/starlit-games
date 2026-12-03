const assert = require('node:assert/strict'),
  fs = require('node:fs'),
  path = require('node:path'),
  vm = require('node:vm'),
  crypto = require('node:crypto');
const root = path.join(__dirname, '..'),
  ctx = vm.createContext({ Intl });
const read = (f) =>
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
for (const f of ['sahalar.js', 'kule.js', 'dizin.js', 'arsiv.js']) read(f);
const [Y, K, D, A] = vm.runInContext('[MakasSahalar,MakasKule,MakasDizin,MakasArsiv]', ctx);
for (const f of fs.readdirSync(path.join(root, 'arsiv')).sort()) read('arsiv/' + f);
const seen = new Set();
let minutes = 0,
  trains = 0,
  closureWaits = 0;
function verify(job) {
  let s = K.init(job);
  const y = Y.yards[job.yard];
  assert.equal(job.limit, job.path.length + 12);
  for (const t of job.trains) {
    assert(t.ready <= t.depart && t.depart < t.due);
    assert(Number.isFinite(y.dist[y.entry[t.entry]][y.platform[t.target]]));
  }
  for (const [bits, gates] of job.path) {
    assert(bits >= 0 && bits < 1 << y.points.length);
    assert(gates >= 0 && gates < 1 << y.entry.length);
    const before = s;
    s = K.tick(job, s, bits, gates);
    const nodes = s.trains.filter((t) => t.pos >= 0).map((t) => t.pos);
    assert.equal(new Set(nodes).size, nodes.length, 'Two trains occupy one block');
    s.trains.forEach((t, i) => {
      const old = before.trains[i];
      if (t.pos >= 0 && old.pos >= 0 && old.pos !== t.pos) {
        assert(y.nodes[old.pos].out.includes(t.pos));
        assert(!K.blocked(job, t.pos, before.tick));
      }
      if (
        old.pos >= 0 &&
        t.pos === old.pos &&
        y.closure &&
        K.blocked(job, y.closure.node, before.tick) &&
        y.nodes[old.pos].out.includes(y.closure.node)
      )
        closureWaits++;
    });
  }
  const r = K.summary(job, s);
  assert(K.finished(job, s));
  assert.equal(r.stars, 3, job.key);
  assert.equal(r.correct, job.trains.length);
  assert.equal(r.onTime, job.trains.length);
  minutes += job.path.length;
  trains += job.trains.length;
}
(async () => {
  for (let i = 0; i < 16; i++) verify(K.campaign(i));
  for (let id = 1; id <= D.total; id++) {
    const job = await A.al(id);
    assert.equal(job.index, id);
    verify(job);
    const key = crypto
      .createHash('sha1')
      .update(JSON.stringify([job.yard, job.trains, job.path]))
      .digest('hex');
    assert(!seen.has(key), 'Duplicate shift');
    seen.add(key);
  }
  assert(closureWaits > 0);
  const j = K.campaign(0),
    s = K.init(j),
    held = K.tick(j, s, 0, 1);
  assert.equal(s.tick, 0);
  assert.equal(held.trains[0].pos, s.trains[0].pos);
  assert.equal(held.trains[0].wait, 1);
  let bad = s;
  while (!K.finished(j, bad)) bad = K.tick(j, bad, 0, 0);
  assert(K.summary(j, bad).correct < j.trains.length);
  let late = s;
  while (!K.finished(j, late)) late = K.tick(j, late, 0, 1);
  assert.equal(late.tick, j.limit);
  assert.equal(K.summary(j, late).stars, 0);
  assert.equal(Y.clock(1439, 2), '00:01');
  assert.equal(
    A.today(new Date('2026-12-03T21:00:00Z')),
    A.today(new Date('2026-12-04T10:00:00Z')),
  );
  assert.equal(
    A.today(new Date('2026-12-04T21:00:00Z')),
    A.today(new Date('2026-12-04T10:00:00Z')) + 1,
  );
  const winning = K.apply(j, j.path);
  assert.equal(K.summary(j, winning).onTime, 3);
  const delayed = {
    ...j,
    trains: j.trains.map((t, i) => ({ ...t, due: t.due + (i === 0 ? 1 : 0) })),
  };
  assert.equal(K.summary(delayed, winning).stars, 2);
  delayed.trains.forEach((t, i) => {
    t.due = j.trains[i].due + 1;
  });
  assert.equal(K.summary(delayed, winning).stars, 1);
  assert.equal(K.summary(delayed, winning).early, 3);
  const crossing = {
    yard: 1,
    phase: 0,
    trains: [
      { entry: 0, target: 0, ready: 0, depart: 0, due: 7, type: 2 },
      { entry: 1, target: 1, ready: 0, depart: 0, due: 7, type: 1 },
    ],
  };
  const approach = K.tick(crossing, K.init(crossing), 0, 0);
  const junction = K.tick(crossing, approach, 0, 0);
  assert.equal(junction.trains[1].pos, 4);
  assert.equal(junction.trains[0].pos, 2);
  const released = K.tick(crossing, junction, 0, 0);
  assert.equal(released.trains[0].pos, 4);
  assert.equal(released.trains[1].pos, 5);
  await assert.rejects(() => A.al(0));
  console.log(
    JSON.stringify({
      campaign: 16,
      archive: D.total,
      trains,
      minutes,
      closureWaits,
      allGold: true,
    }),
  );
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
