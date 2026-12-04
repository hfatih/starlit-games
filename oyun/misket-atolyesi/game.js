(() => {
  const { byId, readRecord, saveRecord } = Starlit;
  const courses = [
    {
      start: [151, 247], cup: [615, 247], par: 1, tint: '#965543',
      posts: [[394, 138, 30], [394, 356, 30]], blocks: [], sand: [], switches: [],
      note: 'Önce düz atışı dene. %66 güçle çanağı hedefle.',
    },
    {
      start: [127, 123], cup: [677, 341], par: 3, tint: '#8c514c',
      posts: [[506, 238, 34]], blocks: [[316, 140, 100, 227]], sand: [], switches: [],
      note: 'Orta engeli yandan geç ya da küpeşteden sekmeyi dene.',
    },
    {
      start: [138, 256], cup: [683, 237], par: 4, tint: '#786354',
      posts: [[385, 236, 48], [559, 348, 26]], blocks: [], sand: [],
      switches: [[272, 124], [500, 344]], gate: [614, 152, 19, 166],
      note: 'Pirincin üstündeki iki düğmeden geçerek çanağın kapağını aç.',
    },
    {
      start: [137, 366], cup: [674, 109], par: 4, tint: '#8f6240',
      posts: [[468, 143, 40], [629, 288, 33]], blocks: [[292, 232, 130, 79]],
      sand: [[183, 151, 174, 62], [468, 245, 121, 151]],
      switches: [[484, 374]], gate: [598, 80, 20, 139],
      note: 'Düğme zımparanın içinde. Pütürlü bölgede misketin daha çabuk durur.',
    },
    {
      start: [138, 247], cup: [687, 249], par: 5, tint: '#71514c',
      posts: [[505, 233, 32]], blocks: [[297, 65, 64, 166], [425, 306, 118, 38]],
      sand: [[366, 201, 96, 70]], switches: [[226, 351], [477, 117], [655, 372]],
      gate: [605, 130, 19, 208],
      note: 'Üç düğme masanın farklı köşelerinde. Önce bir rota seç.',
    },
  ];
  const canvas = byId('table');
  const ctx = canvas.getContext('2d');
  const felt = Object.assign(document.createElement('canvas'), { width: 800, height: 480 });
  const choice = byId('course');
  const power = byId('power');
  const launch = byId('shoot');
  const next = byId('next');
  const controls = [launch, power, byId('turn-left'), byId('turn-right')];
  const radius = 12;
  const timestep = 1 / 120;
  const bounds = { left: 46, right: 754, top: 46, bottom: 434 };
  const clamp = (value, lower, upper) => Math.max(lower, Math.min(upper, value));
  const inRect = (x, y, [rx, ry, w, h]) => x >= rx && x <= rx + w && y >= ry && y <= ry + h;
  const range = value => (value * Math.PI) / 180;
  const bestKey = () => 'misket:' + choice.selectedIndex;
  const goalOpen = state => state.switches.every(Boolean);
  let course, marble, angle, shots, record, rolling, lastTick, lag, animation, pointer;

  function collide(state, nx, ny, push, spring) {
    state.x += nx * push;
    state.y += ny * push;
    const toward = state.vx * nx + state.vy * ny;
    if (toward >= 0) return;
    state.vx -= (1 + spring) * toward * nx;
    state.vy -= (1 + spring) * toward * ny;
  }

  function blockCollision(state, [x, y, w, h]) {
    const dx = state.x - clamp(state.x, x, x + w);
    const dy = state.y - clamp(state.y, y, y + h);
    const distance = Math.hypot(dx, dy);
    if (distance >= radius) return;
    if (distance > 0) {
      collide(state, dx / distance, dy / distance, radius - distance, .87);
      return;
    }
    const sides = [[state.x - x, -1, 0], [x + w - state.x, 1, 0], [state.y - y, 0, -1], [y + h - state.y, 0, 1]];
    const [overlap, nx, ny] = sides.reduce((closest, side) => side[0] < closest[0] ? side : closest);
    collide(state, nx, ny, radius + overlap, .87);
  }

  function physics(state, dt) {
    const drag = course.sand.some(rect => inRect(state.x, state.y, rect)) ? 3.55 : 1.01;
    const loss = Math.exp(-drag * dt);
    state.vx *= loss;
    state.vy *= loss;
    state.x += state.vx * dt;
    state.y += state.vy * dt;
    const { left, right, top, bottom } = bounds;
    if (state.x < left + radius) collide(state, 1, 0, left + radius - state.x, .89);
    if (state.x > right - radius) collide(state, -1, 0, state.x - right + radius, .89);
    if (state.y < top + radius) collide(state, 0, 1, top + radius - state.y, .89);
    if (state.y > bottom - radius) collide(state, 0, -1, state.y - bottom + radius, .89);
    for (const [px, py, size] of course.posts) {
      const dx = state.x - px;
      const dy = state.y - py;
      const distance = Math.hypot(dx, dy);
      if (distance < radius + size) {
        const nx = distance > 0 ? dx / distance : 1;
        const ny = distance > 0 ? dy / distance : 0;
        collide(state, nx, ny, size + radius - distance, .94);
      }
    }
    for (const block of course.blocks) blockCollision(state, block);
    if (!goalOpen(state)) blockCollision(state, course.gate);
    for (const [index, [x, y]] of course.switches.entries()) {
      if (!state.switches[index] && Math.hypot(state.x - x, state.y - y) < 27) state.switches[index] = true;
    }

    const speed = Math.hypot(state.vx, state.vy);
    const [cx, cy] = course.cup;
    const cupDistance = Math.hypot(state.x - cx, state.y - cy);
    if (goalOpen(state) && cupDistance < 19 && speed < 171) return 'cup';
    if (speed < 13) return 'stop';
    return 'roll';
  }

  function start() {
    const [x, y] = course.start;
    marble = { x, y, vx: 0, vy: 0, switches: course.switches.map(() => false) };
    angle = Math.atan2(course.cup[1] - y, course.cup[0] - x);
    power.value = '66';
    shots = 0;
    record = readRecord(bestKey());
    rolling = false;
    pointer = null;
    cancelAnimationFrame(animation);
    byId('outcome').hidden = true;
    next.textContent = choice.selectedIndex === courses.length - 1 ? 'İlk masaya dön' : 'Sıradaki masa';
    drawTable();
    update(course.note);
  }

  function setUp() {
    course = courses[choice.selectedIndex];
    start();
  }

  function update(message) {
    byId('shots').textContent = shots;
    byId('par').textContent = course.par + ' atış';
    byId('switches').textContent = marble.switches.length ? marble.switches.filter(Boolean).length + ' / ' + marble.switches.length : '—';
    byId('best').textContent = record === null ? '—' : record + ' atış';
    byId('power-label').textContent = '%' + power.value;
    if (message) byId('hint').textContent = message;
    const locked = rolling || !byId('outcome').hidden;
    for (const control of controls) control.disabled = locked;
    render();
  }

  function shotVelocity() {
    const speed = 63 + Number(power.value) * 6.2;
    return { vx: speed * Math.cos(angle), vy: speed * Math.sin(angle) };
  }

  function shoot() {
    if (rolling || !byId('outcome').hidden) return;
    pointer = null;
    Object.assign(marble, shotVelocity());
    shots++;
    rolling = true;
    lag = 0;
    lastTick = performance.now();
    update('Misket yuvarlanıyor.');
    canvas.focus({ preventScroll: true });
    animation = requestAnimationFrame(frame);
  }

  function frame(now) {
    lag += Math.min(.05, (now - lastTick) / 1000);
    const openBefore = goalOpen(marble);
    let result = 'roll';
    lastTick = now;
    while (lag >= timestep && result === 'roll') {
      result = physics(marble, timestep);
      lag -= timestep;
    }
    if (result === 'cup') {
      finish();
      return;
    }
    rolling = result === 'roll';
    const message = !openBefore && goalOpen(marble) ? 'Bütün düğmeler etkin. Çanak açıldı!' :
      rolling ? '' : 'Misket durdu. Bir sonraki atışa hazırsın.';
    update(message);
    if (rolling) animation = requestAnimationFrame(frame);
  }

  function finish() {
    rolling = false;
    [marble.x, marble.y] = course.cup;
    const improvement = record === null || shots < record;
    if (improvement) {
      record = shots;
      saveRecord(bestKey(), shots);
    }
    const grade = shots <= course.par ? 3 : shots <= course.par + 2 ? 2 : 1;
    byId('stars').textContent = '★'.repeat(grade) + '☆'.repeat(3 - grade);
    byId('result').textContent = shots + ' atışta ' + grade + ' yıldız.' + (improvement ? ' Yeni rekor!' : '');
    byId('outcome').hidden = false;
    update('Masa tamamlandı.');
    next.focus({ preventScroll: true });
  }

  function circle(context, x, y, size) {
    context.beginPath();
    context.arc(x, y, size, 0, Math.PI * 2);
  }

  function drawTable() {
    const cover = felt.getContext('2d');
    const wood = cover.createLinearGradient(0, 0, 500, 480);
    wood.addColorStop(0, '#795637');
    wood.addColorStop(.48, '#311f19');
    wood.addColorStop(1, '#6e493a');
    cover.fillStyle = wood;
    cover.fillRect(0, 0, 800, 480);
    for (let i = 0; i < 40; i++) {
      cover.fillStyle = i % 2 ? '#ffffca0e' : '#2b19072e';
      cover.fillRect(0, i * 13, 800, i % 3 ? 1 : 3);
    }

    const cloth = cover.createLinearGradient(30, 60, 600, 450);
    cloth.addColorStop(0, course.tint);
    cloth.addColorStop(1, '#462b31');
    cover.fillStyle = cloth;
    cover.strokeStyle = '#d48950';
    cover.lineWidth = 5;
    cover.beginPath();
    cover.roundRect(44, 44, 712, 392, 12);
    cover.fill();
    cover.stroke();

    for (let i = 0; i < 1250; i++) {
      cover.fillStyle = i % 2 ? '#ffd39c15' : '#19161a20';
      cover.fillRect(50 + i * 73 % 700, 50 + i * 111 % 380, 1 + i % 3 * .4, 1);
    }
    for (const [x, y, w, h] of course.sand) {
      cover.fillStyle = '#b79061';
      cover.strokeStyle = '#e4ac7778';
      cover.lineWidth = 2;
      cover.beginPath();
      cover.roundRect(x, y, w, h, 6);
      cover.fill();
      cover.stroke();
      cover.fillStyle = '#3c303b55';
      for (let i = 0; i < 120; i++) cover.fillRect(x + 5 + i * 53 % (w - 10), y + 5 + i * 31 % (h - 10), 2, 1);
    }
    for (const [x, y, w, h] of course.blocks) {
      cover.strokeStyle = '#75514a';
      cover.fillStyle = '#312434';
      cover.lineWidth = 4;
      cover.beginPath();
      cover.roundRect(x, y, w, h, 6);
      cover.fill();
      cover.stroke();
      cover.fillStyle = '#a4725b';
      for (const bx of [x + 10, x + w - 10]) {
        for (const by of [y + 10, y + h - 10]) {
          circle(cover, bx, by, 2.5);
          cover.fill();
        }
      }
    }
    for (const [x, y, r] of course.posts) {
      const brass = cover.createRadialGradient(x - r * .35, y - r * .45, 2, x, y, r);
      brass.addColorStop(0, '#ffcb87');
      brass.addColorStop(.7, '#b37449');
      brass.addColorStop(1, '#6f4235');
      cover.fillStyle = brass;
      cover.strokeStyle = '#e1a671';
      cover.lineWidth = 2;
      circle(cover, x, y, r);
      cover.fill();
      cover.stroke();
      cover.fillStyle = '#4e3539';
      circle(cover, x, y, r * .35);
      cover.fill();
    }
  }

  function render() {
    ctx.drawImage(felt, 0, 0);
    const open = goalOpen(marble);
    const [cx, cy] = course.cup;
    ctx.lineWidth = 3;
    ctx.strokeStyle = open ? '#ffe1a4' : '#b89080';
    ctx.fillStyle = open ? '#211b2a' : '#5e4a53';
    circle(ctx, cx, cy, 23);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 1;
    circle(ctx, cx, cy, 16);
    ctx.stroke();
    if (!open) {
      const [x, y, w, h] = course.gate;
      ctx.fillStyle = '#41262c';
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = '#f0a881';
      for (let dy = 4; dy < h - 3; dy += 12) ctx.fillRect(x + 3, y + dy, w - 6, 2);
    }
    for (const [i, [x, y]] of course.switches.entries()) {
      const activated = marble.switches[i];
      ctx.lineWidth = 2;
      ctx.strokeStyle = activated ? '#c4ffd8' : '#ffc28a';
      ctx.fillStyle = activated ? '#41765e' : '#67453e';
      circle(ctx, x, y, 16);
      ctx.fill();
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.font = '700 13px system-ui';
      ctx.fillStyle = activated ? '#dcffe5' : '#ffe3ad';
      ctx.fillText(activated ? '✓' : String(i + 1), x, y + 4);
    }
    if (!rolling && byId('outcome').hidden) {
      const preview = { ...marble, ...shotVelocity(), switches: [...marble.switches] };
      ctx.fillStyle = '#fff0cd';
      for (let i = 0; i < 94; i++) {
        const result = physics(preview, timestep);
        if (i % 7 === 0 && i > 0) {
          circle(ctx, preview.x, preview.y, i < 24 ? 3 : 2);
          ctx.globalAlpha = 1 - i / 108;
          ctx.fill();
        }
        if (result !== 'roll') break;
      }
      ctx.globalAlpha = 1;
    }

    if (!byId('outcome').hidden) return;
    const glass = ctx.createRadialGradient(marble.x - 4, marble.y - 5, 1, marble.x, marble.y, radius);
    glass.addColorStop(0, '#e6fff3');
    glass.addColorStop(.3, '#5bddaa');
    glass.addColorStop(.79, '#247d77');
    glass.addColorStop(1, '#164143');
    ctx.shadowColor = '#1d1521';
    ctx.shadowBlur = 7;
    ctx.shadowOffsetY = 4;
    ctx.fillStyle = glass;
    circle(ctx, marble.x, marble.y, radius);
    ctx.fill();
    ctx.shadowBlur = ctx.shadowOffsetY = 0;
  }

  function turn(change) {
    if (rolling || !byId('outcome').hidden) return;
    angle += range(change);
    render();
  }

  function aim(event) {
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) * canvas.width / rect.width;
    const y = (event.clientY - rect.top) * canvas.height / rect.height;
    if (Math.hypot(x - marble.x, y - marble.y) < 8) return;
    angle = Math.atan2(y - marble.y, x - marble.x);
    render();
  }

  canvas.addEventListener('pointerdown', event => {
    if (rolling || !byId('outcome').hidden || event.button !== 0) return;
    pointer = event.pointerId;
    canvas.setPointerCapture(pointer);
    aim(event);
  });
  canvas.addEventListener('pointermove', event => { if (event.pointerId === pointer) aim(event); });
  canvas.addEventListener('lostpointercapture', () => { pointer = null; });
  canvas.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(event.key)) return;
    event.preventDefault();
    if (rolling || !byId('outcome').hidden) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') turn((event.key === 'ArrowLeft' ? -1 : 1) * (event.shiftKey ? 1 : 4));
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      power.value = String(clamp(Number(power.value) + (event.key === 'ArrowUp' ? 5 : -5), 5, 100));
      update();
    }
    if (event.key === ' ' && !event.repeat) shoot();
  });
  choice.addEventListener('change', setUp);
  power.addEventListener('input', () => update());
  launch.addEventListener('click', shoot);
  byId('reset').addEventListener('click', start);
  byId('turn-left').addEventListener('click', () => turn(-6));
  byId('turn-right').addEventListener('click', () => turn(6));
  next.addEventListener('click', () => {
    choice.selectedIndex = (choice.selectedIndex + 1) % courses.length;
    setUp();
    canvas.focus({ preventScroll: true });
  });
  setUp();
})();
