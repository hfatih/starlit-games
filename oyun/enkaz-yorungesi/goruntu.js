'use strict';
const EnkazGoruntu = (() => {
  const V = EnkazVeri,
    U = EnkazUcus;
  const asset = (name) =>
    (typeof EnkazGomulu === 'object' && EnkazGomulu[name]) || 'varlik/' + name;
  let engine,
    boot,
    scene,
    world = null,
    ship,
    pods,
    rocks,
    fg,
    dockRing,
    frameFn,
    markFn,
    wanted = null,
    background,
    labels = [];
  function texture(sc, key, size, draw) {
    if (sc.textures.exists(key)) return;
    const tex = sc.textures.createCanvas(key, size, size),
      c = tex.getContext();
    c.translate(size / 2, size / 2);
    draw(c);
    tex.refresh();
  }
  function textures(sc) {
    for (let k = 0; k < 5; k++)
      texture(sc, 'kaya' + k, 104, (c) => {
        const rng = V.rng(71 + k * 417);
        const stone = ['#9e8b78', '#83919e', '#ac9485', '#737d91', '#8c9a98'][k];
        c.beginPath();
        for (let i = 0; i < 13; i++) {
          const a = (i * Math.PI * 2) / 13,
            r = 34 + rng() * 11;
          const x = Math.cos(a) * r,
            y = Math.sin(a) * r;
          i ? c.lineTo(x, y) : c.moveTo(x, y);
        }
        c.closePath();
        c.save();
        c.clip();
        const g = c.createLinearGradient(-32, -36, 33, 36);
        g.addColorStop(0, '#ced0be');
        g.addColorStop(0.42, stone);
        g.addColorStop(1, '#202232');
        c.fillStyle = g;
        c.fillRect(-53, -53, 106, 106);
        for (let i = 0; i < 28; i++) {
          const x = rng() * 88 - 44,
            y = rng() * 88 - 44,
            r = rng() * 8 + 1;
          c.fillStyle = '#10162355';
          c.beginPath();
          c.ellipse(x, y, r, r * 0.62, 0.3, 0, Math.PI * 2);
          c.fill();
          c.strokeStyle = '#f7e0c54a';
          c.lineWidth = 0.8;
          c.beginPath();
          c.arc(x, y, r, 0.15, 2.6);
          c.stroke();
        }
        c.restore();
      });
    for (let k = 0; k < 2; k++)
      texture(sc, 'kapsul' + k, 84, (c) => {
        const col = k ? '#ffbb78' : '#87dfd4';
        c.rotate(-0.17);
        c.fillStyle = '#121c29';
        c.strokeStyle = col;
        c.lineWidth = 2.5;
        c.beginPath();
        c.roundRect(-26, -18, 52, 36, 7);
        c.fill();
        c.stroke();
        c.fillStyle = '#394655';
        c.fillRect(-21, -13, 42, 26);
        c.fillStyle = col;
        for (const x of [-19, 12]) {
          c.fillRect(x, -18, 6, 36);
        }
        c.fillStyle = '#d9e1d9';
        c.fillRect(-9, -8, 18, 16);
        c.fillStyle = '#334758';
        c.fillRect(-6, -4, 12, 8);
        c.fillStyle = '#fff3bd';
        c.fillRect(-3, -2, 6, 4);
        c.lineWidth = 2;
        c.strokeStyle = '#ccd0c0';
        c.strokeRect(-32, -5, 6, 10);
      });
    texture(sc, 'liman', 224, (c) => {
      for (let i = 0; i < 4; i++) {
        c.save();
        c.rotate((Math.PI * i) / 2 + 0.4);
        c.fillStyle = '#707e89';
        c.fillRect(25, -4, 62, 8);
        c.fillStyle = '#263c55';
        c.strokeStyle = '#6f91a6';
        c.lineWidth = 2;
        c.fillRect(58, -14, 40, 28);
        c.strokeRect(58, -14, 40, 28);
        c.lineWidth = 1;
        for (let n = 64; n < 97; n += 7) {
          c.beginPath();
          c.moveTo(n, -14);
          c.lineTo(n, 14);
          c.stroke();
        }
        c.fillRect(45, -9, 7, 18);
        c.restore();
      }
      const circle = (r, color) => {
        c.fillStyle = color;
        c.beginPath();
        c.arc(0, 0, r, 0, Math.PI * 2);
        c.fill();
      };
      circle(46, '#273447');
      circle(40, '#93a7ab');
      circle(34, '#152332');
      c.strokeStyle = '#f2b76f';
      c.lineWidth = 3;
      c.setLineDash([9, 4]);
      c.beginPath();
      c.arc(0, 0, 29, 0, Math.PI * 2);
      c.stroke();
      c.setLineDash([]);
      circle(18, '#476878');
      circle(10, '#99ddd8');
      circle(5, '#d9ffff');
    });
  }
  function urlImage(sc, key, name) {
    sc.load.image(key, asset(name));
  }
  async function init(tick, onPoint) {
    frameFn = tick;
    markFn = onPoint;
    if (boot) return boot;
    boot = new Promise((resolve, reject) => {
      class Flight extends Phaser.Scene {
        preload() {
          for (let i = 0; i < 4; i++) urlImage(this, 'z' + i, 'sektor-' + (i + 1) + '.webp');
          for (let i = 0; i < 3; i++) urlImage(this, 'g' + i, 'gemi-' + (i + 1) + '.png');
          this.load.on('loaderror', (f) => reject(Error('Görsel yüklenemedi: ' + f.key)));
        }
        create() {
          scene = this;
          textures(this);
          this.input.on('pointerdown', (p) => {
            if (!world) return;
            const pos = this.cameras.main.getWorldPoint(p.x, p.y);
            markFn(pos.x, pos.y);
          });
          resolve();
        }
        update(_, delta) {
          if (!world) return;
          frameFn(Math.min(0.12, delta / 1000));
          if (world && wanted) paint(wanted);
        }
      }
      try {
        engine = new Phaser.Game({
          type: Phaser.CANVAS,
          parent: 'surface',
          width: 800,
          height: 500,
          backgroundColor: '#060e1b',
          banner: false,
          audio: { noAudio: true },
          loader: { imageLoadType: 'HTMLImageElement' },
          scale: { mode: Phaser.Scale.RESIZE, autoCenter: Phaser.Scale.NO_CENTER },
          render: { antialias: true },
          fps: { target: 60 },
          scene: Flight,
        });
      } catch (e) {
        reject(e);
      }
    }).catch((e) => {
      world = null;
      scene = null;
      engine?.destroy(true);
      engine = null;
      boot = null;
      throw e;
    });
    return boot;
  }
  function open(s) {
    if (!scene) return;
    scene.children.removeAll(true);
    world = s.m;
    wanted = s;
    const m = s.m,
      g = scene.add.graphics();
    background = scene.add
      .image(0, 0, 'z' + m.zone)
      .setOrigin(0, 0)
      .setDisplaySize(m.w, m.h)
      .setDepth(-4);
    scene.add.rectangle(m.w / 2, m.h / 2, m.w, m.h, 0x060c18, 0.29).setDepth(-3);
    const rng = V.rng(m.id + 111);
    for (let i = 0; i < 230; i++) {
      g.fillStyle(i % 5 ? 0xdfeeff : 0xf0b77c, 0.2 + rng() * 0.6);
      g.fillCircle(rng() * m.w, rng() * m.h, 0.55 + rng() * 1.05);
    }
    g.lineStyle(1, 0xadd4df, 0.13);
    g.strokeRect(10, 10, m.w - 20, m.h - 20);
    const d = m.dock;
    g.fillStyle(0x7ce6c9, 0.075);
    g.fillCircle(d.x, d.y, d.r);
    g.lineStyle(1.5, 0x86dcc7, 0.65);
    g.strokeCircle(d.x, d.y, d.r);
    g.lineStyle(1, 0x8ae9d1, 0.24);
    g.strokeCircle(d.x, d.y, d.r - 7);
    dockRing = scene.add.image(d.x, d.y, 'liman').setDisplaySize(97, 97);
    rocks = m.rocks.map((r) =>
      scene.add.image(r.x, r.y, 'kaya' + r.skin).setDisplaySize(r.r * 2.35, r.r * 2.35),
    );
    pods = s.pods.map((p) =>
      scene.add
        .image(p.x, p.y, 'kapsul' + (p.heavy ? 1 : 0))
        .setDisplaySize(p.heavy ? 51 : 44, p.heavy ? 51 : 44),
    );
    ship = scene.add
      .image(s.x, s.y, 'g' + s.ship)
      .setDisplaySize(72, 72)
      .setDepth(4);
    fg = scene.add.graphics().setDepth(3);
    labels = [
      scene.add
        .text(d.x, d.y + d.r + 2, 'AKTARMA LİMANI', {
          fontFamily: 'Barlow, sans-serif',
          fontSize: '13px',
          color: '#aeecdc',
          backgroundColor: '#132029',
        })
        .setOrigin(0.5, 0),
    ];
    labels.push(
      ...s.pods.map((p, i) =>
        scene.add
          .text(
            p.x,
            p.y - 29,
            String(i + 1).padStart(2, '0') + ' / ' + (p.seen ? p.name : 'Zayıf sinyal'),
            {
              fontFamily: 'Barlow, sans-serif',
              fontSize: '13px',
              color: '#f5dfbe',
              backgroundColor: '#15202a',
            },
          )
          .setOrigin(0.5, 0.5)
          .setDepth(5),
      ),
    );
    scene.cameras.main.setBounds(0, 0, m.w, m.h);
    engine.scale.refresh();
    paint(s);
  }
  function ring(g, x, y, r, col, alpha = 1, line = 2) {
    g.lineStyle(line, col, alpha);
    g.strokeCircle(x, y, r);
  }
  function paint(s) {
    if (!world) return;
    const m = s.m,
      camera = scene.cameras.main,
      g = fg,
      t = s.t;
    const zoom = V.clamp(Math.min(engine.scale.width / 775, engine.scale.height / 490), 0.51, 1.22);
    camera.setZoom(zoom);
    camera.centerOn(s.x, s.y);
    ship.setPosition(s.x, s.y).setRotation(s.angle);
    dockRing.rotation = t * 0.065;
    g.clear();
    const rs = U.rocksAt(m, t);
    rs.forEach((r, i) => {
      rocks[i].setPosition(r.x, r.y).setRotation(r.phase + t * 0.023);
      if (s.scan > 0.1) {
        ring(g, r.x, r.y, r.r + 6, 0xff976d, 0.5);
        g.lineStyle(1, 0xffaa73, 0.7);
        g.lineBetween(
          r.x,
          r.y,
          r.x + Math.cos(t * r.freq + r.phase) * r.ax,
          r.y - Math.sin(t * r.freq * 0.8 + r.phase) * r.ay,
        );
      }
    });
    s.pods.forEach((p, i) => {
      pods[i].setPosition(p.x, p.y).setVisible(!p.safe && p.seen);
      labels[i + 1]
        .setPosition(p.x, p.y - 29)
        .setVisible(!p.safe)
        .setText(p.seen ? String(i + 1).padStart(2, '0') + ' / ' + p.name : '≈ Zayıf sinyal');
      if (!p.safe) {
        const focus = i === s.target && s.tow < 0;
        if (focus || !p.seen)
          ring(
            g,
            p.x,
            p.y,
            (p.seen ? 28 : 40) + Math.sin(t * 3) * 2,
            p.seen ? 0xf5bf80 : 0xac9bfc,
            0.7,
            1.5,
          );
        if (!p.seen) {
          g.fillStyle(0xb6a7ff, 0.7);
          g.fillCircle(p.x, p.y, 3);
        }
      }
    });
    for (let i = 0; i < m.cells.length; i++)
      if (!s.cells[i]) {
        const cell = m.cells[i];
        ring(g, cell.x, cell.y, 8, 0x75eace, 0.8);
        g.lineStyle(2, 0x9cffe4, 0.9);
        g.lineBetween(cell.x - 4, cell.y, cell.x + 4, cell.y);
        g.lineBetween(cell.x, cell.y - 4, cell.x, cell.y + 4);
      }
    if (m.beacon && !s.survey) {
      const b = m.beacon,
        col = 0xc6a3ff;
      ring(g, b.x, b.y, 13 + Math.sin(t * 3) * 2, col, 0.6, 1);
      g.lineStyle(2, col, 1);
      g.beginPath();
      g.moveTo(b.x, b.y - 8);
      g.lineTo(b.x + 6, b.y);
      g.lineTo(b.x, b.y + 8);
      g.lineTo(b.x - 6, b.y);
      g.closePath();
      g.strokePath();
    }
    if (s.tow >= 0) {
      const p = s.pods[s.tow],
        col = s.stress > 0.72 ? 0xff906e : 0xffcf84;
      g.lineStyle(4, col, 0.2);
      g.lineBetween(s.x, s.y, p.x, p.y);
      g.lineStyle(1.5, col, 0.95);
      const slack = Math.max(0, s.rope - V.distance(s, p)) * 0.35;
      g.beginPath();
      g.moveTo(s.x, s.y);
      for (let i = 1; i <= 8; i++) {
        const k = i / 8;
        g.lineTo(s.x + (p.x - s.x) * k, s.y + (p.y - s.y) * k + slack * Math.sin(k * Math.PI));
      }
      g.strokePath();
    }
    if (s.throttle > 0.06) {
      const ca = Math.cos(s.angle),
        sa = Math.sin(s.angle),
        x = s.x - ca * 24,
        y = s.y - sa * 24,
        amp = (s.boost ? 42 : 23) * s.throttle * (0.86 + 0.14 * Math.sin(t * 47));
      g.fillStyle(s.boost ? 0xffad69 : 0x70d7fc, 0.72);
      g.fillTriangle(x - sa * 5, y + ca * 5, x + sa * 5, y - ca * 5, x - ca * amp, y - sa * amp);
    }
    if (s.grace > 0.45) ring(g, s.x, s.y, 34, 0xffac8b, 0.75);
    if (s.scan > 0)
      ring(
        g,
        s.x,
        s.y,
        (1 - s.scan / 1.6) * (250 + s.mods[2] * 36),
        0x8df3df,
        Math.min(1, s.scan),
        2,
      );
    if (s.waypoint) {
      ring(g, s.waypoint.x, s.waypoint.y, 13, 0x93dcff, 0.9);
      g.lineStyle(1, 0x93dcff, 0.6);
      g.lineBetween(s.waypoint.x - 7, s.waypoint.y, s.waypoint.x + 7, s.waypoint.y);
    }
    if (s.dockProgress > 0)
      ring(g, m.dock.x, m.dock.y, m.dock.r - 13, 0xf6d195, 0.92, 3 + s.dockProgress * 3);
  }
  function setState(s) {
    wanted = s;
  }
  function close() {
    world = null;
    wanted = null;
  }
  function resize() {
    engine?.scale.refresh();
  }
  function radar(canvas, s) {
    const c = canvas.getContext('2d'),
      w = canvas.width,
      h = canvas.height,
      m = s.m,
      sx = (x) => 5 + (x / m.w) * (w - 10),
      sy = (y) => 5 + (y / m.h) * (h - 10);
    c.fillStyle = '#101b29';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#344558';
    c.lineWidth = 1;
    c.strokeRect(1, 1, w - 2, h - 2);
    const dot = (o, color, r) => {
      c.fillStyle = color;
      c.beginPath();
      c.arc(sx(o.x), sy(o.y), r, 0, Math.PI * 2);
      c.fill();
    };
    for (const r of U.rocksAt(m, s.t)) dot(r, '#6b7482', 2);
    dot(m.dock, '#76ddc4', 5);
    if (m.beacon && !s.survey) dot(m.beacon, '#c6a3ff', 4);
    for (const p of s.pods) if (!p.safe) dot(p, p.seen ? '#ffbd71' : '#bcadfa', 3.4);
    dot(s, '#ffffff', 3);
    if (s.waypoint) {
      c.strokeStyle = '#93dcff';
      c.strokeRect(sx(s.waypoint.x) - 3, sy(s.waypoint.y) - 3, 6, 6);
    }
  }
  return { asset, init, open, setState, close, resize, radar };
})();
