'use strict';
const KumZamani = (() => {
  const dirs = { N: [0, -1], E: [1, 0], S: [0, 1], W: [-1, 0] };
  const faces = ['N', 'E', 'S', 'W'];
  const types = {
    S: 'Döngü taşı',
    E: 'Çıkış halkası',
    '*': 'Güneş mührü',
    o: 'Ay yazıtı',
    a: 'Halka baskı taşı',
    b: 'Baklava baskı taşı',
    A: 'Halka kapısı',
    B: 'Baklava kapısı',
    G: 'Güneş kapısı',
    x: 'Çatlak döşeme',
    r: 'Işık alıcısı',
    '/': 'Bakır ayna',
    '\\': 'Bakır ayna',
    '>': 'Işık feneri',
    '<': 'Işık feneri',
    '^': 'Işık feneri',
    v: 'Işık feneri',
    '#': 'Sütun',
    '.': 'Taş döşeme',
  };
  const isMirror = (c) => c === '/' || c === '\\';
  const isBeat = (c) => ['0', '1', '2'].includes(c);
  const count = (n) => {
    let a = 0;
    while (n) {
      n &= n - 1;
      a++;
    }
    return a;
  };
  function build(room, index) {
    const w = Math.max(...room.map.map((r) => r.length)),
      h = room.map.length,
      cells = room.map.flatMap((r) => [...r.padEnd(w, '-')]);
    const tiles = (c) => cells.flatMap((v, i) => (v === c ? [i] : []));
    const bits = (list) => Object.fromEntries(list.map((id, i) => [id, 1 << i]));
    const mirrors = cells.flatMap((c, i) => (isMirror(c) ? [i] : [])),
      marks = tiles('*'),
      breaks = tiles('x');
    return {
      ...room,
      index,
      w,
      h,
      cells,
      start: cells.indexOf('S'),
      exit: cells.indexOf('E'),
      moon: cells.indexOf('o'),
      mirrors,
      marks,
      breaks,
      mirrorBits: bits(mirrors),
      markBits: bits(marks),
      crackBits: bits(breaks),
      all: (1 << marks.length) - 1,
      sources: cells.flatMap((c, i) => ('>v<^'.includes(c) ? [i] : [])),
      receivers: tiles('r'),
    };
  }
  const at = (l, id) => l.cells[id] ?? '-';
  function neighbor(l, id, dir) {
    const d = dirs[dir];
    if (!d) return -1;
    const x = (id % l.w) + d[0],
      y = Math.floor(id / l.w) + d[1];
    return x >= 0 && x < l.w && y >= 0 && y < l.h ? y * l.w + x : -1;
  }
  const fresh = (l) => ({
    pos: l.start,
    t: 0,
    marks: 0,
    moon: false,
    mirrors: 0,
    broken: 0,
    won: false,
  });
  const echoAt = (tape, t) => tape[Math.min(t, tape.length - 1)];
  function pressed(l, pos, tapes, t, letter) {
    return at(l, pos) === letter || tapes.some((a) => at(l, echoAt(a, t)) === letter);
  }
  const mirrorAt = (l, id, mask) =>
    (at(l, id) === '/') !== Boolean(mask & l.mirrorBits[id]) ? '/' : '\\';
  function beam(l, mask) {
    if (l.rays?.has(mask)) return l.rays.get(mask);
    const lit = new Set(),
      segments = [];
    for (const source of l.sources) {
      let id = source,
        dir = { '>': 'E', '<': 'W', '^': 'N', v: 'S' }[at(l, id)];
      const used = new Set();
      while (!used.has(id + dir)) {
        used.add(id + dir);
        const next = neighbor(l, id, dir);
        if (next < 0 || at(l, next) === '#') break;
        segments.push([id, next]);
        id = next;
        const c = at(l, id);
        if (c === 'r') {
          lit.add(id);
          break;
        }
        if (isMirror(c)) {
          dir = (
            mirrorAt(l, id, mask) === '/'
              ? { N: 'E', E: 'N', S: 'W', W: 'S' }
              : { N: 'W', W: 'N', S: 'E', E: 'S' }
          )[dir];
        }
      }
    }
    const result = { lit, segments, on: l.receivers.length > 0 && lit.size === l.receivers.length };
    (l.rays ??= new Map()).set(mask, result);
    return result;
  }
  const gateOpen = (l, s, tapes, id, t = s.t, pos = s.pos) =>
    at(l, id) === 'G' ? beam(l, s.mirrors).on : pressed(l, pos, tapes, t, at(l, id).toLowerCase());
  function blocked(l, s, tapes, id) {
    const c = at(l, id);
    if (c === '-' || c === '#' || c === 'r' || '>v<^'.includes(c))
      return 'Burada yürünecek bir döşeme yok.';
    if (c === 'x' && s.broken & l.crackBits[id])
      return 'Bu döşeme çöktü. Geri alabilir veya başka bir yol seçebilirsin.';
    if ((c === 'A' || c === 'B') && !gateOpen(l, s, tapes, id, s.t + 1, id))
      return (c === 'A' ? 'Halka' : 'Baklava') + ' taşı bir sonraki adımda basılı olmalı.';
    if (c === 'G' && !beam(l, s.mirrors).on) return 'Güneş kapısı kapalı. Işığı alıcıya yansıt.';
    if (isBeat(c) && (s.t + 1) % 3 !== Number(c))
      return 'Köprü ' + (Number(c) + 1) + '. vuruşta geçilir. Bir vuruş bekleyebilirsin.';
    if (c === 'E' && s.marks !== l.all)
      return 'Halka için bu yürüyüşte bütün altın mühürleri topla.';
    return '';
  }
  function transition(l, s, tapes, key) {
    if (s.won) return null;
    const target = dirs[key] ? neighbor(l, s.pos, key) : s.pos;
    if (dirs[key] && blocked(l, s, tapes, target)) return null;
    if (key === 'F' && !isMirror(at(l, s.pos))) return null;
    if (!dirs[key] && key !== 'F' && key !== '.') return null;
    const n = { ...s, pos: target, t: s.t + 1 };
    if (target !== s.pos && at(l, s.pos) === 'x') n.broken |= l.crackBits[s.pos];
    if (key === 'F') n.mirrors ^= l.mirrorBits[target];
    if (l.markBits[target]) n.marks |= l.markBits[target];
    if (target === l.moon) n.moon = true;
    n.won = target === l.exit && n.marks === l.all;
    return n;
  }
  class Run {
    constructor(l) {
      this.level = l;
      this.tapes = [];
      this.path = [l.start];
      this.s = fresh(l);
      this.commands = [];
    }
    apply(key) {
      const l = this.level,
        s = this.s;
      if (s.won) return { ok: false, msg: 'Oda tamamlandı.' };
      if (key === 'R') {
        if (this.tapes.length >= l.slots)
          return {
            ok: false,
            msg: l.slots ? 'Bu odanın bütün iz yuvaları dolu.' : 'Bu odada iz gerekmiyor.',
          };
        if (this.path.length < 2) return { ok: false, msg: 'İz bırakmadan önce bir yol yürü.' };
        this.tapes.push(this.path);
        this.path = [l.start];
        this.s = fresh(l);
        this.commands.push(key);
        return { ok: true, event: 'cast' };
      }
      const n = transition(l, s, this.tapes, key);
      if (!n)
        return {
          ok: false,
          msg:
            key === 'F'
              ? 'Aynayı çevirmek için bakır ayna karesine çık.'
              : blocked(l, s, this.tapes, neighbor(l, s.pos, key)) || 'Bu adım kullanılamıyor.',
        };
      this.s = n;
      this.commands.push(key);
      this.path.push(n.pos);
      return {
        ok: true,
        event: n.won
          ? 'win'
          : n.marks !== s.marks
            ? 'seal'
            : n.moon !== s.moon
              ? 'moon'
              : key === 'F'
                ? 'mirror'
                : key === '.'
                  ? 'wait'
                  : 'move',
      };
    }
    undo() {
      if (!this.commands.length) return false;
      const list = this.commands.slice(0, -1);
      const restored = Run.restore(this.level, list);
      Object.assign(this, restored);
      return true;
    }
    static restore(l, commands) {
      if (!Array.isArray(commands)) return null;
      const g = new Run(l);
      for (const cmd of commands) {
        if (typeof cmd !== 'string' || cmd.length !== 1 || !g.apply(cmd).ok) return null;
      }
      return g;
    }
  }
  // Only the finite echo prefixes and the three-beat period can affect future moves.
  function search(l, start, tapes, test, keys = ['N', 'E', 'S', 'W', '.', 'F'], limit = Infinity) {
    const end = Math.max(0, ...tapes.map((t) => t.length - 1));
    const sig = (s) =>
      [s.pos, Math.min(s.t, end), s.t % 3, s.marks, s.moon ? 1 : 0, s.mirrors, s.broken].join(',');
    const root = { s: start, p: -1, k: '' },
      q = [root],
      seen = new Set([sig(start)]);
    for (let i = 0; i < q.length; i++) {
      if (i >= limit) return null;
      const cur = q[i];
      if (test(cur.s)) {
        const cmds = [];
        let j = i;
        while (q[j].p >= 0) {
          cmds.push(q[j].k);
          j = q[j].p;
        }
        return cmds.reverse();
      }
      for (const k of keys) {
        const s = transition(l, cur.s, tapes, k);
        if (!s) continue;
        const key = sig(s);
        if (seen.has(key)) continue;
        seen.add(key);
        q.push({ s, p: i, k });
      }
    }
    return null;
  }
  function walk(run, id) {
    if (!Number.isInteger(id) || id < 0 || id >= run.level.cells.length) return null;
    const l = run.level,
      queue = [{ s: run.s, path: [] }],
      seen = new Set([run.s.pos]);
    for (const node of queue) {
      if (node.s.pos === id) return node.path;
      for (const key of faces) {
        const dest = neighbor(l, node.s.pos, key);
        if (seen.has(dest) || dest < 0) continue;
        if (
          dest !== id &&
          (dest === l.exit ||
            (l.markBits[dest] && !(node.s.marks & l.markBits[dest])) ||
            (dest === l.moon && !node.s.moon))
        )
          continue;
        const next = transition(l, node.s, run.tapes, key);
        if (!next) continue;
        seen.add(dest);
        queue.push({ s: next, path: [...node.path, key] });
      }
    }
    return null;
  }
  const name = (c) => (isBeat(c) ? 'Vuruş köprüsü ' + (Number(c) + 1) : types[c] || 'Boşluk');
  return {
    build,
    at,
    dirs,
    faces,
    isMirror,
    isBeat,
    fresh,
    neighbor,
    beam,
    pressed,
    gateOpen,
    mirrorAt,
    echoAt,
    count,
    transition,
    Run,
    search,
    walk,
    name,
  };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = KumZamani;
