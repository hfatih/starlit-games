'use strict';
const KasetRitim = (() => {
  const weights = { perfect: 1, good: 0.75, near: 0.4, miss: 0, stray: 0 };
  function create(song, level, first = 0, last = song.bars, rate = 1) {
    const bar = song.beat * 4,
      start = first * bar,
      end = last * bar;
    const notes = song.charts[level]
      .filter((n) => n.t >= start - 0.00001 && n.t < end - 0.00001)
      .map((n) => ({
        ...n,
        end: Math.min(end, n.end),
        state: 'wait',
        bar: Math.floor(n.step / 16) - first,
      }));
    const bars = Array.from({ length: last - first }, (_, i) => ({
      number: i + first + 1,
      earned: 0,
      total: 0,
    }));
    for (const n of notes) bars[n.bar].total += n.hold ? 2 : 1;
    return {
      song,
      level,
      first,
      last,
      rate,
      start,
      end,
      notes,
      bars,
      lanes: [0, 1, 2, 3].map((l) => notes.filter((n) => n.lane === l)),
      index: [0, 0, 0, 0],
      holds: [null, null, null, null],
      combo: 0,
      max: 0,
      score: 0,
      earned: 0,
      judged: 0,
      offset: 0,
      timed: 0,
      counts: { perfect: 0, good: 0, near: 0, miss: 0, stray: 0 },
      feedback: null,
    };
  }
  function mark(r, type, n, at, offset = null, tail = false) {
    const weight = weights[type],
      bar = r.bars[n.bar];
    if (!bar) return;
    if (type === 'stray') bar.total++;
    bar.earned += weight;
    r.earned += weight;
    r.judged++;
    r.counts[type]++;
    if (weight) {
      r.combo++;
      r.max = Math.max(r.max, r.combo);
      r.score += Math.round(1000 * weight * (1 + Math.min(r.combo - 1, 40) / 80));
    } else r.combo = 0;
    if (offset !== null) {
      r.offset += offset;
      r.timed++;
    }
    r.feedback = { type, lane: n.lane, at, offset, tail };
  }
  function advance(r, t) {
    for (let l = 0; l < 4; l++) {
      const held = r.holds[l];
      if (held && t + 1e-7 >= held.end) {
        held.state = 'done';
        r.holds[l] = null;
        mark(r, 'perfect', held, held.end, null, true);
      }
      let n;
      while ((n = r.lanes[l][r.index[l]]) && n.t + 0.15 * r.rate < t - 1e-7) {
        n.state = 'miss';
        r.index[l]++;
        mark(r, 'miss', n, t);
        if (n.hold) mark(r, 'miss', n, t, null, true);
      }
    }
  }
  function press(r, l, t) {
    advance(r, t);
    if (r.holds[l] || t < r.start - 0.15 * r.rate || t > r.end + 0.15 * r.rate) return;
    const n = r.lanes[l][r.index[l]],
      delta = n ? (t - n.t) / r.rate : Infinity;
    if (Math.abs(delta) > 0.150001) {
      if (t >= r.start && t < r.end)
        mark(
          r,
          'stray',
          {
            lane: l,
            bar: Math.min(r.bars.length - 1, Math.floor((t - r.start) / (4 * r.song.beat))),
          },
          t,
        );
      return;
    }
    r.index[l]++;
    n.state = n.hold ? 'held' : 'done';
    if (n.hold) r.holds[l] = n;
    mark(
      r,
      Math.abs(delta) <= 0.045001 ? 'perfect' : Math.abs(delta) <= 0.090001 ? 'good' : 'near',
      n,
      t,
      Math.round(delta * 1000),
    );
    return n;
  }
  function release(r, l, t) {
    advance(r, t);
    const n = r.holds[l];
    if (!n) return;
    const ok = t >= n.end - 0.105 * r.rate;
    n.state = ok ? 'done' : 'miss';
    r.holds[l] = null;
    mark(r, ok ? 'perfect' : 'miss', n, t, null, true);
  }
  function result(r) {
    const total = r.bars.reduce((n, b) => n + b.total, 0),
      accuracy = total ? (100 * r.earned) / total : 0;
    const bars = r.bars.map((b) => ({
      ...b,
      accuracy: b.total ? Math.round((100 * b.earned) / b.total) : 100,
    }));
    return {
      score: r.score,
      max: r.max,
      counts: { ...r.counts },
      accuracy,
      grade:
        accuracy >= 97
          ? 'S'
          : accuracy >= 90
            ? 'A'
            : accuracy >= 78
              ? 'B'
              : accuracy >= 65
                ? 'C'
                : 'D',
      bars,
      weak: bars.reduce((a, b) => (b.accuracy < a.accuracy ? b : a)).number,
      offset: r.timed ? Math.round(r.offset / r.timed) : null,
    };
  }
  return { create, press, release, advance, result };
})();
