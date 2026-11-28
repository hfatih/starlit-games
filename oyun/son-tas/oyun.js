(() => {
  'use strict';

  const layouts = [
    {
      title: 'Düz Atış',
      hint: 'Hedef tam karşıda. Önce gücü dene.',
      help: 'Düz bakarken gücü %57 civarında dene.',
      target: { x: 275, y: 164, r: 46 },
      posts: [{ x: 145, y: 315, r: 25 }, { x: 405, y: 315, r: 25 }],
    },
    {
      title: 'Sağ Köşe',
      hint: 'Büyük mantar yolu kapatıyor. Taşı sağ kenardan sektirmeyi dene.',
      help: 'Sağa yaklaşık 47° nişan alıp gücü %78 civarında dene.',
      target: { x: 411, y: 161, r: 43 },
      posts: [{ x: 340, y: 345, r: 54 }, { x: 177, y: 240, r: 36 }],
    },
    {
      title: 'Çifte Engel',
      hint: 'Orta yol kapalı. Bir yan kenar kullan ve daha kuvvetli vur.',
      help: 'Sağa yaklaşık 55° nişan alıp gücü %93 civarında dene.',
      target: { x: 275, y: 139, r: 43 },
      posts: [{ x: 275, y: 340, r: 62 }, { x: 272, y: 229, r: 42 }, { x: 115, y: 201, r: 31 }],
    },
  ];
  const width = 550;
  const height = 580;
  const radius = 15;
  const inset = 16 + radius;
  const origin = { x: 275, y: 503 };
  const shotsPerTable = 4;
  const friction = 450;
  const step = 1 / 120;

  const canvas = document.querySelector('canvas');
  const context = canvas.getContext('2d');
  const scale = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = width * scale;
  canvas.height = height * scale;
  context.scale(scale, scale);
  const felt = drawFelt();
  const angle = document.getElementById('angle');
  const power = document.getElementById('power');
  const angleValue = document.getElementById('angle-value');
  const powerValue = document.getElementById('power-value');
  const title = document.getElementById('round');
  const hint = document.getElementById('round-hint');
  const progress = document.getElementById('progress');
  const shots = document.getElementById('shots');
  const stoneIcons = [...document.getElementById('stones').children];
  const action = document.getElementById('action');
  const reset = document.getElementById('reset');
  const status = document.getElementById('status');

  let layout = 0;
  let remaining = shotsPerTable;
  let state = 'aiming';
  let stone = { ...origin, dx: 0, dy: 0 };
  let trail = [];
  let marks = [];
  let frame = 0;
  let lastFrame = 0;
  let accumulator = 0;
  let trailStep = 0;

  function circle(paint, x, y, r, fill, stroke, line = 1) {
    paint.beginPath();
    paint.arc(x, y, r, 0, Math.PI * 2);
    if (fill) {
      paint.fillStyle = fill;
      paint.fill();
    }
    if (stroke) {
      paint.strokeStyle = stroke;
      paint.lineWidth = line;
      paint.stroke();
    }
  }

  function drawFelt() {
    const texture = document.createElement('canvas');
    texture.width = width;
    texture.height = height;
    const paint = texture.getContext('2d');
    const color = paint.createRadialGradient(180, 108, 24, 227, 210, 550);
    color.addColorStop(0, '#306e5b');
    color.addColorStop(.55, '#245849');
    color.addColorStop(1, '#173d34');
    paint.fillStyle = color;
    paint.fillRect(0, 0, width, height);

    let grain = 10983;
    function noise() {
      grain = (1664525 * grain + 1013904223) >>> 0;
      return grain / 4294967296;
    }
    for (let i = 0; i < 19900; i++) {
      paint.fillStyle = i % 2 ? '#e6d7ab22' : '#081b1626';
      paint.fillRect(noise() * width, noise() * height, 1 + noise() * 3, 1);
    }

    paint.lineWidth = 14;
    paint.strokeStyle = '#102c25aa';
    paint.strokeRect(6, 6, width - 12, height - 12);
    paint.lineWidth = 2;
    paint.strokeStyle = '#c3bea24a';
    paint.strokeRect(16, 16, width - 32, height - 32);

    paint.strokeStyle = '#e8dcbc60';
    paint.lineWidth = 1;
    paint.setLineDash([3, 6]);
    paint.beginPath();
    paint.moveTo(39, origin.y);
    paint.lineTo(width - 39, origin.y);
    paint.stroke();
    paint.setLineDash([]);
    for (let y = 82; y <= 496; y += 69) {
      paint.fillStyle = '#cabb8c70';
      paint.fillRect(18, y, 9, 1);
      paint.fillRect(width - 27, y, 9, 1);
    }
    circle(paint, origin.x, origin.y, 23, null, '#efe2ba80');
    return texture;
  }

  function drawTarget(target) {
    const { x, y, r } = target;
    const win = state === 'cleared';
    circle(context, x, y, r + 10, '#102c2340', '#e9d2a35c', 1);
    circle(context, x, y, r, win ? '#e5f0b4' : '#ede3bb', '#f2e7c5', 2);
    circle(context, x, y, r * .66, win ? '#9ec96c' : '#b6bd86', '#44654d', 1);
    circle(context, x, y, r * .36, win ? '#d7e99d' : '#ead7a3', '#44654d', 1);
    context.beginPath();
    context.moveTo(x - 6, y);
    context.lineTo(x + 6, y);
    context.moveTo(x, y - 6);
    context.lineTo(x, y + 6);
    context.strokeStyle = '#365048';
    context.lineWidth = 1.25;
    context.stroke();
  }

  function drawPost({ x, y, r }) {
    circle(context, x + 5, y + 9, r + 3, '#071c1980');
    circle(context, x, y, r + 1, '#573922', '#311f1a', 2);
    const wood = context.createLinearGradient(x - r, y - r, x + r, y + r);
    wood.addColorStop(0, '#dcb286');
    wood.addColorStop(.38, '#bd8e61');
    wood.addColorStop(1, '#765137');
    circle(context, x, y - 2, r - 1, wood, '#dfb68790', 1.5);
    circle(context, x, y - 2, r - 8, null, '#4a2c2044');
    circle(context, x, y - 2, Math.max(5, r - 15), null, '#edd0aa60');
    circle(context, x, y - 2, 3, '#3f352b', '#f8d4a87a');
  }

  function drawStone(x, y, rolling) {
    circle(context, x + 3, y + 5, radius + 1, '#122321a0');
    circle(context, x, y + 1, radius, '#753820', '#4e2d23', 2);
    const glaze = context.createLinearGradient(x - 13, y - 13, x + 10, y + 13);
    glaze.addColorStop(0, '#f4ba87');
    glaze.addColorStop(.47, '#dc8459');
    glaze.addColorStop(1, '#b85e3d');
    circle(context, x, y - 1.5, radius - 1.5, glaze, '#f3ae80', 1.5);
    circle(context, x, y - 1.5, radius - 5, null, '#8b422c', 1.4);
    circle(context, x, y - 1.5, 3.4, rolling ? '#fdd7a6' : '#ffd5a0');
  }

  function aimVector() {
    const theta = Number(angle.value) * Math.PI / 180;
    return { x: Math.sin(theta), y: -Math.cos(theta) };
  }

  function shotSpeed() {
    return 200 + 6.2 * Number(power.value);
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function drawGuide(posts) {
    const direction = aimVector();
    const speed = shotSpeed();
    const reach = Math.min(164, speed * speed / (2 * friction));
    for (let distance = 24; distance <= reach; distance += 9) {
      const x = origin.x + direction.x * distance;
      const y = origin.y + direction.y * distance;
      if (x < inset || x > width - inset || y < inset || y > height - inset ||
          posts.some(post => Math.hypot(x - post.x, y - post.y) < post.r + radius)) break;
      circle(context, x, y, distance === 24 ? 2.6 : 1.7, '#f5dfb5af');
    }
  }

  function draw() {
    const { target, posts } = layouts[layout];
    context.drawImage(felt, 0, 0);
    drawTarget(target);
    posts.forEach(drawPost);

    for (const mark of marks) {
      circle(context, mark.x, mark.y, 10, '#efc9a021', '#efc9a0a0', 1.5);
      circle(context, mark.x, mark.y, 2, '#efc9a0b0');
    }
    for (let i = 0; i < trail.length; i++) {
      context.globalAlpha = .13 + .62 * (i / trail.length);
      circle(context, trail[i].x, trail[i].y, 2, '#e9b579');
    }
    context.globalAlpha = 1;

    if (state === 'aiming') drawGuide(posts);
    if (state !== 'spent') drawStone(stone.x, stone.y, state === 'rolling');
  }

  function updateAim() {
    angleValue.value = angle.value + '°';
    powerValue.value = '%' + power.value;
    angle.setAttribute('aria-valuetext', angleValue.value);
    power.setAttribute('aria-valuetext', powerValue.value);
    draw();
  }

  function updateControls() {
    const isRolling = state === 'rolling';
    const canAim = state === 'aiming';
    shots.value = remaining;
    stoneIcons.forEach((icon, index) => icon.classList.toggle('used', index >= remaining));
    angle.disabled = !canAim;
    power.disabled = !canAim;
    action.setAttribute('aria-disabled', String(isRolling));

    if (isRolling) {
      action.textContent = 'Taş kayıyor…';
    } else if (state === 'cleared') {
      action.textContent = layout < layouts.length - 1 ? 'Sonraki masa' : 'Baştan oyna';
    } else {
      action.textContent = state === 'spent' ? 'Yeniden dene' : 'Atış yap';
    }
  }

  function resetTable(index) {
    cancelAnimationFrame(frame);
    layout = index;
    remaining = shotsPerTable;
    state = 'aiming';
    stone = { ...origin, dx: 0, dy: 0 };
    trail = [];
    marks = [];
    angle.value = 0;
    power.value = 45;
    const table = layouts[layout];
    progress.textContent = 'Masa ' + (layout + 1) + ' / ' + layouts.length;
    title.textContent = table.title;
    hint.textContent = table.hint;
    status.textContent = '';
    status.removeAttribute('data-result');
    updateControls();
    updateAim();
  }

  function stopShot() {
    const table = layouts[layout];
    const distance = Math.hypot(stone.x - table.target.x, stone.y - table.target.y);
    if (distance <= table.target.r) {
      state = 'cleared';
      status.dataset.result = 'win';
      status.textContent = layout < layouts.length - 1
        ? 'Taş hedefte. Masa tamamlandı!'
        : 'Taş hedefte. Üç masayı da tamamladın!';
    } else {
      marks.push({ x: stone.x, y: stone.y });
      const attempt = remaining === 0 ? 'Taşların bitti.' : 'Taş halkanın dışında kaldı.';
      status.textContent = remaining <= 2 ? attempt + ' ' + table.help : attempt;
      state = remaining ? 'aiming' : 'spent';
      stone = { ...origin, dx: 0, dy: 0 };
    }
    updateControls();
  }

  function advanceStone() {
    if (Math.hypot(stone.dx, stone.dy) <= friction * step) {
      stopShot();
      return;
    }

    stone.x += stone.dx * step;
    stone.y += stone.dy * step;
    const wallX = clamp(stone.x, inset, width - inset);
    const wallY = clamp(stone.y, inset, height - inset);
    if (wallX !== stone.x) stone.dx *= -.86;
    if (wallY !== stone.y) stone.dy *= -.86;
    stone.x = wallX;
    stone.y = wallY;

    for (const post of layouts[layout].posts) {
      const offsetX = stone.x - post.x;
      const offsetY = stone.y - post.y;
      const gap = Math.hypot(offsetX, offsetY);
      const contact = post.r + radius;
      if (gap >= contact || gap === 0) continue;
      const normalX = offsetX / gap;
      const normalY = offsetY / gap;
      stone.x = post.x + normalX * contact;
      stone.y = post.y + normalY * contact;
      const impact = stone.dx * normalX + stone.dy * normalY;
      if (impact < 0) {
        stone.dx -= 1.88 * impact * normalX;
        stone.dy -= 1.88 * impact * normalY;
      }
    }

    const speed = Math.hypot(stone.dx, stone.dy);
    const damping = speed > 0 ? Math.max(0, 1 - friction * step / speed) : 0;
    stone.dx *= damping;
    stone.dy *= damping;
    trailStep++;
    if (trailStep % 6 === 0) trail.push({ x: stone.x, y: stone.y });
  }

  function animate(timestamp) {
    accumulator += Math.min((timestamp - lastFrame) / 1000, .05);
    lastFrame = timestamp;
    while (accumulator >= step && state === 'rolling') {
      advanceStone();
      accumulator -= step;
    }
    draw();
    if (state === 'rolling') frame = requestAnimationFrame(animate);
  }

  function takeAction() {
    if (state === 'rolling') return;
    if (state === 'cleared') {
      resetTable((layout + 1) % layouts.length);
      return;
    }
    if (state === 'spent') {
      resetTable(layout);
      return;
    }

    const vector = aimVector();
    const speed = shotSpeed();
    stone = { ...origin, dx: vector.x * speed, dy: vector.y * speed };
    trail = [];
    trailStep = 0;
    accumulator = 0;
    lastFrame = performance.now();
    state = 'rolling';
    remaining--;
    status.textContent = '';
    updateControls();
    frame = requestAnimationFrame(animate);
  }

  function aimAt(event) {
    if (state !== 'aiming') return;
    const bounds = canvas.getBoundingClientRect();
    const deltaX = (event.clientX - bounds.left) * width / bounds.width - origin.x;
    const deltaY = origin.y - (event.clientY - bounds.top) * height / bounds.height;
    if (deltaY <= 0) return;
    const degrees = Math.round(Math.atan2(deltaX, deltaY) * 180 / Math.PI);
    angle.value = clamp(degrees, Number(angle.min), Number(angle.max));
    updateAim();
  }

  canvas.addEventListener('click', aimAt);
  angle.addEventListener('input', updateAim);
  power.addEventListener('input', updateAim);
  action.addEventListener('click', takeAction);
  reset.addEventListener('click', () => resetTable(layout));
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.code === 'Space' && !event.target.closest('button, a')) {
      event.preventDefault();
      if (!event.repeat) takeAction();
      return;
    }
    if (state !== 'aiming') return;
    const key = event.key.toLowerCase();
    if (key === 'a' || key === 'd') {
      angle.value = clamp(Number(angle.value) + (key === 'a' ? -1 : 1), Number(angle.min), Number(angle.max));
    } else if (key === 'w' || key === 's') {
      power.value = clamp(Number(power.value) + (key === 'w' ? 1 : -1), Number(power.min), Number(power.max));
    } else {
      return;
    }
    event.preventDefault();
    updateAim();
  });

  resetTable(0);
})();
