const fs = require('node:fs'),
  path = require('node:path'),
  vm = require('node:vm');
const test = require('node:test'),
  assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
function world() {
  const mem = new Map(),
    storage = {
      getItem: (k) => mem.get(k) ?? null,
      setItem: (k, v) => mem.set(k, v),
      key: (i) => [...mem.keys()][i],
      get length() {
        return mem.size;
      },
    };
  const c = vm.createContext({ localStorage: storage });
  const files = [
    'deniz.js',
    'postalar.js',
    'atlas.js',
    'sefer.js',
    'defter.js',
    ...fs.readdirSync(path.join(root, 'atlas')).map((n) => 'atlas/' + n),
  ];
  for (const s of files) vm.runInContext(fs.readFileSync(path.join(root, s), 'utf8'), c);
  return vm.runInContext('({A:YelAtlas,S:YelSefer,D:YelDeniz,B:YelDefter})', c);
}
const { A, S, D, B } = world();
function deliver(ch, job, bonus = false) {
  const run = S.create(ch, job),
    plan = S.solve(ch, job, run.state, bonus);
  assert.ok(plan, 'Sefer ' + ch.id);
  for (const d of plan.steps) assert.ok(S.move(run, d));
  assert.ok(S.done(ch, job, run.state));
  assert.equal(run.state.elapsed, plan.cost);
  if (bonus) assert.ok(run.state.bottle);
  return run;
}
test('yirmi dört sefer, isteğe bağlı şişe ve bütün seyir talimatları', () => {
  let checked = 0;
  for (let id = 0; id < 24; id++) {
    const ch = A.read(id),
      job = S.order(ch);
    const regular = deliver(ch, job),
      bonus = deliver(ch, job, true);
    assert.ok(bonus.state.elapsed >= regular.state.elapsed);
    assert.ok(S.undo(regular));
    assert.ok(!S.done(ch, job, regular.state));
    for (const [g, table] of ch.routes.entries())
      for (let k = 0; k < table.dir.length; k++) {
        if (table.dir[k] < 0) continue;
        const p = Math.floor(k / 6),
          phase = k % 6,
          step = D.transition(ch, p, phase, table.dir[k]);
        assert.ok(step);
        assert.equal(table.eta[k], step.cost + table.eta[step.pos * 6 + step.phase]);
        checked++;
        if (phase === 0) {
          const path = S.passage(ch, { pos: p, phase }, g);
          assert.ok(path);
          assert.equal(path.cells.at(-1), ch.targets[g]);
        }
      }
  }
  assert.ok(checked > 24000);
});
test('her günlük sefer çözülebilir, saat İstanbul gününe göre değişir', () => {
  assert.equal(D.dayKey(new Date('2027-01-01T21:00:00Z')), '2027-01-02');
  for (let i = 0; i < 365; i++) {
    const day = D.dayKey(new Date(Date.UTC(2027, 0, i + 1, 12))),
      ch = A.read(D.hash(day + ':ada') % 24),
      job = S.order(ch, 'daily', day);
    assert.deepEqual(job, S.order(ch, 'daily', day));
    deliver(ch, job);
  }
});
test('gelgit, rüzgâr ve akıntı gerçek seyir maliyetini değiştirir', () => {
  const ch = {
    w: 3,
    h: 3,
    depth: new Int16Array(9).fill(100),
    wind: [0, 0, 0, 0, 0, 0],
    current: new Int8Array(9).fill(-1),
  };
  assert.equal(D.transition(ch, 4, 0, 0).cost, 1);
  assert.equal(D.transition(ch, 4, 0, 3).cost, 3);
  ch.current[5] = 3;
  assert.equal(D.transition(ch, 4, 0, 0).cost, 2);
  ch.current[5] = -1;
  ch.depth[5] = 9;
  assert.equal(D.transition(ch, 4, 0, 0), null);
  assert.ok(D.transition(ch, 4, 1, 0));
  ch.depth[5] = 0;
  assert.equal(D.transition(ch, 4, 1, 0), null);
});
test('taslak ve seyir kaydı aynı hamlelerle yeniden kurulur, serbest sefer hat açmaz', () => {
  const ch = A.read(0),
    job = S.order(ch),
    r = S.create(ch, job),
    p = S.solve(ch, job, r.state);
  S.move(r, p.steps[0]);
  B.saveDraft(r);
  const dr = B.draft();
  assert.deepEqual(S.create(ch, job, dr.steps).state, r.state);
  for (const d of p.steps.slice(1)) S.move(r, d);
  B.finish(r, p.cost);
  assert.equal(B.next(), 1);
  assert.equal(B.draft(), null);
  const e = B.best(0, 'story');
  assert.deepEqual(S.create(ch, job, e.steps).state, r.state);
  const slower = S.create(ch, job);
  for (let i = 0; i < 6; i++) S.move(slower, 6);
  for (const d of p.steps) S.move(slower, d);
  assert.equal(B.finish(slower, p.cost).pb, false);
  assert.equal(B.best(0, 'story').time, p.cost);
  const f = deliver(A.read(17), S.order(A.read(17), 'open'), true);
  B.finish(f, f.state.elapsed);
  assert.equal(B.next(), 1);
  assert.equal(B.specimens().includes('bottle.open.17'), true);
});
test('sualtı örnekleri derin denizi, sığlığı ve karayı ayırt eder', () => {
  for (let i = 0; i < 24; i++) {
    const ch = A.read(i);
    let shelf = 0,
      island = 0;
    for (let n = 0; n < ch.depth.length; n++) {
      if (ch.ports.includes(n)) continue;
      const p = D.point(ch.w, n),
        [depth, tone] = ch.sample(p.x, p.y);
      assert.ok(Math.abs(depth - ch.depth[n]) < 4.7);
      assert.ok(tone >= 0 && tone <= 255);
      if (depth < 0) island++;
      else if (depth < 64) shelf++;
    }
    assert.ok(shelf > 0 && island > 0);
  }
});
