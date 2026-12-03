'use strict';

const KasetSanat = (() => {
  const paper = '#f4eacb';
  const ink = '#181820';
  const palette = [
    ['#18152e', '#ff8765', '#b9a4e2', '#ffcc79'],
    ['#d0ece0', '#26777a', '#ff9473', '#35537f'],
    ['#eacc42', '#222027', '#ff4a56', '#f7edcc'],
    ['#142e28', '#a4c16b', '#ee9f5b', '#e7ddb6'],
    ['#ebe8db', '#20232a', '#3769ba', '#e15e3b'],
    ['#242032', '#e6a0c7', '#81cfc1', '#ffb869'],
  ];

  function modulo(n, max) {
    return ((Math.trunc(Number(n) || 0) % max) + max) % max;
  }
  function random(seed) {
    let s = seed >>> 0;
    return () => {
      s = (Math.imul(1664525, s) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }
  function poly(c, pts, color, outline, weight = 1) {
    c.beginPath();
    c.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.closePath();
    if (color) {
      c.fillStyle = color;
      c.fill();
    }
    if (outline) {
      c.strokeStyle = outline;
      c.lineWidth = weight;
      c.stroke();
    }
  }
  function line(c, pts, color, weight) {
    c.beginPath();
    c.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.strokeStyle = color;
    c.lineWidth = weight;
    c.stroke();
  }
  function box(c, x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  function oval(c, x, y, rx, ry, fill, stroke, width = 1, angle = 0) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke();
    }
  }
  function round(c, x, y, w, h, r, fill, stroke, width = 1) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke();
    }
  }

  // Slatted sunset, pressure-printed shadows and a perspective causeway.
  function synth(c, t, p) {
    box(c, 0, 0, 100, 100, p[0]);
    let y = [34, 34, 47, 28][t],
      x = [68, 32, 66, 41][t];
    const r = [24, 30, 31, 23][t];
    oval(c, x, y, r, r, p[1]);
    for (let k = 0; k < 7; k++)
      box(c, x - r - 1, y - 1 + k * 4.15, r * 2 + 2, 0.5 + k * 0.33, p[0]);
    const rand = random(14031 + t * 27);
    for (let i = -2; i < 100; ) {
      const w = 5 + rand() * 11,
        h = 5 + rand() * 18,
        roof = 62 - h;
      box(c, i, roof, w, h, '#4d3c68');
      line(c, [i, roof, i + w, roof], p[2], 0.55);
      i += w + 1.1;
    }
    const vanishing = [45, 70, 34, 58][t];
    poly(c, [-4, 61, 102, 61, 102, 101, -4, 101], '#262339');
    line(c, [0, 61, 100, 61], p[1], 0.9);
    for (let i = -100; i < 200; i += 17) line(c, [vanishing, 61, i, 102], '#977798', 0.58);
    for (const yy of [63, 66, 71, 78, 89]) line(c, [0, yy, 100, yy], '#8c7495', 0.57);
    const left = t % 2 === 0;
    c.save();
    if (!left) {
      c.translate(100, 0);
      c.scale(-1, 1);
    }
    for (let k = 0; k < 3; k++) {
      const a = 8 + k * 11,
        b = 35 + k * 8;
      const high = 2 + k * 11 + (t === 3 ? 8 : 0),
        low = 88 - k * 8;
      poly(c, [a, high, a + 6, high + 1, a + 6, low, a, low + 4], p[2]);
      poly(c, [a + 6, high + 1, b, high + 12, b, high + 15, a + 6, high + 6], p[1]);
      line(c, [a, high, a + 6, high + 1, b, high + 12], p[3], 0.75);
    }
    c.restore();
  }

  // Three projections of a modular greenhouse. Glazing is laid over the plants.
  function glass(c, t, p) {
    box(c, 0, 0, 100, 100, p[0]);
    for (let n = -80; n < 140; n += 9) line(c, [n, 0, n + 55, 100], '#a3cfc5', 0.55);
    const x = [54, 39, 64, 45][t],
      y = [57, 65, 59, 52][t];
    oval(c, x + (t % 2 ? 17 : -16), 22 + 9 * (t % 3), 16, 16, p[2]);
    poly(c, [x - 34, y + 18, x + 3, y + 32, x + 50, y + 14, x + 10, y + 1], '#82b6a9');
    const span = t === 2 ? 33 : 27,
      rise = 26 + (t % 3) * 5;
    const corners = [x - span, y - 1, x + 2, y + 10, x + span, y - 1, x - 2, y - 13];
    poly(c, corners, '#97d4c9', p[1], 1);
    for (let i = -3; i <= 4; i++) {
      const bx = x + i * 4.1,
        by = y + 13 - Math.abs(i);
      line(c, [bx, by, bx + 1, by - 13], p[1], 1.2);
      oval(c, bx - 1.6, by - 7, 3, 1.65, '#4a9890', null, 1, 0.5);
      oval(c, bx + 2.2, by - 12, 2.5, 1.55, p[1], null, 1, -0.66);
    }
    c.save();
    c.globalAlpha *= 0.61;
    poly(c, [x - span, y - 1, x + 2, y + 10, x + 2, y + 26, x - span, y + 14], '#80b5ca');
    poly(c, [x + 2, y + 10, x + span, y - 1, x + span, y + 14, x + 2, y + 26], '#57abac');
    c.restore();
    for (let i = 0; i <= 4; i++) {
      const a = i / 4,
        xx = x - span + (span + 2) * a,
        yy = y - 1 + 11 * a;
      line(c, [xx, yy + 15, xx, yy, xx + 12, yy - rise, xx + 29, yy - rise - 5], p[3], 0.98);
      if (i === 0 || i === 4) line(c, [xx + 12, yy - rise, xx + 26, yy - 12], p[1], 1.05);
    }
    line(c, [x - span + 12, y - rise - 1, x + 14, y - rise + 10], p[1], 1.2);
    line(c, [x - span, y + 14, x + 2, y + 26, x + span, y + 14, x + span, y - 1], p[1], 1.25);
    for (let j = 0; j < 3; j++) {
      const yy = 86 + j * 2;
      line(c, [7, yy, 22 + j * 4, yy], p[1], 0.6);
    }
  }

  function broken(c, t, p) {
    box(c, 0, 0, 100, 100, p[0]);
    c.save();
    c.translate(50, 50);
    c.rotate([-0.27, 0.17, -0.13, 0.33][t]);
    c.translate(-50, -50);
    const cell = [12, 18, 10, 14][t];
    for (let y = -2; y < 14; y++)
      for (let x = -2; x < 14; x++) {
        if ((x + y) % 2 === 0) box(c, x * cell, y * cell, cell + 0.15, cell + 0.15, p[1]);
      }
    const rand = random(8809 + t * 75),
      tear = [43, 31, 42, 36][t],
      edge = [];
    for (let i = -15; i <= 117; i += 3) edge.push(i, tear + 0.23 * i + 5 * rand());
    poly(c, [...edge, 123, 131, -18, 131], p[3]);
    const shadow = edge.map((v, i) => (i % 2 ? v + 3 : v));
    poly(c, [...shadow, 123, 131, -18, 131], p[2]);
    c.restore();
    c.save();
    c.translate(56 - t * 3, 58 + (t % 2) * 8);
    c.rotate(-0.61 + t * 0.18);
    poly(
      c,
      [
        -44, 11, -17, -16, -20, -2, -5, -19, -8, -5, 13, -23, 8, -3, 40, -14, 13, 12, 17, 1, -3, 16,
        2, 4, -15, 19, -13, 7,
      ],
      p[1],
    );
    line(c, [-33, 22, -17, 13, -11, 16, 0, 9, 4, 11, 25, -1], p[3], 1.15);
    c.restore();
    for (let j = 0; j < 9; j++) box(c, 8 + j * 1.75, 83, 0.7 + (j % 3) * 0.22, 8, p[1]);
  }

  function dub(c, t, p) {
    box(c, 0, 0, 100, 100, p[0]);
    const cx = [43, 63, 36, 53][t],
      cy = [55, 53, 59, 61][t],
      r = [29, 26, 27, 28][t];
    for (let i = 0; i < 5; i++)
      oval(c, cx, cy, r + 4 + i * 5.3, r + 4 + i * 5.3, null, '#356246', 0.8);
    const rand = random(3081 + t * 673);
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * Math.PI * 2 + rand() * 0.22,
        stem = r * 0.78,
        len = 12 + rand() * 17;
      c.save();
      c.translate(cx + Math.cos(a) * stem, cy + Math.sin(a) * stem);
      c.rotate(a);
      line(c, [0, 0, len, 0], p[1], 0.9);
      for (let k = 0; k < 4; k++) {
        const at = 4 + (k * (len - 5)) / 4;
        oval(c, at + 2, -2.8, 5.1, 1.9, k % 2 ? p[1] : '#5c9667', null, 1, -0.7);
        oval(c, at + 2, 2.8, 5.1, 1.9, k % 2 ? '#78a665' : p[1], null, 1, 0.7);
      }
      c.restore();
    }
    oval(c, cx, cy, r, r, '#10221e', p[2], 1.7);
    for (let i = 0; i < 6; i++)
      oval(c, cx, cy, r - 3 - i * 2.8, r - 3 - i * 2.8, null, i % 2 ? '#517a55' : '#30503e', 1);
    oval(c, cx, cy, 9, 9, p[2], p[3], 0.75);
    oval(c, cx - 2.2, cy - 2.8, 2.8, 1.5, p[3], null, 1, -0.4);
  }

  function electro(c, t, p) {
    const backgrounds = [p[0], p[1], p[0], p[0]],
      lines = [p[1], paper, p[2], p[1]];
    box(c, 0, 0, 100, 100, backgrounds[t]);
    c.save();
    c.translate(50, 50);
    c.rotate([0.0, -0.45, 0.53, 0.2][t]);
    c.translate(-50, -50);
    const h = 5.1 + (t % 2) * 1.7;
    for (let y = -40; y < 145; y += h) {
      const pts = [];
      for (let x = -35; x <= 140; x += 2.4) {
        const of = x - (48 + t * 2),
          d = Math.abs(of) / 34;
        const bend = d < 1 ? Math.cos(d * Math.PI * 0.5) ** 2 * (15 + 8 * Math.sin(y / 21 + t)) : 0;
        pts.push(x, y - bend);
      }
      line(c, pts, lines[t], 2.1 + t * 0.35);
    }
    c.restore();
    const bx = [18, 69, 26, 57][t],
      by = [27, 68, 72, 24][t];
    box(c, bx, by, 18, 18, t === 2 ? p[1] : p[3]);
    box(c, bx + 3, by + 3, 12, 12, t === 2 ? p[3] : backgrounds[t]);
    box(c, bx + 6, by + 6, 6, 6, t === 2 ? p[1] : p[3]);
  }

  function disco(c, t, p) {
    box(c, 0, 0, 100, 100, p[0]);
    const rand = random(9071 + t * 93),
      cx = [56, 47, 43, 61][t],
      cy = [52, 60, 43, 50][t],
      tilt = [-0.48, 0.22, -0.28, 0.54][t];
    for (let i = 0; i < 36; i++) {
      const x = rand() * 100,
        y = rand() * 100;
      if (i % 7 === 0) {
        line(c, [x - 2, y, x + 2, y], paper, 0.55);
        line(c, [x, y - 2, x, y + 2], paper, 0.55);
      } else box(c, x, y, 0.7, 0.9, paper);
    }
    c.save();
    c.translate(cx, cy);
    c.rotate(tilt);
    for (let i = 0; i < 6; i++)
      oval(
        c,
        0,
        0,
        31 + i * 4.5,
        9 + i * 2.5,
        null,
        i % 3 === 0 ? p[2] : i % 3 === 1 ? p[1] : p[3],
        i % 2 ? 0.8 : 1.5,
      );
    const radius = [23, 27, 18, 23][t];
    oval(c, 0, 0, radius, radius, p[1], p[3], 1);
    c.save();
    c.beginPath();
    c.arc(0, 0, radius, 0, Math.PI * 2);
    c.clip();
    for (let i = -5; i <= 6; i++) {
      c.beginPath();
      c.moveTo(-31, i * 5);
      c.bezierCurveTo(-9, i * 5 - 6, 9, i * 5 + 8, 33, i * 5 + 1);
      c.strokeStyle = i % 2 ? '#9c699f' : '#f8ba9e';
      c.lineWidth = i % 3 === 0 ? 2.4 : 0.8;
      c.stroke();
    }
    c.restore();
    for (let j = 0; j < 4; j++) {
      c.beginPath();
      c.ellipse(0, 0, 36 + j * 4.7, 12 + j * 2.5, 0, 0, Math.PI);
      c.strokeStyle = j % 2 ? p[2] : p[3];
      c.lineWidth = j === 1 ? 2.8 : 1;
      c.stroke();
    }
    oval(c, -36, 14, 3.8, 3.8, p[2]);
    c.restore();
  }

  const prints = [synth, glass, broken, dub, electro, disco];
  function cover(c, x, y, size, ep, track) {
    if (!(size > 0)) return;
    const e = modulo(ep, 6),
      t = modulo(track, 4),
      p = palette[e];
    c.save();
    c.translate(x - size / 2, y - size / 2);
    c.scale(size / 100, size / 100);
    c.beginPath();
    c.rect(0, 0, 100, 100);
    c.clip();
    prints[e](c, t, p);
    const rand = random(209321 + e * 1203 + t * 871);
    c.save();
    c.globalAlpha *= 0.21;
    for (let i = 0; i < 212; i++) {
      const xx = rand() * 100,
        yy = rand() * 100,
        sz = 0.16 + rand() * 0.48;
      box(c, xx, yy, sz * 2, sz, i % 2 ? paper : ink);
    }
    c.restore();
    c.lineWidth = 0.85;
    c.strokeStyle = 'rgba(20,22,32,.32)';
    c.strokeRect(0.45, 0.45, 99.1, 99.1);
    c.restore();
  }

  function reel(c, x, y, r, angle, label, inner) {
    oval(c, x, y, r, r, ink, '#080b13', 0.9);
    for (let k = 1; k < 4; k++) oval(c, x, y, r - k * 0.8, r - k * 0.8, null, '#635e66', 0.27);
    oval(c, x, y, 4.9, 4.9, label, inner, 0.6);
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    for (let i = 0; i < 6; i++) {
      c.rotate(Math.PI / 3);
      poly(c, [1.6, -0.8, 4.2, -0.8, 4.3, 0.6, 2, 0.7], inner);
    }
    c.restore();
    oval(c, x, y, 1.16, 1.16, ink);
  }

  function tape(c, x, y, w, h, ep, track, phase = 0) {
    if (!(w > 0 && h > 0)) return;
    const e = modulo(ep, 6),
      t = modulo(track, 4),
      p = palette[e];
    const tint =
      e === 4
        ? '#d4cdbb'
        : e === 1
          ? '#8cc5bd'
          : e === 0
            ? '#c88371'
            : e === 2
              ? '#e3a65a'
              : e === 3
                ? '#789778'
                : '#ab90b3';
    c.save();
    c.translate(x - w / 2, y - h / 2);
    c.scale(w / 100, h / 62);
    round(c, 1.6, 2.7, 97, 58, 4.8, ink);
    round(c, 1.4, 1.4, 96, 57.8, 4.6, tint, ink, 1.8);
    round(c, 3.4, 3.4, 92, 53.6, 3.3, null, 'rgba(255,247,221,.51)', 0.55);
    round(c, 7.8, 6.4, 83.6, 35.4, 3.4, paper, ink, 0.83);
    c.save();
    round(c, 8.5, 7, 82.2, 34, 2.7);
    c.clip();
    box(c, 8, 8, 84, 5.2, p[2]);
    box(c, 8, 13.2, 84, 1.25, p[1]);
    for (let k = 0; k < 3; k++)
      poly(c, [9 + k * 4.4, 8, 12 + k * 4.4, 8, 9 + k * 4.4, 13, 6 + k * 4.4, 13], p[3]);
    for (let i = 0; i < 4; i++) box(c, 76 + i * 2.3, 8.25, 0.7, 4.4, ink);
    line(c, [10, 37.7, 90, 37.7], p[1], 1.15);
    c.restore();
    round(c, 18, 17, 64, 18.7, 8.9, ink, '#625a5d', 1);
    round(c, 20, 18.6, 60, 15.5, 7.2, '#8b7868', '#312e35', 0.6);
    const leftR = 6.7 + 0.45 * t,
      rightR = 8.05 - 0.45 * t;
    box(c, 26, 26, 48, 4.2, '#3e302e');
    reel(c, 29, 26.7, leftR, Number(phase) || 0, paper, ink);
    reel(c, 71, 26.7, rightR, (Number(phase) || 0) * (leftR / rightR) + 0.32, paper, ink);
    round(c, 39, 21.5, 22, 8.1, 1.7, 'rgba(212,211,187,.47)', ink, 0.7);
    for (let i = 0; i < 7; i++)
      line(c, [42 + i * 2.6, 21.8, 42 + i * 2.6, 23 + (i % 3 === 0 ? 1.8 : 0)], ink, 0.46);
    poly(c, [15, 57.7, 21, 43.6, 77.9, 43.6, 84.1, 57.7], tint, ink, 0.88);
    line(c, [21.8, 45.5, 77.4, 45.5], paper, 0.55);
    oval(c, 31, 53, 2.3, 2.3, ink);
    oval(c, 68, 53, 2.3, 2.3, ink);
    round(c, 41.5, 51.9, 4, 3.2, 0.7, ink);
    round(c, 54.5, 51.9, 4, 3.2, 0.7, ink);
    for (const [sx, sy] of [
      [5.4, 5.6],
      [93.6, 5.6],
      [5.4, 54.7],
      [93.6, 54.7],
      [49.5, 47.5],
    ]) {
      oval(c, sx, sy, 1.25, 1.25, paper, ink, 0.55);
      line(c, [sx - 0.6, sy + 0.52, sx + 0.62, sy - 0.5], ink, 0.43);
    }
    c.restore();
  }
  return { cover, tape };
})();
