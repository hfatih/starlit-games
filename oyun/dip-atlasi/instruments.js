'use strict';

const Instruments = (() => {
  const names = ['Pes', 'Orta', 'Tiz'];
  const symbols = ['●', '◆', '▲'];
  const directions = [
    [-1, 0],
    [0, 1],
    [1, 0],
    [0, -1],
  ];
  const pairs = (tile) =>
    tile.straight ? [tile.r % 2, (tile.r % 2) + 2] : [tile.r, (tile.r + 1) % 4];
  function pipes(alt) {
    const route = alt ? [6, 3, 4, 7, 8, 5, 2] : [0, 1, 4, 3, 6, 7, 8];
    const tiles = Array.from({ length: 9 }, (_, i) => ({ straight: i % 3 === 0, r: (i + 1) % 4 }));
    const side = (from, to) =>
      to === from - 3 ? 0 : to === from + 1 ? 1 : to === from + 3 ? 2 : 3;
    route.forEach((v, i) => {
      const a = i ? side(v, route[i - 1]) : 3,
        b = i + 1 < route.length ? side(v, route[i + 1]) : 1;
      const straight = (a + 2) % 4 === b,
        r = straight ? a % 2 : (a + 1) % 4 === b ? a : b;
      tiles[v] = { straight, r: (r + (i % 3 === 0 ? 1 : i % 3 === 1 ? 0 : 2)) % 4 };
    });
    return { tiles, start: route[0], exit: route[route.length - 1] };
  }
  function trace(p) {
    const lit = [],
      seen = new Set();
    let at = p.start,
      from = 3;
    while (true) {
      const tile = p.tiles[at],
        ds = pairs(tile);
      if (!ds.includes(from) || seen.has(at)) return { lit, ok: false };
      seen.add(at);
      lit.push(at);
      const next = ds.find((d) => d !== from);
      if (at === p.exit && next === 1) return { lit, ok: true };
      const [dy, dx] = directions[next],
        r = Math.floor(at / 3) + dy,
        c = (at % 3) + dx;
      if (r < 0 || r > 2 || c < 0 || c > 2) return { lit, ok: false };
      at = r * 3 + c;
      from = (next + 2) % 4;
    }
  }
  function wave(canvas, current, goal) {
    const c = canvas.getContext('2d'),
      w = (canvas.width = 560),
      h = (canvas.height = 105);
    c.fillStyle = '#102a31';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#34504f';
    c.lineWidth = 1;
    for (let x = 0; x < w; x += 28) {
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x, h);
      c.stroke();
    }
    for (let y = 10; y < h; y += 21) {
      c.beginPath();
      c.moveTo(0, y);
      c.lineTo(w, y);
      c.stroke();
    }
    [goal, current].forEach(([freq, phase], i) => {
      c.strokeStyle = i ? '#efb775' : '#9dd6bc';
      c.lineWidth = i ? 2 : 3;
      c.setLineDash(i ? [] : [5, 4]);
      c.beginPath();
      for (let x = 0; x < w; x += 2) {
        const y = h / 2 + Math.sin((x / w) * Math.PI * 2 * freq + (phase * Math.PI) / 3) * 31;
        if (x === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.stroke();
    });
    c.setLineDash([]);
  }
  function map(canvas, p, objects, waypoint) {
    const c = canvas.getContext('2d'),
      w = (canvas.width = 700),
      h = (canvas.height = 237),
      d = p.dive,
      s = Atlas.sites[d.site];
    const sx = (x) => 20 + (x / s.length) * (w - 42),
      sy = (y) => 13 + (y / 850) * (h - 28);
    c.fillStyle = '#112d35';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#2d4b4e';
    c.lineWidth = 1;
    for (let x = 20; x < w; x += 56) {
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x, h);
      c.stroke();
    }
    for (let y = 15; y < h; y += 35) {
      c.beginPath();
      c.moveTo(0, y);
      c.lineTo(w, y);
      c.stroke();
    }
    c.fillStyle = '#42635855';
    for (const n of d.charted) c.fillRect(sx(n * 170), 0, sx(170) - sx(0), h);
    c.beginPath();
    c.moveTo(sx(0), h);
    for (let x = 0; x <= s.length + 15; x += 15) c.lineTo(sx(x), sy(Expedition.ground(s, x)));
    c.lineTo(w - 18, h);
    c.closePath();
    c.fillStyle = '#32534e';
    c.fill();
    c.strokeStyle = '#7e9c83';
    c.stroke();
    for (const o of objects) {
      if (!d.seen.includes(o.id) || d.taken.includes(o.id)) continue;
      const x = sx(o.x),
        y = sy(o.y);
      c.fillStyle =
        o.type === 'dock'
          ? '#d8e6c1'
          : o.type === 'relay' || o.type === 'core'
            ? '#f1b775'
            : '#90c9bb';
      c.fillRect(x - 3, y - 3, 6, 6);
    }
    const obj = Expedition.target(d, objects);
    const xx = sx(obj.x),
      yy = sy(obj.y);
    c.strokeStyle = '#f3c482';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(xx, yy, 8, 0, Math.PI * 2);
    c.stroke();
    if (waypoint) {
      c.strokeStyle = '#9bdcd0';
      c.lineWidth = 2;
      c.strokeRect(sx(waypoint.x) - 6, sy(waypoint.y) - 6, 12, 12);
    }
    const a = Expedition.pilot(d);
    c.beginPath();
    const px = sx(a.x),
      py = sy(a.y);
    c.moveTo(px + 7 * a.face, py);
    c.lineTo(px - 5 * a.face, py - 5);
    c.lineTo(px - 5 * a.face, py + 5);
    c.closePath();
    c.fillStyle = '#fff3ce';
    c.fill();
  }
  function direction(a, b) {
    const angle = Math.atan2(b.y - a.y, b.x - a.x);
    const oct = (Math.round(angle / (Math.PI / 4)) + 8) % 8;
    return ['→', '↘', '↓', '↙', '←', '↖', '↑', '↗'][oct];
  }
  const audio = (() => {
    let ac = null,
      master = null,
      drone = null,
      mute = false;
    function awaken() {
      if (mute) return;
      try {
        if (!ac) {
          ac = new (window.AudioContext || window.webkitAudioContext)();
          master = ac.createGain();
          master.gain.value = 0.42;
          master.connect(ac.destination);
          drone = ac.createGain();
          drone.gain.value = 0;
          drone.connect(master);
          for (const hz of [51, 76.5]) {
            const o = ac.createOscillator();
            o.type = 'sine';
            o.frequency.value = hz;
            o.connect(drone);
            o.start();
          }
        }
        if (ac.state === 'suspended') ac.resume().catch(() => {});
      } catch {}
    }
    function tone(hz, end, len = 0.23, volume = 0.19, delay = 0, shape = 'sine') {
      if (!ac || mute) return;
      const t = ac.currentTime + delay,
        o = ac.createOscillator(),
        g = ac.createGain();
      o.type = shape;
      o.frequency.setValueAtTime(hz, t);
      o.frequency.exponentialRampToValueAtTime(end, t + len);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(volume, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + len);
      o.connect(g);
      g.connect(master);
      o.start(t);
      o.stop(t + len + 0.03);
      o.onended = () => {
        o.disconnect();
        g.disconnect();
      };
    }
    function cue(name, num = 0) {
      if (name === 'ping') {
        tone(790, 590, 0.75, 0.21);
        tone(780, 580, 0.48, 0.06, 0.24);
      } else if (name === 'note') {
        const hz = [196, 293.66, 392][num];
        tone(hz, hz, 0.45, 0.3);
      } else if (name === 'success') {
        [196, 246.94, 293.66, 392].forEach((h, i) => tone(h, h, 0.6, 0.15, i * 0.12));
      } else if (name === 'error') tone(145, 83, 0.32, 0.17);
      else if (name === 'robot') tone(310, 140, 0.28, 0.13, 0, 'triangle');
      else tone(420, 550, 0.14, 0.11);
    }
    function active(v) {
      if (drone && ac) drone.gain.setTargetAtTime(v && !mute ? 0.048 : 0, ac.currentTime, 0.16);
    }
    function setMute(v) {
      mute = v;
      if (master) master.gain.setTargetAtTime(v ? 0 : 0.42, ac.currentTime, 0.08);
    }
    return { awaken, cue, active, setMute };
  })();
  return { pipes, trace, pairs, names, symbols, wave, map, direction, audio };
})();
