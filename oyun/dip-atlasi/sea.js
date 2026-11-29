'use strict';

const Sea = (() => {
  const tau = Math.PI * 2,
    wave = Math.sin;
  function rng(seed) {
    return () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }
  function ellipse(c, x, y, rx, ry, color, stroke = '', w = 1) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, tau);
    if (color) {
      c.fillStyle = color;
      c.fill();
    }
    if (stroke) {
      c.lineWidth = w;
      c.strokeStyle = stroke;
      c.stroke();
    }
  }
  function path(c, pts, fill, stroke = '', w = 1, close = true) {
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) c.lineTo(...pts[i]);
    if (close) c.closePath();
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = w;
      c.stroke();
    }
  }
  function line(c, pts, col, w = 1) {
    path(c, pts, '', col, w, false);
  }
  function box(c, x, y, w, h, col) {
    c.fillStyle = col;
    c.fillRect(x, y, w, h);
  }
  function glow(c, x, y, r, color) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'transparent');
    c.fillStyle = g;
    c.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  function glass(c, x, y, r) {
    ellipse(c, x, y, r + 3, r + 3, '#182d32', '#c79a56', 1.6);
    ellipse(c, x, y, r, r, '#7fb7a7', '#264e54', 2);
    c.beginPath();
    c.arc(x, y, r * 0.68, 3.4, 5.1);
    c.strokeStyle = '#e4e4bd';
    c.lineWidth = 2;
    c.stroke();
  }
  function vessel(c, x, y, f, t, scale = 1, tilt = 0, drone = false) {
    c.save();
    c.translate(x, y);
    c.scale(f * scale, scale);
    c.rotate(tilt * f);
    c.lineJoin = 'round';
    c.lineCap = 'round';
    if (drone) {
      line(
        c,
        [
          [-14, 5],
          [-20, 11],
          [-10, 13],
          [12, 13],
          [16, 8],
        ],
        '#b4bfc1',
        2,
      );
      box(c, -13, -6, 24, 13, '#c98443');
      box(c, -10, -10, 18, 4, '#ecc078');
      glass(c, 9, -1, 4);
      line(
        c,
        [
          [5, 6],
          [16, 11],
          [23, 7],
          [26, 9],
        ],
        '#ecd094',
        2,
      );
      ellipse(c, -17, 0, 2, 6, '#788982');
      box(c, -21, -1, 7, 2, '#343f41');
      c.restore();
      return;
    }
    const ink = '#1b3237',
      brass = '#d59f59';
    // The external tank and the tower are behind the pressure hull.
    line(
      c,
      [
        [-32, 13],
        [-28, 22],
        [22, 22],
        [28, 13],
      ],
      ink,
      3,
    );
    path(
      c,
      [
        [-29, 1],
        [-44, -14],
        [-38, 0],
        [-46, 15],
        [-29, 9],
      ],
      '#7e5b3f',
      ink,
      1.7,
    );
    box(c, -10, -18, 20, 9, '#a76532');
    box(c, -11, -19, 21, 3, '#de9e50');
    line(
      c,
      [
        [-3, -19],
        [-3, -29],
        [3, -29],
      ],
      ink,
      2.6,
    );
    line(
      c,
      [
        [7, -17],
        [7, -27],
      ],
      '#b29568',
      1,
    );
    line(
      c,
      [
        [-23, -10],
        [-23, -17],
        [-12, -17],
      ],
      '#718885',
      1.4,
    );
    const hull = c.createLinearGradient(0, -14, 0, 16);
    hull.addColorStop(0, '#ffc774');
    hull.addColorStop(0.22, '#df9550');
    hull.addColorStop(0.52, '#bf703c');
    hull.addColorStop(1, '#5b493a');
    c.beginPath();
    c.moveTo(-38, 0);
    c.bezierCurveTo(-34, -11, -15, -15, 8, -15);
    c.bezierCurveTo(30, -16, 43, -9, 44, 1);
    c.bezierCurveTo(44, 13, 24, 18, 0, 16);
    c.bezierCurveTo(-21, 15, -36, 8, -38, 0);
    c.fillStyle = hull;
    c.fill();
    c.strokeStyle = ink;
    c.lineWidth = 2;
    c.stroke();
    for (const px of [-22, -7, 11]) {
      c.beginPath();
      c.moveTo(px, -13);
      c.quadraticCurveTo(px - 5, 0, px - 1, 14);
      c.strokeStyle = '#70533b';
      c.lineWidth = 1.6;
      c.stroke();
      for (let j = -7; j <= 9; j += 5) ellipse(c, px - 3, j, 0.8, 0.8, '#e4b06d');
    }
    glass(c, 28, -1, 9);
    glass(c, 4, -3, 3.8);
    glass(c, -11, -2, 3);
    ellipse(c, -3, 11, 18, 4, '#aa723f', '#554838', 1);
    line(
      c,
      [
        [-16, 10],
        [7, 10],
      ],
      '#dfac6a',
      1,
    );
    box(c, -44, -1, 10, 3, ink);
    ellipse(c, -44, 0, 2.3, 2.5 + 5 * Math.abs(wave(t * 12)), '#bb9768', ink, 1);
    ellipse(c, 39, -10, 3.8, 3, '#fbdf9e', '#4d4941', 1);
    c.restore();
  }
  function animal(c, kind, x, y, size, color, t, dir = 1) {
    c.save();
    c.translate(x, y);
    c.scale(size * dir, size);
    c.lineCap = 'round';
    const flap = wave(t * 2.2);
    if (kind === 'school' || kind === 'needle') {
      const slender = kind === 'needle';
      c.scale(slender ? 1.45 : 1, slender ? 0.48 : 1);
      path(
        c,
        [
          [-7, 0],
          [-13, -4 - flap],
          [-12, 5 + flap],
        ],
        color,
      );
      ellipse(c, 1, 0, 9, 4, color);
      path(
        c,
        [
          [-1, -3],
          [2, -7],
          [5, -3],
        ],
        color,
      );
      ellipse(c, 6, -0.7, 0.85, 0.85, '#243f4b');
    } else if (kind === 'bell') {
      c.beginPath();
      c.moveTo(-11, 1);
      c.bezierCurveTo(-10, -17, 10, -17, 11, 1);
      c.quadraticCurveTo(0, 6, -11, 1);
      c.fillStyle = color + 'b8';
      c.fill();
      c.strokeStyle = color;
      c.stroke();
      for (let j = -8; j <= 8; j += 4) {
        c.beginPath();
        c.moveTo(j, 1);
        c.bezierCurveTo(j + 7 * flap, 9, j - 7 * flap, 17, j + 4 * flap, 23 + wave(j) * 3);
        c.strokeStyle = color + 'bf';
        c.lineWidth = 1;
        c.stroke();
      }
    } else if (kind === 'fan') {
      for (let j = -5; j <= 5; j++) {
        const angle = j * 0.21 + flap * 0.025,
          xx = 18 * wave(angle),
          yy = -21 * Math.cos(angle);
        line(
          c,
          [
            [0, 6],
            [xx * 0.62, yy * 0.65],
            [xx, yy],
          ],
          color,
          1.5,
        );
        for (let n = 1; n <= 3; n++)
          line(
            c,
            [
              [(xx * n) / 4, (yy * n) / 4],
              [(xx * n) / 4 + 3 * Math.sign(j || 1), (yy * n) / 4 - 4],
            ],
            color,
            0.8,
          );
      }
      ellipse(c, 0, 7, 4, 2, color);
    } else if (kind === 'ray') {
      c.beginPath();
      c.moveTo(13, 0);
      c.quadraticCurveTo(7, -4, -7, -13 - flap * 4);
      c.quadraticCurveTo(-6, -4, -11, 0);
      c.quadraticCurveTo(-5, 6, -8, 12 + flap * 3);
      c.quadraticCurveTo(4, 3, 13, 0);
      c.fillStyle = color;
      c.fill();
      line(
        c,
        [
          [-9, 0],
          [-19, 2],
          [-28, 4 + flap * 3],
        ],
        color,
        1.2,
      );
      ellipse(c, 3, -1, 1, 1, '#49616a');
    } else if (kind === 'shrimp') {
      c.beginPath();
      c.arc(0, -2, 8, 0.2, 2.8);
      c.strokeStyle = color;
      c.lineWidth = 4;
      c.stroke();
      for (let j = -5; j <= 5; j += 3)
        line(
          c,
          [
            [j, 5],
            [j - 3, 9 + flap],
          ],
          color,
          0.8,
        );
      line(
        c,
        [
          [7, 1],
          [13, -6],
          [22, -8 + flap * 2],
        ],
        color,
        0.8,
      );
      path(
        c,
        [
          [-7, 0],
          [-13, -4],
          [-13, 2],
        ],
        color,
      );
    } else {
      path(
        c,
        [
          [-7, -3],
          [2, -7],
          [13, 0],
          [2, 6],
          [-7, 3],
        ],
        color,
      );
      for (let j = -3; j < 4; j += 2)
        line(
          c,
          [
            [-6, j],
            [-12, j + flap * 2],
            [-18, j * 2 - flap * 2],
          ],
          color,
          1.3,
        );
      ellipse(c, -4, -2, 1.4, 1.4, '#37405b');
    }
    c.restore();
  }
  function speciesArt(canvas, id) {
    const c = canvas.getContext('2d'),
      v = Atlas.species[id];
    canvas.width = 134;
    canvas.height = 76;
    c.clearRect(0, 0, 134, 76);
    animal(c, v[3], 67, v[3] === 'fan' ? 49 : 35, 1.75, v[4], 1.3);
  }
  function scenery(i) {
    const s = Atlas.sites[i],
      rand = rng(s.seed * 711),
      plants = [],
      dust = [],
      fish = [],
      rocks = [];
    for (let x = -80; x < s.length + 90; x += 12 + rand() * 28)
      plants.push({ x, y: Expedition.ground(s, x), h: 9 + rand() * 33, k: rand(), n: rand() * 7 });
    for (let n = 0; n < 145; n++) dust.push({ x: rand() * 2200, y: rand() * 1000, k: rand() });
    for (let n = 0; n < 36; n++)
      fish.push({
        x: rand() * s.length,
        y: 87 + rand() * 430,
        k: rand(),
        n: 3 + Math.floor(rand() * 7),
      });
    for (let x = -80; x < s.length + 90; x += 17 + rand() * 63)
      rocks.push({ x, y: Expedition.ground(s, x), w: 5 + rand() * 26, h: 4 + rand() * 13 });
    const backdrop = new Image();
    backdrop.src = 'assets/saha-' + i + '.webp';
    return { plants, dust, fish, rocks, backdrop };
  }
  function seabed(c, s, x0, x1, bottom) {
    const g = c.createLinearGradient(0, 500, 0, 900);
    g.addColorStop(0, '#285255');
    g.addColorStop(0.32, s.tone[2]);
    g.addColorStop(1, '#0b1d29');
    let pts = [];
    for (let x = x0 - 12; x <= x1 + 12; x += 8) pts.push([x, Expedition.ground(s, x)]);
    path(c, [...pts, [x1 + 12, bottom], [x0 - 12, bottom]], g);
    line(c, pts, s.tone[3] + '91', 2);
    for (let n = 1; n <= 6; n++) {
      let p = pts.map(([x, y]) => [x, y + 6 + n * n * 2 + wave(x * 0.016 + n * 0.7) * n * 1.8]);
      line(c, p, s.tone[3] + (n < 3 ? '34' : '20'), n === 2 ? 2 : 1);
    }
  }
  function plant(c, p, t, i) {
    const { x, y, h, k } = p;
    const col = ['#40766b', '#609078', '#93795e', '#59746d', '#607e83', '#746e8e'][i];
    if (k > 0.68) {
      for (let j = -1; j <= 1; j++) {
        const tip = x + j * h * 0.28 + wave(t * 0.7 + p.n) * h * 0.1;
        c.beginPath();
        c.moveTo(x, y + 2);
        c.quadraticCurveTo(tip - 6, y - h * 0.42, tip, y - h * (1 - Math.abs(j) * 0.23));
        c.quadraticCurveTo(tip + 8, y - h * 0.39, x, y + 2);
        c.fillStyle = col;
        c.fill();
      }
    } else if (k > 0.27) {
      for (let n = -1; n <= 1; n++) {
        let dx = n * h * 0.18;
        line(
          c,
          [
            [x, y],
            [x + dx, y - h * 0.32],
            [x + dx * 1.8 + wave(t + p.n) * 2, y - h * 0.65],
          ],
          col,
          2,
        );
        line(
          c,
          [
            [x + dx, y - h * 0.32],
            [x + dx + 5, y - h * 0.36],
            [x + dx + 7, y - h * 0.54],
          ],
          col,
          1.5,
        );
      }
    }
  }
  function landmark(c, o, i, t) {
    const x = o.x,
      y = o.y;
    c.save();
    c.translate(x, y);
    const metal = '#465957',
      edge = '#c8b78b',
      dark = '#203943';
    if (o.type === 'dock') {
      line(
        c,
        [
          [0, -400],
          [0, -15],
        ],
        '#98a29a',
        2,
      );
      line(
        c,
        [
          [-7, 11],
          [-7, 64],
          [2, 93],
          [2, 245],
        ],
        '#67837d',
        2,
      );
      ellipse(c, 0, 0, 24, 9, '#a77546', dark, 2);
      box(c, -17, -11, 34, 10, '#d79851');
      box(c, -6, -20, 12, 12, dark);
      ellipse(c, 0, -20, 4, 3, '#eacb85');
      glow(c, 0, -20, 24, '#e8ba7555');
    } else if (o.type === 'tow') {
      ellipse(c, 0, -2, 12, 15, '#c9a456', dark, 2);
      box(c, -12, 0, 24, 4, '#456e6b');
      line(
        c,
        [
          [0, -16],
          [0, -26],
        ],
        edge,
        2,
      );
      ellipse(c, 0, -26, 3, 2, '#e6dab0');
      line(
        c,
        [
          [-6, 11],
          [-6, 19],
          [6, 19],
          [6, 11],
        ],
        '#90a39b',
        2,
      );
    } else if (
      o.type === 'salvage' ||
      o.type === 'letter' ||
      o.type === 'core' ||
      o.type === 'air'
    ) {
      if (o.type === 'core') {
        path(
          c,
          [
            [-27, 12],
            [-24, -3],
            [-11, -14],
            [17, -14],
            [28, -4],
            [29, 12],
          ],
          dark,
          metal,
          3,
        );
        box(c, -12, -6, 27, 10, '#695e52');
        box(c, -5, -9, 14, 12, '#d0a558');
        ellipse(c, 2, -8, 6, 2, '#f6db8a');
        line(
          c,
          [
            [-26, 11],
            [-30, 26],
          ],
          metal,
          3,
        );
        line(
          c,
          [
            [24, 11],
            [28, 26],
          ],
          metal,
          3,
        );
      } else if (o.type === 'air') {
        line(
          c,
          [
            [0, 10],
            [0, 90],
          ],
          '#758e82',
          1,
        );
        ellipse(c, 0, 0, 9, 16, '#85b1a5', dark, 2);
        box(c, -8, -3, 16, 6, '#315e64');
        box(c, -4, -18, 8, 4, edge);
      } else if (o.type === 'letter') {
        path(
          c,
          [
            [-9, -4],
            [5, -7],
            [8, 1],
            [-7, 5],
          ],
          '#d7b17a',
          dark,
          1.3,
        );
        line(
          c,
          [
            [-8, -3],
            [-1, 0],
            [5, -6],
          ],
          '#855f49',
          1,
        );
      } else {
        box(c, -14, -8, 28, 18, '#96724c');
        box(c, -14, -8, 28, 3, '#c29661');
        for (const dx of [-9, 7]) box(c, dx, -8, 3, 18, '#3c4e50');
        line(
          c,
          [
            [-16, 11],
            [16, 11],
          ],
          dark,
          3,
        );
      }
    } else if (o.type === 'relay') {
      line(
        c,
        [
          [-17, 68],
          [-12, 16],
          [13, 16],
          [23, 69],
        ],
        metal,
        5,
      );
      line(
        c,
        [
          [-15, 53],
          [15, 23],
          [-12, 23],
          [19, 53],
        ],
        metal,
        2,
      );
      box(c, -20, 0, 39, 17, metal);
      box(c, -7, 2, 12, 9, '#9a8c6c');
      line(
        c,
        [
          [0, 0],
          [0, -32],
        ],
        edge,
        3,
      );
      if (i % 3 === 0) {
        c.beginPath();
        c.arc(1, -22, 18, 0.22, 2.95);
        c.strokeStyle = edge;
        c.lineWidth = 3;
        c.stroke();
        line(
          c,
          [
            [0, -22],
            [7, -39],
          ],
          edge,
          2,
        );
      } else if (i % 3 === 1) {
        for (let k = 0; k < 3; k++)
          line(
            c,
            [
              [-13, -24 + k * 6],
              [13, -24 + k * 6],
            ],
            edge,
            2,
          );
      } else {
        ellipse(c, 0, -22, 14, 13, '#566d6c', edge, 2);
        ellipse(c, 0, -21, 5, 5, '#d9ac65');
      }
      glow(c, 15, 6, 15, '#adcba755');
      ellipse(c, 14, 6, 2, 2, '#d7e9ad');
    } else if (o.type === 'wreck') {
      c.rotate(-0.09);
      const skin = '#344d50';
      if (i === 0 || i === 3) {
        path(
          c,
          [
            [-120, -12],
            [-72, -4],
            [94, -10],
            [115, -27],
            [93, 16],
            [45, 38],
            [-71, 37],
          ],
          skin,
          '#738078',
          2,
        );
        box(c, -25, -39, 54, 30, skin);
        box(c, -13, -47, 31, 9, skin);
        line(
          c,
          [
            [34, -12],
            [31, -90],
          ],
          '#607073',
          3,
        );
        line(
          c,
          [
            [31, -84],
            [-72, -12],
          ],
          '#687974',
        );
        line(
          c,
          [
            [31, -84],
            [91, -14],
          ],
          '#687974',
        );
        for (let j = -67; j <= 69; j += 17) ellipse(c, j, 5, 3, 3, '#203843');
      } else if (i === 1 || i === 4) {
        for (const dx of [-62, 50]) {
          line(
            c,
            [
              [dx, 30],
              [dx + 4, -54],
            ],
            skin,
            7,
          );
        }
        for (let j = -50; j < 20; j += 15)
          line(
            c,
            [
              [-59, j],
              [55, j + 13],
              [-59, j + 15],
            ],
            '#5c7270',
            3,
          );
        box(c, -70, -57, 137, 8, '#536e6c');
        box(c, -30, -84, 54, 27, skin);
        line(
          c,
          [
            [-75, -60],
            [-75, -72],
            [68, -72],
            [68, -57],
          ],
          '#738782',
          2,
        );
      } else {
        c.beginPath();
        c.arc(0, 12, 57, Math.PI, 0);
        c.fillStyle = skin;
        c.fill();
        c.strokeStyle = '#6a7773';
        c.stroke();
        line(
          c,
          [
            [-65, 14],
            [65, 14],
          ],
          '#73817b',
          4,
        );
        for (let j = -32; j <= 32; j += 16) box(c, j, -12, 9, 11, '#212f3a');
        line(
          c,
          [
            [7, -44],
            [12, -69],
          ],
          '#7f8374',
          2,
        );
      }
    }
    c.restore();
  }
  function danger(c, h, t, palette) {
    const { x, y, r, type } = h,
      pow = Expedition.hazardPower(h, t);
    if (type === 'vent') {
      for (let i = 0; i < 9; i++) {
        const q = (t * 0.46 + i / 9) % 1;
        glow(
          c,
          x + wave(q * 9 + i) * 10,
          y + 80 - q * 155,
          7 + q * 22,
          'rgba(230,145,87,' + (1 - q) * pow * 0.4 + ')',
        );
      }
      path(
        c,
        [
          [x - 22, y + 105],
          [x - 11, y + 69],
          [x + 9, y + 64],
          [x + 25, y + 105],
        ],
        '#574f4a',
        '#927359',
        2,
      );
    } else if (type === 'jelly') {
      for (let j = 0; j < 5; j++) {
        const xx = x + Math.cos(j * 2.4) * 50,
          yy = y + wave(j * 4 + t * 0.5) * 34;
        glow(c, xx, yy, 23, 'rgba(190,164,235,' + (0.08 + 0.19 * pow) + ')');
        animal(c, 'bell', xx, yy, 0.52, '#d7b5e3', t + j);
      }
    } else if (type === 'kelp') {
      for (let j = 0; j < 11; j++)
        plant(c, { x: x - r + (j * r) / 5, y: y + 107, h: 90 + (j % 4) * 15, k: 0.9, n: j }, t, 1);
    } else {
      for (let j = 0; j < 9; j++) {
        let z = (t * 0.2 + j * 0.163) % 1;
        let xx = x - r + 2 * r * z,
          yy = y + ((j % 5) - 2) * 19 + wave(z * 5 + j) * 9;
        line(
          c,
          [
            [xx - 12, yy],
            [xx, yy - 2],
            [xx + 14, yy - 1],
          ],
          palette + '47',
          1,
        );
      }
    }
  }
  function render(canvas, p, objects, hazards, decor, t, reduced) {
    const c = canvas.getContext('2d'),
      w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.65);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const d = p.dive,
      s = Atlas.sites[d.site],
      a = Expedition.pilot(d),
      sc =
        w < 600 && h > w
          ? Math.min(1.2, Math.max(0.75, h / 780))
          : Math.max(0.62, Math.min(1.32, w / (w < 680 ? 590 : 1090), h / 575));
    const vw = w / sc,
      vh = h / sc,
      cx = Expedition.clamp(a.x - vw * 0.45, -110, Math.max(-109, s.length - vw + 95)),
      cy = Expedition.clamp(a.y - vh * 0.48, -65, Math.max(-64, 900 - vh));
    const at = reduced ? 0 : t;
    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, s.tone[0]);
    sky.addColorStop(0.47, s.tone[1]);
    sky.addColorStop(1, s.tone[2]);
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);
    const bg = decor.backdrop,
      painted = bg.complete && bg.naturalWidth > 0;
    if (painted) {
      const cover = Math.max(w / bg.naturalWidth, h / bg.naturalHeight) * 1.1;
      const bw = bg.naturalWidth * cover,
        bh = bg.naturalHeight * cover;
      const bx = (w - bw) * (0.18 + 0.65 * Expedition.clamp(a.x / s.length, 0, 1));
      const by = (h - bh) * (0.12 + 0.74 * Expedition.clamp(a.y / 850, 0, 1));
      c.globalAlpha = 0.83;
      c.drawImage(bg, bx, by, bw, bh);
      c.globalAlpha = 1;
    }
    c.save();
    c.scale(sc, sc);
    c.lineJoin = 'round';
    for (let j = -1; j < 9; j++) {
      const x = j * 178 - ((cx * 0.2) % 178),
        off = wave(j * 4 + at * 0.12) * 12;
      const r = c.createLinearGradient(x, 0, x + 132, vh * 0.85);
      r.addColorStop(0, s.tone[3] + (painted ? '08' : '1d'));
      r.addColorStop(1, s.tone[3] + '00');
      path(
        c,
        [
          [x + off, -5],
          [x + 40 + off, -5],
          [x - 85, vh],
          [x - 183, vh],
        ],
        r,
      );
    }
    for (let l = 0; l < 3; l++) {
      const pts = [];
      for (let x = -12; x < vw + 25; x += 15) {
        const z = x + cx * (0.16 + l * 0.15);
        pts.push([
          x,
          490 +
            l * 89 -
            cy * (0.24 + l * 0.17) +
            wave(z * 0.0044 + s.seed + l) * 82 +
            wave(z * 0.014 + l) * 41 +
            wave(z * 0.034 + s.seed) * 12,
        ]);
      }
      path(
        c,
        [...pts, [vw + 25, vh + 5], [-12, vh + 5]],
        s.tone[2] + (painted ? ['12', '20', '38'] : ['3e', '65', '95'])[l],
      );
    }
    c.translate(-cx, -cy);
    const x0 = cx - 110,
      x1 = cx + vw + 110;
    for (const f of decor.fish)
      if (f.x > x0 && f.x < x1) {
        for (let j = 0; j < f.n; j++)
          animal(
            c,
            'school',
            f.x + wave(at * 0.15 + f.k * 12) * 35 + j * 8,
            f.y + wave(j * 0.9 + at * 0.5) * 6,
            0.19 + f.k * 0.18,
            s.tone[2] + 'b5',
            at + j,
            f.k > 0.5 ? 1 : -1,
          );
      }
    for (const o of objects)
      if (o.type === 'wreck' && o.x > x0 && o.x < x1) landmark(c, o, d.site, at);
    seabed(c, s, Math.floor(cx / 8) * 8, cx + vw + 16, Math.max(950, cy + vh + 5));
    for (const rock of decor.rocks)
      if (rock.x > x0 && rock.x < x1) {
        const { x, y, w: rw, h: rh } = rock;
        path(
          c,
          [
            [x - rw, y + 3],
            [x - rw * 0.55, y - rh * 0.8],
            [x + rw * 0.3, y - rh],
            [x + rw, y + 3],
          ],
          s.tone[2],
          s.tone[3] + '49',
          1,
        );
      }
    for (const plantData of decor.plants)
      if (plantData.x > x0 && plantData.x < x1) plant(c, plantData, at, d.site);
    for (const hz of hazards) if (hz.x > x0 && hz.x < x1) danger(c, hz, at, s.tone[3]);
    for (const o of objects) {
      if (
        o.x < x0 ||
        o.x > x1 ||
        o.type === 'wreck' ||
        (d.taken.includes(o.id) && o.type !== 'bio')
      )
        continue;
      if (o.type === 'bio') {
        const v = Atlas.species[o.species],
          kind = v[3];
        for (let j = 0; j < (kind === 'school' ? 7 : kind === 'fan' ? 4 : 2); j++) {
          const px = o.x + j * 11 - 8 + wave(at * 0.5 + j) * 3,
            py = o.y + wave(j * 1.7 + at * 0.6) * 4;
          animal(c, kind, px, py, kind === 'school' ? 0.78 : 1.07, v[4], at + j);
        }
      } else landmark(c, o, d.site, at);
      if (d.seen.includes(o.id) && !d.taken.includes(o.id) && !(o.type === 'relay' && d.relay)) {
        const py = o.y - (o.type === 'relay' ? 50 : 30);
        c.strokeStyle = o.type === 'core' || o.type === 'relay' ? '#ffd084' : '#afd9cd';
        c.lineWidth = 1.2;
        c.strokeRect(o.x - 3.5, py - 3.5, 7, 7);
      }
    }
    if (d.towAttached && d.tow) {
      c.beginPath();
      c.moveTo(d.ship.x, d.ship.y + 12);
      c.quadraticCurveTo((d.ship.x + d.tow.x) / 2, (d.ship.y + d.tow.y) / 2 + 13, d.tow.x, d.tow.y);
      c.strokeStyle = d.strain > 0.65 ? '#eea17d' : '#b3bd97';
      c.lineWidth = 2;
      c.stroke();
    }
    if (d.rov) {
      c.beginPath();
      c.moveTo(d.ship.x, d.ship.y + 8);
      c.quadraticCurveTo((d.ship.x + d.rov.x) / 2, (d.ship.y + d.rov.y) / 2 + 22, d.rov.x, d.rov.y);
      c.strokeStyle = '#d9ab68';
      c.lineWidth = 1.4;
      c.stroke();
    }
    for (const v of [d.ship, d.rov].filter(Boolean)) {
      const tiny = v === d.rov;
      const lx = v.x + v.face * (tiny ? 12 : 40),
        ly = v.y - 5;
      const lamp = c.createRadialGradient(lx, ly, 0, lx, ly, tiny ? 112 : 230);
      lamp.addColorStop(0, '#f6ecb344');
      lamp.addColorStop(1, '#efeab000');
      path(
        c,
        [
          [lx, ly - 1],
          [lx + v.face * (tiny ? 118 : 235), ly - 52],
          [lx + v.face * (tiny ? 118 : 235), ly + 65],
          [lx, ly + 2],
        ],
        lamp,
      );
      vessel(c, v.x, v.y + wave(at * 1.5) * 1.1, v.face, at, 1, v.vy * 0.00075, tiny);
      if (Math.abs(v.vx) > 12)
        for (let k = 0; k < 8; k++) {
          let dist = (at * 25 + k * 8) % 63;
          ellipse(
            c,
            v.x - v.face * ((tiny ? 15 : 43) + dist),
            v.y - dist * 0.13 + wave(k * 2 + at) * 3,
            1 + dist / 37,
            1 + dist / 37,
            '',
            '#bbd5c55c',
            0.8,
          );
        }
    }
    const age = d.elapsed - d.ping;
    if (d.pulse && age >= 0 && age < 1.5) {
      c.strokeStyle = 'rgba(178,244,208,' + 0.62 * (1 - age / 1.5) + ')';
      c.lineWidth = 2;
      c.beginPath();
      c.arc(d.pulse.x, d.pulse.y, (Expedition.pingRange(p) * age) / 1.5, 0, tau);
      c.stroke();
    }
    c.restore();
    c.save();
    c.scale(sc, sc);
    for (const g of decor.dust) {
      const xx = (g.x - cx * 0.77 + wave(at * 0.24 + g.k * 12) * 10 + 4400) % Math.max(vw, 730),
        yy = (g.y - cy * 0.81 - at * (1 + g.k * 2) + 24000) % Math.max(vh, 610);
      box(c, xx, yy, g.k > 0.85 ? 2.1 : 1.2, 1.2, '#c8e3ce64');
    }
    c.restore();
    const edge = c.createRadialGradient(
      w * 0.52,
      h * 0.43,
      Math.min(w, h) * 0.32,
      w * 0.5,
      h * 0.5,
      Math.max(w, h) * 0.77,
    );
    edge.addColorStop(0, '#06151b00');
    edge.addColorStop(1, '#06151b88');
    c.fillStyle = edge;
    c.fillRect(0, 0, w, h);
  }
  return { render, scenery, speciesArt, vessel };
})();
