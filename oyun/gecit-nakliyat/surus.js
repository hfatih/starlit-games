'use strict';
// Distances are metres, speeds are metres per second. x is measured in road half-widths.
const Nakliyat = (() => {
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const regions = [
    {
      name: 'Çam Yolu',
      road: 'T-01',
      pic: 'cam',
      tone: '#99b290',
      from: 'Orman deposu',
      to: 'Yayla pazarı',
      weather: 'Açık hava',
      summary: 'Çam ormanında yumuşak virajlar ve kuru asfalt.',
      sky: ['#80afb1', '#f3d6a3'],
      hills: ['#a4b29b', '#708e75', '#3d6858'],
      soil: ['#697d4f', '#708456'],
      verge: '#d3bf85',
      tar: ['#505b57', '#535e5a'],
      grip: 1,
    },
    {
      name: 'Kızıl Vadi',
      road: 'T-02',
      pic: 'vadi',
      tone: '#da9270',
      from: 'Kiremit ocağı',
      to: 'Kemer köprü',
      weather: 'Yan rüzgâr',
      summary: 'Kanyonun rüzgârı açık viyadüklerde yön değiştirir.',
      sky: ['#de9475', '#ffdcac'],
      hills: ['#ce987c', '#ad705b', '#834e43'],
      soil: ['#a87951', '#ac8055'],
      verge: '#e9b483',
      tar: ['#655650', '#6a5a51'],
      grip: 0.94,
    },
    {
      name: 'Kar Geçidi',
      road: 'T-03',
      pic: 'kar',
      tone: '#a8bbce',
      from: 'Göknar istasyonu',
      to: 'Zirve barınağı',
      weather: 'Hafif kar',
      summary: 'Buzlu zeminde fren mesafesi uzar. İnişte düşük vitese geç.',
      sky: ['#91a5b3', '#e0dce0'],
      hills: ['#b8bdce', '#909cb5', '#596f88'],
      soil: ['#cbd9db', '#d3dfe0'],
      verge: '#f0efe7',
      tar: ['#656f77', '#6a747c'],
      grip: 0.75,
    },
  ];
  const jobs = [
    [
      'Pazar sabahı',
      'Yayla balı',
      'Arıcıların kavanozlarını pazar tezgâhları kurulurken yetiştir.',
      1120,
      'shock',
      1.2,
      0.4,
      0,
    ],
    [
      'Eski değirmen',
      'Un çuvalları',
      'Köy fırınının öğütülmüş ununu iki uzun inişten geçir.',
      1520,
      'brake',
      2.8,
      0.64,
      2,
    ],
    [
      'Fidan nöbeti',
      'Sedir fidanları',
      'Genç sedirleri rüzgâr alan dar kıvrımlardan fidanlığa götür.',
      1740,
      'side',
      1.8,
      0.86,
      6,
    ],
    [
      'Köprü ustası',
      'Kiremit paletleri',
      'Viyadüğün ötesindeki şantiyeye ilk kiremitleri taşı.',
      1390,
      'shock',
      3.1,
      0.61,
      4,
    ],
    [
      'Vadi postası',
      'Posta sandıkları',
      'Vadinin iki yamacını bağlayan posta seferini tamamla.',
      1610,
      'side',
      2.0,
      0.83,
      8,
    ],
    [
      'Bakır kazan',
      'Bakır atölyesi yükü',
      'Büyük kazanlar sert frende öne kayar. İnişlerde hızını erken düşür.',
      1940,
      'brake',
      3.6,
      1.0,
      1,
    ],
    [
      'Karlı nöbet',
      'Soba dökümleri',
      'Barınağın yeni sobaları hazır. Kar çizgisinin üzerinde yol buzlu.',
      1460,
      'brake',
      3.3,
      0.61,
      5,
    ],
    [
      'Dağ eczanesi',
      'Cam ecza şişeleri',
      'Dağ evinin ilaçlarını karla örtülü çukurlardan koru.',
      1740,
      'shock',
      1.4,
      0.84,
      7,
    ],
    [
      'Son geçit',
      'Rasathane merceği',
      'Merceği karlı son geçitten sarsmadan geçir. Yukarıda seni bekliyorlar.',
      2100,
      'side',
      2.3,
      1.04,
      3,
    ],
  ].map(([name, cargo, brief, length, fragility, weight, twist, seed], id) => ({
    id,
    name,
    cargo,
    brief,
    length,
    fragility,
    weight,
    twist,
    seed,
    zone: Math.floor(id / 3),
  }));
  const rigging = [
    {
      id: 'shock',
      name: 'Darbe minderi',
      desc: 'Çukur ve tümsek darbelerini emer.',
    },
    {
      id: 'brake',
      name: 'Çift takoz',
      desc: 'Sert frenlerde yükün öne kaymasını azaltır.',
    },
    {
      id: 'side',
      name: 'Çapraz kayış',
      desc: 'Virajlarda yükün yana yatmasını sınırlar.',
    },
  ];
  const upgrades = [
    { name: 'Amortisör', desc: 'Darbede yükü daha iyi korur.' },
    {
      name: 'Fren soğutması',
      desc: 'Uzun inişlerde ısıyı daha hızlı dağıtır.',
    },
    { name: 'Yol lastiği', desc: 'Viraj ve yan rüzgârda tutuşu artırır.' },
  ];
  function bends(job, d) {
    const s = job.seed;
    return (
      job.twist *
      (0.7 * Math.sin(d / 103 + s) +
        0.37 * Math.sin(d / 54 - s * 0.5) +
        0.14 * Math.sin(d / 31 + s * 0.4)) *
      clamp(d / 90, 0, 1)
    );
  }
  function grade(job, d) {
    return (
      (Math.sin(d / 119 + job.seed * 0.62) +
        0.38 * Math.sin(d / 68 - job.seed)) *
      (0.045 + job.twist * 0.035)
    );
  }
  function events(job) {
    const result = [];
    const n = 3 + (job.id % 3),
      spacing = job.length / (n + 1);
    for (let i = 0; i < n; i++) {
      const sign = (i + job.seed) % 2 ? 1 : -1;
      result.push({
        d: Math.round(spacing * (i + 0.84)),
        x: 0.48 * sign,
        type: 'stamp',
      });
      result.push({
        d: Math.round(spacing * (i + 1.12)),
        x: i % 3 === 0 ? 0.02 : -sign * 0.51,
        type: ['pothole', 'work', 'ice'][job.zone],
      });
    }
    return result.sort((a, b) => a.d - b.d);
  }
  function start(id, rig, mods = [0, 0, 0]) {
    const job = jobs[id];
    return {
      id,
      rig,
      mods: [...mods],
      d: 0,
      x: 0,
      v: 0,
      steer: 0,
      roll: 0,
      health: 100,
      heat: 0,
      time: 0,
      low: false,
      stamps: 0,
      hit: 0,
      passed: 0,
      events: events(job),
      status: 'drive',
      flash: 0,
      notice: '',
      noticeTime: 0,
      shake: 0,
    };
  }
  function say(s, txt) {
    s.notice = txt;
    s.noticeTime = 2.7;
  }
  function damage(s, amount, type) {
    const job = jobs[s.id];
    const fragile = job.fragility === type ? 1.32 : 1;
    s.health = clamp(
      s.health -
        amount *
          fragile *
          (s.rig === type ? 0.48 : 1) *
          (1 - (type === 'shock' ? s.mods[0] * 0.13 : 0)),
      0,
      100,
    );
  }
  function step(s, k, dt) {
    if (s.status !== 'drive') return;
    const j = jobs[s.id],
      zone = regions[j.zone],
      curve = bends(j, s.d),
      hill = grade(j, s.d);
    const yard = s.d >= j.length,
      old = s.d,
      oldV = s.v,
      speedCap = s.low ? 13 : 26.2;
    const gas = k.gas && !yard,
      brake = k.brake,
      grip = zone.grip + s.mods[2] * 0.055,
      off = Math.max(0, Math.abs(s.x) - 0.86);
    s.time += dt;
    s.flash = Math.max(0, s.flash - dt);
    s.shake = Math.max(0, s.shake - dt * 2);
    s.noticeTime = Math.max(0, s.noticeTime - dt);
    const pedal =
      gas && s.v < speedCap
        ? (4.6 - 0.32 * j.weight) * (1 - (0.59 * s.v) / speedCap)
        : 0;
    const engine = s.low ? (gas ? (s.v > speedCap ? 2.9 : 0) : 1.95) : 0.11;
    const drag = 0.17 + s.v * s.v * 0.0008 + off * 3.6;
    const brakeForce = brake ? 6.1 * grip * (1 - 0.6 * s.heat * 0.01) : 0;
    s.v = clamp(
      s.v +
        (pedal -
          brakeForce -
          drag -
          engine -
          (yard ? 0 : hill * 11.4) -
          (yard ? 0.64 : 0)) *
          dt,
      0,
      28,
    );
    if (!gas && oldV === 0) s.v = 0;
    const target = k.steer || 0;
    s.steer += (target - s.steer) * Math.min(1, dt * 5.6 * grip);
    const inertia = clamp(s.v / 7, 0, 1),
      gust = j.zone === 1 ? 0.13 * Math.sin(s.d / 46 + 0.35) : 0;
    s.x = clamp(
      s.x +
        (s.steer * (1.05 + s.v * 0.024) * grip -
          (curve * s.v * s.v * 0.00162) / grip +
          gust) *
          inertia *
          dt,
      -1.42,
      1.42,
    );
    const desired = s.steer * s.v * 0.034 + curve * s.v * s.v * 0.0014;
    s.roll +=
      (desired - s.roll) * Math.min(1, dt * (s.rig === 'side' ? 3.1 : 2.2));
    if (!yard) {
      damage(s, Math.max(0, Math.abs(s.roll) - 0.62) * dt * 0.95, 'side');
      damage(s, off * dt * (0.34 + s.v * 0.075), 'shock');
      if (brake && s.v > 9)
        damage(s, ((dt * (oldV - s.v)) / Math.max(0.001, dt)) * 0.065, 'brake');
    }
    s.heat = clamp(
      s.heat +
        (brake && s.v > 3 ? 5.4 + Math.max(0, -hill) * 28 : -2.9) *
          (brake ? 1 : 1 + s.mods[1] * 0.38) *
          dt,
      0,
      100,
    );
    s.d = Math.min(j.length + 36, s.d + s.v * dt);
    while (s.passed < s.events.length && s.events[s.passed].d <= s.d) {
      const e = s.events[s.passed++],
        gap = Math.abs(s.x - e.x);
      if (e.type === 'stamp' && gap <= 0.37) {
        s.stamps++;
        say(s, 'Yol mührü alındı');
      } else if (e.type !== 'stamp' && gap < 0.39 && s.v > 3) {
        const impact = 4 + s.v * 0.44;
        damage(s, impact, 'shock');
        s.hit++;
        s.shake = 0.9;
        s.flash = 0.25;
        s.v *= e.type === 'work' ? 0.7 : 0.84;
        s.x = clamp(s.x + (s.x >= e.x ? 0.16 : -0.16), -1.42, 1.42);
        say(
          s,
          e.type === 'ice'
            ? 'Buzda kaydın'
            : e.type === 'work'
              ? 'Yol çalışmasına girdin'
              : 'Çukur yükü sarstı',
        );
      }
    }
    if (old < j.length && s.d >= j.length)
      say(s, 'Depoya girdin · teslim için frene bas');
    if (s.d >= j.length + 36) s.v = Math.max(0, s.v - dt * 5);
    if (s.health <= 0) {
      s.status = 'lost';
      s.v = 0;
    } else if (s.d >= j.length && s.v < 0.65) {
      s.status = 'won';
      s.v = 0;
    }
  }
  function stars(s) {
    return s.status === 'won'
      ? 1 +
          Number(s.health >= 85) +
          Number(s.stamps === s.events.filter((e) => e.type === 'stamp').length)
      : 0;
  }
  const key = 'starlit-gecit-nakliyat-v1';
  function blank() {
    return { best: {}, mods: [0, 0, 0], spent: 0, sound: false, save: null };
  }
  function load(storage) {
    try {
      const p = JSON.parse(storage.getItem(key) || 'null');
      if (!p || typeof p !== 'object') return blank();
      const q = blank();
      q.sound = p.sound === true;
      for (const j of jobs) {
        const b = p.best?.[j.id];
        if (b && Number.isFinite(b.time) && b.time > 0)
          q.best[j.id] = {
            stars: clamp(Math.trunc(b.stars) || 1, 1, 3),
            time: b.time,
            health: clamp(Number(b.health) || 0, 0, 100),
            stamps: clamp(Number(b.stamps) || 0, 0, 5),
          };
      }
      q.mods = q.mods.map((_, i) => clamp(Math.trunc(p.mods?.[i]) || 0, 0, 2));
      q.spent = q.mods.reduce((a, v) => a + [0, 2, 5][v], 0);
      if (p.save && restore(p.save)) q.save = p.save;
      return q;
    } catch {
      return blank();
    }
  }
  function restore(a) {
    if (
      !a ||
      !jobs[a.id] ||
      !rigging.some((r) => r.id === a.rig) ||
      !Array.isArray(a.mods) ||
      a.mods.length !== 3
    )
      return null;
    const s = start(
      a.id,
      a.rig,
      a.mods.map((v) => clamp(v | 0, 0, 2)),
    );
    for (const field of [
      'd',
      'x',
      'v',
      'steer',
      'roll',
      'health',
      'heat',
      'time',
      'passed',
      'stamps',
      'hit',
    ]) {
      if (!Number.isFinite(a[field])) return null;
      s[field] = a[field];
    }
    if (
      s.d < 0 ||
      s.d > jobs[s.id].length + 36 ||
      s.health <= 0 ||
      s.health > 100 ||
      s.passed < 0 ||
      s.passed > s.events.length
    )
      return null;
    s.low = !!a.low;
    return s;
  }
  function saveRun(s) {
    const { events, status, notice, noticeTime, shake, flash, ...rest } = s;
    return rest;
  }
  function points(p) {
    return Object.values(p.best).reduce((a, b) => a + b.stars, 0) - p.spent;
  }
  function reward(p, s) {
    if (s.status !== 'won') return;
    const b = p.best[s.id] || {
      stars: 0,
      time: Infinity,
      health: 0,
      stamps: 0,
    };
    p.best[s.id] = {
      stars: Math.max(b.stars, stars(s)),
      time: Math.min(b.time, s.time),
      health: Math.max(b.health, s.health),
      stamps: Math.max(b.stamps, s.stamps),
    };
    p.save = null;
  }
  function buy(p, i) {
    if (!upgrades[i] || p.mods[i] >= 2) return false;
    const cost = 2 + p.mods[i];
    if (points(p) < cost) return false;
    p.spent += cost;
    p.mods[i]++;
    return true;
  }
  function open(p, id) {
    return !!jobs[id] && (id % 3 === 0 || !!p.best[id - 1]);
  }
  const clock = (t) =>
    Math.floor(t / 60) + ':' + String(Math.floor(t) % 60).padStart(2, '0');
  return {
    clamp,
    regions,
    jobs,
    rigging,
    upgrades,
    bends,
    grade,
    start,
    step,
    stars,
    key,
    load,
    restore,
    blank,
    saveRun,
    points,
    reward,
    buy,
    open,
    clock,
  };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = Nakliyat;
