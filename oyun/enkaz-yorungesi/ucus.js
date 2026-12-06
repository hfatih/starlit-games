'use strict';
const EnkazUcus = (() => {
  const V = EnkazVeri,
    { clamp, distance } = V,
    DT = 1 / 60;
  function fresh(m, ship = 0, mods = [0, 0, 0]) {
    const craft = V.ships[ship],
      hp = craft.hull + mods[0] * 14;
    return {
      m,
      ship,
      mods: [...mods],
      x: m.start.x,
      y: m.start.y,
      vx: 0,
      vy: 0,
      angle: 0,
      hp,
      maxHp: hp,
      shield: 35 + mods[0] * 4,
      energy: 100,
      t: 0,
      tow: -1,
      target: 0,
      rope: 52,
      ropeGoal: 52,
      survey: false,
      stress: 0,
      stressTime: 0,
      scan: 0,
      cool: 0,
      grace: 0,
      boost: false,
      dockProgress: 0,
      delivered: 0,
      damage: 0,
      breaks: 0,
      scans: 0,
      waypoint: null,
      auto: false,
      command: [0, 0],
      predict: [0, 0],
      risk: 0,
      guideTick: 0,
      status: 'flight',
      throttle: 0,
      events: [],
      cells: m.cells.map(() => false),
      pods: m.pods.map((q) => ({
        ...q,
        vx: 0,
        vy: 0,
        hp: 100,
        heat: 0,
        safe: false,
        seen: !q.hidden,
        grace: 0,
      })),
      quality: 0,
    };
  }
  function note(s, kind, text) {
    s.events.push({ kind, text });
  }
  function rocksAt(m, t) {
    return m.rocks.map((r) => ({
      ...r,
      x: r.x + Math.sin(t * r.freq + r.phase) * r.ax,
      y: r.y + Math.cos(t * r.freq * 0.8 + r.phase) * r.ay,
    }));
  }
  function field(s, p = s) {
    const z = s.m.zone;
    if (!z) return [0, 0];
    const a = s.t * 0.15 + p.y * 0.006,
      b = s.t * 0.12 + p.x * 0.004;
    return [Math.cos(a) * (3 + z * 2.5), Math.sin(b) * (3 + z * 2)];
  }
  function pulse(s) {
    return s.m.zone === 3 && s.t % 22 > 16 && s.t % 22 < 20;
  }
  function target(s) {
    if (s.waypoint) return s.waypoint;
    if (s.tow >= 0) return s.m.dock;
    return s.pods[s.target]?.safe ? s.m.dock : s.pods[s.target] || s.m.dock;
  }
  function guide(s) {
    let dest = target(s),
      dx = dest.x - s.x,
      dy = dest.y - s.y;
    const dist = Math.hypot(dx, dy),
      ux = dx / (dist || 1),
      uy = dy / (dist || 1);
    let avoid = null;
    for (const r of rocksAt(s.m, s.t)) {
      const rx = r.x - s.x,
        ry = r.y - s.y,
        front = rx * ux + ry * uy,
        side = ux * ry - uy * rx;
      const margin = r.r + (s.tow >= 0 ? 66 : 43);
      if (
        front > -8 &&
        front < Math.min(dist - 8, 155) &&
        Math.abs(side) < margin &&
        (!avoid || front < avoid.front)
      )
        avoid = { r, front, side, margin };
    }
    if (avoid) {
      const sign = avoid.side >= 0 ? -1 : 1;
      dx = avoid.r.x - s.x - uy * sign * (avoid.margin + 22) + ux * 22;
      dy = avoid.r.y - s.y + ux * sign * (avoid.margin + 22) + uy * 22;
    }
    const p = s.pods[s.tow],
      profile = s.ship * 3 + (p ? (p.heavy ? 2 : 1) : 0),
      f = field(s);
    const ax = EnkazKilavuz.axis(profile, dx, s.vx, p ? p.x - s.x : 0, p ? p.vx - s.vx : 0, f[0]);
    const ay = EnkazKilavuz.axis(profile, dy, s.vy, p ? p.y - s.y : 0, p ? p.vy - s.vy : 0, f[1]);
    const mag = Math.max(1, Math.hypot(ax.thrust, ay.thrust));
    s.command = [ax.thrust / mag, ay.thrust / mag];
    s.predict = [ax.speed, ay.speed];
    s.risk = Math.max(ax.risk, ay.risk);
    if (s.waypoint && dist < 22 && Math.hypot(s.vx, s.vy) < 28) {
      s.waypoint = null;
      s.auto = false;
      note(s, 'nav', 'Ara hedefe ulaştın.');
    }
  }
  function hook(s) {
    if (s.status !== 'flight') return false;
    if (s.tow >= 0) {
      s.tow = -1;
      s.dockProgress = 0;
      s.stress = 0;
      s.guideTick = 0;
      note(s, 'ayir', 'Kanca bırakıldı.');
      return true;
    }
    const nearest = s.pods
      .map((p, i) => ({ p, i, d: distance(p, s) }))
      .filter((x) => !x.p.safe && x.p.seen)
      .sort((a, b) => a.d - b.d)[0];
    if (!nearest || nearest.d > 84 + s.mods[1] * 10) {
      note(s, 'info', 'Kanca menzili dışında. Yüke yaklaş.');
      return false;
    }
    if (Math.hypot(s.vx - nearest.p.vx, s.vy - nearest.p.vy) > 105) {
      note(s, 'info', 'Bağlanmak için önce frenle.');
      return false;
    }
    s.tow = nearest.i;
    s.target = nearest.i;
    s.waypoint = null;
    s.rope = s.ropeGoal = clamp(nearest.d, 46, 60);
    s.stressTime = 0;
    s.guideTick = 0;
    note(s, 'kanca', nearest.p.name + ' bağlı. Limana dön.');
    return true;
  }
  function scan(s) {
    if (s.status !== 'flight') return false;
    if (s.cool > 0 || s.energy < 12) {
      note(s, 'info', s.cool > 0 ? 'Tarayıcı yeniden doluyor.' : 'Tarama için 12 enerji gerekli.');
      return false;
    }
    const radius = 250 + s.mods[2] * 36;
    s.energy -= 12;
    s.cool = 3.8;
    s.scan = 1.6;
    s.scans++;
    let found = 0;
    s.pods.forEach((p) => {
      if (!p.safe && !p.seen && distance(s, p) < radius) {
        p.seen = true;
        found++;
      }
    });
    const beacon = s.m.beacon;
    if (beacon && !s.survey && distance(s, beacon) < 135) {
      s.survey = true;
      note(
        s,
        'tarama',
        'Şamandıra kaydı alındı. Başarılı teslimatta bir tersane parçası kazandırır.',
      );
      return true;
    }
    note(
      s,
      'tarama',
      found
        ? found + ' zayıf sinyal çözüldü.'
        : 'Tarama tamamlandı. Yakındaki enkazın hareketi görünür.',
    );
    return true;
  }
  function hit(s, who, speed) {
    if (who.grace > 0 || speed < 22) return;
    who.grace = 1;
    const damage = clamp((speed - 14) * 0.18, 3, 27);
    if (who === s) {
      const shield = Math.min(s.shield, damage);
      s.shield -= shield;
      s.hp = Math.max(0, s.hp - damage + shield);
    } else who.hp = Math.max(0, who.hp - damage * (who.kind === 'optic' ? 1.2 : 0.72));
    s.damage += damage;
    note(s, 'darbe', who === s ? 'Gövde teması.' : 'Yük enkaza çarptı.');
  }
  function collide(s, o, rs, size) {
    for (const r of rs) {
      let dx = o.x - r.x,
        dy = o.y - r.y;
      const len = Math.hypot(dx, dy),
        min = r.r + size;
      if (len >= min) continue;
      if (len < 0.001) {
        dx = 1;
        dy = 0;
      } else {
        dx /= len;
        dy /= len;
      }
      o.x = r.x + dx * min;
      o.y = r.y + dy * min;
      const into = o.vx * dx + o.vy * dy;
      if (into < 0) {
        hit(s, o, -into);
        o.vx -= dx * into * 1.35;
        o.vy -= dy * into * 1.35;
      }
    }
    if (o.x < size) {
      o.x = size;
      o.vx = Math.abs(o.vx) * 0.35;
    }
    if (o.x > s.m.w - size) {
      o.x = s.m.w - size;
      o.vx = -Math.abs(o.vx) * 0.35;
    }
    if (o.y < size) {
      o.y = size;
      o.vy = Math.abs(o.vy) * 0.35;
    }
    if (o.y > s.m.h - size) {
      o.y = s.m.h - size;
      o.vy = -Math.abs(o.vy) * 0.35;
    }
  }
  function settle(s, p, dt) {
    const dock = s.m.dock;
    if (
      distance(p, dock) < dock.r &&
      distance(s, dock) < dock.r + 24 &&
      Math.hypot(p.vx, p.vy) < 54 &&
      Math.hypot(s.vx, s.vy) < 64
    )
      s.dockProgress += dt;
    else s.dockProgress = 0;
    if (s.dockProgress < 0.75) return;
    p.safe = true;
    s.quality += p.hp;
    s.tow = -1;
    s.stress = 0;
    s.dockProgress = 0;
    s.delivered++;
    s.energy = Math.min(100, s.energy + 30);
    s.target = s.pods.findIndex((q) => !q.safe);
    s.guideTick = 0;
    s.waypoint = null;
    s.auto = false;
    note(s, 'teslim', p.name + ' limana alındı.');
    if (s.delivered === s.pods.length) {
      s.status = 'success';
      note(s, 'son', 'Bütün yükler güvende.');
    }
  }
  function step(s, input = {}, dt = DT) {
    if (s.status !== 'flight') return;
    s.t += dt;
    s.grace = Math.max(0, s.grace - dt);
    s.cool = Math.max(0, s.cool - dt);
    s.scan = Math.max(0, s.scan - dt);
    s.guideTick -= dt;
    if (s.guideTick <= 0) {
      guide(s);
      s.guideTick = 0.1;
    }
    let ix = input.x || 0,
      iy = input.y || 0,
      brake = !!input.brake;
    if (ix || iy || brake) {
      s.auto = false;
      s.waypoint = null;
    } else if (s.auto) {
      [ix, iy] = s.command;
    }
    const mag = Math.max(1, Math.hypot(ix, iy));
    ix /= mag;
    iy /= mag;
    const craft = V.ships[s.ship],
      p = s.pods[s.tow],
      f = field(s);
    s.boost =
      !!input.boost && !brake && s.energy > 3 && Math.hypot(ix, iy) > 0.1 && (!p || s.risk < 0.82);
    const thrust = craft.thrust * (s.boost ? 1.57 : 1),
      drag = brake ? 2.65 : 0.145;
    s.throttle = Math.hypot(ix, iy);
    s.energy = clamp(s.energy + dt * (s.boost ? -14 : pulse(s) ? -2.4 : 2.7), 0, 100);
    let ax = ix * thrust + f[0] - s.vx * drag,
      ay = iy * thrust + f[1] - s.vy * drag,
      fx = 0,
      fy = 0;
    if (p) {
      s.rope += clamp(s.ropeGoal - s.rope, -dt * 19, dt * 19);
      if (p.kind === 'cryo') {
        p.heat = clamp(p.heat + dt * (s.boost ? 19 : -5), 0, 100);
        if (p.heat > 76) p.hp = Math.max(0, p.hp - dt * 1.65);
      }
      const dx = p.x - s.x,
        dy = p.y - s.y,
        len = Math.hypot(dx, dy) || 1,
        nx = dx / len,
        ny = dy / len,
        rel = (p.vx - s.vx) * nx + (p.vy - s.vy) * ny;
      const force = len > s.rope ? clamp((len - s.rope) * 9.4 + rel * 2.6, 0, 590) : 0,
        cap = 350 + s.mods[1] * 50;
      s.stress = force / cap;
      ax += (nx * force) / craft.mass;
      ay += (ny * force) / craft.mass;
      fx = (-nx * force) / (p.heavy ? 1.62 : 0.86);
      fy = (-ny * force) / (p.heavy ? 1.62 : 0.86);
      s.stressTime = s.stress > 1 ? s.stressTime + dt : Math.max(0, s.stressTime - 2 * dt);
      if (s.stressTime > 0.48 || len > 150 + s.mods[1] * 8) {
        s.tow = -1;
        s.stressTime = 0;
        s.stress = 0;
        s.breaks++;
        s.dockProgress = 0;
        s.auto = false;
        s.waypoint = null;
        note(s, 'ayir', 'Aşırı gerilim. Halatı yeniden bağla.');
      }
    } else {
      s.stress = 0;
      s.stressTime = 0;
    }
    s.vx += ax * dt;
    s.vy += ay * dt;
    const v = Math.hypot(s.vx, s.vy),
      max = craft.speed * (s.boost ? 1.33 : 1);
    if (v > max) {
      s.vx *= max / v;
      s.vy *= max / v;
    }
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    const angle =
      s.throttle > 0.075 ? Math.atan2(iy, ix) : v > 9 ? Math.atan2(s.vy, s.vx) : s.angle;
    s.angle +=
      Math.atan2(Math.sin(angle - s.angle), Math.cos(angle - s.angle)) * Math.min(1, dt * 7);
    const rs = rocksAt(s.m, s.t);
    collide(s, s, rs, 15);
    for (const q of s.pods) {
      if (q.safe) continue;
      q.grace = Math.max(0, q.grace - dt);
      const load = q === p && s.tow >= 0,
        env = field(s, q);
      q.vx += dt * ((load ? fx : 0) + env[0] * (load ? 0.65 : 0.065) - q.vx * (load ? 0.28 : 1.5));
      q.vy += dt * ((load ? fy : 0) + env[1] * (load ? 0.65 : 0.065) - q.vy * (load ? 0.28 : 1.5));
      q.x += q.vx * dt;
      q.y += q.vy * dt;
      collide(s, q, rs, q.heavy ? 16 : 12);
    }
    s.m.cells.forEach((c, i) => {
      if (!s.cells[i] && distance(c, s) < 28) {
        s.cells[i] = true;
        s.energy = Math.min(100, s.energy + 38);
        s.shield = Math.min(35 + s.mods[0] * 4, s.shield + 16);
        note(s, 'hucre', 'Enerji hücresi alındı.');
      }
    });
    if (distance(s, s.m.dock) < s.m.dock.r && v < 54) {
      s.energy = Math.min(100, s.energy + dt * 16);
      s.shield = Math.min(35 + s.mods[0] * 4, s.shield + dt * 6);
    }
    if (s.hp <= 0 || s.pods.some((q) => !q.safe && q.hp <= 0)) {
      s.status = 'lost';
      s.auto = false;
      note(s, 'son', 'Görev sonlandı. Kurtarma çağrısını yeniden açabilirsin.');
    } else if (p && s.tow >= 0) settle(s, p, dt);
  }
  function result(s) {
    const average = s.delivered ? s.quality / s.delivered : 0,
      stars =
        s.status !== 'success'
          ? 0
          : 1 +
            Number(average >= 85 && s.breaks === 0) +
            Number(s.t <= s.m.par && average >= 85 && s.breaks === 0);
    return {
      stars,
      time: s.t,
      quality: average,
      delivered: s.delivered,
      breaks: s.breaks,
      score: Math.max(
        0,
        Math.round(s.delivered * 1200 + average * 7 + stars * 300 - Math.min(500, s.t)),
      ),
    };
  }
  return { DT, fresh, guide, step, hook, scan, field, pulse, rocksAt, target, result };
})();
