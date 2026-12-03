'use strict';
const MakasPano = (() => {
  const { colors, letters } = MakasSahalar,
    K = MakasKule;
  function mount(canvas, onSwitch, onGate, select) {
    const c = canvas.getContext('2d');
    let scene = null,
      raf = 0,
      start = -Infinity,
      lastRect = null,
      sleepers = new Map();
    function point(n, w, h) {
      return [14 + ((w - 28) * n.x) / 100, 14 + ((h - 28) * n.y) / 100];
    }
    function along(a, b, t) {
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t * t * (3 - 2 * t)];
    }
    function track(a, b) {
      c.beginPath();
      c.moveTo(...a);
      const dx = b[0] - a[0];
      c.bezierCurveTo(a[0] + dx * 0.38, a[1], a[0] + dx * 0.62, b[1], ...b);
    }
    function rect(x, y, w, h, r, fill, stroke) {
      c.beginPath();
      c.roundRect(x, y, w, h, r);
      if (fill) {
        c.fillStyle = fill;
        c.fill();
      }
      if (stroke) {
        c.strokeStyle = stroke;
        c.lineWidth = 1;
        c.stroke();
      }
    }
    function label(text, x, y, size, color, align = 'center', bold = true) {
      c.font = (bold ? '600 ' : '') + size + 'px Barlow, sans-serif';
      c.textAlign = align;
      c.textBaseline = 'middle';
      c.fillStyle = color;
      c.fillText(text, x, y);
    }
    function draw(now) {
      if (!scene) return;
      const { job, s, prior, selected, motion } = scene,
        y = MakasSahalar.yards[job.yard],
        w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1),
        cw = Math.round(w * dpr),
        ch = Math.round(h * dpr);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
        sleepers.clear();
      }
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, w, h);
      lastRect = { w, h };
      const coords = y.nodes.map((n) => point(n, w, h)),
        small = w < 500,
        a = s.trains[selected],
        spec = job.trains[selected],
        active = a && a.pos !== -2;
      const path = active ? K.route(y, a.pos === -1 ? y.entry[spec.entry] : a.pos, s.bits) : [],
        route = new Set(path.slice(1).map((n, i) => path[i] + '-' + n)),
        target = active ? spec.target : -1;
      const grid = small ? 20 : 28;
      c.fillStyle = '#88af9c2b';
      for (let i = grid / 2; i < w; i += grid)
        for (let j = grid / 2; j < h; j += grid) c.fillRect(i, j, 1.2, 1.2);
      // Track sleepers run perpendicular to the curve; the two steel rails are stroked over them.
      for (const n of y.nodes) {
        for (const [branch, d] of n.out.entries()) {
          const p = coords[n.id],
            q = coords[d],
            key = n.id + '-' + d,
            selectedPath = route.has(key),
            on = n.lever < 0 || K.bit(s.bits, n.lever) === branch;
          const sk = job.yard + '-' + key;
          let sleep = sleepers.get(sk);
          if (!sleep) {
            sleep = [];
            const count = Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / (small ? 8 : 11));
            for (let i = 1; i < count; i++) {
              const t = i / count,
                at = along(p, q, t),
                b = along(p, q, Math.min(1, t + 0.01)),
                angle = Math.atan2(b[1] - at[1], b[0] - at[0]);
              sleep.push([
                at[0],
                at[1],
                Math.sin(angle) * (small ? 4 : 6),
                Math.cos(angle) * (small ? 4 : 6),
              ]);
            }
            sleepers.set(sk, sleep);
          }
          c.beginPath();
          for (const [x, y, dx, dy] of sleep) {
            c.moveTo(x - dx, y + dy);
            c.lineTo(x + dx, y - dy);
          }
          c.strokeStyle = on ? '#5e766d' : '#3b4b44';
          c.lineWidth = 2;
          c.stroke();
          track(p, q);
          c.lineWidth = small ? 4 : 6;
          c.strokeStyle = selectedPath ? colors[target] : on ? '#829f92' : '#4b6157';
          c.stroke();
          c.lineWidth = small ? 1.5 : 2.5;
          c.strokeStyle = '#15251f';
          c.stroke();
        }
      }
      const elapsed = motion ? Math.max(0, Math.min(1, (now - start) / 480)) : 1,
        part = elapsed * elapsed * (3 - 2 * elapsed);
      for (const n of y.nodes) {
        const [x, v] = coords[n.id];
        if (n.platform >= 0) {
          const p = n.platform,
            col = colors[p],
            ww = small ? 32 : 48,
            hh = small ? 24 : 30;
          if (p === target) {
            rect(x - ww / 2 - 3, v - hh / 2 - 3, ww + 6, hh + 6, 4, null, col);
          }
          rect(x - ww / 2, v - hh / 2, ww, hh, 3, col);
          label(letters[p], x, v, small ? 16 : 20, '#16241e');
          if (!small) label('PERON', x, v - hh / 2 - 12, 11, col);
          continue;
        }
        if (n.lever >= 0) {
          const r = small ? 9 : 12;
          c.beginPath();
          c.arc(x, v, r + 2, 0, Math.PI * 2);
          c.fillStyle = '#12241e';
          c.fill();
          c.beginPath();
          c.arc(x, v, r, 0, Math.PI * 2);
          c.strokeStyle = '#e0c86e';
          c.lineWidth = 2;
          c.stroke();
          label(String(n.lever + 1), x, v + 1, small ? 13 : 16, '#ffe19b');
          continue;
        }
        if (n.gate >= 0) {
          const held = K.bit(s.gates, n.gate),
            col = held ? '#ff9385' : '#78e4aa';
          rect(x - 11, v - 12, 22, 24, 5, '#0d1c16', '#81988d');
          c.beginPath();
          c.arc(x, v, 5, 0, Math.PI * 2);
          c.fillStyle = col;
          c.fill();
          label('G' + (n.gate + 1), x, v + 22, small ? 12 : 14, '#a8c6b8');
          continue;
        }
        const closure = y.closure?.node === n.id;
        if (closure) {
          const closed = K.blocked(job, n.id, s.tick);
          rect(x - 6, v - 6, 12, 12, 2, closed ? '#ee927c' : '#819e8e', '#d2d4aa');
          if (!small) label(y.closure.name, x, v - 17, 11, '#a3bfac');
        } else {
          c.beginPath();
          c.arc(x, v, 2.3, 0, Math.PI * 2);
          c.fillStyle = '#8aa69a';
          c.fill();
        }
      }
      if (y.closure && K.blocked(job, y.closure.node, s.tick)) {
        const [cx, cy] = coords[y.closure.node];
        c.save();
        c.strokeStyle = '#f9a087';
        c.lineWidth = 2;
        c.setLineDash([3, 3]);
        c.beginPath();
        c.arc(cx, cy, small ? 14 : 18, 0, 2 * Math.PI);
        c.stroke();
        c.restore();
      }
      const seen = [];
      for (let i = 0; i < s.trains.length; i++) {
        const tr = s.trains[i],
          old = prior?.trains[i];
        let dest =
          tr.pos >= 0
            ? tr.pos
            : tr.pos === -2 && old?.pos >= 0 && elapsed < 1
              ? y.platform[tr.station]
              : -1;
        if (dest < 0) continue;
        const moving = old && old.pos >= 0 && old.pos !== dest && elapsed < 1;
        const pt = moving ? along(coords[old.pos], coords[dest], part) : coords[dest],
          x = pt[0],
          v = pt[1] - (small ? 17 : 22),
          col = colors[job.trains[i].target],
          width = small ? 29 : 53;
        c.strokeStyle = col;
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(x, v + 5);
        c.lineTo(x, pt[1] - 4);
        c.stroke();
        // The locomotive nose stops just before the signal so the lever remains readable.
        const look = moving
          ? along(coords[old.pos], coords[dest], Math.min(1, part + 0.015))
          : [x + 1, pt[1]];
        const angle = Math.atan2(look[1] - pt[1], look[0] - x);
        c.save();
        c.translate(x, pt[1]);
        c.rotate(angle);
        const k = small ? 0.69 : 1;
        c.scale(k, k);
        c.fillStyle = col + '32';
        c.beginPath();
        c.moveTo(-12, -2);
        c.lineTo(3, -6);
        c.lineTo(3, 3);
        c.closePath();
        c.fill();
        rect(-36, -5, 22, 10, 2, '#15231c', col);
        rect(-25, -7, 9, 7, 2, col);
        c.fillStyle = '#26362b';
        c.fillRect(-23, -5, 4, 3);
        c.fillStyle = col;
        c.fillRect(-34, 0, 14, 2);
        c.fillStyle = '#ffedbc';
        c.fillRect(-15, -2, 2, 3);
        for (const xx of [-32, -20]) {
          c.fillStyle = '#102017';
          c.beginPath();
          c.arc(xx, 6, 2.3, 0, 2 * Math.PI);
          c.fill();
          c.strokeStyle = col;
          c.lineWidth = 1;
          c.stroke();
        }
        c.restore();
        if (i === selected) rect(x - width / 2 - 2, v - 10, width + 4, 20, 4, '#1d3328', col);
        rect(x - width / 2, v - 8, width, 16, 3, col);
        label(
          small
            ? letters[job.trains[i].target]
            : K.number(job, i) + '·' + letters[job.trains[i].target],
          x,
          v + 0.5,
          small ? 12 : 13,
          '#13241b',
        );
        seen.push([x, v, i]);
      }
      lastRect.trains = seen;
      if (elapsed < 1) raf = requestAnimationFrame(draw);
    }
    function update(job, s, prior, selected, motion = true) {
      const changed = !scene || scene.job.key !== job.key || scene.s.tick !== s.tick;
      scene = { job, s, prior, selected, motion };
      if (changed) start = prior ? performance.now() : -Infinity;
      cancelAnimationFrame(raf);
      draw(performance.now());
    }
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      draw(performance.now());
    });
    ro.observe(canvas);
    canvas.onclick = (e) => {
      if (!scene || !lastRect) return;
      const r = canvas.getBoundingClientRect(),
        x = e.clientX - r.left,
        v = e.clientY - r.top,
        { w, h } = lastRect,
        y = MakasSahalar.yards[scene.job.yard],
        ns = y.nodes
          .filter((n) => n.lever >= 0 || n.gate >= 0)
          .map((n) => {
            const p = point(n, w, h);
            return { n, d: Math.hypot(p[0] - x, p[1] - v) };
          })
          .sort((a, b) => a.d - b.d);
      if (ns[0]?.d < (w < 500 ? 14 : 18)) {
        const n = ns[0].n;
        if (n.lever >= 0) onSwitch(n.lever);
        else onGate(n.gate);
        return;
      }
      const train = lastRect.trains?.find(
        ([a, b]) => Math.abs(x - a) < (w < 500 ? 15 : 27) && Math.abs(v - b) < 10,
      );
      if (train) select(train[2]);
    };
    return {
      update,
      close() {
        ro.disconnect();
        cancelAnimationFrame(raf);
        canvas.onclick = null;
      },
    };
  }
  return { mount };
})();
