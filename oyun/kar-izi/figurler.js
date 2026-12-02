'use strict';

/* Hand-painted piste sprites. World callers provide an anchor at snow level. */
const KayakFigur = (() => {
  const night = '#24314f';
  const indigo = '#414d79';
  const shadow = '#6578a4';
  const ice = '#d4e9f4';
  const snow = '#fffdf4';
  const vermilion = '#f05237';

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  function path(c, color, points) {
    c.beginPath();
    c.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
    c.closePath();
    c.fillStyle = color;
    c.fill();
  }

  function line(c, color, width, points) {
    c.beginPath();
    c.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.lineJoin = 'round';
    c.lineCap = 'round';
    c.stroke();
  }

  function ellipse(c, color, x, y, rx, ry, tilt = 0) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, tilt, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
  }

  function ski(c, foot, turn, spread, side, p) {
    c.save();
    c.translate(foot, 0);
    c.transform(1, side * 0.025, turn * 0.12 - side * spread * 0.27, 1, 0, 0);
    c.beginPath();
    c.moveTo(-2.4, 10);
    c.quadraticCurveTo(-3.9, 9.5, -4, 7.5);
    c.lineTo(-2.2, -25);
    c.quadraticCurveTo(-1.5, -31.5, 1, -31.5);
    c.quadraticCurveTo(3.6, -29.5, 3.2, -25);
    c.lineTo(3.5, 7.5);
    c.quadraticCurveTo(3.8, 9.8, 1.7, 10.3);
    c.closePath();
    c.fillStyle = p.ski;
    c.fill();
    line(c, p.glint, 0.8, [-2.5, 7, -1.3, -24, 0.5, -29]);
    path(c, p.signal, [-2.8, 7, 2.9, 4.5, 3, 7.1, -2.7, 9]);
    path(c, p.signal, [-1.9, -23.4, 2.5, -26, 2.5, -23.5, -1.9, -21]);
    line(c, p.glint, 0.85, [-1.6, 3.5, 2.3, 1.8]);
    c.restore();
  }

  function leg(c, side, foot, knee, hip, kneeY, hipY, p) {
    const k = knee + side * 0.5;
    // Straight outside leg, folded inside leg and the crease over each boot.
    c.beginPath();
    c.moveTo(hip - 5.8, hipY);
    c.quadraticCurveTo((hip + k) / 2 - 7.5, (hipY + kneeY) / 2, k - 5.8, kneeY + 1);
    c.lineTo(foot - 4.2, -6.5);
    c.quadraticCurveTo(foot, -4.5, foot + 4.1, -7);
    c.lineTo(k + 5.8, kneeY + 1.4);
    c.quadraticCurveTo((hip + k) / 2 + 7.5, (hipY + kneeY) / 2, hip + 5.8, hipY);
    c.fillStyle = p.trouser;
    c.fill();
    path(c, p.trouserLight, [
      hip - 4.2,
      hipY + 2,
      hip + 0.4,
      hipY + 3,
      k - 1.7,
      kneeY - 3.5,
      k - 4.5,
      kneeY - 0.5,
      k - 5,
      kneeY - 3,
    ]);
    path(c, p.seam, [k + 4.7, kneeY, foot + 3, -8, foot + 1.4, -9, k + 2, kneeY + 5]);
    line(c, p.seam, 1.2, [k - 3.8, kneeY + 0.8, k - 0.8, kneeY - 0.3, k + 2.2, kneeY + 0.8]);
    path(c, p.boot, [
      foot - 4.5,
      -8.8,
      foot + 4.5,
      -9,
      foot + 5,
      -3,
      foot + 3.5,
      -0.6,
      foot - 4.4,
      -0.1,
      foot - 5,
      -2,
    ]);
    path(c, p.bootTrim, [foot - 4.2, -8, foot + 3, -8.5, foot + 2.7, -6, foot - 4.1, -5.4]);
    line(c, p.sole, 1.2, [foot - 4, -1.4, foot + 3.6, -1.8]);
  }

  function pole(c, grip, end, p) {
    line(c, p.pole, 1.25, [grip.x, grip.y, end.x, end.y]);
    line(c, p.glint, 0.6, [grip.x, grip.y + 2, (grip.x + end.x) / 2, (grip.y + end.y) / 2]);
    const basketX = end.x + (grip.x - end.x) * 0.075;
    const basketY = end.y + (grip.y - end.y) * 0.075;
    ellipse(c, p.pole, basketX, basketY, 2, 0.85);
  }

  function jacket(c, p) {
    c.beginPath();
    c.moveTo(-6.9, -28.6);
    c.quadraticCurveTo(-13.6, -28.3, -14.5, -22.9);
    c.quadraticCurveTo(-13.4, -14.8, -11.3, -3.3);
    c.quadraticCurveTo(-0.6, 1.3, 10.8, -2.5);
    c.lineTo(14.6, -22);
    c.quadraticCurveTo(13.6, -27.7, 6.1, -28.7);
    c.closePath();
    c.fillStyle = p.coat;
    c.fill();
    path(c, p.darkRed, [-13.4, -23.6, -7.7, -16.9, -5.4, -5, -10.7, -3.4]);
    path(c, p.darkRed, [13.7, -23.7, 10.6, -3.3, 5.8, -3.4, 8.8, -11.2]);
    path(c, p.lightRed, [-11.7, -24.6, -6.7, -28, 3.6, -27.6, 8.7, -25.3, -4.8, -25.9]);
    // Cut-and-sewn chevron across the back reads at both racing and map scales.
    path(
      c,
      p.mark,
      [
        -13.2, -23, -3.5, -19.8, 1.6, -20.4, 12.8, -25, 12.1, -21.4, 1.2, -16.7, -4.5, -16.4, -12.7,
        -20.2,
      ],
    );
    path(
      c,
      p.markShade,
      [
        -12.7, -20.2, -4.5, -16.4, 1.2, -16.7, 11.5, -21, 11.1, -19.4, 1.3, -14.9, -4.9, -15.2,
        -12.2, -18.5,
      ],
    );
    path(c, p.darkRed, [-1.7, -13.2, 0, -10, -0.5, -5, -2, -4.8]);
    path(
      c,
      p.coat,
      [-10.7, -6.9, -6.2, -5.5, 4.2, -5.3, 11, -7.2, 10.4, -2.5, -1, -0.5, -10.6, -3.1],
    );
    line(c, p.darkRed, 1.1, [-10.3, -3.8, -0.9, -2.4, 9.6, -3.7]);
    path(c, p.darkRed, [-6.5, -29.7, -1.1, -27, 6.4, -29.4, 6.8, -26, 0, -22.9, -6.7, -26]);
    path(c, p.lightRed, [-6.2, -29.2, -0.7, -27.3, 4.7, -28.6, 0.2, -26.1]);
  }

  function helmet(c, p) {
    // The nape, strap and back vents keep the downhill orientation unambiguous.
    path(c, p.collar, [-5.5, -3, 4.6, -3.4, 5.7, 2.5, 0.8, 4.5, -5.4, 2.7]);
    c.beginPath();
    c.moveTo(-8.4, -4);
    c.quadraticCurveTo(-8, -13.4, -0.5, -14);
    c.quadraticCurveTo(8.5, -14.3, 8.9, -4.8);
    c.quadraticCurveTo(8.2, 0.9, 5.3, 2.3);
    c.quadraticCurveTo(1.4, 4.2, -4.2, 2.8);
    c.quadraticCurveTo(-7.7, 1.3, -8.4, -4);
    c.fillStyle = p.helmet;
    c.fill();
    path(
      c,
      p.helmetShade,
      [1.3, -13, 5.8, -10.7, 8.1, -6.3, 8.1, -2.5, 5.4, 1.4, 0.5, 2.8, 3.4, -2.3, 4.5, -7.8],
    );
    path(c, p.glint, [-6.6, -7.2, -5.5, -10.1, -2.5, -12, 0.1, -12.2, -3.9, -10, -5.3, -7.2]);
    path(
      c,
      p.collar,
      [-8.2, -4.1, -3.3, -2.6, 2.7, -2.6, 8.6, -4.9, 8.4, -2.2, 3, 0.4, -3, 0.7, -7.8, -1.2],
    );
    line(c, p.mark, 0.95, [-4.9, -1.7, -1, -1, 3.7, -1.7]);
    line(c, p.helmetShade, 1.1, [-3.5, -8.9, -4.2, -6.6]);
    line(c, p.helmetShade, 1.1, [-1, -9.6, -1.4, -7.2]);
  }

  const racer = {
    ski: '#28324c',
    signal: '#ff6e36',
    glint: '#f0fbff',
    trouser: '#25334e',
    trouserLight: '#546685',
    seam: '#7185a2',
    boot: '#33334a',
    bootTrim: '#e97945',
    sole: '#a6c2ce',
    pole: '#4c5262',
    coat: '#ed4735',
    darkRed: '#a72d35',
    lightRed: '#ff8a50',
    mark: '#fff0d1',
    markShade: '#f5a058',
    collar: '#252d44',
    helmet: '#f8f1db',
    helmetShade: '#91a8bf',
    glove: '#202d43',
  };

  const phantom = {
    ski: '#2c7697',
    signal: '#b7ffff',
    glint: '#f1ffff',
    trouser: '#347590',
    trouserLight: '#8ed4df',
    seam: '#b6e5e8',
    boot: '#266984',
    bootTrim: '#defdf9',
    sole: '#b6f9f4',
    pole: '#3b879e',
    coat: '#63c4d3',
    darkRed: '#367d9e',
    lightRed: '#b9f3ed',
    mark: '#f5fffa',
    markShade: '#acdce7',
    collar: '#327593',
    helmet: '#effffb',
    helmetShade: '#76becf',
    glove: '#397d96',
  };

  function skier(c, x, y, size, lean = 0, tuck = 0, brake = 0, phase = 0, ghost = false) {
    if (!(size > 0)) return;
    const turn = clamp(lean, -1, 1);
    const crouch = clamp(tuck, 0, 1);
    const edge = clamp(brake, 0, 1);
    const sway = Math.sin(phase) * (0.85 + 0.7 * Math.abs(turn));
    const stance = 10 + 9 * edge - 0.7 * crouch;
    const hipX = 11.5 * turn;
    const hipY = -50.5 + 11 * crouch + 4 * edge + Math.abs(turn) * 2.5 + sway;
    const bodyTilt = turn * (0.16 + Math.abs(turn) * 0.09);
    const upperX = hipX + Math.sin(bodyTilt) * 20;
    const shoulderY = hipY - 24 + 1.8 * crouch;
    const p = ghost ? phantom : racer;
    c.save();
    c.translate(x, y);
    c.scale(size / 100, size / 100);
    if (ghost) c.globalAlpha *= 0.56;
    else {
      ellipse(c, 'rgba(74,78,124,0.15)', 4 + turn * 4, 1, stance + 11, 3.4, -0.04);
      ellipse(c, 'rgba(47,60,99,0.18)', turn * 2, 0, stance + 4, 1.9);
    }
    for (const side of [-1, 1]) ski(c, side * stance, turn, edge, side, p);
    const grips = [];
    const elbows = [];
    for (const side of [-1, 1]) {
      const outside = side * turn;
      const elbow = {
        x: upperX + side * (19 + 2 * edge - 3 * crouch),
        y: shoulderY + 9.3 - outside * 3 + crouch * 4,
      };
      const grip = {
        x: upperX + side * (24.5 - 8.5 * crouch + edge * 3),
        y: shoulderY + 15 - 8 * crouch - 2.8 * outside + side * sway * 1.6,
      };
      const end = {
        x: grip.x + side * (9.4 + 7 * edge) - 4 * turn,
        y: 2.5 + side * Math.sin(phase * 0.7) * (2 - crouch),
      };
      pole(c, grip, end, p);
      grips.push(grip);
      elbows.push(elbow);
    }
    for (const side of [-1, 1]) {
      const knee = side * (stance + 2.7) + turn * 9.8;
      const kneeY = -23 + 3.4 * crouch + (side * turn + 1) * 1.7;
      leg(c, side, side * stance, knee, hipX + side * 5.2, kneeY, hipY, p);
    }
    c.save();
    c.translate(hipX, hipY);
    c.rotate(bodyTilt * 0.7);
    c.beginPath();
    c.moveTo(-10, -5.3);
    c.quadraticCurveTo(-0.6, -7, 10, -5.5);
    c.quadraticCurveTo(11.5, 0.5, 10.7, 4);
    c.quadraticCurveTo(4.8, 4.2, 1, 8);
    c.quadraticCurveTo(-4.2, 4.7, -10.9, 4);
    c.closePath();
    c.fillStyle = p.trouser;
    c.fill();
    line(c, p.trouserLight, 1.1, [-9, -1.3, -1, 0.1, 8.8, -1.1]);
    c.restore();
    for (let i = 0; i < 2; i++) {
      const side = i * 2 - 1;
      const grip = grips[i],
        elbow = elbows[i];
      const shoulderX = upperX + side * 10.7;
      line(c, p.darkRed, 8, [shoulderX, shoulderY + 1, elbow.x, elbow.y, grip.x, grip.y - 1.4]);
      line(c, p.coat, 6.9, [shoulderX, shoulderY - 0.3, elbow.x - side * 0.15, elbow.y - 0.5]);
      line(c, p.lightRed, 1.45, [shoulderX - 1.6, shoulderY - 1.7, elbow.x - 1.4, elbow.y - 2]);
      line(c, p.mark, 1.85, [
        elbow.x - side * 2.3,
        elbow.y - 0.9,
        elbow.x + side * 1.7,
        elbow.y - 2.6,
      ]);
      ellipse(c, p.glove, grip.x, grip.y, 3.0, 4.15, -side * 0.28);
      line(c, p.seam, 0.8, [grip.x - 1.1, grip.y - 2.1, grip.x + 0.7, grip.y - 2.2]);
    }
    c.save();
    c.translate(hipX, hipY);
    c.rotate(bodyTilt);
    c.scale(1 + crouch * 0.08, 1 - crouch * 0.18);
    jacket(c, p);
    c.translate(turn * 1.1, -32.5 + 2.2 * crouch);
    c.rotate(-bodyTilt * 0.43);
    helmet(c, p);
    c.restore();
    c.restore();
  }

  function fir(c, v) {
    const spread = [1.02, 0.82, 1.08, 0.9, 0.94][v % 5];
    const leaning = [-1.7, 1.5, -0.5, 1.2, 0.5][v % 5];
    const green = ['#305757', '#355b60', '#365650', '#2c515c'][v % 4];
    c.scale(spread, 1);
    ellipse(c, 'rgba(68,80,125,0.15)', 5, -0.8, 22, 2.5, -0.05);
    path(c, '#574b49', [-2.8, -2, -2.1, -26, 2.5, -30, 3.2, -0.5]);
    line(c, '#908175', 1.5, [-1.5, -13, -1.4, -3]);
    const layers = [
      [-49, -12, 26],
      [-63, -28, 22.5],
      [-75, -44, 18.3],
      [-87, -58, 14.3],
      [-96, -72, 10.0],
      [-100, -83, 6.15],
    ];
    for (let i = 0; i < layers.length; i++) {
      const [tip, hem, half] = layers[i];
      const center = leaning * (-tip / 100);
      const uneven = Math.sin(v * 1.78 + i * 1.7);
      c.save();
      c.translate(center, 0);
      path(c, green, [
        0,
        tip,
        half * 0.37,
        hem - 14,
        half * 0.55,
        hem - 10,
        half * 0.5,
        hem - 12,
        half * 0.81,
        hem - 4,
        half,
        hem - 0.7,
        half * 0.81,
        hem + 0.3,
        half * 0.7,
        hem - 1.1,
        half * 0.67,
        hem + 1.2,
        half * 0.25,
        hem - 0.25,
        half * 0.14,
        hem + 1.9,
        -half * 0.02,
        hem + 2.8,
        -half * 0.29,
        hem - 0.8,
        -half * 0.5,
        hem + 1.4,
        -half * 0.55,
        hem - 0.3,
        -half,
        hem + uneven * 1.2,
        -half * 0.7,
        hem - 7,
        -half * 0.57,
        hem - 6.7,
        -half * 0.35,
        hem - 14,
      ]);
      path(c, '#273f51', [
        -half * 0.72,
        hem - 0.4,
        -half * 0.32,
        hem - 3.3,
        -half * 0.45,
        hem - 2.8,
        -half * 0.03,
        hem - 8.5,
        half * 0.2,
        hem - 2.3,
        half * 0.08,
        hem - 1.3,
        half * 0.35,
        hem - 1.9,
        half * 0.08,
        hem + 1.5,
        -half * 0.04,
        hem + 2.6,
        -half * 0.36,
        hem - 0.6,
        -half * 0.49,
        hem + 1.05,
      ]);
      const cap = hem - (i === 5 ? 4.1 : 6.4);
      path(c, '#c3dae7', [
        0,
        tip + 1.2,
        half * 0.3,
        cap - 5.1,
        half * 0.51,
        cap - 1.1,
        half * 0.48,
        cap - 2.4,
        half * 0.83,
        cap + 2.5,
        half * 0.51,
        cap + 1.2,
        half * 0.28,
        cap - 0.2,
        half * 0.17,
        cap + 2.7,
        -half * 0.09,
        cap + 0.4,
        -half * 0.28,
        cap + 3,
        -half * 0.4,
        cap + 1.5,
        -half * 0.78,
        cap + 3.7,
        -half * 0.46,
        cap - 1.9,
        -half * 0.36,
        cap - 2,
      ]);
      path(c, '#eff5eb', [
        -0.25,
        tip + 2.9,
        half * 0.06,
        cap - 4.5,
        -half * 0.1,
        cap - 3.1,
        -half * 0.15,
        cap - 1.3,
        -half * 0.3,
        cap - 0.9,
        -half * 0.39,
        cap + 1.1,
        -half * 0.56,
        cap + 0.3,
        -half * 0.45,
        cap - 1.8,
      ]);
      c.restore();
    }
    path(c, ice, [-5, 0, -0.4, -2, 6.4, 0.3, 3.1, 1]);
  }

  const stones = [
    [-44, -12, -35, -50, -8, -82, 16, -96, 38, -63, 46, -23, 32, -6, 1, -2],
    [-48, -12, -37, -60, -17, -94, 13, -88, 36, -67, 46, -35, 41, -10, 5, -1],
    [-47, -17, -39, -49, -16, -87, 6, -95, 33, -71, 47, -31, 36, -9, 0, -1],
  ];

  function rock(c, v) {
    // Boulder faces share a single ridge; the snow cornice slightly overhangs it.
    const q = stones[v % 3];
    c.scale(1.45, 0.85);
    c.translate(0, -11);
    ellipse(c, 'rgba(74,85,127,0.18)', 7, 5, 48, 7, 0.04);
    path(c, shadow, q);
    path(c, '#596482', [q[0], q[1], q[2], q[3], q[4], q[5], -3, -49, -16, -18, 5, -3]);
    path(c, '#465473', [
      -3,
      -49,
      q[6],
      q[7],
      q[8],
      q[9],
      q[10],
      q[11],
      q[12],
      q[13],
      -3,
      -6,
      8,
      -35,
    ]);
    path(c, '#7f91af', [11, -52, q[8], q[9], q[10], q[11], 27, -21, 27, -36, 21, -31]);
    path(c, '#c1d9e8', [
      q[0] - 2,
      q[1] - 2,
      q[2] - 1,
      q[3],
      q[4],
      q[5] - 2,
      q[6],
      q[7] - 1,
      q[8] + 1,
      q[9] - 1,
      39,
      -45,
      23,
      -51,
      14,
      -43,
      1,
      -45,
      -6,
      -39,
      -14,
      -38,
      -24,
      -24,
      -29,
      -22,
    ]);
    path(c, snow, [
      q[2] - 1,
      q[3],
      q[4],
      q[5] - 2,
      q[6],
      q[7] - 1,
      q[8] + 1,
      q[9] - 1,
      21,
      -61,
      12,
      -54,
      -1,
      -54,
      -12,
      -46,
      -18,
      -47,
      -29,
      -32,
    ]);
    path(
      c,
      '#e2eef3',
      [-49, 1, -28, -5, -19, -3, -8, -8, 5, -6, 18, -7, 35, -15, 45, -10, 49, 0, 30, 7, -4, 9],
    );
  }

  function hut(c, v) {
    const wood = ['#97553e', '#865247', '#a26746'][v % 3];
    ellipse(c, 'rgba(68,74,117,0.15)', 5, -1, 58, 6, 0.02);
    // Three-quarter cutaway of the roof's snow overhang and stone foundation.
    path(c, '#a4afbd', [-48, -8, -46, -18, 5, -25, 49, -16, 49, -8, 3, -3]);
    path(c, wood, [-46, -51, -20, -79, 5, -49, 5, -9, -45, -13]);
    path(c, '#70493e', [4, -55, 48, -62, 48, -15, 5, -9]);
    for (let i = 0; i < 6; i++) {
      const y = -44 + i * 5.8;
      line(c, 'rgba(58,42,54,.40)', 1.4, [-44, y, 4, y + 3.1, 46, y - 3.1]);
      line(c, 'rgba(230,163,112,.40)', 0.7, [-41, y + 1.2, -7, y + 3.0]);
    }
    path(c, '#5b4849', [-30, -44, -15, -43, -15, -12, -30, -13]);
    path(c, '#b87b58', [-28, -42, -17, -41, -17, -12, -28, -13]);
    path(c, '#37566a', [-26.4, -39, -19, -38.7, -19, -30, -26.4, -30.5]);
    ellipse(c, '#f2cf88', -19.3, -24, 1.05, 1.05);
    for (const x of [10, 30]) {
      const yy = -43 - (x - 10) * 0.14;
      path(c, '#473c47', [x - 2, yy - 2, x + 10, yy - 3.8, x + 10, yy + 11, x - 2, yy + 13]);
      path(c, '#efb877', [x, yy, x + 8, yy - 1.1, x + 8, yy + 8.7, x, yy + 10]);
      line(c, '#6c4a3d', 1.2, [x + 3.7, yy - 0.1, x + 3.7, yy + 9]);
      line(c, '#6c4a3d', 1.1, [x, yy + 5.2, x + 8, yy + 4]);
      line(c, ice, 1.6, [x - 1, yy + 11.2, x + 9, yy + 9.8]);
    }
    line(c, '#643e39', 2.4, [-44, -48, -44, -15]);
    line(c, '#593b37', 2.6, [5, -49, 5, -11]);
    path(c, '#65595b', [16, -73, 16, -92, 21, -96, 27, -93, 27, -71]);
    path(c, '#9294a1', [16, -92, 21, -95, 21, -73, 16, -71]);
    path(c, snow, [14.5, -93, 20.5, -97, 28.8, -94.5, 28, -92.4, 20.8, -94, 15, -90.9]);
    path(c, '#593e3c', [-56, -46, -24, -85, 22, -89, 57, -61, 56, -56, 7, -49, -20, -76, -50, -43]);
    path(c, '#d0e1eb', [-56, -49, -24, -88, 22, -92, 57, -64, 57, -61, 8, -53, -18, -78, -49, -46]);
    path(c, snow, [-55, -50, -24, -89, 22, -93, 55, -66, 11, -59, -20, -82, -45, -52]);
    path(c, '#e1eaf0', [-23, -87, 21, -91, 47, -70, 37, -70, 22, -81, -10, -79]);
    line(c, '#ad8770', 1.5, [-49, -46, -21, -78, 6, -50]);
    path(c, '#8b9bb4', [-35, -13, -13, -12, -9, -9, -33, -9]);
    path(c, snow, [-38, -11, -13, -11, -8, -8, -34, -8]);
    path(
      c,
      ice,
      [
        -52, -6, -44, -9, -37, -5, -23, -6, -15, -2, 1, -3, 16, -5, 26, -7, 41, -6, 52, -9, 57, -4,
        34, 0, 9, 2, -20, 1,
      ],
    );
  }

  function banner(c, v) {
    const warm = v % 2 === 0;
    const cloth = warm ? '#da513e' : '#396786';
    const dark = warm ? '#a13f46' : '#355372';
    ellipse(c, 'rgba(64,77,120,.16)', 4, -0.7, 8.1, 1.8);
    line(c, night, 2.9, [-3, 0, -3.5, -95]);
    line(c, ice, 0.85, [-4, -1, -4.5, -93]);
    path(
      c,
      dark,
      [-3.2, -90, 12, -88, 26, -94, 33, -92, 29, -77, 30, -65, 16, -62, 3, -63, -3, -60],
    );
    path(
      c,
      cloth,
      [-3.2, -93, 11, -90, 22, -95, 33, -94, 28, -84, 29, -69, 15, -66, 1, -67, -3, -64],
    );
    path(
      c,
      '#f8ecda',
      [-3, -85, 11, -82.8, 23, -87, 29, -86.4, 28.3, -83.5, 23, -83.8, 11, -79.7, -3, -81.8],
    );
    path(c, 'rgba(44,42,78,.18)', [10.7, -89.4, 15, -89.9, 15, -66, 11, -66]);
    ellipse(c, '#b1c9d4', -3.5, -96, 2.4, 3);
    path(c, ice, [-8, 0, -5, -1.9, -2, -1.1, 1, -2, 4, -0.3, 2, 0.7]);
  }

  function lift(c, v) {
    ellipse(c, 'rgba(77,84,126,.18)', 5, -1.1, 14, 2.8);
    path(c, '#8694a6', [-7.5, -2, -5.7, -10, 4.4, -12, 7.8, -3, 4.7, 0]);
    path(c, '#455873', [-4.7, -8, -2.7, -77, 2.8, -78, 4.1, -8]);
    path(c, '#a4b9c7', [-3.3, -8, -1.5, -77, 0, -77, -0.8, -8]);
    line(c, '#566880', 1.2, [3.3, -15, 4.4, -56]);
    for (let i = 0; i < 6; i++)
      line(c, '#9cacc0', 0.75, [2.3, -19 - i * 5.7, 4.2, -19.6 - i * 5.7]);
    path(c, '#42536b', [-27, -78, -26, -83, 0, -89, 27, -82, 28, -78, 1, -83]);
    line(c, '#8da3b9', 2, [-24, -83, 0, -89, 25, -83]);
    for (const xx of [-23, -17, 18, 24]) ellipse(c, night, xx, -81, 2.9, 3.1);
    line(c, '#48566d', 1, [-63, -99, -22, -84.3, 22, -84.5, 63, -94]);
    const ox = v % 2 ? 1 : -1;
    c.save();
    c.scale(ox, 1);
    line(c, '#46546b', 1.7, [-40, -90, -41, -71, -35, -63, -34, -49.2]);
    path(c, '#bb493d', [-47, -56, -33, -59, -23, -55, -24, -50, -38, -46, -48, -50]);
    line(c, '#56627b', 1.4, [-47, -57, -47, -49, -39, -45, -23, -49, -23, -55]);
    line(c, ice, 1.4, [-46, -57, -32, -59.9, -24, -56.5]);
    c.restore();
  }

  function cairn(c, v) {
    const lean = v % 2 ? -2.6 : 2.2;
    ellipse(c, 'rgba(70,83,119,.2)', 4, -0.8, 23, 3);
    for (const [w, h, y, offset] of [
      [25, 16, -1, 0],
      [19, 17, -14, -1.5],
      [14, 14, -27, lean],
      [11, 12, -38, -lean],
      [6.7, 8.4, -49, lean * 0.7],
    ]) {
      path(c, shadow, [
        offset - w,
        y - 2,
        offset - w * 0.84,
        y - h * 0.72,
        offset - w * 0.15,
        y - h,
        offset + w * 0.71,
        y - h * 0.86,
        offset + w,
        y - h * 0.22,
        offset + w * 0.54,
        y + 0.1,
        offset - w * 0.4,
        y + 2,
      ]);
      path(c, '#9cacc2', [
        offset - w * 0.84,
        y - h * 0.72,
        offset - w * 0.15,
        y - h,
        offset + w * 0.71,
        y - h * 0.86,
        offset + w * 0.82,
        y - h * 0.54,
        offset + w * 0.23,
        y - h * 0.64,
        offset - w * 0.36,
        y - h * 0.44,
      ]);
      path(c, ice, [
        offset - w * 0.8,
        y - h * 0.78,
        offset - w * 0.2,
        y - h - 1,
        offset + w * 0.65,
        y - h * 0.91,
        offset + w * 0.29,
        y - h * 0.74,
        offset - w * 0.03,
        y - h * 0.8,
        offset - w * 0.43,
        y - h * 0.64,
      ]);
    }
    line(c, '#796053', 2.5, [2, -54, 2, -96]);
    path(c, vermilion, [2, -93, 17, -88, 7, -85, 2, -86]);
    path(c, ice, [-25, -1, -12, -4, -2, -1, 9, -3, 23, -2, 26, -0.5, 12, 1]);
  }

  function gate(c, v) {
    const color = v % 2 ? '#2476a6' : '#e65143';
    line(c, night, 2.1, [-13, 0, -13, -96]);
    line(c, color, 2.4, [13, 0, 13, -94]);
    line(c, color, 2.6, [-13, -1, -13, -95.5]);
    path(c, color, [-13, -87, -2, -85, 13, -88, 13, -67, 0, -65, -13, -67]);
    line(c, 'rgba(255,255,255,.67)', 1.2, [-12, -85, 0, -82, 12, -85]);
    path(c, 'rgba(25,46,76,.17)', [-1, -84, 5, -85, 4, -66, -2, -65]);
  }

  function finish(c) {
    line(c, '#304863', 4.5, [-73, 0, -73, -96]);
    line(c, '#304863', 4.5, [73, 0, 73, -96]);
    line(c, '#e65b47', 5.2, [-73, -1, -73, -64]);
    line(c, '#e65b47', 5.2, [73, -1, 73, -64]);
    path(c, '#f1f4ee', [-75, -96, 0, -93, 75, -96, 75, -75, 0, -72, -75, -75]);
    for (let row = 0; row < 2; row++) {
      for (let i = row % 2; i < 18; i += 2) {
        const x = -74 + i * 8.2;
        const offset = (a) => 3 * (1 - Math.abs(a / 74));
        const y = -95 + row * 9.3;
        path(c, night, [
          x,
          y + offset(x),
          x + 8.2,
          y + offset(x + 8.2),
          x + 8.2,
          y + 9.3 + offset(x + 8.2),
          x,
          y + 9.3 + offset(x),
        ]);
      }
    }
    line(c, '#d84b3b', 2.6, [-75, -74.5, 0, -71.5, 75, -74.5]);
  }

  const props = { pine: fir, rock, hut, banner, lift, cairn, gate, finish };

  function prop(c, kind, x, y, size, variant = 0) {
    const draw = Object.prototype.hasOwnProperty.call(props, kind) && props[kind];
    if (!draw || !(size > 0)) return;
    c.save();
    c.translate(x, y);
    c.scale(size / 100, size / 100);
    draw(c, Math.abs(Math.trunc(variant)));
    c.restore();
  }

  return { skier, prop };
})();
