'use strict';
const BaskiCizim = (() => {
  const W = 480,
    H = 640,
    edge = 29,
    top = 117,
    paths = new Map(),
    posters = new Map();
  const { palettes, inks, jobs, chapters } = MatbaaKatalog;
  const newCanvas = (w, h) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  };
  const colors = (pal) => palettes[pal].map((k) => inks[k][1]);
  const names = (pal) => palettes[pal].map((k) => inks[k][0]);
  const number = (n) => String(n).padStart(2, '0');
  const caps = (s) => s.toLocaleUpperCase('tr');
  function inkPath(id, layer) {
    const n = id * 3 + layer;
    if (!paths.has(n)) paths.set(n, BaskiKaliplari[n]());
    return paths.get(n);
  }
  function type(c, value, x, y, size, width, face = 'Archivo Black', weight = 400) {
    c.font = weight + ' ' + size + 'px "' + face + '", sans-serif';
    const text = String(value),
      measured = c.measureText(text).width;
    if (measured > width)
      c.font = weight + ' ' + (size * width) / measured + 'px "' + face + '", sans-serif';
    c.fillText(text, x, y);
  }
  const grain = (() => {
    const cell = newCanvas(100, 100),
      c = cell.getContext('2d'),
      r = Tezgah.rng(913032);
    const data = c.createImageData(100, 100);
    for (let i = 0; i < data.data.length; i += 4) {
      const p = r();
      data.data[i] = data.data[i + 1] = data.data[i + 2] = p > 0.53 ? 25 : 255;
      data.data[i + 3] = Math.round(r() * 17);
    }
    c.putImageData(data, 0, 0);
    return cell;
  })();
  function pattern(c, x, y, w, h) {
    c.save();
    c.fillStyle = c.createPattern(grain, 'repeat');
    c.fillRect(x, y, w, h);
    c.restore();
  }
  function cross(c, x, y, r, ink, width = 1.1) {
    c.strokeStyle = ink;
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(x - r, y);
    c.lineTo(x + r, y);
    c.moveTo(x, y - r);
    c.lineTo(x, y + r);
    c.stroke();
  }
  function applyPose(c, p) {
    c.translate(210 + p.x * 7.5, 210 + p.y * 7.5);
    c.rotate((p.r * Math.PI) / 12);
    c.scale(p.flip ? -1 : 1, 1);
    c.translate(-210, -210);
  }
  function paper(c, job, pal) {
    const col = colors(pal);
    c.fillStyle = '#f6efdc';
    c.fillRect(0, 0, W, H);
    c.fillStyle = '#272b2c';
    type(c, 'SON BASKI  /  ' + caps(chapters[job.chapter][0]), edge, 27, 13, 334, 'Barlow', 600);
    type(c, 'ED. ' + number(job.id + 1), 398, 27, 13, 61, 'Barlow', 600);
    c.fillRect(edge, 35, 422, 1.35);
    const title = caps(job.title);
    type(c, title, edge - 2, 99, 62, 422);
    c.fillStyle = '#242929';
    c.fillRect(edge, 551, 422, 2);
    type(c, job.top, edge, 588, 26, 423);
    type(c, job.foot, edge, 614, 14, 298, 'Barlow', 600);
    for (let i = 0; i < 3; i++) {
      c.fillStyle = col[i];
      c.fillRect(379 + i * 24, 601, 18, 12);
    }
  }
  function layer(c, id, i, p, col, opacity = 1, bleed = 0) {
    c.save();
    applyPose(c, p);
    const path = inkPath(id, i);
    c.fillStyle = col;
    c.globalAlpha *= opacity;
    c.fill(path, 'evenodd');
    if (bleed > 0.04) {
      c.strokeStyle = col;
      c.lineWidth = bleed * 2;
      c.globalAlpha *= 0.65;
      c.stroke(path);
    }
    c.restore();
  }
  function draw(c, job, state, settings = {}) {
    const pal = settings.palette ?? job.pal,
      col = colors(pal);
    c.save();
    const design = job.mode === 'free' ? state.design : null;
    paper(
      c,
      design?.title
        ? { ...job, title: design.title, top: 'ATÖLYE EDİSYONU', foot: 'EL BASKISI  /  ÜÇ RENK' }
        : job,
      pal,
    );
    c.save();
    c.translate(edge, top);
    c.beginPath();
    c.rect(-1, -4, 424, 431);
    c.clip();
    if (settings.ghost) {
      c.save();
      c.globalAlpha = 0.29;
      c.setLineDash([3, 3]);
      c.lineWidth = 1.35;
      c.strokeStyle = '#272a27';
      for (const i of job.order) c.stroke(inkPath(design?.sources[i] ?? job.id, i));
      c.restore();
    }
    for (const i of state.order) {
      const scale = settings.solo != null && settings.solo !== i ? 0.13 : 1;
      const change = settings.pressure ? settings.pressure[i] - job.pressure[i] : 0;
      const opacity = (0.9 + Math.min(0.08, change * 0.3) + Math.min(0, change * 0.72)) * scale;
      layer(
        c,
        design?.sources[i] ?? job.id,
        i,
        state.plates[i],
        col[i],
        opacity,
        Math.max(0, change - 0.08) * 3.5,
      );
    }
    c.restore();
    if (settings.guides) {
      const i = settings.selected ?? 0,
        p = state.plates[i];
      c.save();
      c.translate(edge, top);
      // Two asymmetric marks show orientation and mirror state as well as translation.
      for (const [x, y] of [
        [62, 74],
        [346, 310],
      ]) {
        cross(c, x, y, 10, '#172725', 2.5);
        cross(c, x, y, 9, '#fff4d8', 1.25);
        c.save();
        applyPose(c, p);
        c.strokeStyle = '#fff4df';
        c.lineWidth = 4;
        c.beginPath();
        c.arc(x, y, 7, 0, Math.PI * 2);
        c.stroke();
        c.strokeStyle = col[i];
        c.lineWidth = 2.2;
        c.stroke();
        c.beginPath();
        c.moveTo(x + 7, y);
        c.lineTo(x + 13, y);
        c.lineTo(x + 13, y - 6);
        c.stroke();
        c.restore();
      }
      c.restore();
    }
    pattern(c, 0, 0, W, H);
    c.restore();
  }
  function front(job, state, settings = {}, scale = 1) {
    const can = newCanvas(W * scale, H * scale),
      c = can.getContext('2d');
    c.scale(scale, scale);
    draw(c, job, state, settings);
    return can;
  }
  function ideal(job) {
    const s = Tezgah.fresh();
    s.order = job.order.slice();
    return s;
  }
  function thumb(job, scale = 0.5) {
    const k = [job.id, job.pal, job.order.join(''), scale].join('.');
    if (!posters.has(k)) posters.set(k, front(job, ideal(job), {}, scale));
    return posters.get(k);
  }
  function mount(canvas, job, state, settings = {}) {
    const box = canvas.getBoundingClientRect(),
      scale = Math.max(
        0.45,
        Math.min(2, ((box.width || 380) / W) * Math.min(devicePixelRatio || 1, 2)),
      );
    canvas.width = Math.round(W * scale);
    canvas.height = Math.round(H * scale);
    const c = canvas.getContext('2d');
    c.scale(canvas.width / W, canvas.height / H);
    draw(c, job, state, settings);
  }
  function copyThumb(canvas, job) {
    const im = thumb(job, 0.55);
    canvas.width = im.width;
    canvas.height = im.height;
    canvas.getContext('2d').drawImage(im, 0, 0);
  }
  function collage(canvas) {
    const cw = 920,
      ch = 650,
      ratio = Math.max(
        0.6,
        Math.min(1.65, ((canvas.clientWidth || 760) / cw) * (devicePixelRatio || 1)),
      );
    canvas.width = Math.round(cw * ratio);
    canvas.height = Math.round(ch * ratio);
    const c = canvas.getContext('2d');
    c.scale(canvas.width / cw, canvas.height / ch);
    let g = c.createLinearGradient(0, 0, 900, 600);
    g.addColorStop(0, '#999d89');
    g.addColorStop(0.6, '#a5a58d');
    g.addColorStop(1, '#747c70');
    c.fillStyle = g;
    c.fillRect(0, 0, cw, ch);
    c.save();
    c.strokeStyle = '#29382e20';
    c.lineWidth = 1;
    for (let x = 0; x < cw; x += 38) {
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x, ch);
      c.stroke();
    }
    for (let y = 0; y < ch; y += 38) {
      c.beginPath();
      c.moveTo(0, y);
      c.lineTo(cw, y);
      c.stroke();
    }
    c.restore();
    pattern(c, 0, 0, cw, ch);
    function page(id, x, y, s, rad) {
      c.save();
      c.translate(x, y);
      c.rotate(rad);
      c.scale(s, s);
      c.shadowColor = '#18231f78';
      c.shadowBlur = 15;
      c.shadowOffsetX = 9;
      c.shadowOffsetY = 12;
      c.fillStyle = '#efe4c9';
      c.fillRect(-W / 2, -H / 2, W, H);
      c.shadowColor = 'transparent';
      c.drawImage(thumb(Tezgah.ticket(id), 1.2), -W / 2, -H / 2, W, H);
      c.restore();
    }
    page(16, 169, 330, 0.95, -0.22);
    page(12, 721, 305, 0.91, 0.187);
    page(0, 458, 315, 0.9, -0.073);
    // Folded paper tape catches a little reflected light along its upper edge.
    c.save();
    c.translate(462, 43);
    c.rotate(-0.035);
    c.fillStyle = '#dfc982ad';
    c.fillRect(-50, -10, 101, 20);
    c.fillStyle = '#f3e5abe0';
    c.fillRect(-50, -10, 101, 1.4);
    c.restore();
  }
  return {
    W,
    H,
    front,
    draw,
    ideal,
    thumb,
    mount,
    copyThumb,
    collage,
    colors,
    names,
    number,
    caps,
    clearThumbnails: () => posters.clear(),
  };
})();
