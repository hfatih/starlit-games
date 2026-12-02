'use strict';
const YelSefer = (() => {
  const D = YelDeniz;
  function order(chart, mode = 'story', day = '') {
    const id = chart.id,
      idx = id % 4,
      r = Math.floor(id / 4);
    const seed = mode === 'daily' ? D.hash(day + ':emir') : chart.seed,
      random = D.rng(seed);
    const ports = [1, 2, 3];
    for (let i = 2; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [ports[i], ports[j]] = [ports[j], ports[i]];
    }
    const count =
      mode === 'daily'
        ? 2 + (seed % 2)
        : id === 0
          ? 1
          : Math.min(3, 1 + Number(id >= 2) + Number(id >= 9));
    const required = ports.slice(0, count).sort((a, b) => a - b);
    const start = mode === 'daily' ? seed % 6 : (id + idx) % 6;
    const back = mode === 'daily' || id >= 3;
    const names = chart.ports.map((p, i) => YelPosta[r].ports[(i + idx) % 5]);
    return {
      id,
      mode,
      day,
      required,
      back,
      start,
      names,
      mask: required.reduce((m, i) => m | (1 << i), 0),
    };
  }
  function fresh(chart, job) {
    return { pos: chart.ports[0], phase: job.start, mask: 0, bottle: false, elapsed: 0 };
  }
  function done(chart, job, s) {
    return (s.mask & job.mask) === job.mask && (!job.back || s.pos === chart.ports[0]);
  }
  function change(chart, job, s, d) {
    const m = D.transition(chart, s.pos, s.phase, d);
    if (!m) return null;
    const p = chart.ports.indexOf(m.pos),
      mask = p >= 1 ? s.mask | (job.mask & (1 << p)) : s.mask;
    return {
      pos: m.pos,
      phase: m.phase,
      mask,
      bottle: s.bottle || m.pos === chart.bottle,
      elapsed: s.elapsed + m.cost,
    };
  }
  function create(chart, job, steps = []) {
    const run = { chart, job, state: fresh(chart, job), states: [], steps: [] };
    run.states.push(run.state);
    for (const d of steps) {
      if (!move(run, d)) break;
    }
    return run;
  }
  function move(run, d) {
    if (done(run.chart, run.job, run.state)) return false;
    const n = change(run.chart, run.job, run.state, d);
    if (!n) return false;
    run.steps.push(d);
    run.state = n;
    run.states.push(n);
    return true;
  }
  function undo(run) {
    if (!run.steps.length) return false;
    run.steps.pop();
    run.states.pop();
    run.state = run.states.at(-1);
    return true;
  }
  function passage(chart, s, goal) {
    const path = [],
      cells = [s.pos],
      g = chart.routes[goal],
      dest = chart.targets[goal];
    let pos = s.pos,
      phase = s.phase;
    if (!g) return null;
    const cost = g.eta[pos * 6 + phase];
    if (cost === 65535) return null;
    while (pos !== dest && path.length <= cost) {
      const d = g.dir[pos * 6 + phase],
        m = D.transition(chart, pos, phase, d);
      if (!m) return null;
      path.push(d);
      cells.push(m.pos);
      pos = m.pos;
      phase = m.phase;
    }
    return { steps: path, cells, cost };
  }
  function heapPush(h, node) {
    let i = h.length;
    h.push(node);
    while (i) {
      const p = (i - 1) >> 1;
      if (h[p].f <= node.f) break;
      h[i] = h[p];
      i = p;
    }
    h[i] = node;
  }
  function heapPop(h) {
    const root = h[0],
      last = h.pop();
    if (h.length) {
      let i = 0;
      while (i * 2 + 1 < h.length) {
        let c = i * 2 + 1;
        if (c + 1 < h.length && h[c + 1].f < h[c].f) c++;
        if (h[c].f >= last.f) break;
        h[i] = h[c];
        i = c;
      }
      h[i] = last;
    }
    return root;
  }
  function solve(chart, job, initial, bonus = false) {
    // The farthest outstanding delivery is a lower bound when several ports share a route.
    function remaining(s) {
      let v = 0,
        k = s.pos * 6 + s.phase;
      for (const p of job.required)
        if (!(s.mask & (1 << p))) v = Math.max(v, chart.routes[p].eta[k]);
      if (job.back) v = Math.max(v, chart.routes[0].eta[k]);
      if (bonus && !s.bottle) v = Math.max(v, chart.routes[chart.ports.length].eta[k]);
      return v;
    }
    const code = (s) => ((s.pos * 6 + s.phase) * 16 + s.mask) * 2 + Number(bonus && s.bottle);
    const start = { ...initial, elapsed: 0 },
      first = { s: start, g: 0, f: remaining(start), prev: null, d: -1 };
    const h = [first],
      dist = new Map([[code(start), 0]]);
    while (h.length) {
      const node = heapPop(h),
        s = node.s;
      if (dist.get(code(s)) !== node.g) continue;
      if (done(chart, job, s)) {
        if (!bonus || s.bottle) {
          const steps = [],
            cells = [];
          let n = node;
          while (n.prev) {
            steps.push(n.d);
            cells.push(n.s.pos);
            n = n.prev;
          }
          return { steps: steps.reverse(), cells: [initial.pos, ...cells.reverse()], cost: node.g };
        }
        continue;
      }
      for (let d = 0; d < 7; d++) {
        const st = change(chart, job, s, d);
        if (!st) continue;
        const k = code(st);
        if ((dist.get(k) ?? Infinity) <= st.elapsed) continue;
        dist.set(k, st.elapsed);
        heapPush(h, { s: st, g: st.elapsed, f: st.elapsed + remaining(st), prev: node, d });
      }
    }
    return null;
  }
  function grade(par, elapsed) {
    return elapsed <= par ? 3 : elapsed <= par + Math.max(2, Math.ceil(par * 0.26)) ? 2 : 1;
  }
  return { order, fresh, create, move, undo, done, change, passage, solve, grade };
})();
