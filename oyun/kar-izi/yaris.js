'use strict';
const KarYaris = (() => {
  const { rand, clamp, lerp, hash } = KarAtlas;
  function layout(track, day = '') {
    const random = rand(day ? hash(day + ':' + track.id) : track.seed);
    const gates = [],
      objects = [];
    const difficulty = track.region + 0.45 * (track.number - 1);
    let sign = random() < 0.5 ? -1 : 1;
    for (let i = 0; i < track.gates; i++) {
      const spacing = (track.length - 112) / (track.gates - 1);
      const z =
        54 +
        i * spacing +
        (i === 0 || i === track.gates - 1 ? 0 : (random() - 0.5) * spacing * 0.24);
      // Occasional double turns reward looking beyond the nearest gate.
      if (i % 6 !== 4 || track.id < 3) sign = -sign;
      const offset = sign * (2.3 + random() * (3.8 + 0.65 * difficulty));
      gates.push({
        z,
        x: i === 0 && track.id === 0 ? 0 : offset,
        w: 6.7 - Math.min(2.7, 0.41 * difficulty),
        status: 0,
      });
    }
    for (let z = 18; z < track.length + 245; z += 9 + random() * 8) {
      const side = random() < 0.5 ? -1 : 1;
      const kindChoice = random(),
        r = track.region;
      const kind = kindChoice < (r === 1 ? 0.44 : r === 2 ? 0.53 : 0.86) ? 'pine' : 'rock';
      objects.push({
        z,
        x: side * (16 + random() * (r === 1 ? 30 : 20)),
        kind,
        size: kind === 'pine' ? 3.1 + random() * 5.8 : 1.1 + random() * 2.0,
        variant: Math.floor(random() * 1000),
      });
      if (random() < 0.42)
        objects.push({
          z: z + random() * 7,
          x: -side * (23 + random() * 25),
          kind: 'pine',
          size: 3 + random() * 4,
          variant: Math.floor(random() * 1000),
        });
    }
    objects.push({ z: track.length - 13, x: 23, kind: 'hut', size: 5.8, variant: track.id });
    objects.push({ z: track.length * 0.42, x: -22, kind: 'lift', size: 8.5, variant: track.id });
    objects.push({ z: track.length * 0.73, x: 25, kind: 'cairn', size: 3.6, variant: track.id });
    const obstacles = [];
    if (track.id >= 2) {
      for (let i = 1; i < gates.length - 1; i += track.region >= 2 ? 2 : 3) {
        const a = gates[i],
          b = gates[i + 1],
          z = (a.z + b.z) / 2;
        const side = Math.sign(a.x + b.x) || 1;
        const o = {
          z,
          x: side * Math.max(8.6 + random() * 2.2, Math.abs(a.x + b.x) / 2 + 3.2),
          kind: track.region === 0 ? 'pine' : 'rock',
          size: track.region === 0 ? 2.9 : 1.12,
          variant: i,
          hazard: true,
          radius: 1.1,
          used: false,
        };
        objects.push(o);
        obstacles.push(o);
      }
    }
    objects.sort((a, b) => a.z - b.z);
    return { gates, objects, obstacles };
  }
  function targets(track) {
    const gold = track.length / (26.1 + track.region * 0.64) + 2.4;
    return { gold, silver: gold * 1.29 + 1 };
  }
  function create(mesh, day = '') {
    const track = mesh.track,
      plan = layout(track, day);
    return {
      mesh,
      track,
      day,
      ...plan,
      s: 0,
      x: 0,
      v: 11,
      vx: 0,
      lean: 0,
      tuck: 0,
      brake: 0,
      t: 0,
      penalty: 0,
      next: 0,
      hits: 0,
      clean: 0,
      streak: 0,
      maxStreak: 0,
      maxSpeed: 0,
      collisions: 0,
      done: false,
      ink: [],
      trace: [{ s: 0, x: 0, t: 0, lean: 0, tuck: 0 }],
      nextMark: 4,
      flash: 0,
      skid: 0,
      surface: { ice: 0, powder: 0 },
      gateTimes: [],
      events: [],
      message: '',
      messageTime: 0,
    };
  }
  function announce(r, text, time = 1.45) {
    r.message = text;
    r.messageTime = time;
  }
  function tick(r, input, dt, emit = () => {}) {
    if (r.done || dt <= 0) return;
    const prevS = r.s,
      prevX = r.x,
      prevT = r.t,
      track = r.track,
      mesh = r.mesh;
    const line = mesh.line(r.s),
      mat = mesh.surface(r.s, r.x);
    r.surface = mat;
    const steer = clamp(input.steer || 0, -1, 1);
    r.tuck = lerp(r.tuck, input.tuck && !input.brake ? 1 : 0, Math.min(1, dt * 4));
    r.brake = lerp(r.brake, input.brake ? 1 : 0, Math.min(1, dt * 6));
    r.lean = lerp(r.lean, steer, Math.min(1, dt * 7));
    const outside = clamp((Math.abs(r.x) - line.width) / 5, 0, 1);
    const localGrade = (mesh.line(r.s + 4).drop - line.drop) / 4;
    const cruise =
      24.5 + track.region * 0.9 + track.number * 0.25 + (localGrade - track.grade) * 22;
    const target =
      cruise +
      10.6 * r.tuck -
      13.7 * r.brake -
      Math.abs(r.lean) * 2.1 -
      6.7 * mat.powder -
      5 * outside;
    r.v = lerp(r.v, clamp(target, 7, 39), 1 - Math.exp(-dt * (r.brake ? 0.96 : 0.38)));
    const grip = (4.5 - 2.35 * mat.ice) * (1 + 0.26 * r.brake);
    const desired = r.lean * (8.6 + 0.2 * r.v) * (1 - 0.28 * r.tuck) * (1 - 0.22 * mat.powder);
    r.vx = lerp(r.vx, desired, 1 - Math.exp(-grip * dt));
    const ds = Math.min(track.length - r.s, r.v * dt);
    const actualDt = ds / r.v;
    r.s += ds;
    r.t += actualDt;
    // A straight-running skier keeps a world-space heading while the piste bends.
    r.x = clamp(r.x + r.vx * actualDt + line.center - mesh.line(r.s).center, -28, 28);
    if (Math.abs(r.x) > 27.9) r.vx *= 0.5;
    r.maxSpeed = Math.max(r.maxSpeed, r.v);
    r.flash = Math.max(0, r.flash - dt);
    r.skid = Math.max(0, r.skid - dt);
    r.messageTime = Math.max(0, r.messageTime - dt);
    for (const o of r.obstacles) {
      if (o.used || prevS > o.z || r.s < o.z) continue;
      const x = lerp(prevX, r.x, (o.z - prevS) / (ds || 1));
      if (Math.abs(x - o.x) < o.radius + 0.42) {
        r.v = Math.max(7, r.v * 0.57);
        r.penalty += 2;
        r.collisions++;
        r.skid = 0.65;
        r.streak = 0;
        r.events.push([Math.round((prevT + (actualDt * (o.z - prevS)) / ds) * 1000), 'hit', -1]);
        announce(r, 'Engele temas  +2 sn');
        emit('hit');
      }
      o.used = true;
    }
    const gate = r.gates[r.next];
    if (gate && r.s >= gate.z) {
      const frac = clamp((gate.z - prevS) / (ds || 1), 0, 1),
        x = lerp(prevX, r.x, frac),
        offset = Math.abs(x - gate.x);
      const pass = offset <= gate.w * 0.5;
      gate.status = pass ? 1 : -1;
      if (pass) {
        r.hits++;
        r.streak++;
        r.maxStreak = Math.max(r.maxStreak, r.streak);
        if (offset < gate.w * 0.2) r.clean++;
        announce(r, offset < gate.w * 0.2 ? 'Tam ortadan' : 'Kapı geçildi');
        emit('gate');
      } else {
        r.penalty += 3;
        r.streak = 0;
        announce(r, 'Kapı kaçtı  +3 sn');
        emit('miss');
      }
      r.events.push([Math.round((prevT + actualDt * frac) * 1000), pass ? 'gate' : 'miss', r.next]);
      r.gateTimes.push(prevT + actualDt * frac + r.penalty);
      r.next++;
      r.flash = 0.4;
    }
    while (r.nextMark <= r.s) {
      const f = (r.nextMark - prevS) / (ds || 1);
      r.trace.push({
        s: r.nextMark,
        x: lerp(prevX, r.x, f),
        t: lerp(prevT, r.t, f),
        lean: r.lean,
        tuck: r.tuck,
      });
      r.nextMark += 4;
    }
    if (r.s >= track.length) {
      r.done = true;
      if (r.trace.at(-1).s < r.s)
        r.trace.push({ s: r.s, x: r.x, t: r.t, lean: r.lean, tuck: r.tuck });
      emit('finish');
    }
  }
  function result(r) {
    const total = r.t + r.penalty,
      t = targets(r.track);
    const medal = total <= t.gold ? 3 : total <= t.silver ? 2 : 1;
    return {
      id: r.track.id,
      time: r.t,
      total,
      medal,
      hits: r.hits,
      count: r.gates.length,
      clean: r.clean,
      streak: r.maxStreak,
      speed: r.maxSpeed,
      penalty: r.penalty,
      collisions: r.collisions,
      events: r.events.slice(),
      gates: r.gateTimes.map((v) => Math.round(v * 100) / 100),
      day: r.day,
      trace: r.trace.map((p) => [
        Math.round(p.s * 10),
        Math.round(p.x * 100),
        Math.round(p.t * 1000),
        Math.round(p.lean * 100),
        Math.round(p.tuck * 100),
      ]),
    };
  }
  function ghost(trace, t) {
    if (!trace?.length || t < 0 || t > trace.at(-1)[2] / 1000 + 0.01) return null;
    let lo = 0,
      hi = trace.length - 1;
    while (hi - lo > 1) {
      const mid = (hi + lo) >> 1;
      if (trace[mid][2] / 1000 <= t) lo = mid;
      else hi = mid;
    }
    const a = trace[lo],
      b = trace[hi],
      f = clamp((t * 1000 - a[2]) / (b[2] - a[2] || 1), 0, 1);
    return {
      s: lerp(a[0], b[0], f) / 10,
      x: lerp(a[1], b[1], f) / 100,
      lean: lerp(a[3], b[3], f) / 100,
      tuck: lerp(a[4], b[4], f) / 100,
      v: ((b[0] - a[0]) * 100) / (b[2] - a[2] || 1),
    };
  }
  return { layout, create, tick, result, ghost, targets };
})();
