'use strict';
const Manzara = (() => {
  const N = Nakliyat,
    cache = new Map(),
    palettes = N.regions;
  function poly(c, color, pts) {
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.closePath();
    c.fill();
  }
  function box(c, color, x, y, w, h) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  function circle(c, color, x, y, r) {
    if (r <= 0) return;
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, 2 * Math.PI);
    c.fill();
  }
  const hash = (n) => {
    const v = Math.sin(n * 89.7 + 17.3) * 41327;
    return v - Math.floor(v);
  };
  function mountain(c, w, h, zone) {
    const key = w + ':' + h + ':' + zone;
    if (cache.has(key)) return cache.get(key);
    if (cache.size > 8) cache.clear();
    const pic = document.createElement('canvas');
    pic.width = w;
    pic.height = h;
    const b = pic.getContext('2d'),
      r = palettes[zone],
      sky = b.createLinearGradient(0, 0, 0, h * 0.48);
    sky.addColorStop(0, r.sky[0]);
    sky.addColorStop(1, r.sky[1]);
    box(b, sky, 0, 0, w, h);
    circle(
      b,
      zone === 2 ? '#e9e8dc' : '#ffe3a4',
      w * 0.72,
      h * 0.13,
      h * 0.065,
    );
    for (let i = 0; i < 9; i++) {
      const x = w * hash(i + 9),
        y = h * (0.045 + hash(i) * 0.17);
      box(
        b,
        'rgba(255,250,226,.23)',
        x,
        y,
        w * (0.025 + hash(i + 22) * 0.095),
        1 + h * 0.003,
      );
    }
    for (let layer = 0; layer < 3; layer++) {
      const step = w / (layer === 0 ? 30 : layer === 1 ? 24 : 37),
        heights = [];
      for (let i = -1; i <= Math.ceil(w / step) + 1; i++) {
        const x = i * step;
        const y =
          h *
          (0.18 +
            layer * 0.059 +
            0.046 * Math.sin(i * 0.74 + zone + layer * 1.6) +
            0.036 * Math.cos(i * 0.41 + 4 * layer) +
            hash(i + layer * 52 + zone * 9) * 0.055);
        heights.push([x, y]);
      }
      poly(b, r.hills[layer], [
        ...heights.flat(),
        w,
        h * 0.52,
        -step,
        h * 0.52,
      ]);
      for (let i = 1; i < heights.length - 2; i++) {
        const [x, y] = heights[i],
          prev = heights[i - 1],
          next = heights[i + 1];
        if (y < prev[1] && y < next[1]) {
          poly(
            b,
            zone === 2 && layer < 2 ? '#e0e2df' : 'rgba(245,216,167,.17)',
            [
              x,
              y,
              x + step * 0.68,
              y + (next[1] - y) * 0.68,
              x + step * 0.42,
              y + (next[1] - y) * 0.56,
              x + step * 0.58,
              y + h * 0.065,
              x - step * 0.15,
              y + h * 0.027,
            ],
          );
          poly(b, 'rgba(26,44,44,.09)', [
            x,
            y,
            x - step * 0.3,
            y + h * 0.052,
            x - step,
            y + h * 0.086,
            x - step * 0.67,
            y + h * 0.028,
          ]);
        }
      }
    }
    for (let i = 0; i < 125; i++) {
      const x = (w * i) / 124,
        y = h * (0.38 + 0.018 * Math.sin(i * 0.16));
      const size = h * (0.012 + 0.024 * hash(i + 24));
      poly(b, r.hills[2], [
        x - size * 0.36,
        y + size,
        x,
        y - size,
        x + size * 0.36,
        y + size,
      ]);
    }
    cache.set(key, pic);
    return pic;
  }
  function pine(c, x, y, size, zone, seed) {
    const w = size * (0.2 + 0.08 * hash(seed));
    box(
      c,
      zone === 2 ? '#665957' : '#635141',
      x - w * 0.1,
      y - size * 0.32,
      w * 0.2,
      size * 0.32,
    );
    for (let i = 0; i < 3; i++) {
      const top = y - size + i * size * 0.21,
        base = top + size * (0.5 + i * 0.025),
        a = w * (0.64 + i * 0.18);
      poly(c, zone === 2 ? '#324c55' : zone === 0 ? '#294f41' : '#525842', [
        x,
        top,
        x + a,
        base,
        x + a * 0.25,
        base - size * 0.04,
        x - a,
        base,
      ]);
      poly(c, zone === 2 ? '#b5ccce' : '#55755b', [
        x,
        top,
        x - a,
        base,
        x - a * 0.24,
        base - size * 0.13,
        x - a * 0.3,
        base - size * 0.06,
        x + a * 0.13,
        base - size * 0.1,
      ]);
    }
  }
  function cabin(c, x, y, size, zone) {
    const w = size * 0.72;
    box(c, '#ae704f', x - w / 2, y - size * 0.47, w, size * 0.47);
    poly(c, zone === 2 ? '#e4edef' : '#ad684a', [
      x - w * 0.64,
      y - size * 0.45,
      x,
      y - size * 0.85,
      x + w * 0.64,
      y - size * 0.45,
    ]);
    poly(c, '#6b4940', [
      x,
      y - size * 0.85,
      x + w * 0.65,
      y - size * 0.45,
      x + w * 0.48,
      y - size * 0.45,
    ]);
    box(c, '#434941', x + w * 0.12, y - size * 0.31, w * 0.21, size * 0.31);
    box(c, '#f2c67f', x - w * 0.32, y - size * 0.31, w * 0.19, size * 0.14);
  }
  function roadside(c, p, side, d, zone) {
    const half = p.half,
      x = p.x + side * half * (1.19 + hash(d + 23) * 0.7),
      y = p.y,
      sz = Math.max(1, half * 0.72);
    if (d % 9 === 0) {
      cabin(c, x, y, sz, zone);
      return;
    }
    if (zone === 1 && d % 3 !== 0) {
      poly(c, '#825343', [
        x - sz * 0.46,
        y,
        x - sz * 0.3,
        y - sz * 0.34,
        x + sz * 0.06,
        y - sz * 0.53,
        x + sz * 0.35,
        y - sz * 0.24,
        x + sz * 0.49,
        y,
      ]);
      poly(c, '#c78861', [
        x - sz * 0.46,
        y,
        x - sz * 0.3,
        y - sz * 0.34,
        x + sz * 0.06,
        y - sz * 0.53,
        x - sz * 0.04,
        y - sz * 0.16,
      ]);
    } else pine(c, x, y, sz, zone, d);
  }
  function stamp(c, x, y, sz, t) {
    c.save();
    c.translate(x, y);
    c.scale(sz, sz);
    c.fillStyle = 'rgba(22,36,31,.27)';
    c.beginPath();
    c.ellipse(0, 0, 0.52, 0.14, 0, 0, Math.PI * 2);
    c.fill();
    c.translate(0, -1.05 - Math.sin(t * 3) * 0.07);
    const pts = [
      0, -0.65, 0.5, -0.34, 0.5, 0.33, 0, 0.64, -0.5, 0.33, -0.5, -0.34,
    ];
    poly(c, '#593e29', pts);
    c.scale(0.86, 0.86);
    poly(c, '#f6b552', pts);
    c.strokeStyle = '#80502e';
    c.lineWidth = 0.075;
    c.beginPath();
    c.moveTo(-0.31, 0.19);
    c.lineTo(-0.12, -0.12);
    c.lineTo(0, 0.025);
    c.lineTo(0.13, -0.21);
    c.lineTo(0.32, 0.19);
    c.closePath();
    c.stroke();
    c.restore();
  }
  function obstacle(c, e, p, t) {
    const x = p.x + p.half * e.x,
      y = p.y,
      s = p.half * 0.27;
    if (e.type === 'stamp') {
      stamp(c, x, y, s * 0.8, t);
      return;
    }
    if (e.type === 'work') {
      box(c, '#413b34', x - s * 0.7, y - s * 0.5, s * 0.14, s * 0.5);
      box(c, '#413b34', x + s * 0.53, y - s * 0.5, s * 0.14, s * 0.5);
      box(c, '#f4d29b', x - s * 0.85, y - s * 0.69, s * 1.7, s * 0.3);
      for (let i = 0; i < 3; i++) {
        const x0 = x + s * (-0.84 + i * 0.55);
        poly(c, '#b55e34', [
          x0,
          y - s * 0.41,
          x0 + s * 0.17,
          y - s * 0.69,
          x0 + s * 0.42,
          y - s * 0.69,
          x0 + s * 0.24,
          y - s * 0.41,
        ]);
      }
    } else {
      c.fillStyle = e.type === 'ice' ? '#bdd7dc' : '#383c35';
      c.beginPath();
      c.ellipse(x, y, s * 0.92, s * 0.23, 0, 0, Math.PI * 2);
      c.fill();
      poly(c, e.type === 'ice' ? '#ecf0e5' : '#96866c', [
        x - s * 0.55,
        y - s * 0.1,
        x + s * 0.52,
        y - s * 0.12,
        x + s * 0.72,
        y - s * 0.03,
        x + s * 0.05,
        y - s * 0.05,
      ]);
    }
  }
  function truck(c, w, h, s, brake) {
    const size = Math.min(w * 0.254, h * 0.47),
      x = w * 0.5 + s.steer * size * 0.037,
      y = h * 0.875;
    c.save();
    c.translate(x, y);
    c.scale(size / 160, size / 160);
    c.fillStyle = 'rgba(25,27,24,.32)';
    c.beginPath();
    c.ellipse(0, 0, 76, 12, 0, 0, 2 * Math.PI);
    c.fill();
    for (const f of [-1, 1]) {
      box(c, '#272b26', f * 54 - 8, -24, 17, 29);
      box(c, '#43423a', f * 54 - 7, -10, 14, 3);
    }
    c.rotate(s.roll * 0.026);
    c.translate(0, Math.sin(s.d * 0.62) * Math.min(1, s.v * 0.036));
    poly(
      c,
      '#743e2e',
      [-43, -89, -41, -110, -29, -120, 33, -120, 45, -111, 48, -85],
    );
    poly(
      c,
      '#e49b5c',
      [-43, -111, -31, -122, 33, -122, 46, -110, 39, -108, -38, -108],
    );
    poly(c, '#a74c30', [-48, -86, -44, -111, 44, -111, 49, -86]);
    poly(c, '#425c58', [-36, -90, -32, -106, 32, -106, 36, -91]);
    box(c, '#ddab6f', -2, -106, 4, 17);
    for (const f of [-1, 1]) {
      box(c, '#473e32', f * 46 - 2, -100, 3, 13);
      box(c, '#433e34', f * 51 - 4, -103, 8, 10);
    }
    const cargo = N.jobs[s.id].fragility;
    if (cargo === 'side') {
      poly(
        c,
        '#465748',
        [-50, -65, -46, -88, -24, -96, 25, -96, 48, -86, 53, -63],
      );
      poly(
        c,
        '#71806a',
        [-46, -88, -24, -96, 25, -96, 39, -90, 0, -86, -24, -80],
      );
      for (const v of [-30, 30])
        poly(c, '#e6c68c', [
          v - 4,
          -94,
          v + 2,
          -94,
          -v * 0.18 + 6,
          -62,
          -v * 0.18,
          -62,
        ]);
    } else {
      for (let i = 0; i < 3; i++) {
        const xx = -48 + i * 31,
          hh = i === 1 ? 33 : 26;
        box(c, i === 1 ? '#ad7649' : '#ba8855', xx, -62 - hh, 29, hh);
        box(c, '#d3a773', xx, -62 - hh, 29, 4);
        box(c, '#7b563b', xx + 5, -62 - hh + 4, 3, hh - 4);
        box(c, '#795339', xx + 22, -62 - hh + 4, 3, hh - 4);
      }
    }
    poly(
      c,
      '#683d2c',
      [
        -63, -70, -51, -83, -48, -66, 48, -66, 50, -82, 63, -70, 61, -15, -61,
        -15,
      ],
    );
    for (let i = 0; i < 4; i++) {
      box(
        c,
        ['#cd8950', '#ce8450', '#b66c42', '#a25a3c'][i],
        -61,
        -67 + i * 10,
        122,
        9,
      );
      box(c, '#e0a768', -60, -66 + i * 10, 120, 1.5);
    }
    for (const u of [-58, -26, 25, 55]) {
      box(c, '#705343', u, -68, 4, 39);
      for (const yy of [-62, -38]) circle(c, '#e5bd80', u + 2, yy, 1.4);
    }
    box(c, '#853f2d', -61, -28, 122, 14);
    box(c, '#e3bd87', -63, -15, 126, 5);
    box(c, '#393b34', -66, -10, 132, 7);
    box(c, '#c8b9a1', -64, -10, 128, 2);
    for (const f of [-1, 1]) {
      box(c, '#47392d', f * 49 - 10, -26, 20, 9);
      box(c, brake ? '#ff6846' : '#bd5141', f * 49 - 8, -24, 11, 5);
      box(c, '#edb768', f * 49 + 3, -24, 4, 5);
    }
    box(c, '#e4d9b9', -17, -25, 34, 9);
    c.font = 'bold 6px monospace';
    c.textAlign = 'center';
    c.fillStyle = '#373c35';
    c.fillText('33 GCT 01', 0, -18);
    c.restore();
  }
  function draw(canvas, s, k) {
    const c = canvas.getContext('2d'),
      r = canvas.getBoundingClientRect(),
      w = Math.round(r.width),
      h = Math.round(r.height);
    if (!w || !h) return;
    const ratio = Math.min(1.7, window.devicePixelRatio || 1);
    if (
      canvas.width !== Math.round(w * ratio) ||
      canvas.height !== Math.round(h * ratio)
    ) {
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
    }
    c.setTransform(ratio, 0, 0, ratio, 0, 0);
    c.clearRect(0, 0, w, h);
    const j = N.jobs[s.id],
      zone = j.zone,
      pal = palettes[zone];
    c.save();
    if (s.shake > 0.1) c.translate(Math.sin(s.time * 66) * s.shake * 2, 0);
    c.drawImage(mountain(c, w, h, zone), 0, 0);
    const horizon = h * 0.36,
      near = h * 0.875,
      span = Math.min(w * 0.49, h * 0.92);
    box(c, pal.soil[0], -3, h * 0.418, w + 6, h);
    const samples = [{ z: 0, offset: 0, height: 0 }];
    let angle = 0,
      offset = 0,
      height = 0;
    for (let z = 5; z <= 540; z += 5) {
      const at = s.d + z;
      angle += (at < j.length ? N.bends(j, at) : 0) * 0.00155 * 5;
      offset += angle * 5;
      height += (at < j.length ? N.grade(j, at) - N.grade(j, s.d) : 0) * 5;
      samples.push({ z, offset, height });
    }
    function project(z) {
      const lens = 38 / (38 + z),
        n = N.clamp(z / 5, 0, samples.length - 1),
        a = samples[Math.floor(n)],
        b = samples[Math.ceil(n)],
        f = n % 1;
      const ox = a.offset + (b.offset - a.offset) * f,
        hy = a.height + (b.height - a.height) * f;
      return {
        x:
          w / 2 +
          Math.tanh((ox * lens * span) / (5.7 * w)) * w * 1.05 -
          s.x * span * lens,
        y: horizon + (near - horizon) * lens - hy * lens * h * 0.009,
        half: span * lens,
      };
    }
    const strip = (color, a, b, l, rr) =>
      poly(c, color, [
        a.x + a.half * l,
        a.y,
        a.x + a.half * rr,
        a.y,
        b.x + b.half * rr,
        b.y,
        b.x + b.half * l,
        b.y,
      ]);
    const first = Math.floor((s.d - 14) / 5),
      last = first + 106;
    let far = project(last * 5 - s.d + 5);
    for (let idx = last; idx >= first; idx--) {
      const z = idx * 5 - s.d,
        p = project(z),
        odd = Math.floor(idx / 3) & 1,
        end = idx * 5 >= j.length;
      if (p.y >= far.y - 0.2) {
        box(c, pal.soil[odd], -3, far.y, w + 6, Math.max(1, p.y - far.y + 1));
        strip(end ? '#a49575' : pal.verge, p, far, -1.095, 1.095);
        strip(end ? '#817b68' : pal.tar[odd], p, far, -1, 1);
        if (!end) {
          strip('#dfd7b6', p, far, -0.93, -0.913);
          strip('#dfd7b6', p, far, 0.913, 0.93);
          if (idx % 4 < 2) strip('#e7ce91', p, far, -0.013, 0.013);
        }
        if (idx % 5 === 0 && !end) {
          const side = idx % 10 === 0 ? 1 : -1;
          const xx = p.x + side * 1.09 * p.half,
            hh = p.half * 0.18;
          box(c, '#e5d7b3', xx, p.y - hh, Math.max(1, hh * 0.16), hh);
          box(
            c,
            '#ac5c41',
            xx,
            p.y - hh * 0.79,
            Math.max(1, hh * 0.16),
            hh * 0.26,
          );
        }
      }
      if (idx % 4 === 0)
        roadside(c, p, idx % 8 === 0 ? -1 : 1, Math.floor(idx / 4), zone);
      if (idx % 9 === 0)
        roadside(c, p, idx % 2 ? -1 : 1, Math.floor(idx / 9) + 37, zone);
      if (idx === Math.floor(j.length / 5)) {
        cabin(c, p.x - p.half * 1.17, p.y, p.half * 0.98, zone);
        const xx = p.x + p.half * 1.13;
        box(
          c,
          '#584a40',
          xx,
          p.y - p.half * 0.52,
          p.half * 0.038,
          p.half * 0.52,
        );
        box(
          c,
          '#326453',
          xx - p.half * 0.25,
          p.y - p.half * 0.6,
          p.half * 0.5,
          p.half * 0.23,
        );
        if (p.half > 22) {
          c.fillStyle = '#fff0d1';
          c.font = 'bold ' + Math.max(6, p.half * 0.115) + 'px sans-serif';
          c.textAlign = 'center';
          c.fillText('DEPO', xx, p.y - p.half * 0.44);
        }
      }
      for (const e of s.events) {
        if (e.d > s.d - 3 && Math.floor(e.d / 5) === idx)
          obstacle(c, e, project(e.d - s.d), s.time);
      }
      far = p;
    }
    truck(c, w, h, s, k.brake);
    if (zone === 2) {
      for (let i = 0; i < 42; i++) {
        const yy = (hash(i + 3) * h + s.time * (18 + hash(i) * 28)) % h,
          xx = (hash(i + 29) * w + w + Math.sin(s.time * 0.41 + i) * 15) % w;
        circle(c, 'rgba(247,248,239,.72)', xx, yy, 0.7 + hash(i) * 1.4);
      }
    }
    if (s.flash > 0)
      box(c, 'rgba(255,152,96,' + s.flash * 0.5 + ')', 0, 0, w, h);
    c.restore();
  }
  return { draw };
})();
