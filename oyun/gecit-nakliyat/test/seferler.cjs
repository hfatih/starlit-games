'use strict';
const assert = require('node:assert/strict');
const N = require('../surus.js');
const dt = 1 / 60;
function driver(s) {
  const j = N.jobs[s.id],
    ev = s.events[s.passed],
    yard = s.d >= j.length;
  const tar =
    ev && ev.d - s.d < 145
      ? ev.type === 'stamp'
        ? ev.x
        : ev.x >= 0
          ? -0.61
          : 0.62
      : 0;
  const cruise = j.zone === 2 ? 13.8 : 15.5;
  const curve = N.bends(j, s.d);
  const drift = (curve * s.v * s.v * 0.00162) / N.regions[j.zone].grip;
  const command = (tar - s.x) * 3.4 + drift - s.steer * 0.24;
  return {
    gas: !yard && s.v < cruise,
    brake: yard || s.v > cruise + 1,
    steer: command > 0.07 ? 1 : command < -0.07 ? -1 : 0,
  };
}
function drive(s) {
  for (let i = 0; i < 60 * 420 && s.status === 'drive'; i++)
    N.step(s, driver(s), dt);
  return s;
}
const profile = N.blank();
for (const j of N.jobs) {
  assert(N.open(profile, j.id));
  if (j.id % 3 === 0) assert(!N.open(profile, j.id + 1));
  for (const rig of N.rigging) {
    const s = N.start(j.id, rig.id);
    for (let i = 0; i < 740; i++) N.step(s, driver(s), dt);
    const checkpoint = N.restore(JSON.parse(JSON.stringify(N.saveRun(s))));
    assert(checkpoint);
    const finished = drive(s);
    drive(checkpoint);
    assert.equal(finished.status, 'won', j.name);
    assert.equal(N.stars(finished), 3, j.name);
    for (const key of [
      'd',
      'v',
      'x',
      'health',
      'time',
      'passed',
      'stamps',
      'status',
    ])
      assert.equal(checkpoint[key], s[key]);
    N.reward(profile, finished);
    const pts = N.points(profile);
    N.reward(profile, finished);
    assert.equal(N.points(profile), pts);
  }
}
assert.equal(N.points(profile), 27);
for (let i = 0; i < 3; i++) {
  assert(N.buy(profile, i));
  assert(N.buy(profile, i));
  assert.equal(N.buy(profile, i), false);
}
assert.equal(N.points(profile), 12);
assert.equal(N.buy(N.blank(), 0), false);
const stored = N.load({ getItem: () => JSON.stringify(profile) });
assert.deepEqual(stored, profile);
assert.deepEqual(N.load({ getItem: () => '{' }), N.blank());
assert.equal(N.restore({ id: 99 }), null);
function approaching(type, rig) {
  const s = N.start(0, rig);
  const e = s.events.find((e) => e.type === type);
  s.d = e.d - 0.1;
  s.v = 20;
  s.x = e.x;
  s.passed = s.events.indexOf(e);
  N.step(s, { gas: false, brake: false, steer: 0 }, dt);
  return s;
}
assert.equal(approaching('stamp', 'side').stamps, 1);
const protectedLoad = approaching('pothole', 'shock'),
  bare = approaching('pothole', 'side');
assert.equal(bare.hit, 1);
assert(protectedLoad.health > bare.health);
const hot = N.start(2, 'brake');
hot.heat = 90;
hot.v = 22;
hot.d = 215;
const low = N.restore(N.saveRun(hot));
low.low = true;
for (let i = 0; i < 100; i++) {
  N.step(hot, { brake: true }, dt);
  N.step(low, {}, dt);
}
assert(hot.heat > low.heat);
assert(low.v < 22);
const failed = N.start(6, 'side');
const hazard = failed.events.find((e) => e.type === 'ice');
failed.d = hazard.d - 0.12;
failed.x = hazard.x;
failed.passed = failed.events.indexOf(hazard);
failed.health = 0.1;
failed.v = 18;
N.step(failed, {}, dt);
assert.equal(failed.status, 'lost');
assert.equal(N.stars(failed), 0);
console.log(
  '27 tam teslimat ve yeniden yükleme eşleşti. Mühür, yük koruması, buz, motor freni, ödül, garaj ve son sefer doğrulandı.',
);
