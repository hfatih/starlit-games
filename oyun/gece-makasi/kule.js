'use strict';
const MakasKule = (() => {
  const { yards, shifts } = MakasSahalar;
  const bit = (v, i) => (v >> i) & 1,
    setbit = (v, i, b) => (b ? v | (1 << i) : v & ~(1 << i));
  function random(seed) {
    let s = seed >>> 0;
    return (max) => {
      s = (Math.imul(1664525, s) + 1013904223) >>> 0;
      return Math.floor((s / 4294967296) * max);
    };
  }
  function blocked(job, node, tick) {
    const o = yards[job.yard].closure;
    return (
      !!o &&
      o.node === node &&
      (tick + job.phase) % o.period >= o.from &&
      (tick + job.phase) % o.period < o.from + o.length
    );
  }
  function spawn(job, s) {
    const y = yards[job.yard];
    for (const e of y.entry) {
      if (s.trains.some((t) => t.pos === e)) continue;
      const i = job.trains.findIndex(
        (t, i) => y.entry[t.entry] === e && t.ready <= s.tick && s.trains[i].pos === -1,
      );
      if (i >= 0) s.trains[i].pos = e;
    }
  }
  function init(job) {
    const s = {
      tick: 0,
      bits: 0,
      gates: 0,
      trains: job.trains.map(() => ({ pos: -1, at: -1, station: -1, wait: 0 })),
      events: [],
    };
    spawn(job, s);
    return s;
  }
  function route(y, pos, bits) {
    const path = [pos];
    while (y.nodes[pos]?.out.length) {
      const n = y.nodes[pos];
      pos = n.out[n.lever < 0 ? 0 : bit(bits, n.lever)];
      path.push(pos);
    }
    return path;
  }
  function order(job, i, j) {
    const priority = [1, 0, 2],
      a = job.trains[i],
      b = job.trains[j];
    return priority[a.type] - priority[b.type] || a.ready - b.ready || i - j;
  }
  function tick(job, old, bits = old.bits, gates = old.gates) {
    const y = yards[job.yard],
      s = {
        tick: old.tick + 1,
        bits,
        gates,
        trains: old.trains.map((t) => ({ ...t })),
        events: [],
      };
    const occupancy = new Map(),
      requests = new Map(),
      next = new Map(),
      held = new Set();
    old.trains.forEach((tr, i) => {
      if (tr.pos < 0) return;
      occupancy.set(tr.pos, i);
      const n = y.nodes[tr.pos];
      if (n.gate >= 0 && bit(gates, n.gate)) {
        held.add(i);
        return;
      }
      const dest = n.out[n.lever < 0 ? 0 : bit(bits, n.lever)];
      if (blocked(job, dest, old.tick)) {
        held.add(i);
        return;
      }
      next.set(i, dest);
      const previous = requests.get(dest);
      if (previous === undefined || order(job, i, previous) < 0) requests.set(dest, i);
    });
    const can = new Map();
    function moves(i) {
      if (can.has(i)) return can.get(i);
      const dest = next.get(i),
        other = occupancy.get(dest);
      const ok =
        dest !== undefined && requests.get(dest) === i && (other === undefined || moves(other));
      can.set(i, ok);
      return ok;
    }
    old.trains.forEach((tr, i) => {
      const nt = s.trains[i],
        spec = job.trains[i];
      if (tr.pos === -1 && spec.ready <= old.tick) nt.wait++;
      if (tr.pos < 0) return;
      if (!moves(i)) {
        nt.wait++;
        s.events.push({ kind: held.has(i) ? 'hold' : 'yield', i });
        return;
      }
      const dest = next.get(i),
        p = y.nodes[dest].platform;
      nt.pos = dest;
      if (p >= 0) {
        nt.pos = -2;
        nt.station = p;
        nt.at = s.tick;
        s.events.push({ kind: p === spec.target ? 'arrive' : 'wrong', i });
      }
    });
    spawn(job, s);
    return s;
  }
  function guide(job, s) {
    const y = yards[job.yard];
    let bits = s.bits,
      gates = 0;
    for (let g = 0; g < y.entry.length; g++) {
      const i = s.trains.findIndex((tr) => tr.pos === y.entry[g]);
      if (i >= 0 && s.tick < job.trains[i].depart) gates |= 1 << g;
    }
    const locks = new Map();
    s.trains.forEach((tr, i) => {
      if (tr.pos === -2) return;
      const spec = job.trains[i];
      let cur = tr.pos < 0 ? y.entry[spec.entry] : tr.pos,
        cost = tr.pos < 0 ? 100 + Math.max(0, spec.ready - s.tick) : 0;
      const target = y.platform[spec.target];
      if (!Number.isFinite(y.dist[cur][target])) return;
      while (cur !== target) {
        const n = y.nodes[cur];
        if (!n.out.length) break;
        const branch =
          n.out.length === 2 && y.dist[n.out[1]][target] < y.dist[n.out[0]][target] ? 1 : 0;
        if (n.lever >= 0) {
          const old = locks.get(n.lever);
          if (!old || cost < old.cost || (cost === old.cost && order(job, i, old.i) < 0))
            locks.set(n.lever, { cost, i, branch });
        }
        cur = n.out[branch];
        cost++;
      }
    });
    for (const [l, v] of locks) bits = setbit(bits, l, v.branch);
    return { bits, gates };
  }
  function finished(job, s) {
    return s.trains.every((t) => t.pos === -2) || s.tick >= job.limit;
  }
  function summary(job, s) {
    let correct = 0,
      onTime = 0,
      early = 0,
      late = 0;
    for (const [i, t] of s.trains.entries()) {
      const spec = job.trains[i];
      if (t.pos !== -2 || t.station !== spec.target) continue;
      correct++;
      if (t.at === spec.due) onTime++;
      else if (t.at < spec.due) early++;
      else late++;
    }
    const total = job.trains.length,
      stars = correct !== total ? 0 : onTime === total ? 3 : onTime >= Math.ceil(total / 2) ? 2 : 1;
    return { total, correct, onTime, early, late, stars, score: correct * 150 + onTime * 100 };
  }
  function prepare(job) {
    let s = init(job);
    const path = [];
    for (let i = 0; i < 180 && !s.trains.every((t) => t.pos === -2); i++) {
      const c = guide(job, s);
      path.push([c.bits, c.gates]);
      s = tick(job, s, c.bits, c.gates);
    }
    if (s.trains.some((t, i) => t.pos !== -2 || t.station !== job.trains[i].target))
      throw Error('Tarife çözülemedi');
    job.trains.forEach((t, i) => (t.due = s.trains[i].at));
    job.path = path;
    job.limit = s.tick + 12;
    return job;
  }
  function make(yard, count, gap, hold, seed, meta) {
    const y = yards[yard],
      rnd = random(seed);
    let ready = 0;
    const trains = [];
    for (let i = 0; i < count; i++) {
      const entry = y.entry.length === 1 ? 0 : i < 2 ? i : rnd(y.entry.length),
        targets = y.platform
          .map((p, j) => (Number.isFinite(y.dist[y.entry[entry]][p]) ? j : -1))
          .filter((p) => p >= 0);
      const target = meta.key === 'v0' ? [1, 0, 1][i] : targets[rnd(targets.length)],
        type = meta.key === 'v0' ? 0 : rnd(3);
      const depart = ready + (hold && i % 3 !== 0 ? rnd(3) + 1 : 0);
      trains.push({ entry, target, type, ready, depart, due: 0 });
      ready += Math.max(0, gap + rnd(3) - 1);
    }
    const job = { ...meta, yard, trains, phase: rnd(8), start: meta.start ?? 1240 + rnd(270) };
    return prepare(job);
  }
  function campaign(i) {
    const [name, brief, count, gap, hold] = shifts[i],
      yard = Math.floor(i / 4);
    return make(yard, count, gap, hold, 829 + i * 717, {
      key: 'v' + i,
      index: i,
      name,
      brief,
      start: 1270 + i * 12,
    });
  }
  function archiveCandidate(id, seed) {
    const rnd = random(seed),
      y = (id - 1) % 4;
    return make(y, 7 + rnd(10), 1 + rnd(3), 1, seed ^ 0x9e3779b9, {
      key: 'a' + id,
      index: id,
      name: 'Sefer defteri ' + String(id).padStart(4, '0'),
      brief:
        'Girişleri hareket saatinde serbest bırak. Tarife, bu saha için kaydedilmiş örnek vardiyayla doğrulandı.',
    });
  }
  function apply(job, path) {
    let s = init(job);
    for (const c of path) s = tick(job, s, c[0], c[1]);
    return s;
  }
  function number(job, i) {
    return (
      MakasSahalar.line[job.trains[i].type] + '-' + String(11 + ((job.index * 17 + i * 7) % 89))
    );
  }
  return {
    bit,
    setbit,
    random,
    blocked,
    init,
    route,
    tick,
    guide,
    finished,
    summary,
    make,
    campaign,
    archiveCandidate,
    apply,
    number,
  };
})();
