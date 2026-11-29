'use strict';

const Panayir = (() => {
  const W = 460,
    H = 730,
    R = 8,
    DT = 1 / 240;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const bumpers = [
    { x: 125, y: 192, r: 25, color: '#e97a4e' },
    { x: 290, y: 192, r: 25, color: '#60c4b7' },
    { x: 208, y: 270, r: 25, color: '#f5c263' },
  ];
  const lanes = [104, 207, 310].map((x, i) => ({ x, y: 111, r: 23, letter: ['P', 'A', 'N'][i] }));
  const gates = [
    { x: 79, y: 333, r: 29 },
    { x: 341, y: 333, r: 29 },
  ];
  const gong = { x: 208, y: 379, r: 23 };
  const rails = [];
  function railPath(points, kind = 'wall', radius = 3) {
    for (let i = 1; i < points.length; i++) {
      const [x, y] = points[i - 1],
        [u, v] = points[i];
      rails.push({ x, y, u, v, r: radius, kind });
    }
  }
  railPath([
    [20, 548],
    [20, 164],
    [25, 127],
    [42, 91],
    [72, 61],
    [115, 41],
    [161, 31],
    [272, 31],
    [321, 36],
    [359, 49],
    [388, 75],
    [405, 109],
    [408, 142],
    [408, 548],
  ]);
  railPath([
    [20, 548],
    [31, 573],
    [58, 593],
    [109, 614],
    [124, 622],
  ]);
  railPath([
    [408, 548],
    [395, 573],
    [366, 593],
    [316, 614],
    [299, 622],
  ]);
  railPath(
    [
      [157, 91],
      [154, 127],
    ],
    'post',
    4,
  );
  railPath(
    [
      [258, 91],
      [261, 127],
    ],
    'post',
    4,
  );
  railPath(
    [
      [51, 425],
      [52, 475],
      [57, 510],
    ],
    'guide',
  );
  railPath(
    [
      [376, 425],
      [375, 475],
      [370, 510],
    ],
    'guide',
  );
  railPath(
    [
      [58, 451],
      [70, 517],
      [130, 551],
      [58, 451],
    ],
    'sling',
    4,
  );
  railPath(
    [
      [365, 451],
      [353, 517],
      [293, 551],
      [365, 451],
    ],
    'sling',
    4,
  );
  railPath(
    [
      [34, 247],
      [43, 271],
    ],
    'target',
    5,
  );
  railPath(
    [
      [390, 247],
      [380, 271],
    ],
    'target',
    5,
  );
  const pivots = [
    { x: 121, y: 631, rest: 0.44, up: -0.56 },
    { x: 302, y: 631, rest: Math.PI - 0.44, up: Math.PI + 0.56 },
  ];
  const length = 78;
  const stages = [
    { name: 'Fener alayı', goal: 'Üç farklı renkli tampona vur.', short: 'Fenerler', max: 3 },
    { name: 'Dönme dolap', goal: 'Turkuaz yan geçitlerden üç kez geç.', short: 'Kabinler', max: 6 },
    { name: 'Gece gongu', goal: 'Ortadaki yanan gonga vur.', short: 'Gong hazır', max: 1 },
    {
      name: 'Büyük final',
      goal: 'Birden çok top varken tamponlardan büyük ödül topla.',
      short: 'Çoklu top',
      max: 3,
    },
  ];
  const scoreTypes = { bumper: 350, gate: 450, gong: 250, lane: 200, target: 250, sling: 70 };
  function initial(mode = 'classic', seed = Date.now() >>> 0) {
    return {
      v: 1,
      mode,
      seed: seed >>> 0,
      id: Date.now().toString(36) + '-' + (seed >>> 0).toString(36),
      phase: 'ready',
      ballNo: 1,
      score: 0,
      elapsed: 0,
      timeLeft: 90,
      started: false,
      balls: [],
      serial: 0,
      flip: pivots.map((p) => ({ angle: p.rest, omega: 0 })),
      held: [false, false],
      pulling: false,
      power: 0,
      stage: 0,
      lights: [false, false, false],
      cabins: 0,
      lanes: [false, false, false],
      mult: 1,
      skillLane: 1,
      saver: 0,
      wait: 0,
      autoServe: false,
      tilt: 0,
      heat: 0,
      nudgeCool: 0,
      combo: 0,
      comboTime: 0,
      maxCombo: 0,
      finals: 0,
      jackpots: 0,
      skillShots: 0,
      launches: 0,
      ballBonus: 0,
      bestShot: 0,
      message: 'Yayı basılı tut, sonra bırak.',
      messageTime: 3,
    };
  }
  const random = (s) => {
    s.seed = (Math.imul(s.seed, 1664525) + 1013904223) >>> 0;
    return s.seed / 4294967296;
  };
  function makeBall(s, x, y, vx = 0, vy = 0) {
    return { id: ++s.serial, x, y, vx, vy, guide: null, cool: {}, inside: {}, still: 0, skill: 0 };
  }
  function pathAt(t, power) {
    const end = 311 - 208 * power;
    if (t < 0.58) return { x: 435, y: 632 + ((142 - 632) * t) / 0.58 };
    if (t < 0.81) {
      const a = (((t - 0.58) / 0.23) * Math.PI) / 2;
      return { x: 350 + 85 * Math.cos(a), y: 142 - 85 * Math.sin(a) };
    }
    const a = (t - 0.81) / 0.19;
    return { x: 350 + (end - 350) * (1 - Math.pow(1 - a, 1.35)), y: 57 + 17 * a * a };
  }
  function emit(g, type, x, y, n = 0) {
    g.notify({ type, x, y, n });
  }
  function notice(g, text, seconds = 2) {
    g.s.message = text;
    g.s.messageTime = seconds;
  }
  function award(g, n, x, y, type, combo = false) {
    const s = g.s;
    if (s.tilt > 0) return 0;
    if (combo) {
      s.combo = s.comboTime > 0 ? Math.min(9, s.combo + 1) : 1;
      s.comboTime = 2.4;
      s.maxCombo = Math.max(s.maxCombo, s.combo);
    }
    const points = Math.round(n * s.mult + (combo ? Math.max(0, s.combo - 1) * 35 : 0));
    s.score += points;
    s.ballBonus += combo ? 25 : 5;
    s.bestShot = Math.max(s.bestShot, points);
    emit(g, type, x, y, points);
    return points;
  }
  function trigger(g, b, type, index = 0) {
    const s = g.s;
    if (s.tilt > 0) return;
    const obj =
      type === 'bumper'
        ? bumpers[index]
        : type === 'gate'
          ? gates[index]
          : type === 'lane'
            ? lanes[index]
            : type === 'gong'
              ? gong
              : b;
    const { x, y } = obj;
    if (type !== 'sling') b.slingRun = 0;
    award(g, scoreTypes[type], x, y, type, type === 'bumper' || type === 'gate' || type === 'gong');
    if (type === 'lane') {
      if (b.skill > 0 && index === s.skillLane) {
        s.skillShots++;
        award(g, 1800, x, y, 'skill');
        notice(g, 'Usta atış! Işıklı harfi tutturdun.');
      }
      b.skill = 0;
      s.lanes[index] = true;
      if (s.lanes.every(Boolean)) {
        s.mult = Math.min(4, s.mult + 1);
        s.lanes.fill(false);
        award(g, 600, x, y, 'lanes');
        notice(g, 'PAN tamamlandı · Çarpan ×' + s.mult);
      }
    } else if (type === 'bumper') {
      if (s.stage === 0) {
        s.lights[index] = true;
        if (s.lights.every(Boolean)) {
          s.stage = 1;
          award(g, 1500, x, y, 'show');
          notice(g, 'Fenerler yandı! Şimdi yan geçitleri bul.', 3);
        }
      } else if (s.stage === 3 && s.balls.length > 1) {
        s.jackpots++;
        award(g, 1800 + Math.min(s.jackpots, 12) * 250, x, y, 'jackpot');
        notice(g, 'Büyük ödül!');
      }
    } else if (type === 'gate' && s.stage === 1) {
      s.cabins = Math.min(6, s.cabins + 2);
      emit(g, 'wheel', x, y, s.cabins);
      if (s.cabins === 6) {
        s.stage = 2;
        award(g, 1800, x, y, 'show');
        notice(g, 'Altı kabin de yanıyor. Ortadaki gonga vur!', 3);
      }
    } else if (type === 'gong' && s.stage === 2) {
      s.stage = 3;
      s.finals++;
      s.saver = 4.5;
      award(g, 3500, x, y, 'finale');
      notice(g, 'Büyük final · Üç top oyunda!', 3.3);
      for (const [dx, vel] of [
        [-55, -140],
        [55, 140],
      ]) {
        const extra = makeBall(s, gong.x + dx, gong.y - 42, vel, -340);
        extra.cool.gong = 0.35;
        s.balls.push(extra);
      }
    }
  }
  function end(g, reason) {
    const s = g.s;
    if (s.phase === 'over') return;
    s.score += s.ballBonus * s.mult;
    s.ballBonus = 0;
    s.phase = 'over';
    s.balls = [];
    s.held = [false, false];
    s.pulling = false;
    notice(g, reason, 5);
    emit(g, 'over', 210, 370, s.score);
  }
  function launch(g, power, returned = false) {
    const s = g.s;
    if (s.phase !== 'ready' && !(returned && s.phase === 'between')) return false;
    const q = clamp(power, 0, 1);
    const b = makeBall(s, 435, 632);
    b.guide = { t: 0, q };
    b.skill = returned ? 0 : 2.7;
    s.balls = [b];
    s.phase = 'live';
    s.pulling = false;
    s.power = 0;
    s.started = true;
    if (!returned) {
      s.launches++;
      s.saver = 8.3;
    } else {
      s.saver = 0;
    }
    notice(g, returned ? 'Top kurtarıldı. Oyun sürüyor.' : '', returned ? 2 : 0);
    emit(g, 'launch', 435, 642, q);
    return true;
  }
  function afterDrain(g) {
    const s = g.s;
    emit(g, 'drain', 212, 690);
    if (s.balls.length) {
      if (s.stage === 3 && s.balls.length === 1) {
        s.stage = 0;
        s.lights.fill(false);
        s.cabins = 0;
        notice(g, 'Final tamamlandı. Yeni fener alayı başladı.');
      }
      return;
    }
    if (s.stage === 3) {
      s.stage = 0;
      s.lights.fill(false);
      s.cabins = 0;
    }
    if (s.saver > 0 && s.tilt <= 0) {
      s.phase = 'between';
      s.autoServe = true;
      s.wait = 0.8;
      s.saver = 0;
      notice(g, 'Kurtarma kapısı topu yakaladı.');
      return;
    }
    const bonus = s.ballBonus * s.mult;
    s.score += bonus;
    s.ballBonus = 0;
    s.combo = 0;
    s.comboTime = 0;
    if (s.mode === 'classic' && s.ballNo >= 3) {
      end(g, 'Üç top tamamlandı.');
      return;
    }
    s.ballNo++;
    s.mult = 1;
    s.lanes.fill(false);
    s.phase = 'between';
    s.autoServe = false;
    s.wait = 0.95;
    s.tilt = 0;
    s.heat = 0;
    s.skillLane = Math.floor(random(s) * 3);
    notice(g, 'Tur bonusu +' + bonus + ' · Yeni top hazır.', 2.5);
  }
  function closest(x, y, u, v, b) {
    const dx = u - x,
      dy = v - y;
    const t = clamp(((b.x - x) * dx + (b.y - y) * dy) / (dx * dx + dy * dy || 1), 0, 1);
    return { x: x + t * dx, y: y + t * dy, t };
  }
  function bounce(b, x, y, r, restitution, sx = 0, sy = 0) {
    let dx = b.x - x,
      dy = b.y - y;
    const d = Math.hypot(dx, dy);
    if (d >= R + r) return null;
    const nx = d > 0.001 ? dx / d : 0,
      ny = d > 0.001 ? dy / d : -1;
    b.x = x + nx * (R + r + 0.025);
    b.y = y + ny * (R + r + 0.025);
    const vn = (b.vx - sx) * nx + (b.vy - sy) * ny;
    if (vn < 0) {
      b.vx -= (1 + restitution) * vn * nx;
      b.vy -= (1 + restitution) * vn * ny;
    }
    return { nx, ny, impact: -vn };
  }
  function flippers(g, dt) {
    g.s.flip.forEach((f, i) => {
      const on = g.s.held[i] && !g.s.tilt,
        goal = on ? pivots[i].up : pivots[i].rest;
      const d = clamp(goal - f.angle, -dt * (on ? 18 : 9), dt * (on ? 18 : 9));
      f.angle += d;
      f.omega = d / dt;
    });
  }
  function hitFlipper(b, s, i) {
    const p = pivots[i],
      f = s.flip[i],
      dx = Math.cos(f.angle) * length,
      dy = Math.sin(f.angle) * length;
    const q = closest(p.x, p.y, p.x + dx, p.y + dy, b),
      radius = 10 - 4 * q.t;
    const hit = bounce(b, q.x, q.y, radius, 0.34, -f.omega * (q.y - p.y), f.omega * (q.x - p.x));
    if (hit && Math.abs(f.omega) > 1) b.slingRun = 0;
  }
  function locked(b, id, delay) {
    if (b.cool[id] > 0) return true;
    b.cool[id] = delay;
    return false;
  }
  function sensor(g, b, o, id, type, index) {
    const inside = Math.hypot(b.x - o.x, b.y - o.y) < o.r;
    if (inside && !b.inside[id] && !locked(b, id, 0.42)) trigger(g, b, type, index);
    b.inside[id] = inside;
  }
  function advanceBall(g, b, dt) {
    const s = g.s;
    for (const id in b.cool) {
      b.cool[id] -= dt;
      if (b.cool[id] <= 0) delete b.cool[id];
    }
    if (b.guide) {
      const z = b.guide;
      z.t += dt * (1.18 + z.q * 0.4);
      if (z.t < 1) {
        Object.assign(b, pathAt(z.t, z.q));
        return;
      }
      Object.assign(b, pathAt(1, z.q));
      b.vx = -40 + random(s) * 76;
      b.vy = 190 + 65 * z.q;
      b.guide = null;
      return;
    }
    b.skill = Math.max(0, b.skill - dt);
    b.vy += 640 * dt;
    const drag = Math.exp(-0.081 * dt);
    b.vx *= drag;
    b.vy *= drag;
    const speed = Math.hypot(b.vx, b.vy);
    if (speed > 1100) {
      b.vx *= 1100 / speed;
      b.vy *= 1100 / speed;
    }
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    for (const [i, o] of rails.entries()) {
      const q = closest(o.x, o.y, o.u, o.v, b);
      const c = bounce(b, q.x, q.y, o.r, o.kind === 'sling' ? 0.77 : 0.57);
      if (!c || c.impact < 28 || locked(b, 'r' + i, 0.16)) continue;
      if (o.kind === 'sling' && !locked(b, 'sling', 0.2)) {
        b.slingRun = (b.slingRun || 0) + 1;
        const kick = b.slingRun < 4 ? 108 : 18,
          scatter = (random(s) - 0.5) * 52;
        b.vx += c.nx * kick - c.ny * scatter;
        b.vy += c.ny * kick + c.nx * scatter;
        trigger(g, b, 'sling');
      } else if (o.kind === 'target' && !locked(b, 'target', 0.2)) {
        trigger(g, b, 'target');
      } else if (c.impact > 170) emit(g, 'rail', b.x, b.y, c.impact);
    }
    for (let i = 0; i < 2; i++) hitFlipper(b, s, i);
    for (const [i, o] of bumpers.entries()) {
      const c = bounce(b, o.x, o.y, o.r, 0.88);
      if (c && !locked(b, 'b' + i, 0.12)) {
        const push = Math.max(0, 400 - (b.vx * c.nx + b.vy * c.ny));
        b.vx += c.nx * push;
        b.vy += c.ny * push;
        b.vx += (random(s) - 0.5) * 28;
        trigger(g, b, 'bumper', i);
      }
    }
    const c = bounce(b, gong.x, gong.y, gong.r, 0.78);
    if (c && !locked(b, 'gong', 0.2)) {
      b.vx += c.nx * 95;
      b.vy += c.ny * 95;
      trigger(g, b, 'gong');
    }
    gates.forEach((o, i) => sensor(g, b, o, 'g' + i, 'gate', i));
    lanes.forEach((o, i) => sensor(g, b, o, 'l' + i, 'lane', i));
    if (Math.hypot(b.vx, b.vy) < 18 && (b.y < 570 || !s.held.some(Boolean))) b.still += dt;
    else b.still = 0;
    if (b.still > 1.6) {
      b.vx += (b.x < 210 ? 1 : -1) * 115;
      b.vy -= 115;
      b.still = 0;
    }
  }
  function ballPair(a, b) {
    if (a.guide || b.guide) return;
    const dx = b.x - a.x,
      dy = b.y - a.y,
      d = Math.hypot(dx, dy);
    if (!d || d >= R * 2) return;
    const nx = dx / d,
      ny = dy / d,
      o = (R * 2 - d) / 2 + 0.01;
    a.x -= nx * o;
    a.y -= ny * o;
    b.x += nx * o;
    b.y += ny * o;
    const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
    if (rel >= 0) return;
    const imp = -rel * 0.9;
    a.vx -= imp * nx;
    a.vy -= imp * ny;
    b.vx += imp * nx;
    b.vy += imp * ny;
  }
  class Game {
    constructor(mode = 'classic', seed, notify = () => {}) {
      this.s = initial(mode, seed);
      this.notify = notify;
      this.acc = 0;
    }
    setFlipper(i, down) {
      if (this.s.phase === 'over' || this.s.held[i] === down) return;
      this.s.held[i] = down;
      if (down && !this.s.tilt) {
        const s = this.s;
        if (s.phase === 'live') {
          const l = s.lanes;
          s.lanes = i ? [l[2], l[0], l[1]] : [l[1], l[2], l[0]];
        }
        emit(this, 'flipper', pivots[i].x, pivots[i].y, i);
      }
    }
    pull(down) {
      const s = this.s;
      if (s.phase !== 'ready') return false;
      if (down) {
        if (s.pulling) return false;
        s.power = 0;
        s.pulling = true;
        return true;
      }
      if (!s.pulling) return false;
      return launch(this, s.power);
    }
    releaseControls() {
      this.s.held = [false, false];
      this.s.pulling = false;
      this.s.power = 0;
    }
    nudge() {
      const s = this.s;
      if (s.phase !== 'live' || s.tilt || s.nudgeCool > 0) return false;
      s.nudgeCool = 0.28;
      s.heat += 1;
      if (s.heat >= 2.45) {
        s.tilt = 3.2;
        s.saver = 0;
        notice(this, 'TİLT! Paletler kısa süre kilitli.', 3.2);
        emit(this, 'tilt', 210, 530);
        return true;
      }
      for (const b of s.balls)
        if (!b.guide) {
          b.vx += b.x < 211 ? 110 : -110;
          b.vy -= 100;
        }
      notice(this, s.heat > 1.55 ? 'Son uyarı · Masayı dinlendir.' : 'Masa sarsıldı.', 1.25);
      emit(this, 'nudge', 210, 520);
      return true;
    }
    advance(seconds) {
      this.acc += Math.min(0.2, Math.max(0, seconds));
      while (this.acc + 1e-10 >= DT) {
        this.acc -= DT;
        this.step(DT);
      }
    }
    step(dt) {
      const s = this.s;
      if (s.phase === 'over') return;
      s.elapsed += dt;
      s.messageTime = Math.max(0, s.messageTime - dt);
      s.heat = Math.max(0, s.heat - dt * 0.33);
      s.tilt = Math.max(0, s.tilt - dt);
      s.nudgeCool = Math.max(0, s.nudgeCool - dt);
      s.comboTime = Math.max(0, s.comboTime - dt);
      if (!s.comboTime) s.combo = 0;
      flippers(this, dt);
      if (s.mode === 'sprint' && s.started) {
        s.timeLeft = Math.max(0, s.timeLeft - dt);
        if (!s.timeLeft) {
          end(this, '90 saniye tamamlandı.');
          return;
        }
      }
      if (s.phase === 'ready') {
        if (s.pulling) s.power = Math.min(1, s.power + dt * 0.85);
        return;
      }
      if (s.phase === 'between') {
        s.wait -= dt;
        if (s.wait <= 0) {
          if (s.autoServe) {
            s.autoServe = false;
            launch(this, 0.45, true);
          } else {
            s.phase = 'ready';
            s.power = 0;
            if (s.mode === 'sprint') launch(this, 0.25 + random(s) * 0.65);
          }
        }
        return;
      }
      s.saver = Math.max(0, s.saver - dt);
      const starting = s.balls.slice();
      for (const b of starting) advanceBall(this, b, dt);
      for (let i = 0; i < s.balls.length; i++)
        for (let j = 0; j < i; j++) ballPair(s.balls[i], s.balls[j]);
      const before = s.balls.length;
      s.balls = s.balls.filter((b) => b.y < H + 12 && b.x > -30 && b.x < W + 30);
      if (s.balls.length !== before) afterDrain(this);
    }
    static restore(s, notify) {
      if (
        !s ||
        s.v !== 1 ||
        !['classic', 'sprint'].includes(s.mode) ||
        !['ready', 'live', 'between'].includes(s.phase) ||
        !Array.isArray(s.balls) ||
        s.balls.length > 3
      )
        return null;
      const ints = (v, min, max) => Number.isSafeInteger(v) && v >= min && v <= max;
      if (
        !ints(s.score, 0, Number.MAX_SAFE_INTEGER) ||
        !ints(s.stage, 0, 3) ||
        !ints(s.ballNo, 1, 9999) ||
        !ints(s.mult, 1, 4) ||
        typeof s.id !== 'string' ||
        !['lights', 'lanes'].every(
          (k) =>
            Array.isArray(s[k]) && s[k].length === 3 && s[k].every((v) => typeof v === 'boolean'),
        ) ||
        s.flip?.length !== 2 ||
        !s.flip.every((f) => Number.isFinite(f.angle))
      )
        return null;
      for (const k of [
        'elapsed',
        'timeLeft',
        'seed',
        'serial',
        'cabins',
        'skillLane',
        'saver',
        'wait',
        'tilt',
        'heat',
        'nudgeCool',
        'combo',
        'comboTime',
        'maxCombo',
        'finals',
        'jackpots',
        'skillShots',
        'launches',
        'ballBonus',
        'bestShot',
        'messageTime',
      ])
        if (!Number.isFinite(s[k])) return null;
      if (
        !s.balls.every(
          (b) =>
            b &&
            [b.id, b.x, b.y, b.vx, b.vy, b.still, b.skill].every(Number.isFinite) &&
            b.cool &&
            b.inside &&
            (!b.guide || [b.guide.t, b.guide.q].every(Number.isFinite)),
        )
      )
        return null;
      if ((s.phase === 'live') !== Boolean(s.balls.length)) return null;
      const g = new Game(s.mode, s.seed, notify);
      g.s = s;
      g.releaseControls();
      return g;
    }
  }
  function progress(s) {
    return [s.lights.filter(Boolean).length, s.cabins, 0, s.balls.length][s.stage];
  }
  return {
    W,
    H,
    R,
    DT,
    rails,
    pivots,
    length,
    bumpers,
    gates,
    lanes,
    gong,
    stages,
    Game,
    progress,
    clamp,
    pathAt,
  };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = Panayir;
