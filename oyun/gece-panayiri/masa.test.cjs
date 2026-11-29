'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const M = require('./masa');
function frames(game, n) {
  for (let i = 0; i < n; i++) game.advance(1 / 60);
}
function start(power = 0.5, seed = 1, mode = 'classic', notify = () => {}) {
  const g = new M.Game(mode, seed, notify);
  g.pull(true);
  frames(g, Math.round((power / 0.85) * 60));
  g.pull(false);
  return g;
}
function until(g, check, seconds = 40, pilot = null) {
  for (let i = 0; i < seconds * 60; i++) {
    if (check(g.s)) return true;
    if (pilot) pilot(g);
    g.advance(1 / 60);
  }
  return check(g.s);
}
function flipAtApproach(g) {
  const s = g.s;
  for (let i = 0; i < 2; i++) {
    const b = s.balls.find(
      (b) =>
        !b.guide &&
        (i ? b.x > 208 && b.x < 328 : b.x > 90 && b.x < 215) &&
        b.y > 602 &&
        b.y < 675 &&
        b.vy > 20,
    );
    const up = i ? s.flip[i].angle > Math.PI + 0.15 : s.flip[i].angle < -0.15;
    g.setFlipper(i, Boolean(b && !up));
  }
}
test('Spring strength selects a different top lane and the indicated lane pays a skill shot', () => {
  for (const [power, lane] of [
    [0.02, 2],
    [0.5, 1],
    [0.98, 0],
  ]) {
    const ev = [],
      g = start(power, 4, 'classic', (e) => ev.push(e));
    assert.ok(until(g, () => ev.some((e) => e.type === 'lane'), 2));
    assert.equal(ev.find((e) => e.type === 'lane').x, M.lanes[lane].x);
    assert.equal(g.s.skillShots, lane === 1 ? 1 : 0);
  }
});
test('The flipper can cradle a ball and two release timings make different shots', () => {
  const g = start();
  const b = g.s.balls[0];
  Object.assign(b, { x: 142, y: 555, vx: -30, vy: 70, guide: null });
  g.setFlipper(0, true);
  frames(g, 240);
  assert.ok(b.y > 600 && b.y < 620 && Math.hypot(b.vx, b.vy) < 9);
  function shot(delay) {
    const h = M.Game.restore(structuredClone(g.s), () => {});
    frames(h, delay);
    h.setFlipper(0, true);
    frames(h, 4);
    return h.s.balls[0];
  }
  const early = shot(4),
    late = shot(26);
  assert.ok(early.vy < -120 && late.vy < -650);
  assert.ok(late.vx - early.vx > 70);
});
test('Ordinary play reaches all three shows, three-ball play and a physical jackpot hit', () => {
  const ev = new Set();
  const g = start(0.14, 1, 'classic', (e) => ev.add(e.type));
  const ok = until(
    g,
    (s) => s.jackpots > 0,
    180,
    (g) => {
      if (g.s.phase === 'ready') {
        if (!g.s.pulling) g.pull(true);
        if (g.s.power > 0.51) g.pull(false);
      }
      flipAtApproach(g);
    },
  );
  assert.ok(ok);
  assert.ok(g.s.finals >= 1);
  assert.equal(g.s.balls.length, 3);
  assert.ok(ev.has('wheel') && ev.has('finale') && ev.has('jackpot'));
});
test('An idle table drains across a range of launch angles and seeds and classic stops on ball three', () => {
  for (let seed = 0; seed < 32; seed++) {
    const g = start((seed + 0.4) / 32, seed);
    assert.ok(
      until(g, (s) => s.phase === 'ready' && s.ballNo === 2, 80),
      'stalled on seed ' + seed,
    );
  }
  const g = start(0.64, 9);
  assert.ok(
    until(
      g,
      (s) => s.phase === 'over',
      180,
      (g) => {
        if (g.s.phase === 'ready') {
          g.pull(true);
          g.pull(false);
        }
      },
    ),
  );
  assert.equal(g.s.ballNo, 3);
  assert.equal(g.s.balls.length, 0);
  assert.ok(g.s.score > 0);
});
test('Early drain saves once, multiball drains separately and a subsequent ordinary drain advances the ball', () => {
  const g = start();
  g.s.balls[0].guide = null;
  g.s.balls[0].y = 760;
  frames(g, 1);
  assert.ok(g.s.autoServe);
  assert.equal(g.s.ballNo, 1);
  frames(g, 60);
  assert.equal(g.s.balls.length, 1);
  assert.equal(g.s.saver, 0);
  const other = structuredClone(g.s.balls[0]);
  other.id = ++g.s.serial;
  other.guide = null;
  other.x = 200;
  other.y = 760;
  g.s.balls.push(other);
  g.s.stage = 3;
  frames(g, 1);
  assert.equal(g.s.stage, 0);
  assert.equal(g.s.balls.length, 1);
  g.s.balls[0].guide = null;
  g.s.balls[0].y = 760;
  frames(g, 65);
  assert.equal(g.s.phase, 'ready');
  assert.equal(g.s.ballNo, 2);
});
test('Sprint starts with launch, runs through feeds, and ends after 90 simulated seconds', () => {
  const g = new M.Game('sprint', 9);
  frames(g, 240);
  assert.equal(g.s.timeLeft, 90);
  g.pull(true);
  g.pull(false);
  frames(g, 89 * 60);
  assert.notEqual(g.s.phase, 'over');
  frames(g, 62);
  assert.equal(g.s.timeLeft, 0);
  assert.equal(g.s.phase, 'over');
  assert.ok(g.s.ballNo > 1);
});
test('Excess nudging disables flippers and scoring until the lockout expires', () => {
  const g = start(0.54, 1);
  g.nudge();
  frames(g, 20);
  g.nudge();
  frames(g, 20);
  g.nudge();
  assert.ok(g.s.tilt > 3);
  const score = g.s.score;
  g.setFlipper(0, true);
  frames(g, 36);
  assert.equal(g.s.flip[0].angle, M.pivots[0].rest);
  assert.equal(score, g.s.score);
  frames(g, 180);
  assert.equal(g.s.tilt, 0);
});
test('Restored games retain the same trajectory, safe inputs and scoring state', () => {
  const g = start(0.43, 16);
  frames(g, 170);
  const copy = structuredClone(g.s),
    h = M.Game.restore(copy, () => {});
  assert.ok(h);
  frames(g, 55);
  frames(h, 55);
  assert.deepEqual(g.s, h.s);
  g.setFlipper(0, true);
  const h2 = M.Game.restore(structuredClone(g.s), () => {});
  assert.equal(h2.s.held[0], false);
  assert.equal(M.Game.restore({ ...g.s, phase: 'over' }), null);
  assert.equal(M.Game.restore({ ...g.s, score: -1 }), null);
  assert.equal(M.Game.restore({ ...g.s, balls: [{}] }), null);
});
