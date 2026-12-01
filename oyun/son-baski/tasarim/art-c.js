/* Astronomy and cinema. Each block prints one ink on an empty 420-unit square. */
const PrintArtC = (() => {
  const TAU = Math.PI * 2;

  function within(c, draw) {
    c.save();
    try {
      draw();
    } finally {
      c.restore();
    }
  }
  function place(c, x, y, angle, draw) {
    within(c, () => {
      c.translate(x, y);
      c.rotate(angle);
      draw();
    });
  }
  function cut(c, draw) {
    within(c, () => {
      c.globalCompositeOperation = 'destination-out';
      draw();
    });
  }
  function shape(c, draw) {
    c.beginPath();
    draw();
    c.closePath();
    c.fill();
  }
  function pen(c, width, draw) {
    c.beginPath();
    c.lineWidth = width;
    draw();
    c.stroke();
  }
  function polygon(c, vertices) {
    shape(c, () => {
      c.moveTo(vertices[0][0], vertices[0][1]);
      for (const [x, y] of vertices.slice(1)) c.lineTo(x, y);
    });
  }
  function line(c, width, vertices) {
    pen(c, width, () => {
      c.moveTo(vertices[0][0], vertices[0][1]);
      for (const [x, y] of vertices.slice(1)) c.lineTo(x, y);
    });
  }
  function dot(c, x, y, rx, ry = rx, rot = 0) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, rot, 0, TAU);
    c.fill();
  }
  function orbit(c, x, y, rx, ry, rot, width, a = 0, b = TAU) {
    pen(c, width, () => c.ellipse(x, y, rx, ry, rot, a, b));
  }
  function clipOval(c, x, y, rx, ry, draw) {
    within(c, () => {
      c.beginPath();
      c.ellipse(x, y, rx, ry, 0, 0, TAU);
      c.clip();
      draw();
    });
  }
  function star(c, x, y, r, slender = 0.33, n = 4, angle = -Math.PI / 2) {
    const p = [];
    for (let i = 0; i < n * 2; i++) {
      const a = angle + (Math.PI * i) / n,
        d = i % 2 ? r * slender : r;
      p.push([x + Math.cos(a) * d, y + Math.sin(a) * d]);
    }
    polygon(c, p);
  }
  function sky(c, points) {
    for (const [x, y, r] of points) {
      if (r > 3) star(c, x, y, r, 0.25);
      else dot(c, x, y, r);
    }
  }
  function ribbonArc(c, rx, ry, innerX, innerY, a, b) {
    shape(c, () => {
      c.ellipse(0, 0, rx, ry, 0, a, b);
      c.ellipse(0, 0, innerX, innerY, 0, b, a, true);
    });
  }
  function saturn(c, plate) {
    if (plate === 0) {
      place(c, 218, 207, -0.31, () => {
        dot(c, 0, 0, 102, 104);
        cut(c, () => {
          for (const [x, y, end, h] of [
            [-83, -71, 63, 5],
            [-88, -61, 79, 2],
            [-95, -39, 25, 4],
            [-88, -32, -22, 2],
            [-112, 2, 107, 7],
            [-108, 16, 101, 2],
            [-90, 44, 88, 4],
            [-64, 66, 62, 2],
          ]) {
            pen(c, h, () => {
              c.moveTo(x, y);
              c.bezierCurveTo(x + 32, y + 18, end - 28, y + 14, end, y + 2);
            });
          }
          for (let i = 0; i < 8; i++)
            line(c, 1.45, [
              [-74 + i * 6, -64 - i * 2],
              [-66 + i * 6, -68 - i * 2],
            ]);
        });
        clipOval(c, 0, 0, 102, 104, () => orbit(c, -16, -9, 86, 99, 0, 2.2, 3.13, 4.29));
      });
      dot(c, 83, 321, 15);
      cut(c, () => dot(c, 77, 318, 10));
      sky(c, [
        [51, 103, 4.7],
        [365, 232, 2],
        [57, 276, 1.5],
        [354, 80, 3],
        [317, 315, 1.6],
      ]);
    } else if (plate === 1) {
      place(c, 218, 207, -0.31, () => {
        ribbonArc(c, 193, 53, 170, 34, Math.PI, TAU);
        cut(c, () => dot(c, 0, 0, 101.5, 103.5));
        ribbonArc(c, 193, 53, 166, 31, 0, Math.PI);
        ribbonArc(c, 163, 27, 154, 22, 0, Math.PI);
        orbit(c, 0, 0, 198, 58, 0, 1.9, 0.18, 2.49);
      });
      sky(c, [
        [89, 68, 11],
        [309, 63, 2],
        [378, 125, 7],
        [145, 354, 6],
        [108, 343, 2.2],
      ]);
      dot(c, 333, 303, 9);
      cut(c, () => dot(c, 330, 301, 6));
    } else {
      place(c, 218, 207, -0.31, () => {
        shape(c, () => {
          c.moveTo(34, -98);
          c.bezierCurveTo(111, -65, 124, 56, 40, 98);
          c.quadraticCurveTo(15, 110, -15, 102);
          c.bezierCurveTo(69, 88, 94, -34, 34, -98);
        });
        cut(c, () => {
          for (let i = 0; i < 11; i++)
            line(c, 1.6, [
              [36 + i * 5, 75 - i * 8],
              [46 + i * 5, 72 - i * 8],
            ]);
        });
        ribbonArc(c, 189, 50, 182, 43, 0.07, Math.PI - 0.1);
        cut(c, () => {
          for (let j = 0; j < 8; j++) {
            const a = 0.35 + j * 0.3;
            line(c, 1.2, [
              [180 * Math.cos(a), 41 * Math.sin(a)],
              [194 * Math.cos(a), 57 * Math.sin(a)],
            ]);
          }
        });
        orbit(c, 0, 0, 112, 107, 0, 1.7, 3.6, 4.37);
      });
      sky(c, [
        [30, 163, 2],
        [51, 152, 1.2],
        [153, 70, 2],
        [104, 82, 1.6],
        [288, 100, 2.2],
        [324, 133, 5.8],
        [370, 277, 2],
        [270, 339, 3],
        [229, 355, 5],
        [59, 339, 2],
        [170, 300, 1.5],
      ]);
    }
  }

  function eclipse(c, plate) {
    const x = 214,
      y = 155;
    if (plate === 0) {
      const rays = [];
      for (let i = 0; i < 80; i++) {
        const a = (i * TAU) / 80,
          d = i % 2 ? 96 : 110 + 12 * Math.sin(i * 1.17) + 5 * Math.cos(i * 0.65);
        rays.push([x + d * Math.cos(a), y + d * Math.sin(a)]);
      }
      polygon(c, rays);
      cut(c, () => {
        dot(c, x, y, 74);
        orbit(c, x, y, 89, 89, 0, 1.9);
      });
      for (const [a, r, s] of [
        [0.2, 125, 15],
        [0.83, 137, 11],
        [2.81, 127, 9],
        [3.64, 130, 14],
        [4.85, 137, 12],
        [5.67, 121, 14],
      ]) {
        line(c, 2.4, [
          [x + r * Math.cos(a), y + r * Math.sin(a)],
          [x + (r + s) * Math.cos(a), y + (r + s) * Math.sin(a)],
        ]);
      }
      polygon(c, [
        [23, 319],
        [80, 284],
        [108, 282],
        [132, 260],
        [157, 261],
        [171, 244],
        [202, 265],
        [223, 269],
        [244, 287],
        [288, 284],
        [317, 269],
        [345, 273],
        [386, 303],
        [394, 313],
        [394, 329],
        [26, 329],
      ]);
    } else if (plate === 1) {
      dot(c, x - 3, y + 5, 86);
      cut(c, () => dot(c, x + 9, y - 4, 76));
      polygon(c, [
        [23, 337],
        [72, 327],
        [102, 317],
        [115, 301],
        [145, 305],
        [167, 297],
        [196, 320],
        [219, 324],
        [253, 299],
        [276, 300],
        [300, 288],
        [336, 293],
        [360, 286],
        [394, 301],
        [394, 352],
        [23, 352],
      ]);
      cut(c, () => {
        for (let k = 0; k < 8; k++)
          line(c, 2.4, [
            [35 + k * 9, 340 - k * 2],
            [75 + k * 7, 335 - k * 2],
          ]);
        for (let k = 0; k < 7; k++)
          line(c, 1.6, [
            [266 + k * 12, 322 + (k % 2) * 2],
            [279 + k * 12, 317 + (k % 2) * 2],
          ]);
      });
      orbit(c, x, y, 134, 134, 0, 1.5, 3.3, 4.06);
      orbit(c, x, y, 139, 139, 0, 1.2, 5.12, 5.57);
      star(c, 119, 84, 7.2, 0.21);
    } else {
      dot(c, x + 9, y - 4, 78);
      cut(c, () => {
        orbit(c, x + 10, y - 5, 73, 73, 0, 1.7, 3.74, 4.72);
        orbit(c, x + 9, y - 5, 68, 68, 0, 1.1, 3.96, 4.28);
      });
      polygon(c, [
        [23, 353],
        [58, 343],
        [87, 338],
        [110, 341],
        [135, 328],
        [163, 329],
        [192, 337],
        [222, 334],
        [267, 317],
        [315, 326],
        [348, 308],
        [374, 313],
        [394, 309],
        [394, 369],
        [23, 369],
      ]);
      for (const [px, py, s] of [
        [89, 340, 0.8],
        [308, 325, 1.18],
        [327, 324, 0.57],
      ]) {
        place(c, px, py, 0, () => {
          c.scale(s, s);
          c.fillRect(-2, -32, 4, 32);
          polygon(c, [
            [-3, -37],
            [-1, -44],
            [2, -34],
            [8, -34],
            [8, -31],
            [-5, -30],
            [-7, -32],
          ]);
          line(c, 2, [
            [0, -22],
            [-9, -27],
            [-10, -33],
          ]);
          line(c, 2, [
            [0, -16],
            [8, -21],
            [9, -25],
          ]);
        });
      }
      cut(c, () => {
        for (let k = 0; k < 15; k++)
          line(c, 1, [
            [39 + 22 * k, 359],
            [54 + 22 * k, 357 - (k % 3)],
          ]);
      });
      sky(c, [
        [33, 152, 1.6],
        [66, 96, 4.5],
        [350, 102, 3.8],
        [374, 213, 2],
        [60, 216, 2.4],
      ]);
    }
  }

  function dish(c, plate) {
    if (plate === 0) {
      dot(c, 290, 119, 78);
      cut(c, () => {
        for (let i = 0; i < 7; i++)
          line(c, i % 3 === 0 ? 3.1 : 1.4, [
            [208, 152 + i * 7],
            [372, 128 + i * 7],
          ]);
      });
      polygon(c, [
        [23, 309],
        [65, 286],
        [92, 286],
        [121, 263],
        [143, 269],
        [162, 254],
        [210, 290],
        [250, 283],
        [276, 268],
        [298, 272],
        [322, 247],
        [355, 265],
        [390, 253],
        [390, 338],
        [23, 338],
      ]);
      place(c, 177, 209, -0.48, () => {
        shape(c, () => {
          c.moveTo(-116, 0);
          c.quadraticCurveTo(-26, 129, 116, 0);
          c.quadraticCurveTo(0, 22, -116, 0);
        });
      });
    } else if (plate === 1) {
      polygon(c, [
        [159, 350],
        [165, 263],
        [182, 236],
        [208, 232],
        [222, 342],
        [235, 355],
      ]);
      cut(c, () => {
        polygon(c, [
          [177, 328],
          [188, 271],
          [203, 327],
        ]);
        for (let j = 0; j < 3; j++)
          line(c, 1.6, [
            [169, 287 + j * 12],
            [184, 278 + j * 12],
          ]);
      });
      place(c, 177, 209, -0.48, () => {
        shape(c, () => {
          c.moveTo(-116, 0);
          c.quadraticCurveTo(-27, 134, 116, 0);
          c.quadraticCurveTo(23, 78, -116, 0);
        });
        orbit(c, 0, 0, 116, 11, 0, 4.2);
        line(c, 4, [
          [-107, 0],
          [6, -84],
          [95, 0],
        ]);
        line(c, 2, [
          [35, -1],
          [6, -84],
          [-36, -1],
        ]);
        polygon(c, [
          [-2, -87],
          [14, -91],
          [17, -81],
          [3, -77],
        ]);
      });
      polygon(c, [
        [25, 341],
        [71, 326],
        [110, 331],
        [142, 318],
        [168, 329],
        [207, 323],
        [240, 311],
        [294, 322],
        [338, 299],
        [393, 309],
        [393, 359],
        [25, 359],
      ]);
      cut(c, () => {
        for (let j = 0; j < 9; j++)
          line(c, 1.7, [
            [247 + j * 14, 339],
            [257 + j * 14, 334],
          ]);
      });
      orbit(c, 220, 62, 22, 18, -0.65, 2.5, 3.6, 5.5);
      orbit(c, 220, 62, 32, 26, -0.65, 2, 3.65, 5.54);
    } else {
      place(c, 177, 209, -0.48, () => {
        pen(c, 4.2, () => {
          c.moveTo(-116, 0);
          c.quadraticCurveTo(0, 132, 116, 0);
        });
        for (let j = -4; j <= 4; j++) {
          const start = j * 23.2;
          pen(c, j === 0 ? 3.4 : 1.6, () => {
            c.moveTo(start, 8 * (1 - Math.abs(j) / 5));
            c.quadraticCurveTo(start * 0.69, 39, start * 0.12, 62 - Math.abs(j) * 2);
          });
        }
        for (let j = 1; j < 4; j++)
          pen(c, 1.3, () => {
            const w = 112 - 17 * j;
            c.moveTo(-w, 11 * j);
            c.quadraticCurveTo(0, 11 * j + 21, w, 11 * j);
          });
        line(c, 2.2, [
          [1, -77],
          [10, -78],
          [13, -72],
        ]);
        dot(c, 0, 66, 10);
        cut(c, () => dot(c, 0, 66, 4));
      });
      polygon(c, [
        [146, 344],
        [159, 337],
        [211, 337],
        [229, 347],
        [244, 350],
        [242, 359],
        [140, 359],
      ]);
      line(c, 4, [
        [151, 336],
        [137, 303],
        [150, 284],
      ]);
      line(c, 2, [
        [215, 336],
        [234, 317],
        [217, 286],
      ]);
      cut(c, () => {
        line(c, 2, [
          [154, 350],
          [221, 350],
        ]);
      });
      line(c, 2.2, [
        [252, 79],
        [286, 60],
        [317, 76],
        [349, 50],
      ]);
      sky(c, [
        [252, 79, 3.3],
        [286, 60, 4.8],
        [317, 76, 3.1],
        [349, 50, 7.8],
        [52, 117, 3.7],
        [92, 75, 2.5],
        [105, 83, 1.4],
        [376, 195, 3.8],
      ]);
    }
  }

  function solarPanel(c, x, y, w, h, plate) {
    const lean = y < 0 ? -9 : 8;
    const px = (u, v) => [x + u * w + lean * v, y + v * h];
    polygon(c, [px(0, 0), px(1, 0), px(1, 1), px(0, 1)]);
    if (plate === 1) {
      cut(c, () => {
        for (let n = 1; n < 6; n++) line(c, 1.4, [px(n / 6, 0.025), px(n / 6, 0.975)]);
        for (let n = 1; n < 8; n++)
          line(c, n === 4 ? 2.6 : 1.3, [px(0.02, n / 8), px(0.98, n / 8)]);
      });
    } else {
      cut(c, () => {
        polygon(c, [px(0.045, 0.035), px(0.955, 0.035), px(0.955, 0.955), px(0.045, 0.955)]);
      });
    }
  }
  function station(c, plate) {
    if (plate === 0) {
      shape(c, () => {
        c.moveTo(143, 394);
        c.bezierCurveTo(205, 316, 310, 277, 393, 282);
        c.lineTo(393, 394);
      });
      cut(c, () => {
        for (let j = 0; j < 6; j++)
          pen(c, j % 2 ? 1.8 : 3.5, () => {
            c.moveTo(181 + j * 12, 396);
            c.bezierCurveTo(258 + j * 7, 322 + j * 5, 337, 294 + j * 7, 401, 293 + j * 7);
          });
        polygon(c, [
          [284, 363],
          [300, 349],
          [316, 351],
          [333, 341],
          [348, 345],
          [357, 351],
          [341, 354],
          [328, 365],
          [301, 371],
        ]);
      });
      place(c, 210, 213, -0.34, () => {
        line(c, 6, [
          [-178, 0],
          [169, 0],
        ]);
        for (const x of [-107, 86]) {
          line(c, 5, [
            [x, -72],
            [x, 74],
          ]);
          for (const y of [-93, 28]) solarPanel(c, x - 34, y, 74, 62, 0);
        }
        dot(c, -4, 1, 31, 26);
        c.fillRect(-32, -16, 84, 36);
        dot(c, 50, 2, 9, 18);
      });
      sky(c, [
        [48, 86, 6],
        [66, 78, 2],
        [302, 49, 3],
        [337, 67, 5],
        [123, 347, 2],
      ]);
    } else if (plate === 1) {
      place(c, 210, 213, -0.34, () => {
        for (const x of [-110, 85]) for (const y of [-99, 23]) solarPanel(c, x - 43, y, 80, 68, 1);
        polygon(c, [
          [-64, -10],
          [-49, -16],
          [-21, -16],
          [-16, -9],
          [-16, 10],
          [-25, 16],
          [-50, 16],
          [-64, 9],
        ]);
        polygon(c, [
          [44, -19],
          [61, -16],
          [76, -10],
          [77, 11],
          [63, 15],
          [45, 19],
        ]);
        dot(c, -4, -48, 20, 6);
        c.fillRect(-24, -49, 40, 31);
        dot(c, -4, -19, 20, 7);
        cut(c, () => {
          orbit(c, -4, -45, 15, 4, 0, 1.5);
          for (let x = -54; x < -20; x += 7)
            line(c, 1.6, [
              [x, -13],
              [x, 10],
            ]);
        });
      });
      orbit(c, 307, 322, 139, 39, -0.49, 2.6, 2.97, 5.82);
      orbit(c, 307, 322, 146, 42, -0.49, 1, 3.58, 5.35);
    } else {
      place(c, 210, 213, -0.34, () => {
        for (let x = -157; x < 164; x += 18)
          line(c, 1.6, [
            [x, -5],
            [x + 9, 6],
            [x + 18, -5],
          ]);
        line(c, 2, [
          [-160, -5],
          [166, -5],
        ]);
        line(c, 2, [
          [-162, 6],
          [163, 6],
        ]);
        polygon(c, [
          [-27, 5],
          [-17, 16],
          [32, 17],
          [47, 8],
          [47, 17],
          [31, 25],
          [-17, 24],
          [-33, 15],
        ]);
        for (const x of [-24, 23, 37]) orbit(c, x, 0, 7, 18, 0, 2.2, Math.PI * 0.5, Math.PI * 1.5);
        for (const x of [-10, 2, 14]) dot(c, x, -4, 3.7);
        for (const x of [-107, 87]) {
          dot(c, x, 0, 7);
          cut(c, () => dot(c, x, 0, 2.4));
        }
        line(c, 2, [
          [0, -49],
          [0, -78],
          [10, -86],
        ]);
        dot(c, 10, -86, 3);
        polygon(c, [
          [147, -8],
          [160, -11],
          [173, -6],
          [174, 7],
          [160, 11],
          [146, 8],
        ]);
        line(c, 2.4, [
          [164, 10],
          [165, 24],
          [174, 33],
        ]);
        line(c, 2, [
          [165, 21],
          [151, 27],
          [146, 40],
        ]);
        orbit(c, 175, 38, 9, 4, -0.35, 2, 0, Math.PI);
      });
      sky(c, [
        [74, 160, 2.4],
        [40, 203, 1.9],
        [273, 61, 7],
        [370, 111, 2.7],
        [72, 310, 5],
        [100, 294, 1.8],
        [352, 232, 2],
        [385, 201, 4],
      ]);
    }
  }

  function reel(c, x, y, r, tilt, ink) {
    place(c, x, y, tilt, () => {
      dot(c, 0, 0, r);
      cut(c, () => {
        for (let j = 0; j < 5; j++)
          place(c, 0, 0, (j * TAU) / 5, () => {
            shape(c, () => {
              c.moveTo(-r * 0.12, -r * 0.69);
              c.bezierCurveTo(-r * 0.02, -r * 0.86, r * 0.33, -r * 0.76, r * 0.37, -r * 0.6);
              c.quadraticCurveTo(r * 0.37, -r * 0.51, r * 0.15, -r * 0.33);
              c.quadraticCurveTo(r * 0.025, -r * 0.23, -r * 0.09, -r * 0.36);
              c.quadraticCurveTo(-r * 0.2, -r * 0.51, -r * 0.12, -r * 0.69);
            });
          });
        dot(c, 0, 0, r * 0.115);
        orbit(c, 0, 0, r * 0.88, r * 0.88, 0, r * 0.023);
        if (ink === 2) orbit(c, 0, 0, r * 0.23, r * 0.23, 0, r * 0.025);
      });
    });
  }
  function projector(c, plate) {
    if (plate === 0) {
      polygon(c, [
        [205, 202],
        [392, 73],
        [392, 297],
        [205, 226],
      ]);
      cut(c, () => {
        for (const [y, y2, w] of [
          [113, 205, 2],
          [134, 208, 1.3],
          [237, 217, 2.3],
          [258, 223, 1.5],
        ])
          line(c, w, [
            [392, y],
            [216, y2],
          ]);
        for (let k = 0; k < 4; k++)
          line(c, 1.2, [
            [356 + k * 8, 187 - k * 3],
            [359 + k * 8, 185 - k * 3],
          ]);
      });
      polygon(c, [
        [19, 328],
        [34, 317],
        [185, 317],
        [210, 327],
        [210, 338],
        [19, 338],
      ]);
      dot(c, 90, 133, 54);
      dot(c, 170, 91, 48);
      cut(c, () => {
        dot(c, 90, 133, 49);
        dot(c, 170, 91, 43);
      });
      star(c, 364, 108, 7, 0.24);
    } else if (plate === 1) {
      polygon(c, [
        [42, 182],
        [64, 163],
        [124, 158],
        [142, 167],
        [178, 166],
        [196, 179],
        [201, 251],
        [188, 275],
        [56, 279],
        [41, 258],
      ]);
      cut(c, () => {
        for (let k = 0; k < 7; k++)
          line(c, 3.5, [
            [53, 217 + k * 6],
            [82, 214 + k * 6],
          ]);
        dot(c, 155, 222, 19);
        c.fillRect(89, 178, 23, 14);
        line(c, 1.8, [
          [78, 267],
          [181, 264],
        ]);
      });
      polygon(c, [
        [185, 186],
        [206, 184],
        [212, 194],
        [226, 195],
        [227, 226],
        [212, 228],
        [205, 236],
        [190, 239],
      ]);
      polygon(c, [
        [76, 278],
        [169, 274],
        [158, 293],
        [97, 296],
        [89, 312],
        [74, 311],
        [82, 290],
      ]);
      reel(c, 88, 128, 49, 0.45, 1);
      reel(c, 169, 87, 43, -0.22, 1);
      line(c, 2, [
        [74, 76],
        [143, 46],
        [179, 41],
      ]);
      polygon(c, [
        [239, 199],
        [249, 194],
        [251, 225],
        [238, 222],
      ]);
    } else {
      polygon(c, [
        [42, 193],
        [54, 176],
        [139, 171],
        [151, 176],
        [171, 175],
        [179, 182],
        [70, 183],
        [57, 194],
        [57, 209],
        [42, 212],
      ]);
      polygon(c, [
        [59, 264],
        [186, 256],
        [198, 244],
        [197, 260],
        [182, 276],
        [55, 281],
      ]);
      dot(c, 155, 222, 15);
      cut(c, () => {
        dot(c, 155, 222, 6);
        line(c, 2, [
          [149, 215],
          [156, 208],
        ]);
      });
      for (const [x, y] of [
        [52, 223],
        [53, 254],
        [133, 182],
        [182, 191],
      ])
        dot(c, x, y, 2.3);
      line(c, 5, [
        [72, 175],
        [88, 133],
        [103, 165],
      ]);
      line(c, 5, [
        [128, 163],
        [169, 89],
        [149, 164],
      ]);
      dot(c, 88, 128, 6);
      dot(c, 169, 87, 5.5);
      line(c, 2.6, [
        [195, 48],
        [213, 66],
        [216, 132],
        [191, 163],
        [190, 184],
      ]);
      line(c, 1.3, [
        [201, 51],
        [217, 66],
        [221, 133],
        [199, 162],
      ]);
      for (let j = 0; j < 8; j++)
        line(c, 1.5, [
          [216, 70 + j * 7],
          [218.5, 70 + j * 7],
        ]);
      polygon(c, [
        [218, 194],
        [231, 191],
        [240, 193],
        [241, 228],
        [233, 230],
        [220, 227],
      ]);
      cut(c, () => {
        for (let k = 0; k < 4; k++)
          line(c, 1.3, [
            [221 + k * 4, 197],
            [222 + k * 4, 222],
          ]);
      });
      polygon(c, [
        [71, 309],
        [174, 308],
        [190, 315],
        [193, 321],
        [57, 323],
        [57, 318],
      ]);
      for (const [x, y, size] of [
        [296, 173, 2],
        [343, 209, 4.5],
        [360, 135, 2.1],
        [267, 209, 1.5],
        [383, 252, 2.5],
      ])
        star(c, x, y, size, 0.27);
    }
  }

  function birdShadow(c) {
    shape(c, () => {
      c.moveTo(82, 233);
      c.quadraticCurveTo(123, 208, 149, 187);
      c.bezierCurveTo(137, 169, 97, 118, 79, 70);
      c.quadraticCurveTo(77, 62, 86, 68);
      c.quadraticCurveTo(112, 88, 146, 124);
      c.quadraticCurveTo(116, 74, 112, 47);
      c.quadraticCurveTo(112, 37, 121, 45);
      c.quadraticCurveTo(151, 74, 178, 112);
      c.quadraticCurveTo(157, 67, 160, 51);
      c.quadraticCurveTo(162, 44, 169, 53);
      c.quadraticCurveTo(209, 101, 227, 153);
      c.quadraticCurveTo(245, 143, 258, 126);
      c.quadraticCurveTo(272, 103, 286, 80);
      c.quadraticCurveTo(298, 60, 307, 59);
      c.quadraticCurveTo(305, 82, 292, 110);
      c.quadraticCurveTo(316, 81, 333, 75);
      c.quadraticCurveTo(337, 82, 314, 119);
      c.quadraticCurveTo(328, 109, 346, 102);
      c.quadraticCurveTo(343, 119, 319, 147);
      c.quadraticCurveTo(304, 167, 285, 179);
      c.quadraticCurveTo(305, 166, 323, 164);
      c.quadraticCurveTo(342, 160, 347, 172);
      c.lineTo(373, 180);
      c.lineTo(347, 184);
      c.quadraticCurveTo(337, 196, 318, 193);
      c.quadraticCurveTo(294, 192, 275, 214);
      c.quadraticCurveTo(237, 251, 189, 231);
      c.quadraticCurveTo(157, 235, 117, 253);
      c.quadraticCurveTo(100, 260, 106, 250);
      c.lineTo(131, 231);
      c.lineTo(90, 243);
      c.quadraticCurveTo(76, 246, 82, 233);
    });
  }
  function shadowTheatre(c, plate) {
    if (plate === 0) {
      dot(c, 214, 158, 151, 125, -0.17);
      cut(c, () => {
        for (let j = 0; j < 6; j++)
          pen(c, j % 2 ? 1.2 : 2.3, () => {
            c.moveTo(64, 171 + j * 12);
            c.quadraticCurveTo(130, 168 + j * 13, 160, 165 + j * 12);
          });
        orbit(c, 211, 161, 142, 116, -0.17, 1.5, 4.32, 5.18);
        for (const x of [148, 162, 176])
          line(c, 1.7, [
            [x, 74],
            [x + 9, 68],
          ]);
      });
      polygon(c, [
        [20, 327],
        [111, 272],
        [162, 289],
        [69, 375],
        [20, 376],
      ]);
      polygon(c, [
        [397, 332],
        [329, 290],
        [293, 309],
        [368, 377],
        [398, 377],
      ]);
      for (const [x, y, r] of [
        [63, 113, 5],
        [329, 62, 4],
        [354, 251, 2.8],
      ])
        star(c, x, y, r, 0.22);
    } else if (plate === 1) {
      birdShadow(c);
      cut(c, () => {
        dot(c, 337, 174, 2.7);
        for (let j = 0; j < 5; j++)
          pen(c, 1.65, () => {
            c.moveTo(105 + j * 10, 104 - j * 8);
            c.quadraticCurveTo(145 + j * 11, 154 - j * 8, 164 + j * 10, 168 - j * 8);
          });
        for (let j = 0; j < 4; j++)
          pen(c, 1.55, () => {
            c.moveTo(303 + j * 7, 108 + j * 7);
            c.quadraticCurveTo(283 + j * 5, 138 + j * 7, 258 + j * 5, 154 + j * 7);
          });
        for (let j = 0; j < 3; j++)
          line(c, 1.4, [
            [147 + j * 9, 219 + j * 3],
            [188 + j * 8, 210 + j * 3],
          ]);
      });
      shape(c, () => {
        c.moveTo(80, 325);
        c.lineTo(130, 286);
        c.quadraticCurveTo(141, 274, 148, 257);
        c.quadraticCurveTo(154, 244, 160, 245);
        c.quadraticCurveTo(167, 248, 159, 271);
        c.lineTo(184, 246);
        c.quadraticCurveTo(191, 239, 194, 246);
        c.quadraticCurveTo(194, 251, 181, 267);
        c.lineTo(211, 250);
        c.quadraticCurveTo(221, 246, 222, 252);
        c.quadraticCurveTo(220, 258, 193, 275);
        c.quadraticCurveTo(212, 268, 217, 271);
        c.quadraticCurveTo(221, 279, 177, 299);
        c.quadraticCurveTo(158, 317, 134, 318);
        c.lineTo(104, 344);
      });
      shape(c, () => {
        c.moveTo(346, 321);
        c.lineTo(303, 287);
        c.quadraticCurveTo(287, 277, 272, 274);
        c.lineTo(244, 256);
        c.quadraticCurveTo(238, 251, 234, 255);
        c.quadraticCurveTo(232, 262, 250, 275);
        c.lineTo(219, 261);
        c.quadraticCurveTo(210, 258, 210, 265);
        c.lineTo(240, 284);
        c.lineTo(208, 277);
        c.quadraticCurveTo(201, 276, 199, 281);
        c.quadraticCurveTo(202, 287, 237, 297);
        c.quadraticCurveTo(266, 316, 285, 313);
        c.lineTo(325, 345);
      });
    } else {
      polygon(c, [
        [20, 338],
        [83, 294],
        [110, 328],
        [55, 383],
        [20, 384],
      ]);
      polygon(c, [
        [398, 337],
        [341, 298],
        [317, 331],
        [366, 381],
        [398, 382],
      ]);
      cut(c, () => {
        for (let i = 0; i < 4; i++) {
          line(c, 2, [
            [67 + i * 4, 309 - i * 2],
            [89 + i * 4, 338 - i * 3],
          ]);
          line(c, 2, [
            [353 + i * 4, 309 + i * 2],
            [331 + i * 4, 339 + i * 3],
          ]);
        }
        dot(c, 77, 330, 3);
        dot(c, 349, 327, 3);
      });
      for (const p of [
        [
          [121, 307],
          [144, 295],
          [150, 286],
        ],
        [
          [144, 279],
          [152, 274],
          [158, 264],
        ],
        [
          [167, 291],
          [181, 285],
          [191, 279],
        ],
        [
          [292, 301],
          [276, 290],
          [259, 287],
        ],
        [
          [302, 302],
          [295, 294],
          [280, 286],
        ],
        [
          [229, 286],
          [240, 289],
          [251, 289],
        ],
      ])
        line(c, 1.6, p);
      shape(c, () => {
        c.moveTo(161, 194);
        c.quadraticCurveTo(206, 220, 240, 182);
        c.quadraticCurveTo(232, 203, 211, 215);
        c.quadraticCurveTo(248, 215, 281, 185);
        c.quadraticCurveTo(248, 234, 201, 224);
        c.lineTo(162, 217);
        c.lineTo(116, 234);
      });
      polygon(c, [
        [346, 173],
        [372, 180],
        [348, 181],
      ]);
      orbit(c, 212, 159, 157, 130, -0.17, 1.4, 3.25, 4.28);
      sky(c, [
        [37, 202, 2.2],
        [66, 245, 3],
        [363, 80, 5],
        [374, 246, 2],
      ]);
    }
  }

  function filmPath(c, a, b, d, e, width, perforate) {
    const sample = (t) => {
      const u = 1 - t;
      const x = u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * d[0] + t * t * t * e[0];
      const y = u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * d[1] + t * t * t * e[1];
      const vx = 3 * u * u * (b[0] - a[0]) + 6 * u * t * (d[0] - b[0]) + 3 * t * t * (e[0] - d[0]);
      const vy = 3 * u * u * (b[1] - a[1]) + 6 * u * t * (d[1] - b[1]) + 3 * t * t * (e[1] - d[1]);
      const n = Math.hypot(vx, vy) || 1;
      return { x, y, nx: -vy / n, ny: vx / n };
    };
    const point = (t, off) => {
      const p = sample(t);
      return [p.x + p.nx * off, p.y + p.ny * off];
    };
    const top = [],
      bottom = [];
    for (let j = 0; j <= 72; j++) {
      top.push(point(j / 72, width / 2));
      bottom.unshift(point(j / 72, -width / 2));
    }
    polygon(c, [...top, ...bottom]);
    if (!perforate) return;
    // Lay out the sprockets and the frames by distance along the actual film.
    const boundaries = [0];
    let last = sample(0),
      walked = 0;
    for (let j = 1; j <= 300; j++) {
      const p = sample(j / 300);
      walked += Math.hypot(p.x - last.x, p.y - last.y);
      if (walked >= 18) {
        boundaries.push(j / 300);
        walked -= 18;
      }
      last = p;
    }
    cut(c, () => {
      for (let j = 0; j < boundaries.length - 1; j++) {
        const t = boundaries[j],
          step = boundaries[j + 1] - t;
        for (const edge of [-1, 1])
          polygon(c, [
            point(t + step * 0.2, edge * (width * 0.36)),
            point(t + step * 0.56, edge * (width * 0.36)),
            point(t + step * 0.56, edge * (width * 0.45)),
            point(t + step * 0.2, edge * (width * 0.45)),
          ]);
        if (j % 2 === 0 && j + 2 < boundaries.length) {
          const end = boundaries[j + 2] - step * 0.12,
            start = t + step * 0.1,
            mid = (start + end) / 2;
          polygon(c, [
            point(start, -width * 0.27),
            point(mid, -width * 0.27),
            point(end, -width * 0.27),
            point(end, width * 0.27),
            point(mid, width * 0.27),
            point(start, width * 0.27),
          ]);
        }
      }
    });
  }
  function lastReel(c, plate) {
    if (plate === 0) {
      dot(c, 143, 144, 102);
      cut(c, () => {
        dot(c, 143, 144, 69);
        for (const a of [1.1, 2, 3.4, 4.6, 5.3]) orbit(c, 143, 144, 91, 91, 0, 2.7, a, a + 0.46);
      });
      dot(c, 290, 291, 75);
      cut(c, () => {
        dot(c, 286, 287, 54);
        orbit(c, 290, 291, 66, 66, 0, 1.4);
      });
      filmPath(c, [47, 322], [64, 286], [134, 266], [167, 230], 24, true);
      star(c, 362, 297, 7, 0.24);
    } else if (plate === 1) {
      reel(c, 151, 154, 86, -0.21, 1);
      reel(c, 284, 284, 65, 0.46, 1);
      filmPath(c, [151, 69], [205, 40], [277, 69], [311, 118], 28, true);
      filmPath(c, [309, 328], [264, 363], [192, 372], [127, 357], 27, true);
    } else {
      filmPath(c, [179, 81], [355, 49], [392, 177], [288, 201], 34, true);
      filmPath(c, [288, 201], [214, 217], [78, 202], [55, 302], 34, true);
      filmPath(c, [55, 302], [40, 376], [141, 389], [178, 350], 34, true);
      orbit(c, 149, 151, 88, 88, 0, 3, 2.75, 5.07);
      orbit(c, 284, 284, 68, 68, 0, 2.8, -0.4, 1.55);
      dot(c, 151, 154, 11);
      dot(c, 284, 284, 8);
      cut(c, () => {
        dot(c, 151, 154, 4);
        dot(c, 284, 284, 3);
      });
      for (const [x, y, r] of [
        [40, 112, 2],
        [374, 230, 4],
        [94, 273, 1.7],
      ])
        star(c, x, y, r, 0.28);
    }
  }

  function curtainSide(c) {
    shape(c, () => {
      c.moveTo(22, 43);
      c.lineTo(152, 43);
      c.bezierCurveTo(141, 117, 110, 177, 73, 214);
      c.quadraticCurveTo(91, 261, 95, 341);
      c.quadraticCurveTo(88, 351, 77, 343);
      c.quadraticCurveTo(68, 357, 56, 345);
      c.quadraticCurveTo(46, 357, 35, 345);
      c.lineTo(22, 351);
    });
  }
  function curtain(c, plate) {
    if (plate === 0) {
      polygon(c, [
        [192, 70],
        [231, 70],
        [333, 311],
        [95, 311],
      ]);
      cut(c, () => {
        polygon(c, [
          [216, 75],
          [219, 75],
          [281, 306],
          [267, 306],
        ]);
        polygon(c, [
          [200, 76],
          [205, 76],
          [141, 307],
          [128, 307],
        ]);
        for (let k = 0; k < 6; k++) dot(c, 174 + k * 15, 181 + Math.sin(k * 2) * 32, 1.6);
      });
      dot(c, 210, 312, 110, 16);
      polygon(c, [
        [47, 325],
        [371, 325],
        [386, 340],
        [34, 340],
      ]);
      polygon(c, [
        [28, 351],
        [389, 351],
        [399, 363],
        [19, 363],
      ]);
      star(c, 211, 220, 51, 0.46, 5, -Math.PI / 2);
    } else if (plate === 1) {
      curtainSide(c);
      within(c, () => {
        c.translate(420, 0);
        c.scale(-1, 1);
        curtainSide(c);
      });
      shape(c, () => {
        c.moveTo(22, 37);
        c.lineTo(398, 37);
        c.lineTo(398, 72);
        c.quadraticCurveTo(355, 115, 307, 78);
        c.quadraticCurveTo(260, 128, 210, 79);
        c.quadraticCurveTo(161, 131, 111, 80);
        c.quadraticCurveTo(69, 115, 22, 76);
      });
      cut(c, () => {
        for (const d of [0, 1])
          within(c, () => {
            if (d) {
              c.translate(420, 0);
              c.scale(-1, 1);
            }
            for (let n = 0; n < 4; n++)
              pen(c, n === 0 ? 3.5 : 2, () => {
                c.moveTo(58 + n * 21, 65);
                c.bezierCurveTo(60 + n * 18, 112, 48 + n * 17, 180, 56 + n * 4, 207);
              });
            for (let n = 0; n < 3; n++)
              pen(c, 1.9, () => {
                c.moveTo(47 + n * 9, 226);
                c.quadraticCurveTo(45 + n * 16, 277, 42 + n * 18, 330);
              });
          });
        pen(c, 2, () => {
          c.moveTo(120, 73);
          c.quadraticCurveTo(161, 108, 199, 75);
        });
        pen(c, 2, () => {
          c.moveTo(222, 72);
          c.quadraticCurveTo(258, 105, 300, 72);
        });
      });
      star(c, 211, 211, 51, 0.46, 5, -Math.PI / 2);
      cut(c, () => {
        polygon(c, [
          [211, 171],
          [211, 212],
          [187, 240],
          [202, 211],
        ]);
      });
      for (let j = 0; j < 13; j++)
        line(c, 1.7, [
          [77 + j * 21, 335],
          [86 + j * 21, 330],
        ]);
    } else {
      for (const d of [0, 1])
        within(c, () => {
          if (d) {
            c.translate(420, 0);
            c.scale(-1, 1);
          }
          shape(c, () => {
            c.moveTo(29, 76);
            c.quadraticCurveTo(43, 118, 39, 176);
            c.quadraticCurveTo(40, 212, 49, 222);
            c.quadraticCurveTo(32, 263, 35, 342);
            c.lineTo(23, 348);
            c.lineTo(23, 76);
          });
          shape(c, () => {
            c.moveTo(138, 83);
            c.quadraticCurveTo(124, 142, 75, 209);
            c.lineTo(70, 208);
            c.quadraticCurveTo(108, 144, 124, 87);
          });
          polygon(c, [
            [39, 209],
            [70, 203],
            [77, 211],
            [42, 221],
          ]);
          line(c, 2.1, [
            [70, 213],
            [91, 228],
            [98, 249],
          ]);
          polygon(c, [
            [94, 248],
            [100, 246],
            [106, 258],
            [95, 261],
          ]);
          for (let k = 0; k < 4; k++)
            line(c, 1.1, [
              [96 + k * 2, 257],
              [94 + k * 4, 265],
            ]);
        });
      c.fillRect(22, 36, 376, 9);
      for (let j = 0; j < 15; j++) dot(c, 34 + j * 25, 42, 2.2);
      shape(c, () => {
        c.moveTo(24, 61);
        c.quadraticCurveTo(68, 102, 111, 73);
        c.quadraticCurveTo(159, 120, 210, 72);
        c.quadraticCurveTo(260, 118, 307, 72);
        c.quadraticCurveTo(356, 106, 396, 62);
        c.lineTo(396, 70);
        c.quadraticCurveTo(355, 115, 307, 80);
        c.quadraticCurveTo(258, 129, 210, 81);
        c.quadraticCurveTo(161, 132, 111, 81);
        c.quadraticCurveTo(61, 118, 24, 72);
      });
      polygon(c, [
        [209, 210],
        [211, 164],
        [222, 197],
        [260, 197],
        [224, 216],
        [239, 252],
      ]);
      line(c, 2.3, [
        [211, 165],
        [211, 147],
      ]);
      for (const [x, y, r] of [
        [163, 163, 5],
        [255, 167, 3],
        [154, 251, 3.4],
        [267, 235, 5.2],
      ])
        star(c, x, y, r, 0.25);
      polygon(c, [
        [41, 341],
        [382, 341],
        [379, 346],
        [36, 346],
      ]);
      polygon(c, [
        [24, 364],
        [395, 364],
        [399, 371],
        [19, 371],
      ]);
      for (let k = 0; k < 13; k++)
        line(c, 1.4, [
          [72 + k * 22, 317],
          [83 + k * 21, 314],
        ]);
    }
  }
  return [saturn, eclipse, dish, station, projector, shadowTheatre, lastReel, curtain];
})();
