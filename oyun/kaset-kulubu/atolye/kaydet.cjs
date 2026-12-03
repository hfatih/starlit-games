// Arrange the songs, engrave their three playable charts and render the stereo drum kits.
const fs = require('node:fs'),
  path = require('node:path'),
  vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const albums = vm.runInNewContext(
  fs.readFileSync(path.join(root, 'besteler.js'), 'utf8') + '; KasetBesteler',
);
const num = (n) => String(n).padStart(2, '0');
const mod = (a, n) => ((a % n) + n) % n;
function rng(seed) {
  let n = seed;
  return () => {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
    return n / 4294967296;
  };
}
function midi(track, rootDegree, degree, octaves = 0) {
  const n = rootDegree + degree;
  return track.key + track.scale[mod(n, 7)] + 12 * (Math.floor(n / 7) + octaves);
}
function arrange(track, ep, index) {
  const bars = 16 + 4 * ((ep + index) % 3),
    events = [],
    rows = Array.from({ length: bars * 16 }, () => []),
    id = ep * 4 + index;
  function note(s, voice, pitch, v, length = 1) {
    if (s < 0 || s >= bars * 16) return;
    const e = [
      s,
      voice,
      pitch,
      Math.max(10, Math.min(100, Math.round(v))),
      Math.min(length, bars * 16 - s),
    ];
    events.push(e);
    rows[s].push(e);
  }
  for (let bar = 0; bar < bars; bar++) {
    const rootDegree = track.chords[bar % 8],
      section = Math.floor((bar * 4) / bars),
      last = bar === bars - 1;
    for (let j = 0; j < 16; j++) {
      const s = bar * 16 + j,
        idx = (bar % 2) * 16 + j;
      for (let v = 0; v < 4; v++) {
        const hit = track.drums[v][j];
        if (hit === '.' || (last && j > 12) || (section === 2 && bar % 2 === 0 && v === 0 && j > 7))
          continue;
        const variant =
          v === 2 && j === 14 && bar % 4 === 1 ? 7 : v === 1 && bar % 4 === 3 && j === 12 ? 6 : v;
        note(
          s,
          variant,
          0,
          (hit === 'X' ? 94 : 72) - (v === 2 ? (j % 4 ? 21 : 11) : 0) + ((s + id) % 7),
        );
      }
      if (j === 0 && bar % 4 === 0) note(s, 5, 0, section === 2 ? 36 : 63);
      if (bar % 4 === 3 && (j === 13 || j === 15) && !last) note(s, 4, 0, j === 15 ? 74 : 56);
      if ((bar + index) % 4 === 1 && j === 11) note(s, 7, 0, 54);
      let a = track.bass[idx],
        b = track.lead[idx];
      if (a >= 0) {
        let length = 1;
        while (length < 5 && j + length < 16 && track.bass[(idx + length) % 32] < 0) length++;
        note(s, 8, midi(track, rootDegree, a, -1), 77 + (j % 4 ? 0 : 10), length * 0.91);
      }
      if (b >= 0 && !(section === 0 && bar % 4 === 0 && j > 8)) {
        let len = 1;
        while (len < 7 && j + len < 16 && track.lead[(idx + len) % 32] < 0) len++;
        note(
          s,
          9,
          midi(track, rootDegree, b, 1 + (section === 3 && bar % 4 === 3 ? 1 : 0)),
          section === 2 ? 68 : 77,
          len * 0.9,
        );
      }
      if (j === 0 || (section === 1 && j === 8 && bar % 2)) {
        const len = j === 8 ? 6 : section === 2 ? 13 : 7;
        for (const degree of [0, 2, 4])
          note(s, 10, midi(track, rootDegree, degree), section === 2 ? 43 : 34, len);
      }
      if (section === 3 && j === 10 && bar % 2 === 1)
        note(s, 11, midi(track, rootDegree, 7, 1), 52, 3);
    }
  }
  const chart = [];
  for (let difficulty = 0; difficulty < 3; difficulty++) {
    const notes = [],
      last = [-20, -20, -20, -20];
    for (let s = 0; s < rows.length; s++) {
      const j = s % 16,
        bar = Math.floor(s / 16),
        list = rows[s];
      if (!list.length) continue;
      if (difficulty === 0 && (s % 4 || (ep === 0 && index === 0 && j === 12 && bar % 2 === 0)))
        continue;
      if (difficulty === 1 && s % 2 && !(j === 15 && bar % 4 === 3)) continue;
      const actual = new Set(
        list.map((e) => ({ 4: 3, 5: 2, 6: 1, 7: 2, 8: 0, 9: 3, 10: 3, 11: 3 })[e[1]] ?? e[1]),
      );
      const drumFirst =
        j === 4 || j === 12 ? [1, 2, 3, 0] : j % 4 === 0 ? [0, 3, 1, 2] : [2, 3, 1, 0];
      if ((bar + ep) % 3 === 1 && j % 4 === 0) drumFirst.unshift(3);
      const candidates = [...new Set(drumFirst)].filter(
        (v) => actual.has(v) && s - last[v] >= (difficulty === 2 ? 2 : difficulty === 1 ? 3 : 4),
      );
      const chord =
        difficulty === 2
          ? j % 4 === 0 && bar % 3 !== 0
          : difficulty === 1 && j === 0 && bar % 4 === 3;
      for (const lane of candidates.slice(0, chord ? 2 : 1)) {
        notes.push([s, lane, 0]);
        last[lane] = s;
      }
    }
    for (let n = 0; n < notes.length; n++) {
      const [s, lane] = notes[n];
      if (!(s % 4 === 0 && (n + id) % (difficulty === 0 ? 9 : 5) === 0)) continue;
      const next = notes.slice(n + 1).find((x) => x[1] === lane)?.[0] ?? bars * 16;
      const stay = Math.min(next - s - 1, 15 - (s % 16), difficulty === 0 ? 3 : 5);
      // Keep both hands free of triple contacts for the whole sustain.
      if (
        stay >= 2 &&
        !notes.some(
          (x) => x[0] > s && x[0] <= s + stay && notes.some((y) => y !== x && y[0] === x[0]),
        )
      )
        notes[n][2] = stay;
    }
    // At most one sustain across intervening taps; a second hand always suffices.
    const held = [];
    for (const n of notes) {
      while (held.length && held[0] < n[0]) held.shift();
      if (n[2] && held.length) n[2] = 0;
      if (n[2]) held.push(n[0] + n[2]);
      chart.push([difficulty, ...n]);
    }
  }
  return { bars, events, chart };
}
const dir = path.join(root, 'kasetler');
fs.mkdirSync(dir, { recursive: true });
let eventCount = 0,
  noteCount = 0,
  scoreLines = 0;
albums.forEach((ep, e) =>
  ep.tracks.forEach((t, j) => {
    const id = e * 4 + j,
      { bars, events, chart } = arrange(t, e, j);
    const out = [
      'KasetBanka.track(' + id + ', ' + bars + ', (voice, key) => {',
      ...events.map((e) => '  voice(' + e.join(', ') + ');'),
      ...chart.map((e) => '  key(' + e.join(', ') + ');'),
      '});',
    ];
    fs.writeFileSync(path.join(dir, 'yuz-' + num(id + 1) + '.js'), out.join('\n') + '\n');
    scoreLines += out.length;
    eventCount += events.length;
    noteCount += chart.length;
  }),
);
const files = [
  ...fs
    .readdirSync(root)
    .filter((x) => /\.(js|html|css)$/.test(x))
    .map((x) => path.join(root, x)),
  ...fs
    .readdirSync(__dirname)
    .filter((x) => /\.(py|cjs)$/.test(x))
    .map((x) => path.join(__dirname, x)),
];
for (const name of fs.readdirSync(path.join(root, 'test')).filter((x) => x.endsWith('.cjs')))
  files.push(path.join(root, 'test', name));
const codeLines = files.reduce(
  (n, f) => n + fs.readFileSync(f, 'utf8').trimEnd().split('\n').length,
  0,
);
const kits = path.join(root, 'sesler');
fs.mkdirSync(kits, { recursive: true });
const voices = [];
for (let ep = 0; ep < 6; ep++)
  for (let id = 0; id < 8; id++) {
    const len =
      [0.36, 0.25, 0.105, 0.27, 0.36, 0.67, 0.27, 0.145][id] *
      (0.92 + ((ep * 7 + id * 3) % 9) * 0.022);
    const bandwidth = [0.74, 1.05, 1.28, 1, 0.81, 1.29, 1.08, 1.16][id];
    voices.push({ ep, id, len, weight: len * bandwidth });
  }
// Allocate sample rate by duration and spectral bandwidth, with the same release time for every rebuild.
const frames = 250000 - codeLines - scoreLines - 6 * 2 - voices.length,
  total = voices.reduce((s, v) => s + v.weight, 0);
let used = 0;
for (const v of voices) {
  const ideal = (frames * v.weight) / total;
  v.n = Math.floor(ideal);
  v.frac = ideal - v.n;
  used += v.n;
}
[...voices]
  .sort((a, b) => b.frac - a.frac)
  .slice(0, frames - used)
  .forEach((v) => v.n++);
function capture(spec) {
  const { ep, id, n, len } = spec,
    hz = Math.round(n / len),
    rng1 = rng(100983 + ep * 7981 + id * 191),
    pi = Math.PI * 2;
  if (hz < 6000 || hz > 96000) throw Error('Örnekleme frekansı aralık dışı.');
  const result = ['  instrument(' + hz + ', ' + n + ');'];
  let lastL = 0,
    lastR = 0,
    smoothL = 0,
    smoothR = 0,
    osc = 0;
  for (let i = 0; i < n; i++) {
    const t = i / hz,
      u = i / (n - 1),
      wl = rng1() * 2 - 1,
      wr = wl * 0.64 + (rng1() * 2 - 1) * 0.36;
    smoothL += 0.24 * (wl - smoothL);
    smoothR += 0.24 * (wr - smoothR);
    const hiL = wl - lastL,
      hiR = wr - lastR;
    lastL = wl;
    lastR = wr;
    const env = Math.min(1, i / (hz * 0.0018)) * Math.min(1, (n - 1 - i) / (hz * 0.012));
    let l = 0,
      r = 0;
    const pitch = [46, 52, 44, 49, 55, 48][ep],
      decay = Math.exp(-5.3 * u);
    if (id === 0) {
      osc += (pi * (pitch + (105 + ep * 8) * Math.exp(-t * 28))) / hz;
      l = r = Math.sin(osc) * decay + 0.12 * wl * Math.exp(-t * 140);
    }
    if (id === 1) {
      const skin = Math.sin(pi * (155 + ep * 13) * t) * Math.exp(-t * 30) * 0.49;
      l = skin + (wl * 0.42 + smoothL * 0.45) * decay;
      r = skin + (wr * 0.42 + smoothR * 0.45) * decay;
    }
    if (id === 2 || id === 5 || id === 7) {
      const metal =
        Math.sin(pi * (790 + ep * 32) * t + 1.6 * Math.sin(pi * (1437 + ep * 11) * t)) * 0.18;
      const e = Math.exp(-u * (id === 5 ? 4.2 : 6.2));
      l = (hiL * 0.35 + metal + wl * 0.11) * e;
      r = (hiR * 0.37 + metal * 0.84 + wr * 0.1) * e;
    }
    if (id === 3) {
      const f = [390, 510, 295, 680, 410, 555][ep];
      const ping = Math.sin(pi * f * t + 2 * Math.exp(-30 * t) * Math.sin(pi * (f * 1.42) * t));
      l = ping * decay * 0.78;
      r = ping * decay * 0.68 + smoothR * 0.11 * decay;
    }
    if (id === 4) {
      osc += (pi * (85 + ep * 9 + 95 * Math.exp(-t * 14))) / hz;
      l = Math.sin(osc) * decay * 0.77;
      r = l * 0.92 + smoothR * decay * 0.13;
    }
    if (id === 6) {
      const e = Math.min(
        1,
        Math.exp(-t * 24) +
          0.72 * Math.exp(-Math.abs(t - 0.018) * 140) +
          0.58 * Math.exp(-Math.abs(t - 0.031) * 95),
      );
      l = (wl * 0.44 + smoothL * 0.79) * e;
      r = (wr * 0.44 + smoothR * 0.79) * e;
    }
    const quant = (x) =>
      Math.max(-32767, Math.min(32767, Math.round(Math.tanh(x * 1.43) * env * 29400)));
    result.push('  pcm(' + quant(l) + ', ' + quant(r) + ');');
  }
  return result;
}
for (let ep = 0; ep < 6; ep++) {
  const out = ['KasetBanka.kit(' + ep + ', (instrument, pcm) => {'];
  for (const v of voices.filter((v) => v.ep === ep)) out.push(...capture(v));
  out.push('});');
  fs.writeFileSync(path.join(kits, 'set-' + num(ep + 1) + '.js'), out.join('\n') + '\n');
}
console.log(
  JSON.stringify({
    authored: codeLines,
    musicalEvents: eventCount,
    playableNotes: noteCount,
    stereoFrames: frames,
    arrangements: scoreLines,
    total: 250000,
  }),
);
