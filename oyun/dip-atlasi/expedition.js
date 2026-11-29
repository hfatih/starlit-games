'use strict';

const Expedition = (() => {
  const { sites, species, crew, upgrades, contracts } = Atlas;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const dock = { id: 'dock', type: 'dock', name: 'Ana şamandıra', x: 120, y: 170 };
  const body = (x, y) => ({ x, y, vx: 0, vy: 0, face: 1 });
  function profile() {
    return {
      version: 1,
      credits: 36,
      crew: 'ipek',
      parts: { air: 0, drive: 0, cable: 0, sonar: 0 },
      records: [],
      letters: [],
      fauna: [],
      ending: '',
      trips: 0,
      totalSalvage: 0,
      contracts: 0,
      buoys: 0,
      bestDepth: 0,
      last: null,
      dive: null,
    };
  }
  function ground(site, x) {
    const f = x / site.length,
      s = site.seed;
    const shape =
      614 +
      70 * Math.sin(9 * f + s) +
      36 * Math.sin(0.01 * x + s) +
      16 * Math.sin(0.028 * x + s * 0.4) +
      8 * Math.sin(0.057 * x + s);
    return shape + 105 * Math.exp(-Math.pow((f - 0.78) / 0.14, 2));
  }
  function field(i) {
    const s = sites[i],
      point = (id, type, name, f, h, extra = {}) => {
        const x = Math.round(f * s.length);
        return { id, type, name, x, y: ground(s, x) - h, ...extra };
      };
    return [
      dock,
      point('relay', 'relay', s.landmark, s.layout[0], 72),
      point('core', 'core', s.item, s.layout[1], 40),
      point('wreck', 'wreck', s.wreck, 0.66, 25),
      point('letter', 'letter', 'Su geçirmez mektup', 0.685, 82),
      ...[0.21, 0.6, 0.935].map((f, n) => point('ore' + n, 'salvage', 'Hurda sandığı', f, 27)),
      ...s.species.map((v, n) =>
        point(
          'life' + n,
          'bio',
          species[v][0],
          n ? 0.74 : 0.295,
          species[v][3] === 'fan' ? 32 : n ? 190 : 176,
          { species: v },
        ),
      ),
      point('buoy', 'tow', 'Serbest ölçüm şamandırası', 0.48, 312),
      point('air', 'air', 'İkmal kapsülü', 0.57, 247),
    ];
  }
  function dangers(i) {
    const s = sites[i];
    return [0.32, 0.61, 0.89].map((f, j) => {
      const x = f * s.length;
      return {
        x,
        y: ground(s, x) - (s.hazard === 'vent' ? 108 : 112 + 40 * (j % 2)),
        r: s.hazard === 'surge' ? 158 : 98,
        phase: j * 1.7,
        type: s.hazard,
      };
    });
  }
  const airCapacity = (p) => 100 + p.parts.air * 22 + (p.ending === 'quiet' ? 20 : 0);
  function start(p, i, contract = 0) {
    if (
      p.dive ||
      !Number.isInteger(i) ||
      !sites[i] ||
      i > p.records.length ||
      !Number.isInteger(contract) ||
      !contracts[contract]
    )
      return false;
    p.dive = {
      site: i,
      ship: body(188, 207),
      rov: null,
      oxygen: airCapacity(p),
      battery: 100,
      hull: 100,
      reserve: true,
      elapsed: 0,
      cool: 0,
      ping: -10,
      impact: 0,
      heat: 0,
      tow: null,
      towAttached: false,
      strain: 0,
      seen: p.ending === 'open' ? ['dock', 'life0', 'life1'] : ['dock'],
      charted: [0],
      taken: [],
      relay: false,
      core: false,
      contract,
      notice: '',
      noticeFor: 0,
      depth: 0,
    };
    return true;
  }
  const pilot = (d) => d.rov || d.ship;
  const tether = (p) => 185 + p.parts.cable * 55;
  const pingRange = (p) => 355 + p.parts.sonar * 90;
  const complete = (p, i) => p.records.includes(i);
  function tell(d, msg) {
    d.notice = msg;
    d.noticeFor = 4.2;
  }
  function ping(p, objects) {
    const d = p.dive;
    if (d.cool > 0) return false;
    const cost = p.crew === 'ipek' ? 2 : 4;
    if (d.battery < cost) {
      tell(d, 'Sonar için enerji gerekiyor. Hareketsiz kalarak aküyü doldur.');
      return false;
    }
    const at = pilot(d);
    d.pulse = { x: at.x, y: at.y };
    d.ping = d.elapsed;
    d.cool = p.crew === 'ipek' ? 1.8 : 3;
    d.battery -= cost;
    const before = d.seen.length;
    for (const o of objects)
      if (distance(at, o) < pingRange(p) && !d.seen.includes(o.id)) d.seen.push(o.id);
    tell(
      d,
      d.seen.length > before ? 'Yeni yankılar haritaya işlendi.' : 'Sonar taraması tamamlandı.',
    );
    return true;
  }
  function robot(p) {
    const d = p.dive;
    if (d.rov) {
      d.rov = null;
      tell(d, 'Mercan denizaltıya alındı.');
      return true;
    }
    if (d.battery < 4) {
      tell(d, 'Robotu indirmek için 4 birim enerji gerek.');
      return false;
    }
    d.ship.vx = 0;
    d.ship.vy = 0;
    d.rov = body(d.ship.x, d.ship.y);
    d.rov.face = d.ship.face;
    tell(d, 'Mercan suya indi. Kumanda sende.');
    return true;
  }
  function useReserve(p) {
    const d = p.dive;
    if (!d.reserve) {
      tell(d, 'Bu dalışın yedek tüpü kullanıldı.');
      return false;
    }
    d.reserve = false;
    d.oxygen = Math.min(airCapacity(p), d.oxygen + 34);
    d.battery = Math.min(100, d.battery + 32);
    tell(d, 'Yedek tüp bağlandı. Oksijen ve akü takviyesi yapıldı.');
    return true;
  }
  function hazardPower(h, t) {
    if (h.type === 'vent') return Math.max(0, Math.sin(t * 1.55 + h.phase));
    if (h.type === 'jelly') return 0.5 + 0.5 * Math.sin(t * 2 + h.phase);
    return 0.7 + 0.3 * Math.sin(t + h.phase);
  }
  function step(p, objects, hazards, input, dt) {
    const d = p.dive;
    if (!d) return '';
    const a = pilot(d),
      s = sites[d.site],
      small = !!d.rov;
    d.elapsed += dt;
    d.noticeFor -= dt;
    d.cool = Math.max(0, d.cool - dt);
    d.impact = Math.max(0, d.impact - dt);
    let mx = input.x || 0,
      my = input.y || 0;
    const mag = Math.hypot(mx, my);
    if (mag > 1) {
      mx /= mag;
      my /= mag;
    }
    const boost = input.boost && mag > 0 && d.battery > 1 && !small;
    let speed =
      (d.towAttached && !small ? 0.82 : 1) *
      (small ? 141 : 157 * (1 + 0.12 * p.parts.drive)) *
      (boost ? 1.63 : 1) *
      (d.battery < 1 ? 0.64 : 1);
    let flowX = 7 * Math.sin(d.elapsed * 0.5 + a.y * 0.01 + s.seed),
      flowY = 4 * Math.sin(d.elapsed * 0.7 + a.x * 0.007);
    let risk = '',
      impact = 0;
    for (const h of hazards) {
      const k = Math.max(0, 1 - distance(a, h) / h.r),
        power = hazardPower(h, d.elapsed);
      if (!k) continue;
      if (h.type === 'kelp') {
        speed *= 1 - 0.68 * k;
        risk = 'Yoğun yosun';
      } else if (h.type === 'current' || h.type === 'surge') {
        flowX += k * (h.type === 'surge' ? 118 : 62) * Math.sin(d.elapsed * 0.45 + h.phase);
        flowY -= k * 39;
        risk = 'Yanal akıntı';
      } else if (h.type === 'vent' && power > 0.22) {
        flowY -= 82 * k * power;
        impact += 9 * k * power * dt;
        risk = 'Sıcak baca';
      } else if (h.type === 'jelly' && power > 0.5) {
        d.battery = Math.max(0, d.battery - 5 * k * dt);
        impact += 2.5 * k * dt;
        risk = 'Elektrikli sürü';
      }
    }
    const lerp = 1 - Math.exp(-(small ? 5.3 : 2.6) * dt);
    a.vx += (mx * speed + flowX - a.vx) * lerp;
    a.vy += (my * speed + flowY - a.vy) * lerp;
    if (Math.abs(mx) > 0.12) a.face = mx > 0 ? 1 : -1;
    a.x = clamp(a.x + a.vx * dt, 36, s.length - 30);
    a.y += a.vy * dt;
    const bottom = ground(s, a.x) - (small ? 12 : 26);
    if (a.y > bottom) {
      if (a.vy > 100 && d.impact === 0) {
        impact += (a.vy - 90) * 0.055;
        d.impact = 1;
        tell(d, 'Dibe temas. Düşey hızını azalt.');
      }
      a.y = bottom;
      a.vy = Math.min(0, a.vy) * 0.2;
    }
    if (a.y < 52) {
      a.y = 52;
      a.vy = Math.max(0, a.vy);
    }
    if (small) {
      const len = distance(a, d.ship),
        max = tether(p);
      if (len > max) {
        const k = max / len;
        a.x = d.ship.x + (a.x - d.ship.x) * k;
        a.y = d.ship.y + (a.y - d.ship.y) * k;
        a.vx *= 0.7;
        a.vy *= 0.7;
        risk = 'Kablo sınırı';
      }
    }
    if (d.towAttached) {
      const b = d.tow,
        ship = d.ship,
        dx = ship.x - b.x,
        dy = ship.y - b.y,
        len = Math.max(1, Math.hypot(dx, dy));
      const pull = Math.max(0, len - 39) * 11;
      b.vx += ((dx / len) * pull - b.vx * 3.1) * dt;
      b.vy += ((dy / len) * pull - b.vy * 3.1 - 4) * dt;
      b.x = clamp(b.x + b.vx * dt, 20, s.length - 20);
      b.y = clamp(b.y + b.vy * dt, 38, ground(s, b.x) - 14);
      d.strain = clamp(d.strain + dt * (boost ? 0.31 : -0.38), 0, 1);
      if (d.strain >= 1) {
        d.towAttached = false;
        d.strain = 0;
        tell(d, 'Çekme kilidi açıldı. Şamandıraya yaklaşıp yeniden bağla.');
      }
    }
    if (d.tow) {
      const o = objects.find((o) => o.id === 'buoy');
      o.x = d.tow.x;
      o.y = d.tow.y;
    }
    d.hull = Math.max(0, d.hull - impact * (p.crew === 'ekin' ? 0.6 : 1) * (small ? 0.55 : 1));
    d.heat = risk;
    d.oxygen = Math.max(0, d.oxygen - dt * (0.39 + (0.13 * a.y) / 850 + (boost ? 0.12 : 0)));
    d.battery = clamp(
      d.battery + dt * (boost ? -1.32 : small ? -0.09 : mag ? -0.055 : 0.65),
      0,
      100,
    );
    d.depth = Math.max(d.depth, Math.round((a.y / 820) * s.depth));
    const cell = Math.floor(a.x / 170);
    if (!d.charted.includes(cell)) d.charted.push(cell);
    for (const o of objects) if (distance(a, o) < 123 && !d.seen.includes(o.id)) d.seen.push(o.id);
    if (d.oxygen <= 0 || d.hull <= 0)
      return d.oxygen <= 0 ? 'Hava rezervi tükendi.' : 'Basınç gövdesi sınırı aştı.';
    return '';
  }
  const reach = (o) =>
    o.type === 'dock'
      ? 108
      : o.type === 'bio'
        ? 86
        : o.type === 'relay'
          ? 80
          : o.type === 'core'
            ? 62
            : 68;
  function nearby(p, objects) {
    const d = p.dive,
      a = pilot(d);
    return objects
      .filter(
        (o) =>
          o.type !== 'wreck' &&
          !(o.type === 'tow' && d.towAttached) &&
          !d.taken.includes(o.id) &&
          !(o.type === 'relay' && d.relay) &&
          distance(o, a) < reach(o),
      )
      .sort((l, r) => distance(l, a) - distance(r, a))[0];
  }
  function task(p, objects) {
    const d = p.dive;
    return d.core
      ? 'Ana şamandıraya dön'
      : d.relay
        ? sites[d.site].item + ' · robotla al'
        : sites[d.site].landmark + ' · bağlantıyı aç';
  }
  function target(d, objects) {
    return objects.find((o) => o.id === (d.core ? 'dock' : d.relay ? 'core' : 'relay'));
  }
  function interact(p, o) {
    const d = p.dive;
    if (!o) return '';
    if (distance(pilot(d), o) >= reach(o) || d.taken.includes(o.id)) return '';
    if (o.type === 'dock') {
      if (d.rov) {
        tell(d, 'Önce robotu gemiye al.');
        return '';
      }
      return 'dock';
    }
    if (o.type === 'tow') {
      if (d.rov) {
        tell(d, 'Çekme kancası denizaltıda. Önce robotu geri al.');
        return '';
      }
      d.tow = body(o.x, o.y);
      d.towAttached = true;
      d.strain = 0;
      tell(d, 'Şamandıra yedekte. Uzun süre hızlı itki kullanırsan kilit açılır.');
      return 'tow';
    }
    if (o.type === 'relay') return d.relay ? '' : 'puzzle';
    if (o.type === 'core') {
      if (!d.relay) {
        tell(d, 'Önce istasyonun bağlantısını aç.');
        return '';
      }
      if (!d.rov) {
        tell(d, 'Yuvaya yalnızca Mercan sığıyor. Robotu indir.');
        return '';
      }
      d.core = true;
      tell(d, 'Kayıt ambarda. Ana şamandıraya dön.');
    } else if (o.type === 'air') {
      d.oxygen = Math.min(airCapacity(p), d.oxygen + 30);
      d.battery = Math.min(100, d.battery + 35);
      tell(d, 'İkmal tamamlandı. +30 oksijen ve +35 akü.');
    } else if (o.type === 'letter') {
      tell(d, 'Su geçirmez mektup ambara alındı.');
    } else if (o.type === 'bio') {
      tell(d, o.name + ' gözlemi kaydedildi.');
    } else if (o.type === 'salvage') {
      tell(d, 'Hurda sandığı ambara alındı.');
    } else return '';
    d.taken.push(o.id);
    return o.type;
  }
  function solve(p) {
    const d = p.dive;
    d.relay = true;
    tell(d, 'Bağlantı kuruldu. Kayıt yuvasının konumu doğrulandı.');
  }
  function settle(p, safe, reason = '') {
    const d = p.dive;
    if (!d) return null;
    const s = sites[d.site],
      items = safe ? field(d.site).filter((o) => d.taken.includes(o.id)) : [],
      newRecord = safe && d.core && !complete(p, d.site);
    if (safe && d.towAttached) {
      items.push({ type: 'tow' });
      p.buoys = (p.buoys || 0) + 1;
    }
    const newLife = items.filter((o) => o.type === 'bio' && !p.fauna.includes(o.species));
    const scrap = items.filter((o) => o.type === 'salvage').length;
    const gotLetter = items.some((o) => o.type === 'letter') && !p.letters.includes(d.site);
    const c = contracts[d.contract],
      contract = !!(c && items.filter((i) => i.type === c.kind).length >= c.goal);
    const pay =
      (safe && d.towAttached ? 18 : 0) +
      scrap * 12 +
      newLife.length * (p.crew === 'nuri' ? 24 : 12) +
      (gotLetter ? 15 : 0) +
      (newRecord ? 52 : safe && d.core ? 14 : 0) +
      (contract ? c.pay : 0);
    if (newRecord) p.records.push(d.site);
    if (gotLetter) p.letters.push(d.site);
    p.fauna.push(...newLife.map((o) => o.species));
    p.credits += pay;
    p.trips++;
    p.totalSalvage += scrap;
    if (contract) p.contracts++;
    p.bestDepth = Math.max(p.bestDepth, d.depth);
    p.last = {
      site: d.site,
      safe,
      reason,
      buoy: safe && d.towAttached,
      newRecord,
      gotLetter,
      pay,
      scrap,
      life: newLife.map((o) => o.species),
      contract,
      depth: d.depth,
      time: Math.floor(d.elapsed),
    };
    p.dive = null;
    return p.last;
  }
  function buy(p, id) {
    const u = upgrades[id];
    if (!u || p.dive) return false;
    const n = p.parts[id],
      cost = u.cost[n];
    if (cost === undefined || cost > p.credits) return false;
    p.parts[id]++;
    p.credits -= cost;
    return true;
  }
  const saveKey = 'starlit.dip-atlasi.v1';
  function valid(p) {
    const n = (v) => typeof v === 'number' && Number.isFinite(v),
      ints = (a, min, max) =>
        Array.isArray(a) &&
        a.length <= max - min + 1 &&
        new Set(a).size === a.length &&
        a.every((i) => Number.isInteger(i) && i >= min && i <= max);
    const unit = (a) => a && [a.x, a.y, a.vx, a.vy, a.face].every(n);
    if (
      !(
        p &&
        p.version === 1 &&
        n(p.credits) &&
        p.credits >= 0 &&
        Object.hasOwn(crew, p.crew) &&
        p.parts &&
        Object.keys(upgrades).every(
          (k) => Number.isInteger(p.parts[k]) && p.parts[k] >= 0 && p.parts[k] <= 3,
        ) &&
        ints(p.records, 0, 5) &&
        p.records.every((v, i) => v === i) &&
        ints(p.letters, 0, 5) &&
        ints(p.fauna, 0, 11) &&
        [p.trips, p.bestDepth, p.totalSalvage, p.contracts, p.buoys].every(
          (v) => Number.isSafeInteger(v) && v >= 0,
        ) &&
        ['', 'open', 'quiet'].includes(p.ending)
      )
    )
      return false;
    const d = p.dive;
    return (
      d === null ||
      !!(
        d &&
        Number.isInteger(d.site) &&
        sites[d.site] &&
        d.site <= p.records.length &&
        unit(d.ship) &&
        (!d.rov || unit(d.rov)) &&
        (!d.tow || unit(d.tow)) &&
        (!d.towAttached || unit(d.tow)) &&
        [d.reserve, d.towAttached, d.relay, d.core].every((v) => typeof v === 'boolean') &&
        n(d.strain) &&
        typeof d.notice === 'string' &&
        (!d.pulse || (n(d.pulse.x) && n(d.pulse.y))) &&
        [
          d.elapsed,
          d.oxygen,
          d.battery,
          d.hull,
          d.cool,
          d.impact,
          d.ping,
          d.depth,
          d.noticeFor,
        ].every(n) &&
        ints(d.charted, 0, 40) &&
        [d.seen, d.taken].every((a) => Array.isArray(a) && a.every((v) => typeof v === 'string')) &&
        Number.isInteger(d.contract) &&
        contracts[d.contract]
      )
    );
  }
  function read(storage) {
    for (const k of [saveKey, saveKey + '.bak']) {
      try {
        const p = JSON.parse(storage.getItem(k));
        if (valid(p)) return p;
      } catch {}
    }
    return null;
  }
  function save(storage, p) {
    try {
      const prev = storage.getItem(saveKey);
      if (prev) {
        try {
          if (valid(JSON.parse(prev))) storage.setItem(saveKey + '.bak', prev);
        } catch {}
      }
      storage.setItem(saveKey, JSON.stringify(p));
      return true;
    } catch {
      return false;
    }
  }
  return {
    profile,
    airCapacity,
    start,
    step,
    ping,
    robot,
    useReserve,
    field,
    dangers,
    ground,
    hazardPower,
    nearby,
    task,
    target,
    interact,
    solve,
    settle,
    buy,
    read,
    save,
    valid,
    saveKey,
    clamp,
    distance,
    pilot,
    tether,
    pingRange,
    dock,
  };
})();
