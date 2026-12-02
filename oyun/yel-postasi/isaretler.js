// Canvas illustrations for Yel Postası. All dimensions below use a 100-unit engraving block.
const YelCizgi = (() => {
  'use strict';
  const ink = '#153d48',
    deep = '#0d303d',
    paper = '#fff1ce',
    pale = '#d5e7cf';
  const copper = '#db5237',
    rust = '#9e4131',
    ochre = '#dfa84e',
    blue = '#3f8283';
  const tau = Math.PI * 2;
  function shape(c, fill, points, outline, width = 1) {
    c.beginPath();
    points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    if (outline) {
      c.strokeStyle = outline;
      c.lineWidth = width;
      c.stroke();
    }
  }
  function line(c, col, width, points) {
    c.beginPath();
    points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.strokeStyle = col;
    c.lineWidth = width;
    c.stroke();
  }
  function oval(c, x, y, rx, ry, col, tilt = 0) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, tilt, 0, tau);
    c.fillStyle = col;
    c.fill();
  }
  function rect(c, x, y, w, h, col) {
    c.fillStyle = col;
    c.fillRect(x, y, w, h);
  }
  function drawAt(c, x, y, scale, body) {
    if (!(scale > 0)) return;
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);
    c.lineJoin = 'round';
    c.lineCap = 'round';
    try {
      body();
    } finally {
      c.restore();
    }
  }

  // Depth-sorted painted plank sides preserve an upright rig as the vessel comes about.
  function boat(c, x, y, size, angle = 0, phase = 0) {
    drawAt(c, x, y, size / 85, () => {
      const dx = Math.cos(angle),
        dy = Math.sin(angle);
      const bob = Math.sin(phase) * 0.9,
        billow = Math.sin(phase * 1.3) * 1.7;
      const project = ([u, v, z = 0]) => [dx * u - dy * v, 14 + (dy * u + dx * v) * 0.49 - z + bob];
      const pts = (coords) => coords.map(project);
      const hull = [
        [48, 0],
        [32, 10],
        [8, 14],
        [-27, 12],
        [-42, 8],
        [-43, -8],
        [-27, -12],
        [8, -14],
        [32, -10],
      ];
      const top = hull.map(([u, v]) => [u, v, 4]);
      const keel = hull.map(([u, v]) => [u * 0.88, v * 0.67, -3.2]);
      const wind = (u, v, z) => project([u, v, z]);
      for (const side of [-1, 1]) {
        const foam = pts([
          [22, side * 9, 0],
          [10, side * 16, 0],
          [-15, side * 17, 0],
          [-35, side * 16, 0],
          [-51, side * 13, 0],
        ]);
        line(c, 'rgba(245,246,212,.84)', 2.7, foam);
        line(
          c,
          'rgba(240,245,222,.7)',
          1.2,
          pts([
            [-33, side * 19, 0],
            [-44, side * 20, 0],
            [-52, side * 17, 0],
          ]),
        );
      }
      oval(
        c,
        1,
        17 + bob,
        Math.max(15, Math.abs(dx) * 39),
        Math.max(5, Math.abs(dy) * 14),
        'rgba(8,52,64,.18)',
        0.1 * dy,
      );
      const faces = hull
        .map((p, i) => {
          const j = (i + 1) % hull.length;
          return { i, j, depth: (p[0] + hull[j][0]) * dy + (p[1] + hull[j][1]) * dx };
        })
        .sort((a, b) => a.depth - b.depth);
      for (const { i, j, depth } of faces) {
        shape(c, depth > 0 ? ink : deep, pts([top[i], top[j], keel[j], keel[i]]), deep, 0.9);
        const stripe1 = [...top[i]],
          stripe2 = [...top[j]];
        stripe1[2] = 1.5;
        stripe2[2] = 1.5;
        line(c, ochre, 1.2, pts([stripe1, stripe2]));
      }
      shape(c, '#b08050', pts(top), ink, 1.5);
      shape(c, '#e5c27c', pts(hull.map(([u, v]) => [u * 0.91, v * 0.73, 4.6])));
      for (const u of [-31, -24, -17, -9, -2, 6, 13, 20, 27])
        line(
          c,
          '#a67a4a',
          0.9,
          pts([
            [u, -7, 5],
            [u, 7, 5],
          ]),
        );
      shape(
        c,
        paper,
        pts([
          [-33, -6, 5],
          [-16, -6, 5],
          [-14, 6, 5],
          [-32, 7, 5],
        ]),
        ink,
        1.2,
      );
      line(
        c,
        rust,
        2.1,
        pts([
          [-26, -6, 5],
          [-25, 6, 5],
        ]),
      );
      line(
        c,
        deep,
        2.1,
        pts([
          [40, 0, 4],
          [55, 0, 7.3],
        ]),
      );
      line(
        c,
        '#744e34',
        2.8,
        pts([
          [4, 1, 5],
          [4, 1, 54],
        ]),
      );
      line(
        c,
        paper,
        0.85,
        pts([
          [4, -0.3, 8],
          [4, -0.3, 54],
        ]),
      );
      line(
        c,
        ink,
        0.95,
        pts([
          [53, 0, 7],
          [4, 1, 52],
          [-36, 0, 5],
        ]),
      );
      const trim = dx < 0 ? -1 : 1;
      const main = [
        wind(3, 1, 50),
        wind(-8, 2.8 * trim, 38),
        wind(-22, (6.9 + billow) * trim, 27),
        wind(-34, 11 * trim, 16),
        wind(-24, 12 * trim, 13.5),
        wind(-10, 8 * trim, 12),
        wind(2, 1.2, 11),
      ];
      shape(c, copper, main, rust, 1.1);
      shape(c, '#ed7950', [
        main[0],
        wind(-8, 4 * trim, 34),
        wind(-13, 6 * trim, 22),
        main[4],
        main[5],
        main[6],
      ]);
      line(c, '#ffc17b', 1.35, [
        wind(2, 1, 46),
        wind(-8, 3.4 * trim, 35),
        wind(-20, 6.7 * trim, 25),
        wind(-31, 10.6 * trim, 17),
      ]);
      line(c, '#a84733', 0.9, [
        wind(-1, 1.2, 35),
        wind(-7, 4.3 * trim, 27),
        wind(-18, 9.2 * trim, 15),
      ]);
      line(c, ink, 1.45, [wind(3, 1, 10), wind(-35, 11 * trim, 15.5)]);
      const jib = [
        wind(5, 1, 49),
        wind(43, -3 * trim, 10.2),
        wind(29, -5.1 * trim, 9),
        wind(9, -3.5 * trim, 9.7),
      ];
      shape(c, paper, jib, '#a7875b', 0.95);
      shape(c, '#e3b878', [jib[0], wind(22, -2.5 * trim, 25), jib[2], jib[3]]);
      line(c, '#c59261', 1, [wind(8, 1, 44), wind(40, -2.6 * trim, 11)]);
      shape(
        c,
        copper,
        pts([
          [4, 1, 54],
          [4, 1, 59],
          [-9, 4 * trim, 56],
        ]),
      );
    });
  }

  function base(c) {
    shape(c, '#b99e6a', [
      [-41, 25],
      [-19, 16],
      [4, 18],
      [18, 15],
      [34, 22],
      [42, 29],
      [20, 35],
      [-15, 34],
    ]);
    shape(c, pale, [
      [-42, 29],
      [-20, 26],
      [-4, 29],
      [14, 24],
      [33, 25],
      [41, 29],
      [16, 31],
      [-16, 33],
    ]);
    line(c, ink, 1.4, [
      [-34, 31],
      [-13, 34],
      [12, 32],
      [28, 30],
    ]);
  }
  function tower(c) {
    base(c);
    shape(
      c,
      '#e6d7a8',
      [
        [-13, 25],
        [-9, -24],
        [9, -24],
        [15, 25],
      ],
      ink,
      2.1,
    );
    shape(c, paper, [
      [-13, 25],
      [-9, -24],
      [-1, -24],
      [-2, 25],
    ]);
    shape(c, copper, [
      [-12, 10],
      [-11, 0],
      [11, -6],
      [12.4, 3],
    ]);
    shape(c, copper, [
      [-10, -12],
      [-10, -21],
      [9, -24],
      [10, -17],
    ]);
    shape(c, '#ac4332', [
      [1, 6],
      [1, -3],
      [11, -6],
      [12.4, 3],
    ]);
    shape(c, ink, [
      [-5, 26],
      [-5, 17],
      [-2, 14],
      [1, 15],
      [2, 25],
    ]);
    rect(c, 4, -13, 2.5, 5, ink);
    line(c, ink, 2.4, [
      [-13, -25],
      [-14, -28],
      [14, -28],
      [13, -25],
      [-13, -25],
    ]);
    rect(c, -8, -39, 16, 11, ochre);
    for (const x of [-8, 0, 8])
      line(c, ink, 1.8, [
        [x, -39],
        [x, -28],
      ]);
    shape(c, ink, [
      [-13, -39],
      [-8, -42],
      [-1, -47],
      [8, -42],
      [13, -39],
    ]);
    line(c, rust, 2.2, [
      [-9, -40],
      [10, -40],
    ]);
    line(c, ink, 1.8, [
      [0, -46],
      [0, -50],
    ]);
    line(c, paper, 1.3, [
      [-10, 23],
      [-8, 12],
    ]);
  }
  function house(c, x, y, s, roof) {
    drawAt(c, x, y, s, () => {
      shape(
        c,
        paper,
        [
          [-12, 0],
          [-12, -14],
          [3, -20],
          [15, -14],
          [15, 0],
          [0, 4],
        ],
        ink,
        1.3,
      );
      shape(c, '#d4b57f', [
        [2, -16],
        [15, -14],
        [15, 0],
        [2, 3],
      ]);
      shape(
        c,
        roof,
        [
          [-15, -13],
          [-6, -25],
          [9, -24],
          [17, -14],
          [2, -16],
        ],
        ink,
        1.3,
      );
      rect(c, -7, -8, 3.4, 8.5, ink);
      rect(c, -1, -10, 2.7, 3.7, blue);
      rect(c, 7, -9, 3, 4, ink);
    });
  }
  function village(c, v) {
    base(c);
    house(c, -17, 9, 0.8, v % 2 ? blue : rust);
    house(c, 3, 1, 0.84, rust);
    house(c, 19, 15, 0.73, blue);
    house(c, -6, 24, 1.04, copper);
    line(c, paper, 2, [
      [9, 27],
      [16, 24],
      [23, 25],
      [31, 23],
    ]);
    line(c, ink, 1.2, [
      [-32, 17],
      [-27, 16],
      [-23, 16],
    ]);
  }
  function mill(c) {
    base(c);
    shape(
      c,
      paper,
      [
        [-14, 26],
        [-10, -17],
        [9, -17],
        [15, 26],
      ],
      ink,
      2,
    );
    shape(c, '#c6ad74', [
      [3, -17],
      [9, -17],
      [15, 26],
      [5, 26],
    ]);
    shape(
      c,
      copper,
      [
        [-14, -15],
        [-8, -24],
        [0, -28],
        [9, -24],
        [14, -15],
      ],
      ink,
      1.6,
    );
    shape(c, ink, [
      [-5, 25],
      [-5, 18],
      [-1, 14],
      [2, 17],
      [2, 25],
    ]);
    const cx = -2,
      cy = -15;
    for (let i = 0; i < 4; i++) {
      c.save();
      c.translate(cx, cy);
      c.rotate(Math.PI / 4 + (i * Math.PI) / 2);
      line(c, ink, 2, [
        [0, 0],
        [0, -30],
      ]);
      shape(
        c,
        pale,
        [
          [0, -7],
          [-6, -9],
          [-7, -29],
          [-1, -30],
        ],
        ink,
        1,
      );
      for (let y = -12; y >= -27; y -= 5)
        line(c, blue, 0.8, [
          [-5.7, y],
          [-1, y - 1],
        ]);
      c.restore();
    }
    oval(c, cx, cy, 3, 3, ochre);
    oval(c, cx, cy, 1.2, 1.2, ink);
  }
  function tree(c, x, y, h, tone) {
    drawAt(c, x, y, h / 48, () => {
      rect(c, -1.4, -10, 2.8, 11, '#705c3d');
      shape(c, tone, [
        [0, -48],
        [6, -34],
        [3, -34],
        [10, -23],
        [6, -24],
        [14, -10],
        [9, -12],
        [17, -3],
        [2, -6],
        [-14, -3],
        [-8, -12],
        [-13, -10],
        [-6, -23],
        [-10, -22],
        [-3, -34],
        [-5, -34],
      ]);
      line(c, 'rgba(230,239,190,.65)', 1.1, [
        [-2, -33],
        [-5, -26],
        [-2, -27],
      ]);
      line(c, 'rgba(230,239,190,.52)', 1.1, [
        [-4, -20],
        [-8, -13],
        [-4, -15],
      ]);
    });
  }
  function grove(c, v) {
    base(c);
    tree(c, -19, 20, 31, '#638879');
    tree(c, 17, 18, 43, '#437777');
    tree(c, (v % 3) - 4, 26, 64, '#245954');
  }
  function rocks(c, v) {
    base(c);
    shape(
      c,
      '#999584',
      [
        [-31, 25],
        [-21, 3],
        [-10, -1],
        [4, 19],
        [-7, 28],
      ],
      ink,
      1.4,
    );
    shape(c, '#595e59', [
      [-21, 3],
      [-10, -1],
      [4, 19],
      [-6, 22],
    ]);
    const k = v % 3;
    shape(
      c,
      '#b6ac96',
      [
        [-10, 26],
        [-12, -2],
        [-5, -21 - k],
        [8, -29],
        [21, -10],
        [28, 20],
        [15, 27],
      ],
      ink,
      1.6,
    );
    shape(c, '#6c7269', [
      [8, -29],
      [21, -10],
      [28, 20],
      [15, 27],
      [9, 5],
    ]);
    shape(c, '#d7c7a1', [
      [-12, -2],
      [-5, -21 - k],
      [8, -29],
      [4, -12],
      [-2, -7],
    ]);
    line(c, '#766c5c', 1.5, [
      [-5, 15],
      [-1, 2],
      [-3, -3],
      [4, -12],
    ]);
    shape(
      c,
      '#a68f75',
      [
        [19, 26],
        [23, 16],
        [31, 10],
        [39, 21],
        [34, 27],
      ],
      ink,
      1.1,
    );
  }
  function bottle(c) {
    oval(c, 0, 23, 26, 4, 'rgba(12,57,63,.22)');
    line(c, paper, 2, [
      [-32, 20],
      [-24, 18],
      [-18, 19],
    ]);
    line(c, paper, 1.5, [
      [15, 25],
      [24, 23],
      [32, 23],
    ]);
    c.save();
    c.rotate(0.49);
    shape(
      c,
      '#76b6a5',
      [
        [-8, -24],
        [-8, -11],
        [-17, -3],
        [-15, 22],
        [-10, 27],
        [10, 27],
        [15, 22],
        [17, -3],
        [8, -11],
        [8, -24],
      ],
      deep,
      2.6,
    );
    shape(
      c,
      paper,
      [
        [-9, -1],
        [4, -5],
        [10, 16],
        [-1, 20],
      ],
      ink,
      1.1,
    );
    line(c, rust, 2.5, [
      [-6, 7],
      [5, 4],
    ]);
    line(c, '#d3f2cf', 2, [
      [-12, 1],
      [-11, 16],
    ]);
    rect(c, -8, -30, 16, 6, '#a86c3b');
    rect(c, -9, -25, 18, 4, '#e3bf79');
    c.restore();
  }
  const icons = { lighthouse: tower, village, mill, pines: grove, rock: rocks, bottle };
  function mark(c, kind, x, y, size, variant = 0) {
    const fn = icons[kind];
    if (typeof fn === 'function')
      drawAt(c, x, y, size / 78, () => fn(c, Math.floor(Math.abs(variant))));
  }

  function gull(c, x, y, s, col) {
    line(c, col, 1.2, [
      [x - s, y - 1.1],
      [x - s * 0.5, y - 1.8],
      [x, y],
      [x + s * 0.6, y - 1.6],
      [x + s, y - 1.2],
    ]);
  }
  function waves(c, y, col, n = 3) {
    for (let j = 0; j < n; j++) {
      const left = -39 + (j % 2) * 4;
      for (let i = 0; i < 6; i++) {
        const x = left + i * 14 + (j % 2) * 3,
          yy = y + 4.5 * j;
        line(c, col, 0.85, [
          [x, yy],
          [x + 2.2, yy - 0.7],
          [x + 5.5, yy - 0.5],
          [x + 7.2, yy],
        ]);
      }
    }
  }
  function oliveLeaf(c, x, y, dx, dy, light = false) {
    c.save();
    c.translate(x, y);
    c.rotate(Math.atan2(dy, dx));
    const n = Math.hypot(dx, dy);
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(n * 0.45, -3.9, n, 0);
    c.quadraticCurveTo(n * 0.48, 3.3, 0, 0);
    c.fillStyle = light ? '#9fa77a' : '#284e45';
    c.fill();
    line(c, '#e5d8a3', 0.65, [
      [1, 0],
      [n * 0.83, -0.1],
    ]);
    c.restore();
  }
  function oliveCoast(c) {
    rect(c, -42, -42, 84, 75, '#ebc06a');
    oval(c, 19, -21, 9, 9, '#f9df9f');
    shape(c, '#bd9663', [
      [-42, -10],
      [-30, -16],
      [-17, -10],
      [-9, -12],
      [4, -7],
      [20, -16],
      [31, -17],
      [45, -25],
      [45, 21],
      [-42, 21],
    ]);
    shape(c, '#83987b', [
      [-41, 0],
      [-23, -7],
      [-11, -4],
      [-3, -6],
      [11, 0],
      [24, -4],
      [41, -3],
      [44, 23],
      [-42, 23],
    ]);
    rect(c, -41, 4, 82, 29, '#4c8883');
    waves(c, 10, '#b7cdb0', 4);
    drawAt(c, 20, 7, 0.47, () => village(c, 0));
    shape(c, '#b59b65', [
      [-42, 28],
      [-23, 24],
      [-2, 26],
      [10, 32],
      [-42, 34],
    ]);
    line(c, '#564a32', 2.6, [
      [-37, 30],
      [-32, 19],
      [-29, 7],
      [-27, -6],
      [-22, -22],
      [-15, -35],
    ]);
    for (const [x, y, dx, dy, a] of [
      [-33, 20, -8, -9, 0],
      [-32, 16, 13, -9, 0],
      [-30, 9, -11, -13, 1],
      [-28, 4, 14, -6, 0],
      [-27, -4, -10, -15, 0],
      [-25, -10, 14, -8, 1],
      [-23, -17, -6, -15, 1],
      [-20, -24, 11, -7, 0],
      [-18, -29, 2, -9, 0],
    ])
      oliveLeaf(c, x, y, dx, dy, a);
    for (const [x, y] of [
      [-28, 11],
      [-25, -3],
      [-21, -15],
    ])
      oval(c, x, y, 2.8, 3.8, '#302f39', 0.3);
  }
  function saltCoast(c) {
    rect(c, -42, -42, 84, 76, '#dab7a1');
    oval(c, -17, -21, 9, 9, '#f9dc9a');
    shape(c, '#909b97', [
      [-43, -4],
      [-25, -12],
      [-16, -7],
      [-5, -10],
      [7, -5],
      [21, -12],
      [41, -14],
      [42, 10],
      [-42, 10],
    ]);
    rect(c, -42, -2, 84, 37, '#f3d6a5');
    shape(c, '#7caaa3', [
      [-42, 1],
      [-2, -1],
      [12, 2],
      [-30, 7],
      [-42, 7],
    ]);
    shape(c, '#d99683', [
      [-21, 7],
      [14, 3],
      [37, 6],
      [5, 13],
      [-18, 12],
    ]);
    shape(c, '#85b5ad', [
      [15, 1],
      [42, -1],
      [43, 4],
      [37, 5],
    ]);
    shape(c, '#b36c64', [
      [-42, 9],
      [-27, 8],
      [1, 15],
      [-20, 19],
      [-42, 16],
    ]);
    shape(c, '#83a8a5', [
      [12, 14],
      [40, 7],
      [43, 11],
      [29, 18],
    ]);
    shape(c, '#deaa96', [
      [-40, 21],
      [-19, 22],
      [9, 16],
      [26, 20],
      [-1, 30],
      [-40, 30],
    ]);
    shape(c, '#639897', [
      [4, 32],
      [42, 18],
      [42, 31],
    ]);
    // A salt rake and two wading birds describe the scale of the pans.
    line(c, '#655957', 1.6, [
      [-15, 21],
      [-4, 2],
    ]);
    line(c, '#655957', 1.8, [
      [-19, 19],
      [-11, 24],
    ]);
    for (const [x, y, s] of [
      [18, 0, 1],
      [26, 1, 0.7],
    ])
      drawAt(c, x, y, s, () => {
        line(c, ink, 0.9, [
          [-1, 0],
          [-2, 6],
          [-4, 6],
        ]);
        line(c, ink, 0.9, [
          [1, 0],
          [3, 5],
          [4, 5],
        ]);
        oval(c, 0, -2, 4.1, 2.2, paper, -0.1);
        line(c, paper, 1.8, [
          [2, -3],
          [5, -4],
          [4, -8],
          [6, -9],
        ]);
        line(c, rust, 0.9, [
          [6, -9],
          [9, -8],
        ]);
      });
    gull(c, 20, -24, 4, ink);
  }
  function basaltCoast(c) {
    rect(c, -42, -42, 84, 76, '#b1c8bc');
    oval(c, 17, -25, 8, 8, '#f3d49a');
    shape(c, '#72938c', [
      [-42, -4],
      [-28, -16],
      [-17, -23],
      [-9, -17],
      [-6, -8],
      [6, -2],
      [15, 6],
      [-42, 12],
    ]);
    rect(c, -42, 0, 84, 34, '#41797b');
    waves(c, 5, '#a5c5b7', 6);
    const cols = [
      [-42, -22, 11, 36],
      [-33, -25, 10, 39],
      [-24, -18, 10, 31],
      [-15, -12, 8, 26],
      [-8, -7, 7, 19],
      [2, -4, 6, 13],
    ];
    for (const [x, y, w, h] of cols) {
      shape(c, '#62696a', [
        [x, y],
        [x + w * 0.56, y - 3],
        [x + w, y],
        [x + w, y + h - 2],
        [x + w * 0.44, y + h],
        [x, y + h - 3],
      ]);
      shape(c, '#3f5058', [
        [x + w * 0.48, y + 3],
        [x + w, y],
        [x + w, y + h - 2],
        [x + w * 0.45, y + h],
      ]);
      shape(c, '#b3ab8c', [
        [x, y],
        [x + w * 0.56, y - 3],
        [x + w, y],
        [x + w * 0.47, y + 3],
      ]);
      line(c, '#889188', 0.85, [
        [x + 2, y + 4],
        [x + 2, y + h - 3],
      ]);
    }
    line(c, paper, 1.4, [
      [-40, 17],
      [-25, 15],
      [-18, 16],
      [-9, 13],
      [-4, 15],
      [8, 11],
    ]);
    shape(c, '#354e55', [
      [9, 24],
      [14, 13],
      [21, 6],
      [25, 8],
      [29, 19],
      [37, 25],
      [30, 28],
      [17, 25],
    ]);
    line(c, '#c6c6ac', 1.25, [
      [12, 21],
      [17, 14],
      [21, 10],
    ]);
    gull(c, 21, -10, 5, ink);
    gull(c, 30, -14, 3, ink);
  }
  function pineCoast(c) {
    rect(c, -42, -42, 84, 76, '#afc5ac');
    oval(c, -20, -24, 8, 8, '#ebd397');
    shape(c, '#87a294', [
      [-42, -9],
      [-25, -20],
      [-11, -14],
      [0, -21],
      [17, -8],
      [29, -12],
      [42, -9],
      [42, 20],
      [-42, 20],
    ]);
    shape(c, '#47736b', [
      [-42, -1],
      [-26, -11],
      [-7, -7],
      [6, 1],
      [23, -9],
      [43, -11],
      [42, 18],
      [-42, 15],
    ]);
    rect(c, -41, 4, 82, 31, '#69a09b');
    waves(c, 8, '#bfd2ae', 5);
    shape(c, '#887f59', [
      [-42, 14],
      [-28, 10],
      [-18, 13],
      [-10, 14],
      [0, 18],
      [-15, 20],
      [-42, 19],
    ]);
    for (const [x, y, h] of [
      [-33, 12, 27],
      [-24, 15, 39],
      [-13, 15, 23],
      [-3, 17, 13],
    ])
      tree(c, x, y, h, '#284f48');
    shape(c, '#3f6055', [
      [10, 28],
      [19, 24],
      [30, 23],
      [42, 18],
      [42, 34],
      [7, 34],
    ]);
    tree(c, 28, 25, 25, '#2a5248');
    tree(c, 37, 25, 35, '#20473f');
    line(c, paper, 1.2, [
      [2, 22],
      [10, 20],
      [16, 20],
    ]);
  }
  function volcanicCoast(c) {
    rect(c, -42, -42, 84, 76, '#d49c79');
    oval(c, -22, -24, 9, 9, '#f1c567');
    c.beginPath();
    c.moveTo(7, -21);
    c.bezierCurveTo(7, -30, -5, -28, -2, -34);
    c.bezierCurveTo(1, -41, 12, -38, 14, -43);
    c.lineTo(28, -43);
    c.bezierCurveTo(29, -33, 9, -36, 6, -32);
    c.bezierCurveTo(3, -29, 14, -27, 10, -20);
    c.closePath();
    c.fillStyle = '#efd5aa';
    c.fill();
    shape(c, '#9e6e62', [
      [-43, 4],
      [-25, -6],
      [-16, -9],
      [-5, -4],
      [11, 4],
      [26, -3],
      [43, 2],
      [43, 23],
      [-42, 23],
    ]);
    shape(c, '#ac5c48', [
      [-38, 17],
      [-14, 5],
      [-2, -7],
      [5, -20],
      [11, -18],
      [15, -21],
      [21, -11],
      [30, 0],
      [43, 7],
      [43, 22],
      [-41, 21],
    ]);
    shape(c, '#82554e', [
      [12, -18],
      [15, -21],
      [22, -11],
      [31, 1],
      [44, 8],
      [42, 18],
      [20, 9],
      [15, -5],
    ]);
    line(c, '#f8b169', 2.2, [
      [7, -18],
      [5, -12],
      [8, -9],
      [2, -4],
      [4, -1],
      [-4, 5],
      [-11, 8],
    ]);
    for (const d of [0, 1, 2])
      line(c, '#cc8460', 1, [
        [2 - d * 3, -7 + d * 5],
        [-6 - d * 4, 2 + d * 4],
        [-13 - d * 5, 7 + d * 4],
      ]);
    shape(c, '#6a7773', [
      [-42, 18],
      [-19, 15],
      [-5, 16],
      [9, 12],
      [26, 11],
      [42, 14],
      [42, 33],
      [-42, 33],
    ]);
    waves(c, 19, '#d8c9a1', 3);
    shape(c, '#4e5352', [
      [-42, 29],
      [-34, 21],
      [-28, 19],
      [-18, 26],
      [-12, 28],
      [-4, 32],
      [-42, 33],
    ]);
  }
  function fogCoast(c) {
    rect(c, -42, -42, 84, 76, '#2e505d');
    for (const [delta, col] of [
      [-2, '#5b8b83'],
      [1, '#94bda1'],
      [2.6, '#74a795'],
    ]) {
      c.beginPath();
      c.moveTo(-42, -10 + delta);
      c.bezierCurveTo(-18, -8 + delta, -22, -31 + delta, 2, -27 + delta);
      c.bezierCurveTo(15, -24 + delta, 17, -36 + delta, 42, -35 + delta);
      c.strokeStyle = col;
      c.lineWidth = delta < 0 ? 4.6 : 1.8;
      c.stroke();
    }
    for (const [x, y, s] of [
      [-26, -30, 1],
      [7, -15, 1],
      [29, -26, 0.7],
      [-9, -36, 0.8],
      [-4, -6, 0.6],
    ]) {
      line(c, paper, 0.8, [
        [x - s, y],
        [x + s, y],
      ]);
      line(c, paper, 0.8, [
        [x, y - s],
        [x, y + s],
      ]);
    }
    shape(c, '#597a78', [
      [-43, 5],
      [-25, -3],
      [-16, -2],
      [-9, 4],
      [7, -3],
      [21, -5],
      [42, 1],
      [42, 17],
      [-42, 16],
    ]);
    rect(c, -42, 6, 84, 28, '#386b72');
    waves(c, 10, '#94b5a5', 5);
    shape(c, '#234952', [
      [-9, 23],
      [3, 18],
      [10, 11],
      [23, 9],
      [31, 12],
      [40, 8],
      [43, 10],
      [43, 25],
      [26, 26],
      [16, 23],
    ]);
    shape(c, '#ead6a5', [
      [14, 12],
      [16, -4],
      [20, -4],
      [22, 12],
    ]);
    rect(c, 14, -6, 8, 2, ink);
    rect(c, 16, -10, 4, 4, ochre);
    shape(c, ink, [
      [14, -10],
      [18, -14],
      [22, -10],
    ]);
    shape(c, 'rgba(244,221,156,.49)', [
      [16, -8],
      [-10, -11],
      [-19, -6],
    ]);
    line(c, '#cbd3b6', 1.2, [
      [-40, 2],
      [-20, 1],
      [-12, 2],
      [-2, 2],
    ]);
  }
  const scenes = [oliveCoast, saltCoast, basaltCoast, pineCoast, volcanicCoast, fogCoast];
  const stampInks = ['#415749', '#7d5d63', '#465b60', '#365d52', '#77544b', '#365568'];
  function border(c) {
    // Each edge is scalloped into the stock; the playfield shows between the perforations.
    c.beginPath();
    c.moveTo(-47, -47);
    for (const [x, y, dx, dy] of [
      [-47, -47, 1, 0],
      [47, -47, 0, 1],
      [47, 47, -1, 0],
      [-47, 47, 0, -1],
    ]) {
      const point = (d, n = 0) => [x + dx * d - dy * n, y + dy * d + dx * n];
      for (let i = 0; i < 9; i++) {
        const mid = 6.5 + 10 * i;
        c.lineTo(...point(mid - 2.1));
        c.bezierCurveTo(...point(mid - 1.8, 3.5), ...point(mid + 1.8, 3.5), ...point(mid + 2.1));
      }
      c.lineTo(...point(94));
    }
    c.closePath();
    c.fillStyle = '#fff2cc';
    c.fill();
    c.strokeStyle = '#a79d7a';
    c.lineWidth = 0.75;
    c.stroke();
  }
  function stamp(c, x, y, size, region = 0, number = 1) {
    const r = ((Math.trunc(region) % 6) + 6) % 6 || 0;
    drawAt(c, x, y, size / 96, () => {
      border(c);
      rect(c, -41, -41, 82, 82, stampInks[r]);
      c.save();
      c.beginPath();
      c.rect(-38.7, -38.7, 77.4, 66.9);
      c.clip();
      scenes[r](c);
      c.restore();
      rect(c, -39, 29, 78, 10, stampInks[r]);
      c.fillStyle = paper;
      c.textBaseline = 'middle';
      c.textAlign = 'left';
      c.font = 'bold 5.9px Georgia, serif';
      c.fillText('Y E L   P O S T A S I', -36, 34.4);
      c.textAlign = 'right';
      c.font = 'bold 10px Georgia, serif';
      c.fillText(String(number).padStart(2, '0'), 36.8, 34);
      line(c, paper, 0.65, [
        [-38.5, 28.5],
        [38.5, 28.5],
      ]);
    });
  }
  return { boat, mark, stamp };
})();
