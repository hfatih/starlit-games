'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const context = vm.createContext({});
for (const file of ['data.js', 'expedition.js', 'instruments.js'])
  vm.runInContext(fs.readFileSync(path.join(__dirname, file), 'utf8'), context);
const { A, E, I } = vm.runInContext('({A:Atlas,E:Expedition,I:Instruments})', context);
function steer(p, objects, hazards, dest, range = 24) {
  for (let i = 0; i < 10000; i++) {
    const d = p.dive,
      a = E.pilot(d);
    if (E.distance(a, dest) < range) return;
    const dx = dest.x - a.x,
      dy = dest.y - a.y;
    // Cross ridges in clear water, then descend vertically at the destination.
    const desiredY = Math.abs(dx) > 110 ? Math.min(dest.y, 340) : dest.y;
    const y = E.clamp((desiredY - a.y - a.vy * 0.27) / 58, -1, 1);
    const x = E.clamp((dx - a.vx * 0.27) / 58, -1, 1);
    assert.equal(E.step(p, objects, hazards, { x, y }, 1 / 60), '');
  }
  assert.fail('Unreachable target ' + dest.id + ' from ' + JSON.stringify(E.pilot(p.dive)));
}
test('All six dives can be navigated, completed and banked using the unmodified starter submarine', () => {
  const p = E.profile();
  for (let i = 0; i < 6; i++) {
    const f = E.field(i),
      h = E.dangers(i),
      o = (id) => f.find((o) => o.id === id);
    if (i < 5) assert.equal(E.start(p, i + 1), false);
    assert.ok(E.start(p, i, i % 3));
    assert.equal(E.start(p, i), false);
    for (const id of ['ore0', 'life0', 'relay', 'air', 'ore1', 'letter', 'life1', 'core']) {
      const target = o(id);
      steer(p, f, h, target);
      if (id === 'relay') {
        assert.equal(E.interact(p, target), 'puzzle');
        E.solve(p);
      } else if (id === 'core') {
        assert.equal(E.interact(p, target), '');
        E.robot(p);
        assert.equal(E.interact(p, target), 'core');
        E.robot(p);
      } else {
        assert.equal(E.interact(p, target), target.type);
        assert.equal(E.interact(p, target), '');
      }
    }
    steer(p, f, h, o('dock'), 65);
    assert.equal(E.interact(p, o('dock')), 'dock');
    const result = E.settle(p, true);
    assert.ok(result.newRecord && result.gotLetter && result.contract);
    assert.equal(result.life.length, 2);
    assert.ok(result.pay >= 90);
    assert.ok(E.valid(p));
    assert.equal(E.settle(p, true), null);
  }
  assert.equal(p.records.length, 6);
  assert.equal(p.fauna.length, 12);
  assert.equal(p.letters.length, 6);
  assert.equal(p.contracts, 6);
  for (const key of Object.keys(A.upgrades)) assert.ok(E.buy(p, key));
  p.ending = 'quiet';
  E.start(p, 4);
  assert.equal(p.dive.oxygen, 142);
  E.settle(p, true);
  p.ending = 'open';
  E.start(p, 3);
  assert.ok(p.dive.seen.includes('life1'));
});
test('Both pipe boards have a connected solution and begin scrambled', () => {
  for (const alt of [false, true]) {
    const p = I.pipes(alt);
    assert.equal(I.trace(p).ok, false);
    function search(i) {
      if (I.trace(p).ok) return true;
      if (i === 9) return false;
      const count = p.tiles[i].straight ? 2 : 4;
      for (let j = 0; j < count; j++) {
        if (search(i + 1)) return true;
        p.tiles[i].r = (p.tiles[i].r + 1) % 4;
      }
      return false;
    }
    assert.ok(search(0));
  }
});
test('Tow tension, recovery, bonus and repeat collection', () => {
  const p = E.profile();
  E.start(p, 0, 3);
  const f = E.field(0),
    h = E.dangers(0),
    b = f.find((o) => o.type === 'tow');
  steer(p, f, h, b);
  assert.equal(E.interact(p, b), 'tow');
  for (let i = 0; i < 220; i++) E.step(p, f, h, { x: 1, boost: true }, 1 / 60);
  assert.ok(!p.dive.towAttached);
  steer(p, f, h, b);
  assert.equal(E.interact(p, b), 'tow');
  steer(p, f, h, E.dock, 55);
  const r = E.settle(p, true);
  assert.equal(r.pay, 50);
  assert.equal(p.buoys, 1);
  assert.ok(r.contract);
});
test('Rescue, repeat reserve, tether, battery economy and save recovery', () => {
  const p = E.profile();
  E.start(p, 0);
  const f = E.field(0),
    h = E.dangers(0);
  assert.equal(E.ping(p, f), true);
  assert.equal(p.dive.battery, 98);
  assert.equal(E.ping(p, f), false);
  assert.equal(E.useReserve(p), true);
  assert.equal(E.useReserve(p), false);
  E.robot(p);
  for (let i = 0; i < 300; i++) E.step(p, f, h, { x: 1 }, 1 / 60);
  assert.ok(E.distance(p.dive.ship, p.dive.rov) <= E.tether(p) + 0.001);
  const map = new Map(),
    storage = { getItem: (k) => map.get(k), setItem: (k, v) => map.set(k, v) };
  E.save(storage, p);
  E.save(storage, p);
  map.set(E.saveKey, '{');
  assert.ok(E.valid(E.read(storage)));
  E.robot(p);
  steer(
    p,
    f,
    h,
    f.find((v) => v.id === 'ore0'),
  );
  E.interact(
    p,
    f.find((v) => v.id === 'ore0'),
  );
  p.dive.oxygen = 0.0001;
  assert.ok(E.step(p, f, h, {}, 1 / 60));
  const r = E.settle(p, false, 'Test');
  assert.equal(r.pay, 0);
  assert.equal(p.totalSalvage, 0);
  assert.equal(p.records.length, 0);
  const locked = {
    getItem() {
      throw Error('denied');
    },
  };
  assert.equal(E.read(locked), null);
  assert.equal(E.save(locked, p), false);
});

test('Vent exposure, crew protection, propulsion, charging and upgrade limits', () => {
  function ventDamage(crew) {
    const p = E.profile();
    p.records = [0, 1];
    p.crew = crew;
    E.start(p, 2);
    const f = E.field(2),
      h = E.dangers(2);
    Object.assign(p.dive.ship, { x: h[0].x, y: h[0].y });
    for (let i = 0; i < 65; i++) E.step(p, f, h, {}, 1 / 60);
    return 100 - p.dive.hull;
  }
  const ordinary = ventDamage('ipek'),
    shielded = ventDamage('ekin');
  assert.ok(ordinary > 0 && Math.abs(shielded - ordinary * 0.6) < 0.001);
  const p = E.profile();
  p.credits = 500;
  for (let i = 0; i < 3; i++) assert.ok(E.buy(p, 'drive'));
  assert.equal(E.buy(p, 'drive'), false);
  E.start(p, 0);
  assert.equal(E.buy(p, 'air'), false);
  const f = E.field(0),
    h = E.dangers(0);
  for (let i = 0; i < 90; i++) E.step(p, f, h, { x: 1, boost: true }, 1 / 60);
  const battery = p.dive.battery;
  assert.ok(battery < 99 && p.dive.ship.vx > 240);
  for (let i = 0; i < 120; i++) E.step(p, f, h, {}, 1 / 60);
  assert.ok(p.dive.battery > battery);
});
test('Incomplete or malformed imported profiles are rejected', () => {
  const p = E.profile();
  assert.ok(E.valid(p));
  for (const patch of [
    { buoys: '12' },
    { records: [0, 2] },
    { letters: [1, 1] },
    { crew: 'constructor' },
    { ending: 'unknown' },
  ])
    assert.equal(E.valid({ ...p, ...patch }), false);
  E.start(p, 0);
  const d = p.dive;
  assert.equal(E.valid({ ...p, dive: { ...d, pulse: { x: 'bad', y: 2 } } }), false);
  assert.equal(E.valid({ ...p, dive: { ...d, towAttached: true } }), false);
});
