const MACHINES = [
  { id: 'alloy', unlock: 2, x: 1.9, y: 2.3, height: 24, color: '#ffbf70', trim: '#95653d' },
  { id: 'cell', unlock: 6, x: 5.1, y: 2.3, height: 24, color: '#73f4ca', trim: '#366e68' },
  { id: 'ore', unlock: 0, x: 1.9, y: 5.7, height: 19, color: '#beabff', trim: '#60539a' },
  { id: 'chip', unlock: 12, x: 5.1, y: 5.7, height: 21, color: '#76c6ff', trim: '#3c739e' },
  { id: 'star', unlock: 20, x: 8.2, y: 4.0, height: 17, color: '#ffaecb', trim: '#884e76' },
];

const CONVEYORS = [
  { id: 'alloy', from: 'ore', color: '#aa9bff', route: [[1.9, 5.1], [1.9, 2.9]] },
  { id: 'cell', from: 'alloy', color: '#ffc070', route: [[2.55, 2.3], [4.45, 2.3]] },
  { id: 'chip', from: 'cell', color: '#72efbf', route: [[5.1, 2.95], [5.1, 5.05]] },
  { id: 'chip', from: 'alloy', color: '#ffc070', route: [[2.55, 2.7], [3.28, 2.7], [3.28, 5.7], [4.45, 5.7]] },
  { id: 'star', from: 'chip', color: '#76c6ff', route: [[5.8, 5.7], [8.2, 5.7], [8.2, 4.65]] },
  { id: 'star', from: 'cell', color: '#72efbf', route: [[5.75, 2.3], [8.2, 2.3], [8.2, 3.35]] },
];

const DECK = { dark: '#161d2b', light: '#62728a', top: '#34425a', left: '#28344a', right: '#19263b' };
const METAL = { top: '#697d9a', light: '#b5c9db', left: '#354a66', right: '#253651' };
const RUST = { top: '#9e7150', light: '#ceab84', left: '#5c402f', right: '#413349' };
const INK = { top: '#2b354e', light: '#596783', left: '#202c43', right: '#142238' };
const CRATES = [
  { x: 0.95, y: 1.03, w: 0.54, d: 0.59, palette: RUST },
  { x: 4.23, y: 0.79, w: 0.45, d: 0.68, palette: INK },
  { x: 0.7, y: 4.07, w: 0.41, d: 0.67, palette: INK },
  { x: 7.6, y: 6.31, w: 0.51, d: 0.42, palette: METAL },
  { x: 1.04, y: 6.26, w: 0.4, d: 0.38, palette: METAL },
  { x: 9.09, y: 1.1, w: 0.46, d: 0.56, palette: RUST },
];

const iso = (x, y, z = 0) => [310 + x * 28 - y * 26, 45 + x * 12 + y * 13 - z];

function path(ctx, points, close = false) {
  ctx.beginPath();
  for (const [index, point] of points.entries()) {
    if (index === 0) ctx.moveTo(...point);
    else ctx.lineTo(...point);
  }
  if (close) ctx.closePath();
}
function shape(ctx, points, color, edge) {
  path(ctx, points, true);
  ctx.fillStyle = color;
  ctx.fill();
  if (edge) {
    ctx.strokeStyle = edge;
    ctx.lineWidth = 0.75;
    ctx.stroke();
  }
}
function stroke(ctx, points, color, width = 1) {
  path(ctx, points);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}
function panel(ctx, x, y, width, depth, z, color, edge) {
  shape(ctx, [iso(x, y, z), iso(x + width, y, z), iso(x + width, y + depth, z), iso(x, y + depth, z)], color, edge);
}
function block(ctx, x, y, width, depth, z, height, palette) {
  const top = z + height;
  const a = iso(x, y, top);
  const b = iso(x + width, y, top);
  const c = iso(x + width, y + depth, top);
  const d = iso(x, y + depth, top);
  shape(ctx, [d, c, iso(x + width, y + depth, z), iso(x, y + depth, z)], palette.left, '#0f1727');
  shape(ctx, [b, c, iso(x + width, y + depth, z), iso(x + width, y, z)], palette.right, '#0f1727');
  shape(ctx, [a, b, c, d], palette.top, '#151f32');
  stroke(ctx, [d, a, b], palette.light);
}
function around(ctx, x, y, radius, color, alpha = 1) {
  if (radius <= 0 || alpha <= 0) return;
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
}
function glow(ctx, x, y, color, radius, alpha) {
  if (alpha <= 0) return;
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, 'transparent');
  around(ctx, x, y, radius, gradient, alpha);
}
function ellipse(ctx, x, y, rx, ry, tilt, color, fill = true, width = 1) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, tilt, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = color;
    ctx.fill();
  } else {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}
function tower(ctx, x, y, bottom, height, color, trim) {
  const [sx, sy] = iso(x, y, bottom + height);
  const radius = 5;
  const material = ctx.createLinearGradient(sx - radius, sy, sx + radius, sy);
  material.addColorStop(0, '#202a40');
  material.addColorStop(0.35, trim);
  material.addColorStop(1, '#132035');
  ctx.fillStyle = material;
  ctx.fillRect(sx - radius, sy, radius * 2, height);
  ellipse(ctx, sx, sy, radius, 2.3, 0, color);
  ellipse(ctx, sx, sy, 3.7, 1.5, 0, '#151f37');
  return [sx, sy];
}
function pulseOrb(ctx, x, y, z, color, strength) {
  const [px, py] = iso(x, y, z);
  glow(ctx, px, py, color, 20, strength * 0.6);
  around(ctx, px, py, 4.5, color, 0.4 + strength * 0.6);
  around(ctx, px - 1, py - 1, 1.3, '#fff9e9', strength);
}

function drawSky(ctx, width, height) {
  const backdrop = ctx.createLinearGradient(0, 0, width, height);
  backdrop.addColorStop(0, '#090f25');
  backdrop.addColorStop(0.55, '#19233f');
  backdrop.addColorStop(1, '#080e1c');
  ctx.fillStyle = backdrop;
  ctx.fillRect(0, 0, width, height);
  const haze = ctx.createRadialGradient(width * 0.43, height * 0.49, 0, width * 0.43, height * 0.49, width * 0.67);
  haze.addColorStop(0, '#4c398658');
  haze.addColorStop(0.48, '#272b5d52');
  haze.addColorStop(1, '#121a3300');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, width, height);

  let seed = 73;
  const next = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 120; i++) {
    const x = next() * width;
    const y = next() * height;
    const size = next();
    around(ctx, x, y, 0.42 + size * size, i % 7 === 0 ? '#f6b788' : '#c1ddff', 0.14 + size * 0.64);
    if (i % 32 === 0) {
      stroke(ctx, [[x - 3, y], [x + 3, y]], '#b7e7ff70', 0.5);
      stroke(ctx, [[x, y - 3], [x, y + 3]], '#b7e7ff60', 0.5);
    }
  }

  const x = width * 0.84;
  const y = height * 1.14;
  const r = height * 0.77;
  for (let i = 0; i < 6; i++) {
    ellipse(ctx, x, y, r * 1.76 + i * 6, r * 0.43 + i * 3, -0.2, '#88b5f220', false, i % 3 === 0 ? 2 : 1);
  }
  const planet = ctx.createLinearGradient(x - r * 0.46, y - r, x + r * 0.68, y + r * 0.55);
  planet.addColorStop(0, '#8c9cc4');
  planet.addColorStop(0.12, '#465e8d');
  planet.addColorStop(0.32, '#273d67');
  planet.addColorStop(0.66, '#121c3b');
  planet.addColorStop(1, '#0a122a');
  around(ctx, x, y, r, planet);
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.clip();
  for (let i = 0; i < 13; i++) {
    const sy = y - r * 1.18 + i * r * 0.11;
    ellipse(ctx, x + i * 12, sy, r * 1.16, r * 0.15, -0.16, i % 3 === 0 ? '#b2bce41c' : '#7ea1cc11', false, 4 + i % 5 * 2);
  }
  ctx.restore();
  ctx.beginPath();
  ctx.arc(x, y, r, Math.PI * 1.02, Math.PI * 1.86);
  ctx.strokeStyle = '#a8caff69';
  ctx.lineWidth = 1.25;
  ctx.stroke();
}

function drawDeck(ctx, complete, time) {
  const [cx, cy] = iso(4.8, 3.8, -18);
  glow(ctx, cx, cy + 8, '#08101c', 175, 0.67);

  block(ctx, 0.15, 0.2, 9.6, 7.5, -24, 24, DECK);
  block(ctx, 0.08, 0.1, 9.75, 7.72, -5, 5, DECK);
  block(ctx, 0.28, 0.28, 9.34, 7.32, 0, 3, METAL);
  panel(ctx, 0.5, 0.5, 8.9, 6.9, 3.2, '#344057', '#151f2d');

  for (let i = 1; i < 10; i++) stroke(ctx, [iso(i, 0.55, 3.3), iso(i, 7.4, 3.3)], '#657a985d', 0.6);
  for (let i = 1; i < 8; i++) stroke(ctx, [iso(0.55, i, 3.3), iso(9.4, i, 3.3)], '#657a985d', 0.6);
  panel(ctx, 0.55, 6.88, 8.85, 0.31, 3.6, '#172335', '#566781');
  panel(ctx, 8.76, 0.52, 0.32, 6.39, 3.6, '#172335', '#566781');
  for (let i = 0; i < 23; i++) {
    const x = 0.68 + i * 0.37;
    panel(ctx, x, 6.94, 0.13, 0.17, 3.7, i % 3 === 0 ? '#d39e58' : '#7186a597');
    if (i < 15) {
      const y = 0.66 + i * 0.41;
      panel(ctx, 8.83, y, 0.18, 0.11, 3.7, i % 3 === 0 ? '#d39e58' : '#7186a597');
    }
  }
  for (let i = 1; i <= 9; i++) {
    const lit = i % 3 === 0 || complete >= i * 4;
    stroke(ctx, [iso(i - 0.18, 7.72, -9), iso(i + 0.15, 7.72, -9)], lit ? '#efab66' : '#8393aa', 2);
    if (i < 8) stroke(ctx, [iso(9.78, i - 0.2, -9), iso(9.78, i + 0.19, -9)], lit ? '#81cde0' : '#597695', 2);
  }
  const jet = 0.55 + Math.sin(time * 3.8) * 0.11;
  for (const [x, y] of [[1.3, 7.2], [6.7, 7.3], [9.1, 4.7]]) {
    const [sx, sy] = iso(x, y, -25);
    glow(ctx, sx, sy + 2, '#659fef', 21, jet * 0.5);
    ellipse(ctx, sx, sy, 8.5, 1.9, -0.36, '#84baff');
    ellipse(ctx, sx, sy + 2.2, 4, 0.9, -0.36, '#d6f2ff');
  }
}

function drawRail(ctx, x1, y1, x2, y2, side) {
  for (const t of [0, 0.24, 0.51, 0.77, 1]) {
    const x = x1 + (x2 - x1) * t;
    const y = y1 + (y2 - y1) * t;
    stroke(ctx, [iso(x, y, 4), iso(x, y, 13)], '#8292a7', 1.15);
  }
  stroke(ctx, [iso(x1, y1, 13), iso(x2, y2, 13)], side ? '#a9bac8' : '#708099', 1.4);
  stroke(ctx, [iso(x1, y1, 8), iso(x2, y2, 8)], '#75879eaa', 0.75);
}

function drawConveyor(ctx, belt, running, time) {
  const points = belt.route.map(([x, y]) => iso(x, y, 7));
  stroke(ctx, points, '#131f31', 13);
  stroke(ctx, points, '#57718c', 10.5);
  stroke(ctx, points, '#152737', 8.2);
  if (running) stroke(ctx, points, belt.color + '8e', 2);
  const segments = points.slice(1).map((end, i) => {
    const start = points[i];
    return { start, end, length: Math.hypot(end[0] - start[0], end[1] - start[1]) };
  });
  const length = segments.reduce((sum, item) => sum + item.length, 0);
  for (const { start, end, length: segment } of segments) {
    const count = Math.round(segment / 7);
    const dx = (end[0] - start[0]) / segment;
    const dy = (end[1] - start[1]) / segment;
    for (let i = 0; i < count; i++) {
      const p = i * segment / count;
      const x = start[0] + dx * p;
      const y = start[1] + dy * p;
      stroke(ctx, [[x - dy * 4, y + dx * 4], [x + dy * 4, y - dx * 4]], '#6075899a', 0.7);
    }
  }
  if (!running) return;
  const cubes = Math.ceil(length / 38);
  for (let i = 0; i < cubes; i++) {
    let distance = (i * length / cubes + time * 24) % length;
    for (const { start, end, length: segment } of segments) {
      if (distance <= segment) {
        const ratio = distance / segment;
        const x = start[0] + (end[0] - start[0]) * ratio;
        const y = start[1] + (end[1] - start[1]) * ratio;
        glow(ctx, x, y - 1, belt.color, 7, 0.54);
        shape(ctx, [[x, y - 4], [x + 4, y - 2], [x, y + 0.5], [x - 4, y - 1.5]], belt.color, '#e9f1ff');
        break;
      }
      distance -= segment;
    }
  }
}

function drawMachine(ctx, unit, level, unlocked, running, time, burst) {
  const { x, y, height, color, trim } = unit;
  const intensity = Math.min(1, (running ? 0.66 + Math.sin(time * 3.2 + x) * 0.2 : unlocked ? 0.33 : 0.08) + burst * 0.7);
  const material = unlocked ? (unit.id === 'alloy' || unit.id === 'star' ? RUST : METAL) : INK;
  block(ctx, x - 0.74, y - 0.72, 1.48, 1.44, 3.5, 4, INK);
  const [lightX, lightY] = iso(x, y + 0.74, 8);
  if (unlocked) glow(ctx, lightX, lightY, color, 20, intensity * 0.45);
  ctx.globalAlpha = unlocked ? 0.55 + intensity * 0.45 : 0.28;
  stroke(ctx, [iso(x - 0.58, y + 0.73, 7.4), iso(x + 0.63, y + 0.73, 7.4)], color, 1.1);
  ctx.globalAlpha = 1;

  if (!unlocked) {
    block(ctx, x - 0.47, y - 0.46, 0.94, 0.92, 7.5, 5, material);
    panel(ctx, x - 0.33, y - 0.32, 0.66, 0.64, 12.6, '#29364c', '#63708b');
    stroke(ctx, [iso(x - 0.25, y, 12.8), iso(x + 0.25, y, 12.8)], trim, 1.3);
    stroke(ctx, [iso(x, y - 0.22, 12.8), iso(x, y + 0.22, 12.8)], trim, 1.3);
    return;
  }

  block(ctx, x - 0.56, y - 0.48, 1.12, 0.96, 7.5, height, material);
  const top = 7.5 + height;
  panel(ctx, x - 0.42, y - 0.32, 0.84, 0.64, top + 0.4, '#1b2c43', '#7589a0');
  for (let i = 0; i < 5; i++) {
    const z = 12 + i * 2.1;
    stroke(ctx, [iso(x - 0.47, y + 0.48, z), iso(x - 0.05, y + 0.48, z)], '#8390a89c', 0.76);
  }
  const [px, py] = iso(x + 0.29, y + 0.5, 16);
  around(ctx, px, py, 2.6, color, intensity);
  around(ctx, px - 5.5, py - 2.3, 1.15, '#cde8ff', 0.8);
  if (level > 0) {
    for (let i = 0; i < Math.min(6, Math.ceil(level / 2)); i++) {
      const [lx, ly] = iso(x + 0.57, y - 0.35 + 0.13 * i, 13.5);
      around(ctx, lx, ly, 1.1, color, 0.61 + intensity * 0.39);
    }
  }

  if (unit.id === 'ore') {
    block(ctx, x - 0.32, y - 0.28, 0.42, 0.45, top, 16, RUST);
    const lift = 6 * (running ? Math.sin(time * 4) : 0) + burst * 4;
    const arm = [iso(x - 0.13, y - 0.08, top + 16), iso(x + 0.51, y - 0.15, top + 27), iso(x + 0.75, y + 0.43, top + 14 + lift)];
    stroke(ctx, arm, '#182639', 9);
    stroke(ctx, arm, '#bb8c63', 5);
    const [ax, ay] = arm[2];
    stroke(ctx, [[ax, ay], [ax + 3, ay + 15]], color, 2 + burst);
    glow(ctx, ax + 3, ay + 16, color, 12, intensity * 0.48);
  }
  if (unit.id === 'alloy') {
    const [ax, ay] = tower(ctx, x - 0.28, y - 0.12, top, 16, '#ae846b', trim);
    tower(ctx, x + 0.26, y + 0.03, top, 11, '#ba9c80', trim);
    for (let i = 0; i < 3; i++) {
      const phase = (time * 0.5 + i / 3) % 1;
      around(ctx, ax - phase * 10, ay - phase * 17, 2 + phase * 3.7, '#ffbc7e', (1 - phase) * intensity * 0.37);
    }
  }
  if (unit.id === 'cell') {
    for (const [dx, dy] of [[-0.24, 0.16], [0.19, -0.16]]) {
      tower(ctx, x + dx, y + dy, top, 10, '#8ec6ba', '#507974');
      pulseOrb(ctx, x + dx, y + dy, top + 11, color, intensity);
    }
    const [rx, ry] = iso(x, y, top + 18);
    ellipse(ctx, rx, ry, 16, 5.8, -0.3, color + '84', false, 0.85);
    const phase = time * 2.25;
    around(ctx, rx + Math.cos(phase) * 13, ry + Math.sin(phase) * 4, 1.8, color, intensity);
  }
  if (unit.id === 'chip') {
    for (const dx of [-0.36, 0.34]) {
      const rail = [iso(x + dx, y - 0.35, top), iso(x + dx, y - 0.35, top + 20), iso(x + dx, y + 0.35, top + 20)];
      stroke(ctx, rail, '#182039', 5.5);
      stroke(ctx, rail, '#87a4bc', 2);
    }
    const lateral = running ? Math.sin(time * 5) * 0.28 : 0;
    stroke(ctx, [iso(x - 0.36, y + lateral, top + 20), iso(x + 0.34, y + lateral, top + 20)], '#a2bad4', 3);
    stroke(ctx, [iso(x, y + lateral, top + 20), iso(x, y + lateral, top + 1)], color + 'bf', 1.15 + burst);
    pulseOrb(ctx, x, y + lateral, top + 2, color, intensity * 0.73);
  }
  if (unit.id === 'star') {
    const [rx, ry] = iso(x, y, top + 13);
    ellipse(ctx, rx, ry, 19, 8, -0.36, '#e0a57c', false, 2.3);
    ellipse(ctx, rx, ry, 15, 13.5, -time * 0.2, color + 'b9', false, 1);
    pulseOrb(ctx, x, y, top + 13, color, intensity);
    for (let i = 0; i < 3; i++) {
      const step = time * 1.1 + i * Math.PI * 2 / 3;
      around(ctx, rx + Math.cos(step) * 18, ry + Math.sin(step) * 8, 1.3, '#ffe5c5', intensity);
    }
  }
}

export function createVisual(canvas) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return { update() {}, pulse() {}, destroy() {} };

  const backdrop = document.createElement('canvas');
  const sky = backdrop.getContext('2d', { alpha: false });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const impulses = new Map();
  const particles = [];
  let state = {};
  let width = 0;
  let height = 0;
  let density = 1;
  let frame = 0;
  let last = -1000;
  let dirty = true;
  let visible = true;

  canvas.style.pointerEvents = 'none';

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    density = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = backdrop.width = Math.max(1, Math.round(width * density));
    canvas.height = backdrop.height = Math.max(1, Math.round(height * density));
    if (sky && width > 0 && height > 0) {
      sky.setTransform(density, 0, 0, density, 0, 0);
      drawSky(sky, width, height);
    }
    dirty = true;
  }

  function render(now) {
    frame = requestAnimationFrame(render);
    if (!visible || !width || !height || (!dirty && (reduced.matches || now - last < 33))) return;
    last = now;
    dirty = false;
    const time = reduced.matches ? 0 : now / 1000;
    const complete = Number(state.completed) || 0;
    const live = id => Number(state.machine?.[id]) > 0 && state.active?.[id] !== false;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (sky) ctx.drawImage(backdrop, 0, 0);
    else {
      ctx.setTransform(density, 0, 0, density, 0, 0);
      drawSky(ctx, width, height);
    }

    const scale = Math.min(width / 565, height / 295) * density;
    ctx.setTransform(scale, 0, 0, scale, (width * density - 340 * scale * 2) / 2, (height * density - 295 * scale) / 2);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    drawDeck(ctx, complete, time);
    drawRail(ctx, 0.52, 0.48, 4.1, 0.48);
    drawRail(ctx, 5.95, 0.48, 9.33, 0.48);
    for (const item of CONVEYORS) drawConveyor(ctx, item, live(item.from) && live(item.id), time);

    for (const crate of CRATES) {
      block(ctx, crate.x, crate.y, crate.w, crate.d, 3.1, 9, crate.palette);
      panel(ctx, crate.x + 0.05, crate.y + 0.055, crate.w - 0.1, crate.d - 0.11, 12.2, '#587693', '#99aab5');
    }
    for (const unit of MACHINES) {
      const level = Number(state.machine?.[unit.id]) || 0;
      const life = Math.max(0, 1 - (now - (impulses.get(unit.id) ?? -1000)) / 620);
      drawMachine(ctx, unit, level, complete >= unit.unlock || level > 0, live(unit.id), time, life);
    }
    drawRail(ctx, 0.5, 7.36, 3.26, 7.36, true);
    drawRail(ctx, 5.32, 7.36, 9.28, 7.36, true);
    drawRail(ctx, 9.37, 5.4, 9.37, 7.36, true);

    for (let i = particles.length - 1; i >= 0; i--) {
      const item = particles[i];
      const progress = (now - item.started) / item.duration;
      if (progress >= 1) {
        particles.splice(i, 1);
        continue;
      }
      around(ctx, item.x + item.dx * progress, item.y + item.dy * progress, item.radius * (1 - progress * 0.4), item.color, 1 - progress);
    }
  }

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    dirty = true;
  });
  visibility.observe(canvas);
  reduced.addEventListener('change', invalidate);
  resize();
  frame = requestAnimationFrame(render);

  function invalidate() {
    dirty = true;
  }

  return {
    update(next) {
      state = next || {};
      invalidate();
    },
    pulse(id) {
      const unit = MACHINES.find(item => item.id === id);
      if (!unit || reduced.matches) return;
      const started = performance.now();
      impulses.set(id, started);
      const [x, y] = iso(unit.x, unit.y, 20 + unit.height);
      for (let i = 0; i < 9; i++) {
        const angle = i / 9 * Math.PI * 2 + Math.random() * 0.35;
        particles.push({ x, y, dx: Math.cos(angle) * (22 + i), dy: Math.sin(angle) * 17 - 7,
          radius: 0.75 + Math.random() * 1.12, duration: 370 + i * 27, started, color: unit.color });
      }
      if (particles.length > 90) particles.splice(0, particles.length - 90);
      invalidate();
    },
    destroy() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
      reduced.removeEventListener('change', invalidate);
    },
  };
}
