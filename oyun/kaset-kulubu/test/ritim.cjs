const assert = require('node:assert/strict'),
  fs = require('node:fs'),
  path = require('node:path'),
  vm = require('node:vm');
const root = path.join(__dirname, '..'),
  memory = new Map(),
  ctx = vm.createContext({
    Intl,
    localStorage: { getItem: (k) => memory.get(k) ?? null, setItem: (k, v) => memory.set(k, v) },
    matchMedia: () => ({ matches: false }),
  });
function load(f) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
}
for (const f of ['besteler.js', 'banka.js', 'ritim.js', 'kayit.js', 'ses.js', 'studyo.js']) load(f);
for (const dir of ['kasetler', 'sesler'])
  for (const f of fs.readdirSync(path.join(root, dir)).sort()) load(path.join(dir, f));
const [B, R, K, studio] = vm.runInContext('[KasetBanka,KasetRitim,KasetKayit,KasetStudyo]', ctx);
const scores = [],
  distinctKits = new Set();
for (let ep = 0; ep < 6; ep++) {
  const samples = B.readKit(ep);
  assert.equal(samples.length, 8);
  for (const s of samples) {
    assert.equal(s.left.length, s.right.length);
    assert(s.hz >= 6000 && s.hz <= 96000);
    assert(s.left.some((x) => Math.abs(x) > 0.1));
    assert(s.left.every(Number.isFinite));
    distinctKits.add(
      require('node:crypto').createHash('sha256').update(Buffer.from(s.left.buffer)).digest('hex'),
    );
  }
}
assert.equal(distinctKits.size, 48);
function perfect(r) {
  const actions = [];
  for (const n of r.notes) {
    actions.push([n.t, true, n.lane]);
    actions.push([n.hold ? n.end : n.t + 0.008 * r.rate, false, n.lane]);
  }
  actions.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const held = new Set();
  for (const [t, down, l] of actions) {
    R.advance(r, t);
    if (down) {
      assert(!held.has(l), 'Repeated lane');
      held.add(l);
      R.press(r, l, t);
    } else {
      held.delete(l);
      R.release(r, l, t);
    }
    assert(held.size <= 2, 'Needs more than two fingers');
  }
  R.advance(r, r.end + 1);
  const s = R.result(r);
  assert.equal(s.accuracy, 100);
  assert.equal(s.grade, 'S');
  assert.equal(s.counts.stray, 0);
  assert.equal(s.counts.miss, 0);
  assert.equal(s.counts.perfect, r.notes.length + r.notes.filter((n) => n.hold).length);
  assert.equal(s.max, s.counts.perfect);
  return s;
}
for (let id = 0; id < 24; id++) {
  const song = B.read(id);
  assert(song.events.length > 250);
  assert(
    song.events.every((e, i, a) => e.t >= 0 && e.t < song.duration && (!i || e.t >= a[i - 1].t)),
  );
  assert(song.events.some((e) => e.voice === 9));
  assert(song.charts[2].length >= song.charts[0].length);
  for (let l = 0; l < 3; l++) {
    const full = R.create(song, l);
    assert(full.notes.length > 30);
    scores.push(perfect(full));
    const single = R.create(song, l, 3, 4, 0.6);
    assert(single.notes.every((n) => n.t >= single.start && n.end <= single.end));
    perfect(single);
    const empty = R.create(song, l);
    R.advance(empty, empty.end + 1);
    assert.equal(R.result(empty).accuracy, 0);
    assert.equal(empty.counts.miss, scores.at(-1).counts.perfect);
  }
}
const song = B.read(0),
  n = R.create(song, 0).notes[0];
for (const [offset, type] of [
  [0.044, 'perfect'],
  [0.08, 'good'],
  [0.12, 'near'],
]) {
  const run = R.create(song, 0, 0, 2, 0.6);
  R.press(run, n.lane, n.t + offset * 0.6);
  assert.equal(run.feedback.type, type);
}
const bad = R.create(song, 0);
R.press(bad, n.lane, n.t);
assert(n.hold > 0);
R.release(bad, n.lane, n.t + 0.01);
assert.equal(bad.feedback.type, 'miss');
R.press(bad, (n.lane + 1) % 4, n.t + 0.02);
assert.equal(bad.counts.stray, 1);
assert(K.record(0, 0, scores[0]));
assert(!K.record(0, 0, scores[0]));
assert.equal(K.best(0, 0).grade, 'S');
assert.equal(K.best(0, 0, '2026-11-01'), null);
assert.equal(B.date(new Date('2026-12-02T21:15:00Z')), '2026-12-03');
assert.deepEqual(K.daily('2026-12-03'), K.daily('2026-12-03'));
const p = studio.blank();
p.swing = 30;
const wav = Buffer.from(studio.wav(p, B.readKit(1)));
assert.equal(wav.toString('ascii', 0, 4), 'RIFF');
assert.equal(wav.readUInt16LE(22), 2);
assert.equal(wav.readUInt32LE(40), wav.length - 44);
assert.equal(wav.readUInt32LE(24), 32000);
assert(wav.subarray(44).some((x) => x > 10));
assert(studio.offset(1, p) > 15 / p.bpm);
console.log(
  '24 songs, 72 full charts, 72 practice slices, 48 drum samples, accuracy, holds, records and stereo WAV verified.',
);
