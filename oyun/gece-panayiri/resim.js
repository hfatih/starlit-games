'use strict';
const Kabin = (() => {
  const M = Panayir,
    T = Math.PI * 2,
    cream = '#ffdfa1',
    ink = '#26192b',
    teal = '#69d6c2',
    coral = '#f37b58';
  function circle(c, x, y, r, fill, stroke = '', w = 1) {
    c.beginPath();
    c.arc(x, y, r, 0, T);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.lineWidth = w;
      c.strokeStyle = stroke;
      c.stroke();
    }
  }
  function line(c, pts, color, w = 1, close = false, fill = null) {
    c.beginPath();
    c.moveTo(...pts[0]);
    for (let i = 1; i < pts.length; i++) c.lineTo(...pts[i]);
    if (close) c.closePath();
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (color) {
      c.lineWidth = w;
      c.strokeStyle = color;
      c.stroke();
    }
  }
  function rect(c, x, y, w, h, col) {
    c.fillStyle = col;
    c.fillRect(x, y, w, h);
  }
  function label(c, text, x, y, size, color, font = 'Archivo', align = 'center') {
    c.save();
    c.textAlign = align;
    c.textBaseline = 'middle';
    c.fillStyle = color;
    c.font = size + 'px ' + font + ', sans-serif';
    c.fillText(text, x, y);
    c.restore();
  }
  function star(c, x, y, r, fill, n = 5, inner = 0.43) {
    const p = [];
    for (let i = 0; i < n * 2; i++) {
      const a = (i * Math.PI) / n - Math.PI / 2,
        rad = i % 2 ? r * inner : r;
      p.push([x + Math.cos(a) * rad, y + Math.sin(a) * rad]);
    }
    line(c, p, '', 0, true, fill);
  }
  function gleam(c, x, y, r, color) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'transparent');
    c.fillStyle = g;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function rivet(c, x, y, r = 2.9) {
    circle(c, x, y + 1, r + 1, '#251628');
    circle(c, x, y, r, '#b39c77', '#392e37', 0.7);
    line(
      c,
      [
        [x - r * 0.55, y + r * 0.32],
        [x + r * 0.55, y - r * 0.32],
      ],
      '#574650',
      0.9,
    );
  }
  function stripe(c, pts, color, w) {
    line(c, pts, '#1c1726', w + 3);
    line(c, pts, color, w);
    line(
      c,
      pts.map(([x, y]) => [x - 1, y - 1]),
      '#fff0bcbb',
      1,
    );
  }
  function arc(c, x, y, r, start, end, color, w) {
    c.beginPath();
    c.arc(x, y, r, start, end);
    c.lineWidth = w;
    c.strokeStyle = color;
    c.stroke();
  }
  function staticArt(c, art) {
    c.lineJoin = 'round';
    c.lineCap = 'round';
    const g = c.createLinearGradient(0, 0, 455, 700);
    g.addColorStop(0, '#492039');
    g.addColorStop(0.46, '#3b2135');
    g.addColorStop(1, '#281c33');
    rect(c, 0, 0, 460, 730, g);
    c.save();
    c.beginPath();
    c.roundRect(12, 12, 405, 695, [120, 110, 24, 24]);
    c.clip();
    if (art.complete && art.naturalWidth) {
      c.globalAlpha = 0.41;
      c.drawImage(art, 7, 5, 417, 690);
      c.globalAlpha = 1;
    }
    const wash = c.createLinearGradient(0, 40, 0, 710);
    wash.addColorStop(0, '#29153050');
    wash.addColorStop(0.53, '#2d1b3570');
    wash.addColorStop(1, '#411e398c');
    rect(c, 0, 0, 420, 730, wash);
    // Printed stripes around the lower field echo the looping roller-coaster track.
    for (const [ox, col] of [
      [0, '#eeb773'],
      [6, '#e77d59'],
      [12, '#76bdb1'],
    ]) {
      c.beginPath();
      c.moveTo(30 + ox, 157);
      c.bezierCurveTo(30 + ox, 322, 14 + ox, 492, 103 + ox, 568);
      c.strokeStyle = col + '99';
      c.lineWidth = 2;
      c.stroke();
      c.beginPath();
      c.moveTo(392 - ox, 157);
      c.bezierCurveTo(392 - ox, 322, 414 - ox, 492, 321 - ox, 568);
      c.stroke();
    }
    for (let i = 0; i < 58; i++) {
      const x = 36 + ((i * 127 + 13) % 362),
        y = 115 + ((i * 59) % 475);
      if (i % 3) circle(c, x, y, 0.7, '#f5d29477');
      else star(c, x, y, 2.7, '#f5cf9977', 4, 0.23);
    }
    c.restore();
    // Enamel apron and shooter groove.
    const apron = c.createLinearGradient(0, 590, 0, 730);
    apron.addColorStop(0, '#7a3346');
    apron.addColorStop(1, '#3b2234');
    line(
      c,
      [
        [9, 553],
        [24, 578],
        [92, 640],
        [122, 645],
        [174, 685],
        [252, 685],
        [301, 645],
        [327, 638],
        [410, 565],
        [416, 721],
        [9, 721],
      ],
      '#bf9968',
      2,
      true,
      apron,
    );
    for (const side of [-1, 1]) {
      c.save();
      c.translate(211, 0);
      c.scale(side, 1);
      for (let j = 0; j < 3; j++)
        line(
          c,
          [
            [47, 694 + j * 4],
            [109 + j * 5, 668 + j * 2],
            [167, 629 + j * 7],
          ],
          j === 1 ? teal : '#daa86e',
          1.8,
        );
      c.restore();
    }
    label(c, 'GECE  PANAYIRI', 213, 705, 15, cream);
    star(c, 126, 705, 4, coral, 4);
    star(c, 300, 705, 4, coral, 4);
    rect(c, 417, 125, 35, 586, '#201d2b');
    rect(c, 420, 152, 29, 492, '#382938');
    line(
      c,
      [
        [420, 145],
        [420, 649],
      ],
      '#9d8766',
      2,
    );
    line(
      c,
      [
        [451, 130],
        [451, 674],
      ],
      '#ceae76',
      2,
    );
    for (let i = 0; i < 45; i++) {
      const y = 214 + i * 8;
      line(
        c,
        [
          [424, y],
          [i % 4 === 0 ? 434 : 428, y],
        ],
        '#98795a',
        1,
      );
    }
    c.save();
    c.translate(436, 394);
    c.rotate(-Math.PI / 2);
    label(c, 'F I R L A T', 0, 0, 10, '#e9cfa2', 'Barlow');
    c.restore();
    c.beginPath();
    c.moveTo(450, 143);
    c.bezierCurveTo(450, 53, 386, 14, 298, 14);
    c.lineWidth = 7;
    c.strokeStyle = '#1f1724';
    c.stroke();
    c.lineWidth = 3;
    c.strokeStyle = '#ceac80';
    c.stroke();
    c.lineWidth = 1;
    c.strokeStyle = '#ffdda4';
    c.stroke();
    // The outer brass rail has a dark foot, a rounded face and a polished edge.
    for (const r of M.rails) {
      if (r.kind === 'sling') continue;
      const pts = [
        [r.x, r.y],
        [r.u, r.v],
      ];
      const col =
        r.kind === 'target'
          ? coral
          : r.kind === 'post'
            ? '#7cbbaf'
            : r.kind === 'guide'
              ? '#bab7a7'
              : '#c19366';
      line(
        c,
        pts.map(([x, y]) => [x + 1.4, y + 2.2]),
        '#211528',
        r.r * 2 + 3,
      );
      stripe(c, pts, col, r.r * 2 - 1);
    }
    for (const [a, b] of [
      [58, 130],
      [365, 293],
    ]) {
      const side = Math.sign(b - a);
      const pts = [
        [a, 451],
        [a + 12 * side, 517],
        [b, 551],
      ];
      line(c, pts, '#271527', 12, true, '#2f3740');
      line(c, pts, '#cf9b72', 6, true);
      line(c, pts, '#f0d0a0', 2, true);
      c.save();
      c.translate(a, 451);
      c.scale(side, 1);
      line(
        c,
        [
          [5, 13],
          [18, 61],
          [58, 89],
        ],
        '#793c48',
        2,
        true,
        '#a95150',
      );
      for (let j = 0; j < 3; j++)
        line(
          c,
          [
            [11 + j * 2, 37 + j * 6],
            [24 + j * 5, 63 + j * 4],
            [42 + j * 4, 74 + j * 5],
          ],
          j % 2 ? cream : teal,
          2,
        );
      rivet(c, 2, 4, 3);
      rivet(c, 14, 64, 3);
      rivet(c, 65, 93, 3);
      c.restore();
    }
    for (const x of [108, 316]) {
      star(c, x, 581, 7, '#edce97', 4, 0.28);
      circle(c, x, 581, 10, '', '#c98e6f', 1);
    }
    [13, 449].forEach((x) => [15, 716].forEach((y) => rivet(c, x, y, 3.2)));
  }
  function gate(c, o, active, t, hot) {
    const { x, y } = o;
    const col = active ? teal : '#a4a68e';
    if (active || hot) gleam(c, x, y, 36, hot ? '#81ffde88' : '#65cbbb35');
    c.save();
    c.translate(x, y);
    for (let k = 0; k < 3; k++) {
      const yy = -6 + k * 8;
      line(
        c,
        [
          [-12, yy + 4],
          [0, yy - 3],
          [12, yy + 4],
        ],
        ink,
        5,
      );
      line(
        c,
        [
          [-12, yy + 4],
          [0, yy - 3],
          [12, yy + 4],
        ],
        col,
        2,
      );
    }
    line(
      c,
      [
        [-21, 1],
        [21, 1],
      ],
      '#392c39',
      4,
    );
    line(
      c,
      [
        [-21, 1],
        [21, 1],
      ],
      '#a8aa9b',
      1.1,
    );
    const h = hot ? 2 + Math.abs(Math.cos(t * 22)) * 7 : 6;
    rect(c, -10, -h, 20, h * 2, col);
    line(
      c,
      [
        [-8, -h + 1],
        [7, -h + 1],
      ],
      cream,
      1.1,
    );
    star(c, 0, 0, Math.min(5, h), '#3d5257', 4);
    c.restore();
  }
  function bumper(c, o, i, lit, hot) {
    const { x, y, r } = o;
    c.save();
    c.translate(x, y);
    if (hot) gleam(c, 0, 0, r + 27, o.color + 'bd');
    circle(c, 1, 5, r + 5, '#241726bc');
    circle(c, 0, 2, r + 3, '#211d29', '#deb98b', 2);
    circle(c, 0, 0, r + 1, hot ? '#fff1b4' : '#869296', '#26343b', 2);
    circle(c, 0, -2, r - 2, lit ? o.color : '#a58c7e', '#53293c', 2);
    const body = c.createRadialGradient(-6, -9, 1, 0, -1, r);
    body.addColorStop(0, hot ? '#fffbe0' : '#ffdda2');
    body.addColorStop(0.56, o.color);
    body.addColorStop(1, '#694357');
    circle(c, 0, -3, r - 6, body, '#ffdaad', 1.4);
    circle(c, 0, -3, r - 10, '', '#65384d', 1.3);
    star(c, 0, -3, r - 12, '#502c3c', 5, 0.45);
    star(c, 0, -4, 6.5, hot ? 'white' : '#ffcf86', 5, 0.46);
    for (let k = 0; k < 4; k++) {
      const a = ((k + 0.5) * Math.PI) / 2;
      circle(c, Math.cos(a) * (r - 2), Math.sin(a) * (r - 2), 1.5, '#fff0b9');
    }
    if (lit) arc(c, 0, 0, r + 7, -2.6, -0.55, o.color, 2.6);
    c.restore();
  }
  function wheel(c, s, t, phase) {
    const o = M.gong,
      x = o.x,
      y = o.y;
    const active = s.stage >= 1;
    c.save();
    c.translate(x, y);
    line(
      c,
      [
        [-33, 64],
        [0, -3],
        [32, 64],
      ],
      '#35202d',
      6,
    );
    line(
      c,
      [
        [-33, 64],
        [0, -3],
        [32, 64],
      ],
      '#c89b73',
      3,
    );
    line(
      c,
      [
        [-36, 65],
        [36, 65],
      ],
      '#c0976c',
      2,
    );
    circle(c, 0, 0, 56, '#37243a99', '#e0ab75', 2.5);
    circle(c, 0, 0, 51, '', '#bc6e67', 2);
    circle(c, 0, 0, 36, '', '#c7a57c99', 1);
    for (let i = 0; i < 12; i++) {
      const a = (i * T) / 12 + phase;
      const xx = Math.cos(a) * 53,
        yy = Math.sin(a) * 53;
      line(
        c,
        [
          [0, 0],
          [xx, yy],
        ],
        '#e6b47c',
        1.1,
      );
      circle(c, xx, yy, 2, active ? '#fbe3a0' : '#ceae86');
      if (i % 2) continue;
      const lit = i / 2 < s.cabins;
      line(
        c,
        [
          [xx - 4, yy + 2],
          [xx - 6, yy + 8],
          [xx + 6, yy + 8],
          [xx + 4, yy + 2],
        ],
        '#eacba3',
        1,
      );
      line(
        c,
        [
          [xx - 8, yy + 8],
          [xx + 8, yy + 8],
          [xx + 5, yy + 14],
          [xx - 5, yy + 14],
        ],
        '#43263a',
        1,
        true,
        lit ? '#ffcf77' : '#8b6671',
      );
      if (lit) gleam(c, xx, yy + 9, 12, '#ffd58555');
    }
    const strike = s.stage === 2 || s.stage === 3;
    if (strike) gleam(c, 0, 0, 42, '#ffc46888');
    circle(c, 0, 3, 24, '#251b2b');
    circle(c, 0, 0, 23, '#946658', '#ffcf89', 2);
    circle(c, 0, -2, 18, strike ? '#efac60' : '#c3926d', '#634153', 2);
    circle(c, 0, -3, 12, '', '#ffe09b', 1);
    star(c, 0, -3, 9, strike ? '#fff3aa' : '#70454b', 8, 0.42);
    c.restore();
  }
  function bat(c, index, f) {
    const p = M.pivots[index];
    c.save();
    c.translate(p.x, p.y);
    c.rotate(f.angle);
    function shape(shift, col) {
      c.beginPath();
      c.moveTo(0, -10 + shift);
      c.lineTo(M.length, -6 + shift);
      c.arc(M.length, shift, 6, -Math.PI / 2, Math.PI / 2);
      c.lineTo(0, 10 + shift);
      c.arc(0, shift, 10, Math.PI / 2, Math.PI * 1.5);
      c.closePath();
      c.fillStyle = col;
      c.fill();
    }
    shape(3, '#241726');
    shape(0, '#c75655');
    c.beginPath();
    c.moveTo(0, -6.5);
    c.lineTo(M.length - 1, -3);
    c.quadraticCurveTo(M.length + 4, 0, M.length - 1, 3);
    c.lineTo(1, 6);
    c.arc(1, 0, 6, Math.PI / 2, Math.PI * 1.5);
    c.fillStyle = '#ffdb9d';
    c.fill();
    line(
      c,
      [
        [13, -2],
        [M.length - 9, -0.8],
      ],
      '#f6f4ba',
      1.9,
    );
    rivet(c, 0, 0, 3.7);
    c.restore();
  }
  function ball(c, b, i, trail) {
    if (trail?.length) {
      c.beginPath();
      c.moveTo(trail[0].x, trail[0].y);
      for (const p of trail) c.lineTo(p.x, p.y);
      c.strokeStyle = ['#ffe6a247', '#abfce14d', '#ffa78c4d'][i % 3];
      c.lineWidth = 6;
      c.stroke();
    }
    const x = b.x,
      y = b.y;
    circle(c, x + 2, y + 4, 8, '#1c15269c');
    const g = c.createRadialGradient(x - 3, y - 4, 0.2, x, y, 8.5);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.28, '#fffbe5');
    g.addColorStop(0.53, ['#bbc6c4', '#95ddd1', '#f8bc90'][i % 3]);
    g.addColorStop(0.72, '#53516a');
    g.addColorStop(0.86, '#372839');
    g.addColorStop(1, '#c8b2a0');
    circle(c, x, y, 8, g, '#fff3c9', 0.75);
    arc(c, x, y, 6, 0.53, 1.82, '#f6a881', 1.2);
  }
  class Board {
    constructor(canvas) {
      this.canvas = canvas;
      this.c = canvas.getContext('2d');
      this.art = new Image();
      this.art.src = 'assets/panayir.webp';
      this.art.onload = () => (this.base = null);
      this.base = null;
      this.fx = [];
      this.trails = new Map();
      this.spin = 0;
      this.shake = 0;
    }
    reset() {
      this.fx = [];
      this.trails.clear();
      this.spin = 0;
      this.shake = 0;
    }
    event(e, reduced) {
      if (['flipper', 'rail'].includes(e.type)) return;
      if (!reduced && ['nudge', 'tilt'].includes(e.type)) this.shake = e.type === 'tilt' ? 4 : 2;
      this.fx.push({ ...e, life: 1 });
      if (this.fx.length > 30) this.fx.shift();
    }
    draw(s, dt, reduced) {
      const c = this.c,
        el = this.canvas;
      const vw = el.clientWidth;
      if (!vw) return;
      const ratio = Math.min(2.4, Math.max(1, (vw / M.W) * (window.devicePixelRatio || 1)));
      const w = Math.round(M.W * ratio),
        h = Math.round(M.H * ratio);
      if (el.width !== w || el.height !== h) {
        el.width = w;
        el.height = h;
        this.base = null;
      }
      c.setTransform(w / M.W, 0, 0, h / M.H, 0, 0);
      c.lineCap = 'round';
      c.lineJoin = 'round';
      if (!this.base) {
        this.base = document.createElement('canvas');
        this.base.width = w;
        this.base.height = h;
        const baseC = this.base.getContext('2d');
        baseC.scale(w / M.W, h / M.H);
        staticArt(baseC, this.art);
      }
      c.clearRect(0, 0, M.W, M.H);
      c.save();
      this.shake = Math.max(0, this.shake - dt * 12);
      if (this.shake && !reduced) c.translate(Math.sin(s.elapsed * 75) * this.shake, 0);
      c.drawImage(this.base, 0, 0, M.W, M.H);
      const t = reduced ? 0 : s.elapsed;
      // Tiny incandescent lamps trace the radius of the top arch.
      for (let i = 0; i < 21; i++) {
        const a = Math.PI + (i * Math.PI) / 20,
          x = 214 + 186 * Math.cos(a),
          y = 155 + 118 * Math.sin(a);
        const on =
          s.stage === 3
            ? (i + Math.floor(t * 4)) % 5 < 3
            : s.phase === 'ready'
              ? (i + Math.floor(t * 2)) % 6 === 0
              : i % 5 === 0;
        circle(c, x, y, 2.3, on ? '#ffe2a2' : '#906b62', '#513446', 0.65);
        if (on && !reduced) gleam(c, x, y, 5.5, '#ffbd674b');
      }
      for (let i = 0; i < 3; i++) {
        const o = M.lanes[i],
          lit = s.lanes[i],
          skill = i === s.skillLane && (s.phase === 'ready' || s.balls.some((b) => b.skill > 0));
        if (lit || skill) gleam(c, o.x, o.y, 20, lit ? '#ffda856b' : '#7de1cc55');
        circle(c, o.x, o.y, 12, lit ? '#e9b368' : '#5b3844', skill ? teal : '#c79670', 1.6);
        label(c, o.letter, o.x, o.y + 0.3, 13, lit ? ink : cream);
        if (skill) arc(c, o.x, o.y, 16, 0.1, Math.PI - 0.1, teal, 1.6);
      }
      for (let i = 0; i < 2; i++) {
        const o = M.gates[i];
        gate(
          c,
          o,
          s.stage === 1,
          t,
          this.fx.some((f) => f.type === 'gate' && f.x === o.x && f.life > 0.25),
        );
      }
      this.spin += (s.cabins * 0.41 + s.finals * Math.PI - this.spin) * Math.min(1, dt * 3.4);
      wheel(c, s, t, this.spin);
      M.bumpers.forEach((o, i) =>
        bumper(
          c,
          o,
          i,
          s.lights[i],
          this.fx.some((f) => f.type === 'bumper' && f.x === o.x && f.life > 0.55),
        ),
      );
      for (const [i, f] of s.flip.entries()) bat(c, i, f);
      for (let i = 0; i < 3; i++) {
        const x = 182 + i * 30,
          y = 514;
        circle(c, x, y, 6, i <= s.stage ? '#ffc56e' : '#6a4554', '#e3b986', 1);
        if (i <= s.stage) gleam(c, x, y, 10, '#ffca784d');
      }
      label(
        c,
        ['FENER ALAYI', 'DÖNME DOLAP', 'GECE GONGU', 'BÜYÜK FİNAL'][s.stage],
        213,
        534,
        9,
        '#f1ccb2',
        'Barlow',
      );
      label(c, '×' + s.mult, 211, 579, 21, '#ffda93');
      const py = 660 + (s.phase === 'ready' ? s.power * 25 : 0);
      line(
        c,
        [
          [435, py],
          [435, 701],
        ],
        '#4c4352',
        5,
      );
      const coil = [];
      for (let j = 0; j <= 14; j++) coil.push([435 + (j % 2 ? 8 : -8), py + ((701 - py) * j) / 14]);
      line(c, coil, '#b7a29a', 1.6);
      rect(c, 424, py - 8, 22, 8, '#a76964');
      rect(c, 424, py - 8, 22, 2, cream);
      if (s.phase === 'ready') ball(c, { x: 435, y: py - 16 }, 0);
      const living = new Set();
      s.balls.forEach((b) => {
        living.add(b.id);
        const trail = this.trails.get(b.id) || [];
        if (dt > 0) {
          trail.push({ x: b.x, y: b.y });
          if (trail.length > 6) trail.shift();
        }
        this.trails.set(b.id, trail);
        ball(c, b, b.id - 1, reduced ? null : trail);
      });
      for (const id of this.trails.keys()) if (!living.has(id)) this.trails.delete(id);
      for (const f of this.fx) {
        f.life -= dt * 1.6;
        if (f.life <= 0 || reduced) continue;
        if (f.type === 'finale' || f.type === 'show') {
          const spread = (1 - f.life) * 75 + 12;
          for (let j = 0; j < 12; j++) {
            const a = (j * T) / 12,
              xx = f.x + Math.cos(a) * spread,
              yy = f.y + Math.sin(a) * spread + (1 - f.life) * 12;
            c.globalAlpha = f.life * 0.85;
            star(c, xx, yy, 2 + 2 * f.life, j % 2 ? teal : cream, 4, 0.27);
          }
        }
        if (['show', 'jackpot', 'skill', 'finale'].includes(f.type)) {
          c.globalAlpha = Math.min(1, f.life * 1.6);
          label(c, '+' + f.n, f.x, f.y - 18 - (1 - f.life) * 28, 15, '#fff1ab');
        } else if (['bumper', 'gate', 'gong', 'target', 'sling'].includes(f.type)) {
          c.globalAlpha = f.life * 0.55;
          circle(c, f.x, f.y, 9 + (1 - f.life) * 32, '', cream, 1.2);
        }
        c.globalAlpha = 1;
      }
      this.fx = this.fx.filter((f) => f.life > 0);
      c.restore();
    }
  }
  return { Board };
})();
