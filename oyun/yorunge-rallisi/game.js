(() => {
  const { byId, createArcade, readRecord, saveRecord } = Starlit;
  const tracks = [
    {
      width: 66, gateOffsets: [0, 14, 32, 52, 71, 89, 105, 128],
      color: '#c59bf4', planet: [407, 259, 107],
      points: [[220, 104], [389, 86], [564, 102], [686, 172], [696, 302], [578, 382], [365, 398], [176, 353], [109, 230], [154, 144]],
    },
    {
      width: 62, gateOffsets: [0, 14, 34, 52, 70, 91, 110, 125, 144],
      color: '#91e2f7', planet: [205, 261, 87],
      points: [[215, 127], [377, 109], [463, 162], [615, 124], [711, 175], [680, 289], [568, 334], [426, 369], [287, 342], [122, 363], [94, 247]],
    },
    {
      width: 58, gateOffsets: [0, 15, 31, 50, 65, 79, 95, 111, 130, 147, 160],
      color: '#ffae9a', planet: [550, 281, 95],
      points: [[246, 98], [413, 105], [541, 131], [669, 105], [718, 215], [672, 361], [514, 395], [379, 351], [290, 206], [181, 254], [95, 318], [96, 180]],
    },
  ];
  const keys = {
    ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
    ArrowUp: 'gas', KeyW: 'gas', ArrowDown: 'brake', KeyS: 'brake', Space: 'drift',
  };
  const trackSelect = byId('track');
  const recoverButton = byId('recover');
  const hud = { lap: byId('lap'), speed: byId('speed'), time: byId('time'), best: byId('best'), hint: byId('hint') };
  const scenery = Object.assign(document.createElement('canvas'), { width: 800, height: 480 });
  const formatTime = value => value.toFixed(2).replace('.', ',') + ' sn';
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const recordKey = () => 'yorunge:' + trackSelect.selectedIndex;
  let track, road, ship, nextGate, lap, elapsed, record, hint, trail, gateFlash, onTrack;

  function sample(points) {
    const point = index => points[(index + points.length) % points.length];
    const samples = [];
    for (let i = 0; i < points.length; i++) {
      const coordinates = [point(i - 1), point(i), point(i + 1), point(i + 2)];
      for (let n = 0; n < 14; n++) {
        const t = n / 14;
        const [x, y] = [0, 1].map(axis => {
          const [a, b, c, d] = coordinates.map(pair => pair[axis]);
          return .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3);
        });
        samples.push({ x, y });
      }
    }
    return samples;
  }

  function positionAt(index) {
    const center = road[index];
    const before = road[(index + road.length - 1) % road.length];
    const after = road[(index + 1) % road.length];
    return { ...center, angle: Math.atan2(after.y - before.y, after.x - before.x) };
  }

  function traceRoad(ctx) {
    ctx.beginPath();
    ctx.moveTo(road[0].x, road[0].y);
    for (const { x, y } of road.slice(1)) ctx.lineTo(x, y);
    ctx.closePath();
  }

  function drawScenery() {
    const ctx = scenery.getContext('2d');
    const sky = ctx.createLinearGradient(0, 0, 800, 480);
    sky.addColorStop(0, '#2f214c');
    sky.addColorStop(.48, '#151629');
    sky.addColorStop(1, '#100f20');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 800, 480);
    for (let i = 0; i < 175; i++) {
      ctx.fillStyle = i % 9 === 0 ? '#f9ceffad' : '#d7d9fa55';
      ctx.fillRect((i * 331 + 19) % 800, (i * 127 + 93) % 480, i % 9 === 0 ? 2 : 1, i % 9 === 0 ? 2 : 1);
    }
    const [px, py, radius] = track.planet;
    const sphere = ctx.createRadialGradient(px - radius * .43, py - radius * .57, 5, px, py, radius);
    sphere.addColorStop(0, track.color);
    sphere.addColorStop(.45, '#594a88');
    sphere.addColorStop(.92, '#211a3a');
    sphere.addColorStop(1, '#403461');
    ctx.save();
    ctx.beginPath();
    ctx.arc(px, py, radius, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = sphere;
    ctx.fillRect(px - radius, py - radius, radius * 2, radius * 2);
    ctx.strokeStyle = '#e0a5ff35';
    ctx.lineWidth = 4;
    for (let i = 0; i < 10; i++) {
      ctx.beginPath();
      ctx.moveTo(px - radius, py - radius + 20 * i);
      ctx.bezierCurveTo(px - 60, py - 12 + 13 * i, px + 51, py - 40 + 15 * i, px + radius, py - 120 + 20 * i);
      ctx.stroke();
    }
    ctx.restore();

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    traceRoad(ctx);
    for (const [width, color] of [[track.width + 16, '#211d36'], [track.width + 5, track.color], [track.width, '#272641']]) {
      ctx.lineWidth = width;
      ctx.strokeStyle = color;
      ctx.stroke();
    }
    ctx.setLineDash([3, 14]);
    ctx.strokeStyle = '#d5cdec47';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = '600 14px system-ui';
    ctx.fillStyle = '#e8dffd';
    ctx.textAlign = 'center';
    ctx.fillText(trackSelect.options[trackSelect.selectedIndex].text, px, py + 5);

    for (const [gate, offset] of track.gateOffsets.entries()) {
      const { x, y, angle } = positionAt(offset);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = gate === 0 ? '#fff8ee' : '#a7a0c86b';
      ctx.lineWidth = gate === 0 ? 4 : 1.25;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(0, -track.width / 2);
      ctx.lineTo(0, track.width / 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  function updateHud(message = hint) {
    const values = {
      lap: Math.min(lap, 2) + ' / 2',
      speed: Math.round(ship.speed) + ' km/sa',
      time: formatTime(elapsed),
      best: record === null ? '—' : formatTime(record),
      hint: message,
    };
    for (const [name, node] of Object.entries(hud)) {
      if (node.textContent !== values[name]) node.textContent = values[name];
    }
    hint = message;
  }

  function reset() {
    track = tracks[trackSelect.selectedIndex];
    road = sample(track.points);
    ship = { ...positionAt(0), speed: 0, heading: positionAt(0).angle };
    nextGate = 1;
    lap = 1;
    elapsed = 0;
    record = readRecord(recordKey());
    trail = [];
    gateFlash = 0;
    onTrack = true;
    recoverButton.disabled = true;
    drawScenery();
    updateHud('İlk ışıklı kapıya doğru ilerle.');
  }

  function passedGate(previous, target) {
    const fx = Math.cos(target.angle);
    const fy = Math.sin(target.angle);
    const front = (ship.x - target.x) * fx + (ship.y - target.y) * fy;
    const behind = (previous.x - target.x) * fx + (previous.y - target.y) * fy;
    if (behind > 0 || front <= 0) return false;
    const fraction = -behind / (front - behind);
    const crossedX = previous.x + (ship.x - previous.x) * fraction;
    const crossedY = previous.y + (ship.y - previous.y) * fraction;
    return Math.abs((crossedX - target.x) * -fy + (crossedY - target.y) * fx) <= track.width / 2 + 2;
  }

  function step(dt, has, finish) {
    elapsed += dt;
    recoverButton.disabled = false;
    gateFlash = Math.max(0, gateFlash - dt);
    const steering = Number(has('right')) - Number(has('left'));
    const drifting = has('drift') && ship.speed > 50;
    const limit = onTrack ? 238 : 79;
    const acceleration = has('brake') ? -300 : has('gas') ? 144 : -76;
    ship.speed = clamp(ship.speed + (ship.speed > limit ? -280 : acceleration) * dt, 0, 238);
    if (ship.speed > 1) {
      ship.angle += steering * (drifting ? 3.85 : 3.35) * dt * Math.min(1, ship.speed / 59);
    }
    const angleDifference = Math.atan2(Math.sin(ship.angle - ship.heading), Math.cos(ship.angle - ship.heading));
    ship.heading += angleDifference * Math.min(1, dt * (drifting ? 3.8 : 18));
    const previous = { x: ship.x, y: ship.y };
    ship.x = clamp(ship.x + Math.cos(ship.heading) * ship.speed * dt, 12, 788);
    ship.y = clamp(ship.y + Math.sin(ship.heading) * ship.speed * dt, 12, 468);
    onTrack = road.some(point => (point.x - ship.x) ** 2 + (point.y - ship.y) ** 2 <= (track.width / 2 + 1) ** 2);

    if (ship.speed > 12) trail.push({ ...previous, age: 0, drift: drifting });
    for (const mark of trail) mark.age += dt;
    trail = trail.filter(mark => mark.age < .42).slice(-38);

    if (passedGate(previous, positionAt(track.gateOffsets[nextGate]))) {
      if (nextGate === 0) lap++;
      nextGate = (nextGate + 1) % track.gateOffsets.length;
      gateFlash = .8;
    }
    const message = !onTrack ? 'Yol dışındasın. Piste geri dön.' :
      lap === 2 && nextGate === 1 ? 'Son tur!' :
      'Sıradaki kapı ' + (nextGate || track.gateOffsets.length) + ' / ' + track.gateOffsets.length;
    updateHud(message);

    if (lap > 2) {
      const personalBest = record === null || elapsed < record;
      if (personalBest) {
        record = elapsed;
        saveRecord(recordKey(), elapsed);
        updateHud('Yeni pist rekoru!');
      }
      recoverButton.disabled = true;
      finish('Finiş!', 'İki turu ' + formatTime(elapsed) + ' içinde tamamladın.' + (personalBest ? ' Yeni rekor!' : ''));
    }
  }

  function draw(ctx) {
    ctx.drawImage(scenery, 0, 0);
    const gate = positionAt(track.gateOffsets[nextGate]);
    ctx.save();
    ctx.translate(gate.x, gate.y);
    ctx.rotate(gate.angle);
    ctx.shadowColor = track.color;
    ctx.shadowBlur = 15;
    ctx.fillStyle = gateFlash > 0 ? '#fff5d8' : track.color;
    ctx.fillRect(-2, -track.width / 2, 4, track.width);
    for (const y of [-track.width / 2, track.width / 2]) {
      ctx.beginPath();
      ctx.arc(0, y, 6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    for (const mark of trail) {
      ctx.globalAlpha = (1 - mark.age / .42) * .55;
      ctx.fillStyle = mark.drift ? '#ff9dbc' : '#83efff';
      ctx.beginPath();
      ctx.arc(mark.x, mark.y, 1 + mark.age * 6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.save();
    ctx.translate(ship.x, ship.y);
    ctx.rotate(ship.angle);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#342748';
    ctx.fillStyle = '#f8eeff';
    ctx.beginPath();
    ctx.moveTo(18, 0);
    ctx.lineTo(-12, -11);
    ctx.lineTo(-8, 0);
    ctx.lineTo(-12, 11);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#9f80ec';
    ctx.beginPath();
    ctx.moveTo(9, 0);
    ctx.lineTo(-5, -4);
    ctx.lineTo(-5, 4);
    ctx.fill();
    ctx.restore();
  }

  const arcade = createArcade({
    keys, reset, step, draw,
    introduction: { title: 'Pist hazır', copy: 'İki tur boyunca ışıklı kapıları sırayla geç.' },
  });
  trackSelect.addEventListener('change', arcade.prepare);
  recoverButton.addEventListener('click', () => {
    const cleared = (nextGate + track.gateOffsets.length - 1) % track.gateOffsets.length;
    const offset = (track.gateOffsets[cleared] + 1) % road.length;
    ship = { ...positionAt(offset), speed: 0, heading: positionAt(offset).angle };
    elapsed += 3;
    onTrack = true;
    trail = [];
    updateHud('Piste döndün. Sürene 3 saniye eklendi.');
    draw(byId('game').getContext('2d'));
    byId('game').focus({ preventScroll: true });
  });
})();
