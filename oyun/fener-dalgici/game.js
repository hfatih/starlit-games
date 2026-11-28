(() => {
  const { byId, createArcade, readRecord, saveRecord } = Starlit;
  const routes = [
    {
      pressure: 0.69,
      pearls: [[178, 204], [370, 390], [590, 255], [703, 410]],
      vents: [270, 624],
      jellies: [[399, 226, 95, 18, 0.9], [575, 350, 93, 24, 1.08]],
      rock: [[135, 325, 57, 24], [490, 290, 54, 22]],
    },
    {
      pressure: 0.84,
      pearls: [[117, 310], [257, 409], [483, 243], [568, 410], [722, 172]],
      vents: [185, 678],
      jellies: [[207, 213, 102, 23, 1.25], [459, 359, 115, 30, 1.1], [628, 255, 90, 47, 1.35]],
      rock: [[290, 285, 72, 24], [614, 330, 70, 26], [447, 410, 40, 24]],
    },
    {
      pressure: 1,
      pearls: [[100, 244], [169, 417], [323, 300], [470, 421], [620, 210], [724, 397]],
      vents: [239, 550],
      jellies: [[174, 261, 95, 35, 1.35], [357, 166, 87, 30, 1.4], [493, 325, 100, 45, 1.5], [682, 335, 61, 48, 1.55]],
      rock: [[203, 340, 41, 27], [411, 255, 56, 22], [622, 383, 60, 22]],
    },
  ];
  const route = byId('route');
  const hud = { air: byId('air'), pearls: byId('pearls'), time: byId('time'), best: byId('best'), hint: byId('hint') };
  const keys = {
    ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
    ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down',
  };
  const background = document.createElement('canvas');
  background.width = 800;
  background.height = 480;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const recordKey = () => 'fener:' + route.selectedIndex;
  const formatTime = seconds => seconds.toFixed(1).replace('.', ',') + ' sn';
  let map, diver, pearls, found, air, elapsed, protection, record, notice, noticeUntil;

  function updateHud(message) {
    const values = {
      air: '%' + Math.ceil(air),
      pearls: found + ' / ' + pearls.length,
      time: formatTime(elapsed),
      best: record === null ? '—' : formatTime(record),
      hint: message,
    };
    for (const [name, node] of Object.entries(hud)) {
      if (node.textContent !== values[name]) node.textContent = values[name];
    }
  }

  function carveBackground() {
    const ctx = background.getContext('2d');
    const water = ctx.createLinearGradient(0, 0, 0, 480);
    water.addColorStop(0, '#367f91');
    water.addColorStop(0.18, '#164351');
    water.addColorStop(0.65, '#102c3b');
    water.addColorStop(1, '#0b1724');
    ctx.fillStyle = water;
    ctx.fillRect(0, 0, 800, 480);
    ctx.fillStyle = '#79d7df19';
    for (let i = 0; i < 8; i++) {
      const x = 12 + i * 117;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 38, 0);
      ctx.lineTo(x + 170, 304 - (i % 3) * 53);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#78e7d833';
    for (let i = 0; i < 185; i++) {
      const x = (i * 233 + 7) % 800;
      const y = (i * 97 + 21) % 478;
      ctx.fillRect(x, y, i % 7 ? 1 : 2, i % 7 ? 1 : 2);
    }

    ctx.fillStyle = '#142532';
    ctx.strokeStyle = '#355a61';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 480);
    for (let x = 0; x <= 800; x += 20) {
      ctx.lineTo(x, 462 - Math.sin(x * .02) * 7 - Math.cos(x * .04) * 5);
    }
    ctx.lineTo(800, 480);
    ctx.fill();
    ctx.stroke();

    for (const [x, y, width, height] of map.rock) {
      const color = ctx.createLinearGradient(0, y - height, 0, y + height);
      color.addColorStop(0, '#426369');
      color.addColorStop(1, '#152836');
      ctx.fillStyle = color;
      ctx.strokeStyle = '#294954';
      ctx.beginPath();
      ctx.ellipse(x, y, width, height, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  function reset() {
    map = routes[route.selectedIndex];
    diver = { x: 96, y: 62, angle: 0, vx: 0, vy: 0 };
    pearls = map.pearls.map(([x, y]) => ({ x, y, seen: false, taken: false }));
    found = 0;
    air = 100;
    elapsed = 0;
    protection = 0;
    notice = '';
    noticeUntil = 0;
    record = readRecord(recordKey());
    carveBackground();
    updateHud('İncileri bulmak için yüzeyin altına dal.');
  }

  function jellyAt(parameters, index) {
    const [x, y, width, height, speed] = parameters;
    return {
      x: x + Math.sin(elapsed * speed + index * 2) * width,
      y: y + Math.cos(elapsed * speed * 0.8 + index) * height,
    };
  }

  function step(dt, has, finish) {
    elapsed += dt;
    protection = Math.max(0, protection - dt);
    const horizontal = Number(has('right')) - Number(has('left'));
    const vertical = Number(has('down')) - Number(has('up'));
    const length = Math.hypot(horizontal, vertical) || 1;
    const ease = 1 - Math.exp(-dt * 9);
    diver.vx += (horizontal * 179 / length - diver.vx) * ease;
    diver.vy += (vertical * 179 / length - diver.vy) * ease;
    if (horizontal || vertical) diver.angle = Math.atan2(vertical, horizontal);

    const nextX = clamp(diver.x + diver.vx * dt, 18, 782);
    const nextY = clamp(diver.y + diver.vy * dt, 24, 445);
    function clear(x, y) {
      return map.rock.every(([rx, ry, rw, rh]) => ((x - rx) / (rw + 10)) ** 2 + ((y - ry) / (rh + 10)) ** 2 >= 1);
    }
    if (clear(nextX, diver.y)) diver.x = nextX;
    if (clear(diver.x, nextY)) diver.y = nextY;

    const atSurface = diver.y < 77;
    const inVent = diver.y > 135 && map.vents.some(x => Math.abs(diver.x - x) < 27);
    air = clamp(air + dt * (atSurface ? 46 : inVent ? 24 : -(2.9 + diver.y / 325 + map.pressure)), 0, 100);
    let bumped = false;
    if (protection === 0 && map.jellies.some((jelly, index) => distance(diver, jellyAt(jelly, index)) < 30)) {
      air = Math.max(0, air - 18);
      protection = 1.35;
      bumped = true;
    }

    let collected = false;
    for (const pearl of pearls) {
      if (pearl.taken) continue;
      const difference = Math.atan2(pearl.y - diver.y, pearl.x - diver.x) - diver.angle;
      const gap = distance(diver, pearl);
      if (gap < 34 || (gap < 136 && Math.cos(difference) > 0.87)) pearl.seen = true;
      if (gap < 23) {
        pearl.taken = true;
        found++;
        collected = true;
      }
    }

    if (bumped || collected) {
      notice = bumped ? 'Denizanası! Tüpünden hava kaybettin.' : 'İnci toplandı.';
      noticeUntil = elapsed + 1.65;
    }
    let message = 'İncileri aramaya devam et.';
    if (found === pearls.length) message = 'Tüm inciler sende. Yüzeye dön!';
    else if (air < 27 && !atSurface && !inVent) message = 'Havan azaldı. Bir hava sütununa veya yüzeye git.';
    else if (inVent || atSurface) message = air < 100 ? 'Tüpün doluyor.' : 'Tüpün dolu. Yeni bir dalışa hazır.';
    else if (elapsed < noticeUntil) message = notice;
    updateHud(message);

    if (air <= 0) {
      finish('Hava tükendi', found + ' inci topladın. Bir sonraki dalışta hava sütunlarından yararlan.');
    } else if (found === pearls.length && atSurface) {
      const personalBest = record === null || elapsed < record;
      if (personalBest) {
        record = elapsed;
        saveRecord(recordKey(), elapsed);
        updateHud('Yeni dalış rekoru!');
      }
      finish('Dalış tamamlandı', 'Bütün incilerle ' + formatTime(elapsed) + ' içinde yüzeye çıktın.' + (personalBest ? ' Yeni rekor!' : ''));
    }
  }

  function draw(ctx) {
    ctx.drawImage(background, 0, 0);
    ctx.strokeStyle = '#8be2db88';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= 800; x += 8) {
      ctx.lineTo(x, 77 + Math.sin(x / 28 + elapsed * 2.2) * 3);
    }
    ctx.stroke();

    for (const x of map.vents) {
      const beam = ctx.createLinearGradient(0, 135, 0, 470);
      beam.addColorStop(0, '#4de7bc00');
      beam.addColorStop(1, '#4de7bc2a');
      ctx.fillStyle = beam;
      ctx.fillRect(x - 26, 135, 52, 335);
      for (let i = 0; i < 11; i++) {
        const drift = 468 - (i * 31 + elapsed * (41 + i % 4 * 4)) % 333;
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = '#8df8d8a8';
        ctx.beginPath();
        ctx.arc(x + Math.cos(i * 8 + elapsed) * 21, drift, 2 + i % 4, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    ctx.save();
    ctx.translate(diver.x, diver.y);
    ctx.rotate(diver.angle);
    const light = ctx.createLinearGradient(14, 0, 144, 0);
    light.addColorStop(0, '#fff3ad99');
    light.addColorStop(1, '#fff3ad04');
    ctx.fillStyle = light;
    ctx.beginPath();
    ctx.moveTo(12, -5);
    ctx.lineTo(135, -68);
    ctx.quadraticCurveTo(164, 0, 135, 68);
    ctx.lineTo(12, 5);
    ctx.fill();
    ctx.restore();

    for (const pearl of pearls) {
      if (pearl.taken) continue;
      ctx.save();
      ctx.translate(pearl.x, pearl.y);
      ctx.strokeStyle = pearl.seen ? '#ffe6b3' : '#72bdc37a';
      ctx.lineWidth = pearl.seen ? 2.5 : 1;
      ctx.beginPath();
      ctx.arc(0, 0, pearl.seen ? 11 : 5 + Math.sin(elapsed * 3 + pearl.x) * 2, 0, Math.PI * 2);
      ctx.stroke();
      if (pearl.seen) {
        ctx.fillStyle = '#fff4d2';
        ctx.beginPath();
        ctx.arc(-1, -1, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    for (const [index, jelly] of map.jellies.entries()) {
      const { x, y } = jellyAt(jelly, index);
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = '#f696a4d9';
      ctx.strokeStyle = '#ffd1cf';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 17 + Math.sin(elapsed * 3 + index) * 2, 13, 0, Math.PI, Math.PI * 2);
      ctx.quadraticCurveTo(0, 10, -17, 0);
      ctx.fill();
      ctx.stroke();
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.moveTo(i * 5, 3);
        ctx.quadraticCurveTo(i * 6 + Math.sin(elapsed * 6 + i) * 9, 13, i * 7, 20 + i % 2 * 4);
        ctx.stroke();
      }
      ctx.restore();
    }

    ctx.save();
    ctx.translate(diver.x, diver.y);
    ctx.rotate(diver.angle);
    ctx.globalAlpha = protection && Math.sin(elapsed * 28) < 0 ? 0.42 : 1;
    ctx.fillStyle = '#ffc47d';
    ctx.strokeStyle = '#291e28';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-15, -8, 21, 16, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#86d3d2';
    ctx.beginPath();
    ctx.arc(8, 0, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fff5c2';
    ctx.fillRect(13, -3, 8, 6);
    ctx.fillStyle = '#df795f';
    for (const y of [-7, 3]) ctx.fillRect(-23, y, 11 + Math.sin(elapsed * 15) * 3, 4);
    ctx.restore();
  }

  const arcade = createArcade({
    keys, reset, step, draw,
    introduction: { title: 'Dalışa hazır mısın?', copy: 'İncileri topla ve havan bitmeden yüzeye çık.' },
  });
  route.addEventListener('change', arcade.prepare);
})();
