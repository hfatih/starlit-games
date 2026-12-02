const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

function openWorkshop() {
  const files = ['daglar.js', 'atlas.js', 'yaris.js', 'defter.js', 'manzara.js'];
  const root = path.resolve(__dirname, '..');
  const mem = new Map();
  const sandbox = vm.createContext({
    localStorage: {
      getItem: (k) => mem.get(k) ?? null,
      setItem: (k, v) => mem.set(k, v),
    },
  });
  for (const file of [
    ...files,
    ...fs.readdirSync(path.join(root, 'pistler')).map((f) => 'pistler/' + f),
  ])
    vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), sandbox);
  return vm.runInContext('({A:KarAtlas,Y:KarYaris,D:KarDefter,M:KarManzara})', sandbox);
}
const { A, Y, D, M } = openWorkshop();

function drive(r) {
  let step = 0,
    buttons = {};
  while (!r.done && step < 36000) {
    if (step % 5 === 0) {
      // A driver with binary keys can follow the projected racing line with timed braking.
      const ideal = (z) => M.guideX(r, z) + r.mesh.line(z).center;
      const x = r.x + r.mesh.line(r.s).center;
      const z = Math.min(r.track.length, r.s + r.v * 0.24);
      const v = (ideal(z) - ideal(r.s)) / 0.24;
      const err = ideal(r.s) - x;
      const target = v + err * 3.7;
      const command =
        target - 0.56 * r.vx - 0.44 * (r.lean * (8.6 + 0.2 * r.v) * (1 - 0.28 * r.tuck));
      const ahead = r.gates[r.next];
      const busy =
        ahead &&
        Math.abs(ahead.x + r.mesh.line(ahead.z).center - x) /
          Math.max(0.15, (ahead.z - r.s) / r.v) >
          7.2;
      buttons = {
        steer: Math.abs(command) < 0.5 ? 0 : Math.sign(command),
        tuck: !busy,
        brake: Math.abs(err) > 2.2 && busy,
      };
    }
    Y.tick(r, buttons, 1 / 90);
    step++;
  }
  assert.ok(r.done);
  return Y.result(r);
}

test('20 yarış pistinin her birinde klavye kumandalarıyla tüm kapılar ve altın madalya', () => {
  for (const track of A.courses) {
    const mesh = A.compile(track.id),
      run = drive(Y.create(mesh));
    assert.equal(run.hits, run.count, track.name);
    assert.equal(run.medal, 3, track.name);
    assert.equal(run.collisions, 0, track.name);
    assert.equal(run.penalty, 0, track.name);
    assert.ok(run.trace.length > 150);
    assert.ok(run.time > 15 && run.time < 95);
    assert.ok(run.gates.every((v, i) => !i || v > run.gates[i - 1]));
    assert.equal(Y.ghost(run.trace, 0).s, 0);
    assert.equal(Y.ghost(run.trace, run.time + 0.1), null);
    assert.ok(Math.abs(Y.ghost(run.trace, run.time).s - track.length) < 0.1);
  }
});

test('günlük yarışın tarihi, kapıları ve yeniden oynanabilirliği', () => {
  assert.equal(A.dayKey(new Date('2026-12-01T21:00:00Z')), '2026-12-02');
  for (let i = 0; i < 30; i++) {
    const day = A.dayKey(new Date(Date.UTC(2027, 0, i + 1, 12)));
    const mesh = A.compile(A.hash(day) % 20),
      r = Y.create(mesh, day);
    assert.deepEqual(r.gates, Y.layout(mesh.track, day).gates);
    const result = drive(r);
    assert.ok(result.medal === 3 && result.hits === result.count, day);
  }
});

test('cezalar, karne, rekor, kupa ilerlemesi ve mola kaydı', () => {
  const mesh = A.compile(2),
    r = Y.create(mesh);
  while (!r.done) Y.tick(r, { steer: 1, brake: true }, 1 / 90);
  const slower = Y.result(r),
    fast = drive(Y.create(mesh));
  assert.ok(slower.penalty >= 3);
  assert.equal(slower.events.filter((e) => e[1] === 'miss').length, slower.count - slower.hits);
  D.finish(fast, 'free');
  assert.equal(D.opened(), 0);
  D.finish(slower, 'free');
  assert.equal(D.record(2).total, fast.total);
  const cup = drive(Y.create(A.compile(0)));
  D.finish(cup, 'cup');
  assert.equal(D.opened(), 1);
  const partially = Y.create(mesh);
  for (let i = 0; i < 360; i++) Y.tick(partially, { steer: 0, tuck: true }, 1 / 90);
  D.saveRace(partially, 'free');
  const draft = D.draft();
  const restored = Y.create(mesh);
  assert.ok(D.restore(restored, draft));
  const a = drive(partially),
    b = drive(restored);
  assert.deepEqual(a, b);
});

test('buz ve yumuşak kar fizik ve çizim için aynı ızgaradan okunur', () => {
  const mesh = A.compile(7);
  let ice = 0,
    powder = 0;
  for (let s = 5; s < mesh.track.length; s += 7)
    for (const x of [-20, -7, 0, 9, 20]) {
      const m = mesh.surface(s, x);
      assert.ok([m.light, m.ice, m.powder].every((v) => v >= 0 && v <= 1));
      ice = Math.max(ice, m.ice);
      powder = Math.max(powder, m.powder);
    }
  assert.ok(ice > 0.65 && powder > 0.5);
  assert.equal(mesh.rows[0].n, mesh.rows[0].height.length);
});
