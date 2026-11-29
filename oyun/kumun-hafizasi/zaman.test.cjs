const { test } = require('node:test');
const assert = require('node:assert/strict');
const M = require('./zaman.js');
const rooms = require('./odalar.js').rooms.map(M.build);
const routes = require('./kilavuz.js');

function play(run, commands) {
  for (const cmd of commands) {
    const result = run.apply(cmd);
    assert.ok(result.ok, 'Geçersiz adım ' + cmd + ' · ' + result.msg);
  }
  return run;
}

function example(rows, slots = 1) {
  return new M.Run(M.build({ map: rows, slots }, 0));
}

for (const [i, room] of rooms.entries()) {
  test(room.name + ' · tüm ödüllerle çıkış ve kayıt tekrarı', () => {
    for (const c of ['S', 'E', 'o']) assert.equal(room.cells.filter((v) => v === c).length, 1);
    assert.ok(room.marks.length > 0);
    const run = play(new M.Run(room), routes[i]);
    assert.equal(run.s.won, true);
    assert.equal(run.s.moon, true);
    assert.equal(run.s.marks, room.all);
    assert.equal(run.s.pos, room.exit);
    assert.equal(run.tapes.length, room.slots);
    assert.deepEqual(M.Run.restore(room, run.commands), run);
    assert.equal(run.apply('.').ok, false);
  });
}

test('Geri alma, iz bırakmanın iki tarafında aynı duruma döner', () => {
  const run = example(['Sxoa*E']);
  play(run, 'EEEE');
  const before = M.Run.restore(run.level, run.commands);
  play(run, 'R');
  assert.deepEqual(run.s, M.fresh(run.level));
  assert.deepEqual(run.tapes, [before.path]);
  assert.equal(M.echoAt(run.tapes[0], 1234), before.s.pos);
  assert.ok(run.undo());
  assert.deepEqual(run, before);
  assert.ok(run.undo());
  assert.equal(run.s.marks, 0);
  assert.ok(run.s.broken && run.s.moon);
});

test('Baskı kapısına girilen vuruş ve yankının son konumu geçerlidir', () => {
  const run = example(['SaAE']);
  play(run, 'E');
  assert.equal(run.apply('E').ok, false);
  play(run, 'R');
  play(run, 'EE');
  assert.equal(M.at(run.level, run.s.pos), 'A');
  assert.ok(M.pressed(run.level, run.s.pos, run.tapes, 100, 'a'));
  assert.equal(run.apply('R').ok, false);
  const moving = example(['Sa.A']);
  play(moving, 'EER');
  play(moving, 'EE');
  assert.equal(moving.apply('E').ok, false);
});

test('Hareketli yankı gerektiren odalar tek sabit konumla bitirilemez', () => {
  for (const i of [5, 10]) {
    const room = rooms[i],
      initial = M.fresh(room);
    for (const c of ['a', 'b']) {
      const tapes = [[room.cells.indexOf(c)]];
      assert.equal(
        M.search(room, initial, tapes, (state) => state.won),
        null,
      );
    }
  }
});

test('İz gerektiren odalarda tek başına geçiş yoktur', () => {
  for (const room of rooms.filter((room) => room.slots)) {
    assert.equal(
      M.search(room, M.fresh(room), [], (state) => state.won),
      null,
      room.name,
    );
  }
});

test('Aynalı odalarda ışık yolu gerçekten kurulmalıdır', () => {
  for (const room of rooms.filter((room) => room.mirrors.length)) {
    assert.equal(M.beam(room, 0).on, false);
    const solution = play(new M.Run(room), routes[room.index]);
    assert.equal(M.beam(room, solution.s.mirrors).on, true);
    assert.equal(
      M.search(room, M.fresh(room), solution.tapes, (state) => state.won, [
        'N',
        'E',
        'S',
        'W',
        '.',
      ]),
      null,
      room.name,
    );
  }
  const run = example(['>/S', '.rE']);
  play(run, 'WF');
  assert.equal(M.beam(run.level, run.s.mirrors).on, true);
  play(run, 'R');
  assert.equal(M.beam(run.level, run.s.mirrors).on, false);
});

test('Köprüye girişte bekleme, çatlak taştan çıkışta çökme olur', () => {
  const run = example(['S2x.*E'], 0);
  assert.equal(run.apply('E').ok, false);
  assert.equal(M.walk(run, 1), null);
  play(run, '.E');
  assert.equal(run.s.pos, 1);
  play(run, 'EE');
  assert.notEqual(run.s.broken, 0);
  assert.equal(run.apply('W').ok, false);
  assert.ok(run.undo());
  assert.equal(run.s.broken, 0);
  play(run, '.');
  assert.equal(run.s.broken, 0);
});

test('Yürüme yardımı başka bir hedefi toplamaz, dönüş ve beklemeyi oyuncuya bırakır', () => {
  const run = example(['S.o.*E']);
  assert.equal(M.walk(run, 3), null);
  assert.deepEqual(M.walk(run, 2), ['E', 'E']);
  assert.equal(M.walk(run, -1), null);
  assert.equal(M.walk(run, 20), null);
  assert.equal(run.apply('N').ok, false);
  assert.equal(run.apply('F').ok, false);
  assert.equal(run.apply('R').ok, false);
  assert.equal(run.commands.length, 0);
  assert.equal(run.s.t, 0);
  assert.equal(run.undo(), false);
});

test('Eksik, bozuk ve kazanıldıktan sonra süren kayıtlar reddedilir', () => {
  const room = rooms[0];
  for (const data of [null, 'E', ['F'], ['E', 9], ['RR'], [...routes[0], '.']]) {
    assert.equal(M.Run.restore(room, data), null);
  }
  assert.deepEqual(M.Run.restore(room, []), new M.Run(room));
});
