'use strict';
const YelHarita = (() => {
  const D = YelDeniz,
    rt = Math.sqrt(3),
    cache = new Map(),
    landmarks = new Map();
  function frame(w, h, chart) {
    const s = Math.min(w / (chart.w + 1.05), h / (((chart.h - 1) * rt) / 2 + 1.7));
    const ox = (w - (chart.w - 0.5) * s) / 2,
      oy = (h - (((chart.h - 1) * rt) / 2) * s) / 2;
    return { s, ox, oy, w, h };
  }
  const pix = (f, p) => ({ x: f.ox + p.x * f.s, y: f.oy + p.y * f.s });
  const at = (f, chart, i) => pix(f, D.point(chart.w, i));
  function hex(c, x, y, r) {
    c.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = ((i * 60 - 90) * Math.PI) / 180;
      const xx = x + r * Math.cos(a),
        yy = y + r * Math.sin(a);
      if (i) c.lineTo(xx, yy);
      else c.moveTo(xx, yy);
    }
    c.closePath();
  }
  const landTones = [
    [121, 151, 94],
    [182, 162, 140],
    [115, 129, 122],
    [99, 143, 111],
    [184, 126, 78],
    [125, 146, 140],
  ];
  function terrain(chart, f) {
    const key = [chart.id, f.w, f.h].join('/');
    if (cache.has(key)) return cache.get(key);
    const factor = Math.min(1.32, 1040 / f.w),
      w = Math.max(1, Math.round(f.w * factor)),
      h = Math.max(1, Math.round(f.h * factor));
    const can = document.createElement('canvas');
    can.width = w;
    can.height = h;
    const c = can.getContext('2d'),
      im = c.createImageData(w, h),
      arr = im.data;
    const earth = landTones[chart.region];
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const xx = (x / factor - f.ox) / f.s,
          yy = (y / factor - f.oy) / f.s,
          [depth, tone] = chart.sample(xx, yy);
        const grain =
          ((Math.imul(x + 73, 131) ^ Math.imul(y + 17, 731) ^ Math.imul(x + y, 31)) & 15) * 0.32 -
          2.4;
        let r, g, b;
        if (depth < 0) {
          const height = D.clamp(-depth / 88, 0, 1),
            n = height * (0.66 + tone / 750);
          r = D.lerp(242, earth[0], n);
          g = D.lerp(215, earth[1], n);
          b = D.lerp(151, earth[2], n);
          const edge = Math.abs(((Math.abs(depth) + 8) % 23) - 11.5);
          if (edge < 1.1) {
            r -= 11;
            g -= 11;
            b -= 9;
          }
        } else {
          const d = D.clamp(depth / 146, 0, 1),
            band = Math.floor(d * 7) / 7;
          const t = 0.62 * d + 0.38 * band;
          r = D.lerp(197, 68, t);
          g = D.lerp(226, 158, t);
          b = D.lerp(206, 177, t);
          if (depth < 3.3) {
            r = 234;
            g = 232;
            b = 186;
          } else if (depth < 6) {
            r = 106;
            g = 159;
            b = 151;
          } else if (Math.abs(((depth + 10) % 24) - 12) < 0.83) {
            r -= 9;
            g -= 9;
            b -= 5;
          }
        }
        const tint = (tone - 127) * 0.046 + grain,
          ix = (y * w + x) * 4;
        arr[ix] = r + tint;
        arr[ix + 1] = g + tint;
        arr[ix + 2] = b + tint;
        arr[ix + 3] = 255;
      }
    c.putImageData(im, 0, 0);
    if (cache.size >= 4) cache.delete(cache.keys().next().value);
    cache.set(key, can);
    return can;
  }
  function grouping(chart) {
    if (landmarks.has(chart.id)) return landmarks.get(chart.id);
    const used = new Set(),
      marks = [];
    for (let i = 0; i < chart.depth.length; i++)
      if (chart.depth[i] <= 0 && !used.has(i)) {
        const cl = [i];
        used.add(i);
        for (let j = 0; j < cl.length; j++)
          for (let d = 0; d < 6; d++) {
            const n = D.neighbor(chart.w, chart.h, cl[j], d);
            if (n >= 0 && chart.depth[n] <= 0 && !used.has(n)) {
              used.add(n);
              cl.push(n);
            }
          }
        cl.sort((a, b) => chart.depth[a] - chart.depth[b]);
        marks.push([
          cl[0],
          ['lighthouse', 'village', 'mill', 'pines', 'rock'][(marks.length + chart.region) % 5],
        ]);
        if (cl.length > 5) marks.push([cl.at(-1), chart.region === 2 ? 'rock' : 'pines']);
      }
    landmarks.set(chart.id, marks);
    return marks;
  }
  function path(c, chart, f, indices, color, dashed, width) {
    if (indices.length < 2) return;
    c.save();
    c.beginPath();
    indices.forEach((cell, i) => {
      const p = at(f, chart, cell);
      if (i) c.lineTo(p.x, p.y);
      else c.moveTo(p.x, p.y);
    });
    c.setLineDash(dashed ? [f.s * 0.12, f.s * 0.09] : []);
    c.strokeStyle = color;
    c.lineJoin = 'round';
    c.lineCap = 'round';
    c.lineWidth = width;
    c.stroke();
    c.restore();
  }
  function disc(c, x, y, r, fill, edge, width = 1.25) {
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fillStyle = fill;
    c.fill();
    if (edge) {
      c.strokeStyle = edge;
      c.lineWidth = width;
      c.stroke();
    }
  }
  function label(c, txt, x, y, size, color) {
    c.fillStyle = color;
    c.font = '700 ' + size + 'px Barlow, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(txt, x, y);
  }
  function windArrow(c, p, dir, size) {
    const a = (dir * Math.PI) / 3;
    c.save();
    c.translate(p.x, p.y);
    c.rotate(a);
    c.strokeStyle = '#276674';
    c.lineWidth = Math.max(1, size * 0.12);
    c.beginPath();
    c.moveTo(-size, 0);
    c.lineTo(size * 0.74, 0);
    c.lineTo(size * 0.18, -size * 0.42);
    c.moveTo(size * 0.74, 0);
    c.lineTo(size * 0.18, size * 0.42);
    c.stroke();
    c.restore();
  }
  function draw(c, w, h, run, settings = {}) {
    const ch = run.chart,
      s = run.state,
      job = run.job,
      f = frame(w, h, ch),
      z = f.s;
    c.save();
    c.drawImage(terrain(ch, f), 0, 0, w, h);
    // Soundings, current arrows and chart grid stay anchored to their chart coordinates.
    for (let i = 0; i < ch.depth.length; i++) {
      if (ch.depth[i] <= 0) continue;
      const p = at(f, ch, i);
      if (settings.grid !== false) {
        hex(c, p.x, p.y, z / rt);
        c.strokeStyle = 'rgba(24,79,83,.22)';
        c.lineWidth = 0.85;
        c.stroke();
      }
      if (ch.current[i] >= 0)
        windArrow(c, { x: p.x + z * 0.16, y: p.y - z * 0.18 }, ch.current[i], z * 0.105);
      if (ch.depth[i] < 64 && !ch.ports.includes(i) && i !== ch.bottle) {
        const closed = ch.depth[i] + 36 * D.wave(s.phase) < 64;
        c.save();
        c.translate(p.x, p.y);
        c.strokeStyle = closed ? '#946949' : 'rgba(86,128,125,.85)';
        c.lineWidth = Math.max(0.9, z * 0.021);
        for (let row = 0; row < 2; row++) {
          c.beginPath();
          for (let k = 0; k < 11; k++) {
            const x = (k - 5) * z * 0.039,
              y = row * z * 0.072 + Math.sin((k * Math.PI) / 3) * z * 0.023;
            if (k) c.lineTo(x, y);
            else c.moveTo(x, y);
          }
          c.stroke();
        }
        c.restore();
      }
    }
    for (const [i, kind] of grouping(ch)) {
      const p = at(f, ch, i);
      YelCizgi.mark(c, kind, p.x, p.y, z * 0.8, i);
    }
    if (settings.trail !== false)
      path(
        c,
        ch,
        f,
        run.states.map((a) => a.pos),
        'rgba(35,70,77,.63)',
        true,
        Math.max(1.4, z * 0.052),
      );
    if (settings.route)
      path(c, ch, f, settings.route.cells, '#a23a28', true, Math.max(2, z * 0.064));
    const active = !settings.still && !YelSefer.done(ch, job, s);
    if (active)
      for (let d = 0; d < 6; d++) {
        const m = D.transition(ch, s.pos, s.phase, d);
        if (!m) continue;
        const p = at(f, ch, m.pos);
        hex(c, p.x, p.y, z * 0.53);
        c.fillStyle = 'rgba(247,249,215,.22)';
        c.fill();
        c.strokeStyle = '#256953';
        c.lineWidth = Math.max(1.35, z * 0.034);
        c.stroke();
        const marker = { x: p.x + z * 0.29, y: p.y + z * 0.21 };
        disc(c, marker.x, marker.y, z * 0.129, '#f7f2d9', '#386758', 1);
        label(c, m.cost, marker.x, marker.y, Math.max(9, z * 0.18), '#174737');
      }
    for (const [i, idx] of ch.ports.entries()) {
      const p = at(f, ch, idx),
        required = job.required.includes(i),
        delivered = !!(s.mask & (1 << i));
      const ink = delivered ? '#2b6653' : required ? '#b4442c' : i === 0 ? '#203f52' : '#557078';
      const rad = z * (required ? 0.186 : 0.154);
      disc(c, p.x, p.y, rad + z * 0.044, '#f6ebc8', ink, z * 0.024);
      disc(c, p.x, p.y, rad, ink);
      label(
        c,
        delivered ? '✓' : i === 0 ? 'E' : String(i),
        p.x,
        p.y,
        Math.max(9, z * 0.23),
        '#fff3ce',
      );
    }
    if (!s.bottle) {
      const p = at(f, ch, ch.bottle);
      YelCizgi.mark(c, 'bottle', p.x, p.y, z * 0.68);
    }
    let boat = at(f, ch, s.pos);
    if (settings.from >= 0 && settings.t < 1) {
      const a = at(f, ch, settings.from),
        t = settings.t * settings.t * (3 - 2 * settings.t);
      boat = { x: D.lerp(a.x, boat.x, t), y: D.lerp(a.y, boat.y, t) };
    }
    const heading = settings.dir ?? run.steps.filter((d) => d < 6).at(-1) ?? 0;
    YelCizgi.boat(c, boat.x, boat.y, z * 0.7, (heading * Math.PI) / 3, settings.t ?? 1);
    if (settings.hint != null) {
      const to = settings.hint === 6 ? s.pos : D.neighbor(ch.w, ch.h, s.pos, settings.hint);
      if (to >= 0) {
        const p = at(f, ch, to);
        hex(c, p.x, p.y, z * 0.51);
        c.strokeStyle = '#f7dc70';
        c.lineWidth = Math.max(2.2, z * 0.064);
        c.stroke();
      }
    }
    c.restore();
    return f;
  }
  function mount(canvas, run, options) {
    const box = canvas.getBoundingClientRect(),
      w = box.width,
      h = box.height;
    if (!w || !h) return;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
    }
    const c = canvas.getContext('2d');
    c.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
    draw(c, w, h, run, options);
  }
  function hit(canvas, ch, clientX, clientY) {
    const box = canvas.getBoundingClientRect(),
      f = frame(box.width, box.height, ch),
      x = (clientX - box.left - f.ox) / f.s,
      y = (clientY - box.top - f.oy) / f.s;
    let n = -1,
      best = Infinity;
    for (let i = 0; i < ch.depth.length; i++) {
      const p = D.point(ch.w, i),
        e = (p.x - x) ** 2 + (p.y - y) ** 2;
      if (e < best) {
        best = e;
        n = i;
      }
    }
    return best <= 0.335 ? n : -1;
  }
  return { draw, mount, hit };
})();
