const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function workshop() {
  const data = new Map();
  const storage = {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
    key: (i) => Array.from(data.keys())[i],
    get length() {
      return data.size;
    },
  };
  const context = vm.createContext({ localStorage: storage });
  for (const file of ['siparisler.js', 'tezgah.js', 'kayit.js'])
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), context);
  return { ...vm.runInContext('({t:Tezgah, s:BaskiKaydi})', context), storage };
}

function align(t, job) {
  const state = t.setup(job);
  for (const ink of job.active) {
    const p = state.plates[ink];
    if (p.flip) assert.ok(t.transform(job, state, ink, 'mirror'));
    while (p.r) assert.ok(t.transform(job, state, ink, p.r <= 12 ? 'ccw' : 'cw'));
    for (const [axis, minus, plus] of [
      ['x', 'left', 'right'],
      ['y', 'up', 'down'],
    ])
      while (p[axis]) assert.ok(t.transform(job, state, ink, p[axis] > 0 ? minus : plus));
  }
  for (const [i, ink] of job.order.entries()) {
    let at = state.order.indexOf(ink);
    while (at > i) assert.ok(t.exchange(job, state, --at));
  }
  return state;
}

test('24 sipariş ve 365 günlük baskı tezgâhın kendi kumandalarıyla çözülebilir', () => {
  const { t } = workshop();
  const jobs = Array.from({ length: 24 }, (_, i) => t.ticket(i));
  for (let i = 0; i < 365; i++) {
    const day = t.dateKey(new Date(Date.UTC(2027, 0, i + 1, 12)));
    const job = t.ticket(t.hash(day) % 24, 'daily', day);
    assert.deepEqual(t.setup(job), t.setup(t.ticket(job.id, 'daily', day)));
    jobs.push(job);
  }
  for (const job of jobs) {
    const result = t.grade(job, align(t, job), job.pressure);
    assert.equal(result.score, 100);
    assert.equal(result.stars, 3);
    assert.ok(result.pass);
  }
  assert.equal(t.dateKey(new Date('2026-12-01T21:00:00Z')), '2026-12-02');
});

test('hizasız kalıp, zayıf basınç ve hatalı sıra baskının kabulünü etkiler', () => {
  const { t } = workshop(),
    job = t.ticket(23),
    state = align(t, job);
  assert.ok(t.exchange(job, state, 0));
  assert.equal(t.grade(job, state, job.pressure).pass, false);
  t.exchange(job, state, 0);
  assert.equal(t.grade(job, state, [0, 0, 0]).pass, false);
  const lower = job.pressure.map((p) => p - 0.26);
  const result = t.grade(job, state, lower);
  assert.ok(result.pass);
  assert.equal(result.stars, 1);
  t.transform(job, state, 2, 'mirror');
  assert.equal(t.grade(job, state, job.pressure).pass, false);
});

test('arşiv en iyi siparişi ve ayrı ayrı serbest edisyonları saklar', () => {
  const { t, s } = workshop(),
    job = t.ticket(0),
    state = align(t, job);
  s.record(job, state, job.pressure, job.pal);
  s.record(
    job,
    state,
    job.pressure.map((p) => p - 0.27),
    job.pal,
  );
  assert.equal(s.story(0).score, 100);
  assert.equal(s.next(), 1);
  const free = t.ticket(11, 'free'),
    form = t.setup(free);
  assert.ok(t.validateState(form));
  form.design = { title: 'Gece Dalga', sources: [0, 7, 23] };
  s.record(free, form, [1, 0, 1], 2);
  form.design.title = 'Kıyı';
  s.record(free, form, [0, 1, 0], 3);
  assert.equal(s.list('free.').length, 2);
  assert.equal(s.edition(s.list('free.')[0]).state.design.title, 'Gece Dalga');
  form.design.sources[2] = 24;
  assert.equal(t.validateState(form), false);
});

test('depolama dolduğunda en son taslak oturum içinde okunabilir', () => {
  const { s, storage } = workshop();
  s.set('draft.free.0', { n: 1 });
  storage.setItem = () => {
    throw Error('QuotaExceededError');
  };
  s.set('draft.free.0', { n: 2 });
  assert.equal(s.get('draft.free.0').n, 2);
  assert.equal(s.persistent(), false);
});
