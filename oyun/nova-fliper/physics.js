/* Fixed-step rigid circle against rail segments, moving flippers and kick bumpers. */
(() => {
  'use strict';

  const R = 9;
  const STEP = 1 / 240;
  const GRAVITY = 825;
  const REST = 26 * Math.PI / 180;
  const RAISED = -30 * Math.PI / 180;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  const walls = [];
  function rail(type, points) {
    for (let i = 1; i < points.length; i++) {
      const [x1, y1] = points[i - 1];
      const [x2, y2] = points[i];
      walls.push({x1, y1, x2, y2, type});
    }
  }
  function roundCorner(cx, cy, radius, a, b) {
    const points = [];
    for (let i = 0; i <= 12; i++) {
      const theta = a + (b - a) * i / 12;
      points.push([cx + radius * Math.cos(theta), cy + radius * Math.sin(theta)]);
    }
    return points;
  }
  rail('rail', [[25, 569], [25, 154]]);
  rail('rail', roundCorner(149, 154, 124, Math.PI, 1.5 * Math.PI));
  rail('rail', [[149, 30], [441, 30]]);
  rail('rail', roundCorner(441, 165, 135, -Math.PI / 2, 0));
  rail('rail', [[576, 165], [576, 745]]);
  rail('lane', [[520, 169], [520, 744]]);
  rail('return', [[25, 569], [43, 611], [76, 637], [151, 682], [166, 687]]);
  rail('return', [[520, 569], [501, 611], [468, 637], [393, 682], [378, 687]]);
  const slings = [
    {points: [[91, 545], [91, 601], [162, 643]]},
    {points: [[453, 545], [453, 601], [382, 643]]}
  ];
  const gate = {x1: 511, y1: 179, x2: 575, y2: 110};
  const geometry = {width: 600, height: 800, walls, slings, gate, ballRadius: R, launcher: {x: 555, y: 709}};
  const features = new WeakMap();
  function tableFeatures(table) {
    if (!features.has(table)) {
      const guides = table.guides.map(([x1, y1, x2, y2]) => ({x1, y1, x2, y2}));
      const slingEdges = slings.map(({points}) => points.map(([x1,y1], i) => {
        const [x2, y2] = points[(i + 1) % points.length];
        return {x1, y1, x2, y2};
      }));
      features.set(table, {guides, slingEdges});
    }
    return features.get(table);
  }

  function newFlipper(side) {
    const left = side === 'left';
    const x1 = left ? 166 : 378;
    const angle = left ? REST : Math.PI - REST;
    return {side, x1, y1: 687, x2: x1 + 93 * Math.cos(angle), y2: 687 + 93 * Math.sin(angle),
      r: 11, tipRadius: 8, active: false, angle, omega: 0};
  }

  class Game {
    constructor(table) {
      this.table = table;
      this.geometry = geometry;
      this.features = tableFeatures(table);
      this.score = 0;
      this.combo = 1;
      this.ballNo = 1;
      this.phase = 'ready';
      this.ball = {x: geometry.launcher.x, y: geometry.launcher.y, vx: 0, vy: 0};
      this.lights = table.lights.map(() => false);
      this.lightFlash = table.lights.map(() => 0);
      this.bumperFlash = table.bumpers.map(() => 0);
      this.slingFlash = [0, 0];
      this.lightBankFlash = 0;
      this.flippers = [newFlipper('left'), newFlipper('right')];
      this.events = [];
      this._clock = 0;
      this._timeLeft = 0;
      this._lastScoreTime = -Infinity;
      this._chain = 0;
      this._savesLeft = 1;
      this._drainCooldown = 0;
      this._lastBumper = table.bumpers.map(() => -Infinity);
      this._lastSling = [-Infinity, -Infinity];
      this._slingRun = 0;
      this._slingQuietUntil = 0;
      this._lastFlip = [-Infinity, -Infinity];
      this._insideLight = table.lights.map(() => false);
      this._lastMotion = {x: this.ball.x, y: this.ball.y, t: 0};
      this._gateClosed = false;
      this._launchTime = 0;
    }

    takeEvents() {
      const events = this.events;
      this.events = [];
      return events;
    }

    _event(type, details = {}) {
      this.events.push({type, x: this.ball.x, y: this.ball.y, base: 0, points: 0, ...details});
    }

    launch(power = 0.75) {
      if (this.phase !== 'ready') return false;
      const strength = Number.isFinite(power) ? clamp(power, 0, 1) : 0.75;
      this.phase = 'playing';
      this._plunge(strength);
      return true;
    }

    _plunge(strength) {
      this._launchTime = this._clock;
      this._gateClosed = false;
      this._drainCooldown = this._clock + 0.3;
      Object.assign(this.ball, {x: 555, y: 709, vx: 0, vy: -(1125 + 445 * strength)});
      this._lastMotion = {x: 555, y: 709, t: this._clock};
      this._insideLight.fill(false);
      this._slingRun = 0;
      this._slingQuietUntil = 0;
      this._event('launch', {power: strength});
    }

    flip(side, pressed) {
      if (side !== 'left' && side !== 'right') return false;
      if (this.phase === 'won' || this.phase === 'lost') return false;
      const flipper = this.flippers[side === 'left' ? 0 : 1];
      flipper.active = !!pressed;
      return true;
    }

    tick(seconds) {
      if (!Number.isFinite(seconds) || seconds <= 0) return;
      // A background-tab pause cannot consume the remaining balls in a single frame.
      this._timeLeft += Math.min(seconds, 0.25);
      while (this._timeLeft >= STEP - 1e-12) {
        this._timeLeft -= STEP;
        this._clock += STEP;
        this._step();
      }
    }

    _moveFlippers() {
      for (const f of this.flippers) {
        const a = f.active ? RAISED : REST;
        const goal = f.side === 'left' ? a : Math.PI - a;
        const speed = f.active ? 12.5 : 5.6;
        const diff = clamp(goal - f.angle, -speed * STEP, speed * STEP);
        f.omega = diff / STEP;
        f.angle += diff;
        f.x2 = f.x1 + 93 * Math.cos(f.angle);
        f.y2 = f.y1 + 93 * Math.sin(f.angle);
      }
    }

    _step() {
      this._moveFlippers();
      for (const flashes of [this.lightFlash, this.bumperFlash, this.slingFlash]) {
        for (let i = 0; i < flashes.length; i++) flashes[i] = Math.max(0, flashes[i] - STEP * 2.8);
      }
      this.lightBankFlash = Math.max(0, this.lightBankFlash - STEP * 1.5);
      if (this.phase !== 'playing') return;
      if (this.combo !== 1 && this._clock - this._lastScoreTime > 3.5) this.combo = 1;

      const b = this.ball;
      b.vy += GRAVITY * STEP;
      const drag = 1 - 0.060 * STEP;
      b.vx *= drag;
      b.vy *= drag;
      const speed = Math.hypot(b.vx, b.vy);
      if (speed > 1590) { b.vx *= 1590 / speed; b.vy *= 1590 / speed; }
      b.x += b.vx * STEP;
      b.y += b.vy * STEP;

      if (b.x < 500) this._gateClosed = true;
      for (const wall of walls) this._segment(wall, 2.4, 0.77);
      if (this._gateClosed) this._segment(gate, 1.8, 0.62);
      for (const guide of this.features.guides) this._segment(guide, 3.2, 0.79);
      this._hitSlings();
      this._hitFlippers();
      this._hitBumpers();
      if (this.phase !== 'playing') return;
      this._rollLights();
      if (this.phase !== 'playing') return;
      if (b.y > 741 && b.x > 521) {
        this._plunge(0.72);
      } else if (b.y > 755 && this._clock >= this._drainCooldown) {
        this._drain();
      } else {
        this._freeStalledBall();
      }
    }

    // Each contact uses the local surface velocity. This naturally distinguishes
    // a ball resting on a raised bat from one being struck by a rising bat.
    _segment(seg, radius, rebound, flipper = null) {
      const b = this.ball;
      const dx = seg.x2 - seg.x1, dy = seg.y2 - seg.y1;
      const len2 = dx * dx + dy * dy;
      const u = len2 ? clamp(((b.x - seg.x1) * dx + (b.y - seg.y1) * dy) / len2, 0, 1) : 0;
      const ox = dx * u, oy = dy * u;
      const ex = b.x - seg.x1 - ox, ey = b.y - seg.y1 - oy;
      const radiusAt = flipper ? radius + (flipper.tipRadius - radius) * u : radius;
      const need = R + radiusAt;
      const dist2 = ex * ex + ey * ey;
      if (dist2 >= need * need) return null;
      const dist = Math.sqrt(dist2);
      const nx = dist > 1e-7 ? ex / dist : 0, ny = dist > 1e-7 ? ey / dist : -1;
      b.x += nx * (need - dist + 0.015);
      b.y += ny * (need - dist + 0.015);
      const svx = flipper ? -flipper.omega * oy : 0;
      const svy = flipper ? flipper.omega * ox : 0;
      const approach = (b.vx - svx) * nx + (b.vy - svy) * ny;
      if (approach >= 0) return null;
      const impulse = -(1 + rebound) * approach;
      b.vx += impulse * nx;
      b.vy += impulse * ny;
      return {nx, ny, impact: -approach};
    }

    _hitSlings() {
      this.features.slingEdges.forEach((edges, i) => {
        edges.forEach((seg, j) => {
          const hit = this._segment(seg, 3.6, 0.77);
          if (j !== 2 || !hit || hit.impact < 12 || this._clock < this._slingQuietUntil ||
              this._clock - this._lastSling[i] < 0.22) return;
          if (this._clock - Math.max(...this._lastSling) > 2) this._slingRun = 0;
          this._lastSling[i] = this._clock;
          // Let gravity break a stable left/right ricochet before rearming the coils.
          if (++this._slingRun === 6) {
            this._slingQuietUntil = this._clock + 1.6;
            this._slingRun = 0;
          }
          this.ball.vx += 165 * hit.nx;
          this.ball.vy += 165 * hit.ny - 95;
          this.slingFlash[i] = 1;
          this._event('sling', {index: i});
        });
      });
    }

    _hitFlippers() {
      this.flippers.forEach((f, i) => {
        const hit = this._segment(f, f.r, f.active && Math.abs(f.omega) > 0 ? 0.84 : 0.38, f);
        if (hit && hit.impact > 80 && this._clock - this._lastFlip[i] > 0.13) {
          this._lastFlip[i] = this._clock;
          this._slingRun = 0;
          this._event('flipper', {side: f.side, index: i});
        }
      });
    }

    _hitBumpers() {
      const b = this.ball;
      for (let i = 0; i < this.table.bumpers.length; i++) {
        const [x, y, radius, points] = this.table.bumpers[i];
        const dx = b.x - x, dy = b.y - y, need = R + radius;
        const d2 = dx * dx + dy * dy;
        if (d2 >= need * need) continue;
        const d = Math.sqrt(d2);
        const nx = d > 0 ? dx / d : 0, ny = d > 0 ? dy / d : -1;
        b.x = x + nx * (need + 0.04); b.y = y + ny * (need + 0.04);
        const approach = b.vx * nx + b.vy * ny;
        if (approach >= 0) continue;
        const armed = this._clock - this._lastBumper[i] > 0.19;
        const bounce = armed ? Math.max(445, Math.abs(approach) * 0.88 + 120) : -approach * 0.72;
        b.vx += (bounce - approach) * nx;
        b.vy += (bounce - approach) * ny;
        if (!armed) continue;
        this._lastBumper[i] = this._clock;
        this.bumperFlash[i] = 1;
        this._award('bumper', points, {index: i, x, y});
        if (this.phase !== 'playing') return;
      }
    }

    _rollLights() {
      for (let i = 0; i < this.table.lights.length; i++) {
        const [x, y, points] = this.table.lights[i];
        const inside = Math.hypot(this.ball.x - x, this.ball.y - y) < 21;
        const entered = inside && !this._insideLight[i];
        this._insideLight[i] = inside;
        if (!entered || this.lights[i]) continue;
        this.lights[i] = true;
        this.lightFlash[i] = 1;
        const fullBank = this.lights.every(Boolean);
        this._award('light', points, {index: i, x, y});
        if (this.phase !== 'playing') return;
        if (fullBank) {
          this.lights.fill(false);
          this.lightBankFlash = 1;
          this._award('bank', this.table.bankBonus || 400, {x, y});
          if (this.phase !== 'playing') return;
        }
      }
    }

    _award(type, base, details) {
      this._slingRun = 0;
      this._chain = this._clock - this._lastScoreTime <= 3.5 ? this._chain + 1 : 1;
      this._lastScoreTime = this._clock;
      this.combo = Math.min(4, 1 + Math.floor((this._chain - 1) / 3));
      const points = Math.round(base * this.combo);
      this.score += points;
      this._event(type, {...details, base, points, combo: this.combo});
      if (this.score >= this.table.goal) {
        this.phase = 'won';
        this._event('won', {score: this.score});
      }
    }

    _drain() {
      if (this._savesLeft && this._clock - this._launchTime <= 5.0) {
        this._savesLeft--;
        this._event('save');
        this._plunge(0.63);
        return;
      }
      this._event('drain', {ballNo: this.ballNo});
      this.combo = 1;
      this._chain = 0;
      this._lastScoreTime = -Infinity;
      if (this.ballNo === 3) {
        this.phase = 'lost';
        this._event('lost', {score: this.score});
        return;
      }
      this.ballNo++;
      this.phase = 'ready';
      this._savesLeft = 1;
      Object.assign(this.ball, {x: 555, y: 709, vx: 0, vy: 0});
    }

    _freeStalledBall() {
      const b = this.ball, p = this._lastMotion;
      if (Math.hypot(b.x - p.x, b.y - p.y) > 31) {
        p.x = b.x; p.y = b.y; p.t = this._clock;
        return;
      }
      if (this._clock - p.t < 3.8) return;
      // A ball intentionally cradled on a held flipper stays under player control.
      if (this.flippers.some(f => f.active && Math.hypot(b.x - f.x1, b.y - f.y1) < 99)) return;
      b.vx += b.x < 272 ? 155 : -155;
      b.vy = -330;
      p.t = this._clock;
      this._event('nudge');
    }
  }

  globalThis.NovaPhysics = {Game, geometry};
})();
