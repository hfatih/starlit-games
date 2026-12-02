/* Painted alpine panoramas for Kar İzi. A single seed fixes the relief and its light. */
const KarUfuk = (() => {
  'use strict';

  const regions = [
    {
      sky: ['#72c4de', '#baeaeb', '#fff1d9'],
      sun: '#fff1b1',
      cloud: '#eff7e9',
      distant: ['#a5becb', '#8fadc0'],
      peak: ['#faf5df', '#dce8e4', '#bccfdc'],
      shadow: ['#839ab4', '#637d9b', '#4e6685'],
      stone: ['#b6b9b5', '#718399'],
      foothill: '#769ba2',
      trees: '#476e76',
      floor: '#d6e5e2',
    },
    {
      sky: ['#79bad7', '#c6e8e8', '#ffefce'],
      sun: '#ffbf70',
      cloud: '#f4f3e4',
      distant: ['#a2bcc9', '#819fb7'],
      peak: ['#fff3df', '#d0e9e9', '#b1d6de'],
      shadow: ['#7ba8bd', '#53849f', '#426780'],
      stone: ['#a9bec0', '#698b9d'],
      foothill: '#7ca5b2',
      trees: '#598596',
      floor: '#cddfe4',
    },
    {
      sky: ['#8d8faa', '#f4bbb0', '#ffcf9a'],
      sun: '#ffdfa2',
      cloud: '#ffe3c3',
      distant: ['#c4a4ae', '#ac92a6'],
      peak: ['#ffe6c3', '#f9c5aa', '#d5adb1'],
      shadow: ['#a989a1', '#856e8c', '#685974'],
      stone: ['#c59898', '#977d8d'],
      foothill: '#927e95',
      trees: '#6c657b',
      floor: '#e8cfc9',
    },
    {
      sky: ['#1e3452', '#3d627c', '#99a7ad'],
      sun: '#fae5bf',
      cloud: '#b8c6cf',
      distant: ['#728a9b', '#607b91'],
      peak: ['#d8dfde', '#aac5ce', '#8faebc'],
      shadow: ['#607d95', '#4a647d', '#3f536b'],
      stone: ['#8b9faa', '#647c91'],
      foothill: '#536d80',
      trees: '#3b5867',
      floor: '#acbfcb',
    },
  ];
  const clamp = (x, l, r) => Math.max(l, Math.min(r, x));
  const mix = (a, b, f) => a + (b - a) * f;
  function hash(seed) {
    let v = 2166136261;
    for (const c of String(seed)) v = Math.imul(v ^ c.charCodeAt(0), 16777619);
    return v >>> 0;
  }
  function random(seed) {
    let n = seed >>> 0;
    return () => {
      n = (n + 0x6d2b79f5) | 0;
      let a = Math.imul(n ^ (n >>> 15), 1 | n);
      a ^= a + Math.imul(a ^ (a >>> 7), 61 | a);
      return ((a ^ (a >>> 14)) >>> 0) / 4294967296;
    };
  }
  function polygon(ctx, points, colour) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (colour) {
      ctx.fillStyle = colour;
      ctx.fill();
    }
  }
  function pen(ctx, points, colour, weight) {
    ctx.beginPath();
    ctx.moveTo(...points[0]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(...points[i]);
    ctx.strokeStyle = colour;
    ctx.lineWidth = weight;
    ctx.stroke();
  }
  function rough(points, amount, random) {
    const path = [points[0]];
    for (let i = 1; i < points.length; i++) {
      const [x, y] = points[i - 1],
        [u, v] = points[i];
      const d = Math.hypot(u - x, v - y);
      const n = Math.ceil(d / 12);
      for (let k = 1; k < n; k++) {
        const t = k / n,
          shift = (random() - 0.5) * amount;
        path.push([mix(x, u, t) + ((y - v) * shift) / d, mix(y, v, t) + ((u - x) * shift) / d]);
      }
      path.push([u, v]);
    }
    return path;
  }
  function circle(ctx, x, y, r, colour) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = colour;
    ctx.fill();
  }
  function cloud(ctx, x, y, w, s) {
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y + 2 * s);
    ctx.bezierCurveTo(x - w * 0.31, y + 2 * s, x - w * 0.24, y - 5 * s, x - w * 0.15, y - 5 * s);
    ctx.bezierCurveTo(x - w * 0.06, y - 10 * s, x + w * 0.04, y - 6 * s, x + w * 0.14, y - 4 * s);
    ctx.bezierCurveTo(x + w * 0.29, y - 2 * s, x + w * 0.43, y - 2 * s, x + w * 0.5, y);
    ctx.bezierCurveTo(x + w * 0.23, y + 2 * s, x - w * 0.15, y + 2 * s, x - w * 0.5, y + 2 * s);
    ctx.fill();
  }
  function sky(ctx, W, p, id, seed) {
    const rand = random(seed ^ 0xa2516bd);
    const bg = ctx.createLinearGradient(0, 0, 0, 288);
    bg.addColorStop(0, p.sky[0]);
    bg.addColorStop(0.58, p.sky[1]);
    bg.addColorStop(1, p.sky[2]);
    ctx.fillStyle = bg;
    ctx.fillRect(-80, 0, W + 160, 307);
    if (id === 3) {
      // A diffuse curtain and narrow folds share the same winding lower rim.
      const wave = (x) =>
        61 +
        15 * Math.sin((x / W) * 6.8 + 1.7) +
        10 * Math.sin((x / W) * 11.1 - 0.2) -
        (21 * x) / W;
      ctx.save();
      for (let i = 0; i < 32; i++) {
        const band = i * 1.4,
          points = [];
        for (let x = -32; x <= W + 32; x += 9) points.push([x, wave(x) - band]);
        for (let k = points.length - 1; k >= 0; k--)
          points.push([points[k][0], points[k][1] - 2.6]);
        ctx.globalAlpha = (1 - i / 33) * 0.14;
        polygon(ctx, points, i < 19 ? '#94e6ce' : '#aaacde');
      }
      ctx.globalAlpha = 0.055;
      for (let i = 0; i < 115; i++) {
        const x = rand() * W,
          y = wave(x),
          len = 2 + 24 * rand();
        polygon(
          ctx,
          [
            [x, y],
            [x + 1.5, y - 1],
            [x + 9, y - len],
            [x + 6, y - len + 1],
          ],
          '#c8f1de',
        );
      }
      ctx.restore();
      for (let i = 0; i < Math.round(W / 12); i++) {
        const x = rand() * W,
          y = rand() * rand() * 155;
        ctx.globalAlpha = 0.22 + rand() * 0.45;
        circle(ctx, x, y, 0.43 + rand() * 0.6, '#fff2dd');
      }
      ctx.globalAlpha = 1;
    }
    const sunX = W * ([0.25, 0.21, 0.75, 0.76][id] + (rand() - 0.5) * 0.1);
    const sunY = [73, 81, 89, 64][id];
    const radius = [21, 19, 25, 11][id];
    const halo = ctx.createRadialGradient(sunX, sunY, radius, sunX, sunY, radius * 3.3);
    halo.addColorStop(0, p.sun);
    halo.addColorStop(1, p.sun + '00');
    ctx.globalAlpha = id === 3 ? 0.1 : 0.21;
    ctx.fillStyle = halo;
    ctx.fillRect(sunX - radius * 3.4, sunY - radius * 3.4, radius * 6.8, radius * 6.8);
    ctx.globalAlpha = 1;
    circle(ctx, sunX, sunY, radius, p.sun);
    for (let k = 0; k < 6; k++) {
      const x = rand() * W,
        y = 36 + rand() * 96,
        w = 59 + rand() * 124;
      ctx.globalAlpha = (id === 3 ? 0.07 : 0.18) + rand() * 0.14;
      ctx.fillStyle = p.cloud;
      cloud(ctx, x, y, w, 0.38 + rand() * 0.5);
      if (k % 2 === 0) cloud(ctx, x + w * 0.16, y + 5, w * 0.48, 0.28);
    }
    ctx.globalAlpha = 1;
  }
  function distant(ctx, W, p, seed) {
    for (let layer = 0; layer < 2; layer++) {
      const rand = random(seed + layer * 4006);
      const pts = [[-72, 301]];
      let x = -85;
      while (x < W + 85) {
        const y = 190 + layer * 18 + 21 * Math.sin(x * 0.013 + (seed % 6)) + rand() * 18;
        pts.push([x, y], [x + 6, y + rand() * 6 - 3]);
        x += 13 + rand() * 24;
      }
      pts.push([W + 100, 301]);
      polygon(ctx, pts, p.distant[layer]);
    }
  }
  // A summit's silhouette is distinct from the internal ribs. Each rib runs
  // downhill into a continuous avalanche chute and carries a small rock band.
  const summits = [
    [
      [-1, 1],
      [-0.83, 0.81],
      [-0.75, 0.71],
      [-0.66, 0.73],
      [-0.53, 0.53],
      [-0.44, 0.51],
      [-0.25, 0.26],
      [-0.16, 0.23],
      [-0.06, 0.06],
      [0, 0],
      [0.04, 0.04],
      [0.1, 0.22],
      [0.16, 0.25],
      [0.27, 0.48],
      [0.33, 0.44],
      [0.39, 0.5],
      [0.5, 0.63],
      [0.58, 0.6],
      [0.75, 0.83],
      [1, 1],
    ],
    [
      [-1, 1],
      [-0.86, 0.78],
      [-0.73, 0.76],
      [-0.64, 0.62],
      [-0.53, 0.58],
      [-0.42, 0.4],
      [-0.33, 0.38],
      [-0.25, 0.19],
      [-0.14, 0.17],
      [-0.09, 0.1],
      [-0.02, 0.08],
      [0, 0],
      [0.09, 0.035],
      [0.13, 0.14],
      [0.23, 0.16],
      [0.29, 0.28],
      [0.38, 0.28],
      [0.5, 0.54],
      [0.63, 0.58],
      [0.73, 0.74],
      [1, 1],
    ],
    [
      [-1, 1],
      [-0.78, 0.81],
      [-0.67, 0.64],
      [-0.58, 0.68],
      [-0.47, 0.49],
      [-0.4, 0.54],
      [-0.27, 0.32],
      [-0.19, 0.31],
      [-0.1, 0.13],
      [-0.05, 0.16],
      [0, 0],
      [0.055, 0.06],
      [0.12, 0.23],
      [0.2, 0.21],
      [0.34, 0.41],
      [0.42, 0.41],
      [0.49, 0.54],
      [0.56, 0.5],
      [0.72, 0.76],
      [1, 1],
    ],
  ];
  function mountain(ctx, x, y, width, depth, kind, p, seed) {
    const rand = random(seed);
    const point = ([u, v]) => [x + u * width, y + v * depth];
    const coords = (v) => v.map(point);
    const cut = (v, colour, jag = 1.8) => polygon(ctx, rough(coords(v), jag, rand), colour);
    const silhouette = rough(coords(summits[kind]), 3.5, rand);
    polygon(ctx, silhouette, p.peak[0]);
    ctx.save();
    ctx.clip();
    const dx = (rand() - 0.6) * 0.16;
    // The summit's shadow is a single connected shape, broken by subsidiary ridges.
    const spine = [
      [0, 0],
      [0.015 + dx * 0.2, 0.13],
      [-0.045 + dx * 0.24, 0.21],
      [-0.03 + dx * 0.4, 0.28],
      [-0.13 + dx * 0.5, 0.43],
      [-0.1 + dx * 0.55, 0.47],
      [-0.18 + dx * 0.7, 0.58],
      [-0.23 + dx, 0.74],
      [-0.31 + dx * 0.8, 0.82],
      [-0.39 + dx, 1.06],
    ];
    cut([...spine, [1.08, 1.1], [1.1, -0.1]], p.shadow[0], 1.6);
    cut(
      [
        [0, 0],
        [0.09, 0.15],
        [0.11, 0.24],
        [0.17, 0.32],
        [0.22, 0.48],
        [0.35, 0.61],
        [0.49, 0.83],
        [0.54, 1.02],
        [0.26, 0.95],
        [0.18, 0.82],
        [0.08, 0.69],
        [0.055, 0.55],
        [-0.045, 0.34],
        [0.02, 0.38],
        [-0.012, 0.19],
        [0.03, 0.25],
      ],
      p.shadow[1],
    );
    cut(
      [
        [0.2, 0.18],
        [0.28, 0.32],
        [0.31, 0.44],
        [0.39, 0.53],
        [0.42, 0.6],
        [0.51, 0.72],
        [0.55, 0.83],
        [0.7, 0.98],
        [0.49, 0.91],
        [0.45, 0.82],
        [0.33, 0.71],
        [0.28, 0.57],
        [0.22, 0.49],
        [0.18, 0.32],
      ],
      p.shadow[2],
    );
    cut(
      [
        [0.4, 0.34],
        [0.49, 0.53],
        [0.58, 0.63],
        [0.63, 0.73],
        [0.76, 0.85],
        [0.82, 0.99],
        [0.68, 0.9],
        [0.61, 0.82],
        [0.56, 0.82],
        [0.5, 0.7],
        [0.43, 0.62],
        [0.45, 0.61],
        [0.37, 0.45],
      ],
      p.shadow[1],
    );
    // Broad strokes of shaded snow on the brighter western faces.
    cut(
      [
        [-0.43, 0.37],
        [-0.48, 0.51],
        [-0.59, 0.66],
        [-0.61, 0.75],
        [-0.73, 0.85],
        [-0.85, 1.02],
        [-0.55, 0.91],
        [-0.52, 0.82],
        [-0.43, 0.75],
        [-0.38, 0.63],
        [-0.3, 0.52],
        [-0.39, 0.56],
        [-0.32, 0.42],
      ],
      p.peak[1],
    );
    cut(
      [
        [-0.17, 0.19],
        [-0.2, 0.32],
        [-0.34, 0.51],
        [-0.31, 0.5],
        [-0.39, 0.64],
        [-0.52, 0.77],
        [-0.59, 0.9],
        [-0.39, 0.81],
        [-0.27, 0.69],
        [-0.21, 0.64],
        [-0.16, 0.52],
        [-0.09, 0.44],
        [-0.18, 0.49],
        [-0.12, 0.39],
      ],
      p.peak[2],
    );
    cut(
      [
        [-0.58, 0.58],
        [-0.63, 0.65],
        [-0.71, 0.73],
        [-0.76, 0.82],
        [-0.62, 0.74],
        [-0.6, 0.7],
        [-0.52, 0.64],
      ],
      p.stone[0],
    );
    cut(
      [
        [-0.82, 0.7],
        [-0.78, 0.76],
        [-0.82, 0.82],
        [-0.74, 0.79],
        [-0.7, 0.73],
        [-0.65, 0.7],
      ],
      p.stone[0],
    );
    // Snow fans pour down the darker couloirs without crossing the divides.
    cut(
      [
        [0.09, 0.33],
        [0.15, 0.46],
        [0.16, 0.55],
        [0.25, 0.67],
        [0.27, 0.74],
        [0.37, 0.85],
        [0.28, 0.8],
        [0.21, 0.72],
        [0.17, 0.7],
        [0.14, 0.6],
        [0.06, 0.49],
        [0.1, 0.51],
      ],
      p.peak[2],
    );
    cut(
      [
        [0.38, 0.46],
        [0.42, 0.53],
        [0.44, 0.64],
        [0.54, 0.75],
        [0.58, 0.84],
        [0.49, 0.77],
        [0.42, 0.7],
        [0.4, 0.63],
        [0.35, 0.55],
      ],
      p.shadow[0],
    );
    cut(
      [
        [-0.57, 0.95],
        [-0.35, 0.86],
        [-0.27, 0.79],
        [-0.2, 0.75],
        [-0.13, 0.62],
        [-0.08, 0.56],
        [-0.04, 0.47],
        [-0.06, 0.62],
        [-0.09, 0.72],
        [-0.18, 0.8],
        [-0.2, 0.86],
        [-0.08, 0.83],
        [-0.03, 0.76],
        [-0.05, 0.85],
        [-0.15, 0.94],
        [-0.21, 1.05],
      ],
      p.peak[1],
    );
    // Short outcrops articulate scale without stippling the entire massif.
    for (let i = 0; i < 31; i++) {
      const u = rand() * 1.55 - 0.78,
        v = 0.28 + rand() * 0.58,
        n = 0.012 + rand() * 0.048;
      const shade = u > -0.12 * v;
      cut(
        [
          [u, v],
          [u + n * 0.63, v - n * 0.37],
          [u + n, v - n * 0.23],
          [u + n * 1.3, v - n * 0.41],
          [u + n * 0.85, v + n * 0.08],
          [u + n * 0.38, v + n * 0.2],
        ],
        shade ? p.shadow[1] : p.stone[0],
        0.65,
      );
    }
    for (let i = 0; i < 13; i++) {
      const u = rand() * 0.47 + 0.08,
        v = 0.38 + rand() * 0.47;
      ctx.globalAlpha = 0.46;
      pen(
        ctx,
        coords([
          [u, v],
          [u + 0.011, v + 0.023],
          [u + 0.028, v + 0.044],
        ]),
        p.peak[2],
        0.7,
      );
    }
    ctx.restore();
  }
  function mountains(ctx, W, p, id, seed) {
    const f = clamp(W / 1220, 0.68, 1.34),
      offset = (seed % 17) - 8;
    const peaks = [
      [-0.12, 173, 280, 0],
      [0.11, 150, 260, 2],
      [0.43, 170, 257, 1],
      [0.646, 153, 185, 0],
      [0.93, 143, 265, 2],
      [1.12, 161, 242, 1],
      [-0.035, 153, 205, 1],
      [0.28, 89, 270, 0],
      [0.565, 180, 195, 2],
      [0.79, 104, 248, 1],
      [1.055, 170, 240, 0],
    ];
    const mainX = [0.276, 0.431, 0.226, 0.362][id],
      otherX = [0.77, 0.86, 0.74, 0.81][id];
    peaks[7] = [mainX, [86, 75, 92, 80][id], 282, [0, 1, 2, 0][id]];
    peaks[9] = [otherX, [107, 119, 103, 117][id], 245, [1, 2, 0, 2][id]];
    peaks.forEach(([at, top, span, kind], i) => {
      const rand = random(seed + 7919 * i);
      const x = at * W + offset + (rand() - 0.5) * 19,
        y = top + (rand() - 0.5) * 12;
      mountain(ctx, x, y, span * f * (0.94 + rand() * 0.12), 288 - y, kind, p, seed + 3511 * i);
    });
  }
  function front(ctx, W, p, id, seed) {
    const rand = random(seed ^ 0x89caf4),
      shift = rand() * 2.4;
    const ridge = (x) =>
      261 +
      9 * Math.sin((x / W) * 7.0 + 0.5 + shift) +
      6 * Math.sin((x / W) * 13.1 + shift * 0.7) +
      2 * Math.sin(x * 0.061);
    const range = [];
    for (let x = -85; x <= W + 90; x += 9) range.push([x, ridge(x) + rand() * 1.8]);
    polygon(ctx, [...range, [W + 100, 306], [-86, 306]], p.foothill);
    if (id === 1) {
      for (let i = 0; i < 58; i++) {
        const x = rand() * (W + 60) - 30,
          y = ridge(x) + rand() * 9 + 2;
        polygon(
          ctx,
          [
            [x - 7, y + 2],
            [x + 1, y - 2],
            [x + 6, y - 2.8],
            [x + 3, y],
            [x + 15, y - 1],
            [x + 6, y + 1],
          ],
          p.peak[2],
        );
      }
    } else {
      let x = -77;
      const band = [];
      while (x < W + 82) {
        const bottom = ridge(x) + 5.5 + rand() * 1.2;
        const a = 1 + 3 * Math.pow((1 + Math.cos((x / W) * 9 + shift)) / 2, 2) + rand() * 3.5;
        band.push(
          [x, bottom],
          [x + a * 0.21, bottom - a * 0.62],
          [x + a * 0.32, bottom - a * 1.45],
          [x + a * 0.43, bottom - a * 0.53],
          [x + a * 0.67, bottom - a * 0.12],
        );
        x += 1.8 + rand() * 2.9;
      }
      polygon(ctx, [...band, [W + 86, 306], [-84, 306]], p.trees);
    }
    const near = [];
    for (let x = -90; x <= W + 105; x += 19)
      near.push([x, 282 + 2.9 * Math.sin((x / W) * 11 + shift) + 1.9 * Math.sin(x * 0.03)]);
    polygon(ctx, [...near, [W + 110, 308], [-90, 308]], p.floor);
  }

  const layers = [sky, distant, mountains, front];
  const drift = [0, 4.5, 12, 23];
  function renderLayer(ctx, index, W, p, id, seed) {
    if (index === 1) distant(ctx, W, p, seed);
    else layers[index](ctx, W, p, id, seed);
  }
  function surface(ctx, w, h) {
    let canvas;
    if (typeof OffscreenCanvas === 'function') canvas = new OffscreenCanvas(w, h);
    else if (ctx.canvas?.ownerDocument) {
      canvas = ctx.canvas.ownerDocument.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
    }
    return canvas;
  }
  let recent = [];
  function paint(ctx, w, h, regionId, seed, yaw = 0) {
    if (!(w > 0 && h > 0)) return;
    const id = clamp(Math.floor(Number(regionId) || 0), 0, 3);
    const seed32 = hash(seed),
      p = regions[id];
    const W = clamp((640 * w) / h, 610, 1900),
      tall = (300 * h) / 640;
    const pad = (28 * w) / W,
      turn = clamp(Number(yaw) || 0, -1, 1);
    const transform = ctx.getTransform?.();
    const ratio = clamp(transform ? Math.hypot(transform.a, transform.b) : 1, 1, 2);
    const density = Math.min(ratio, 2380 / (w + pad * 2));
    const pw = Math.max(1, Math.ceil((w + pad * 2) * density)),
      ph = Math.max(1, Math.ceil(tall * density));
    const key = [w, h, id, seed32, pw, ph].join('/');
    let entry = recent.find((e) => e.key === key);
    const prepare = (c, index, dx, sx, sy) => {
      c.save();
      c.scale((sx * w) / W, (sy * h) / 640);
      c.translate(dx, 0);
      renderLayer(c, index, W, p, id, seed32);
      c.restore();
    };
    if (!entry) {
      const frames = [];
      for (let n = 0; n < 4; n++) {
        const cn = surface(ctx, pw, ph);
        if (!cn) break;
        const frame = cn.getContext('2d');
        prepare(frame, n, 28, pw / (w + pad * 2), ph / tall);
        frames.push(cn);
      }
      if (frames.length === 4) {
        entry = { key, frames };
        recent = [entry, ...recent].slice(0, 2);
      }
    }
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w, h);
    ctx.clip();
    ctx.fillStyle = p.floor;
    ctx.fillRect(0, 0, w, h);
    for (let n = 0; n < 4; n++) {
      const dx = turn * drift[n];
      if (entry) ctx.drawImage(entry.frames[n], -pad + (dx * w) / W, 0, w + pad * 2, tall);
      else prepare(ctx, n, dx, 1, 1);
    }
    ctx.restore();
  }
  return { paint };
})();
