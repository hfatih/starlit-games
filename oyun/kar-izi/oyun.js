'use strict';
(() => {
  const A = KarAtlas,
    Y = KarYaris,
    D = KarDefter,
    S = KarSes,
    M = KarManzara,
    courses = A.courses;
  const el = (id) => document.getElementById(id);
  const medal = ['', 'Bronz', 'Gümüş', 'Altın'];
  const modes = {
    cup: 'Dağ Kupası',
    free: 'Serbest iniş',
    daily: 'Günün yarışı',
    replay: 'Kayıtlı iniş',
  };
  let page = 'home',
    section = 'courses',
    region = 0,
    recordTab = 'all',
    panel = '',
    phase = 'idle',
    mode = 'cup',
    race = null;
  let opts = D.options(),
    token = 0,
    selected = null,
    lastEntry = null,
    lastSaved = null,
    lastMode = '',
    previous = null,
    replay = null;
  let count = 0,
    countMarker = 4,
    stamp = 0,
    frameId = 0,
    acc = 0,
    lastHud = -1,
    lastDraft = 0,
    replayTime = 0;
  let replayRate = 1,
    analysisFromArchive = false,
    eventCursor = 0,
    focusReturn = null,
    pausedPhase = 'running';
  const keySet = new Set(),
    fingers = new Map();
  const fmtTime = (value) => {
    const n = Math.max(0, Math.round(value * 100));
    return (
      Math.floor(n / 6000) +
      ':' +
      String(Math.floor(n / 100) % 60).padStart(2, '0') +
      '.' +
      String(n % 100).padStart(2, '0')
    );
  };
  const km = (n) =>
    (n / 1000).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) +
    ' km';
  const num = (n) => String(n).padStart(2, '0');
  const button = (action, text, style = 'secondary') =>
    '<button class="' + style + '" data-act="' + action + '">' + text + '</button>';
  const actions = (...items) => '<div class="dialog-actions">' + items.join('') + '</div>';
  const stat = (key, v) => '<div class="stat-row"><span>' + key + '</span><b>' + v + '</b></div>';
  const panorama = (canvas, r, seed, compact = false) => {
    if (!canvas) return;
    canvas.width = compact ? 460 : 620;
    canvas.height = compact ? 142 : 202;
    const c = canvas.getContext('2d');
    // Crop the painted upper part of the racing panorama for the piste atlas.
    const full = document.createElement('canvas');
    full.width = canvas.width;
    full.height = compact ? 315 : 420;
    KarUfuk.paint(full.getContext('2d'), full.width, full.height, r, seed);
    c.drawImage(
      full,
      0,
      full.height * 0.06,
      full.width,
      full.height * 0.4,
      0,
      0,
      canvas.width,
      canvas.height,
    );
  };
  function clearInput() {
    keySet.clear();
    fingers.clear();
    document.querySelectorAll('[data-key].on').forEach((b) => b.classList.remove('on'));
  }
  function hideDialog(restore = true) {
    const was = !!panel;
    panel = '';
    el('veil').hidden = true;
    el('salon').inert = false;
    el('race').inert = false;
    if (was && restore && focusReturn?.isConnected) focusReturn.focus({ preventScroll: true });
    focusReturn = null;
  }
  function dialog(id, kicker, title, body) {
    if (!panel) focusReturn = document.activeElement;
    panel = id;
    el('veil').hidden = false;
    el('salon').inert = true;
    el('race').inert = true;
    el('dialog').innerHTML =
      '<p class="eyebrow"><i></i>' + kicker + '</p><h2 id="dialog-title">' + title + '</h2>' + body;
    el('dialog').focus({ preventScroll: true });
  }
  function halt() {
    cancelAnimationFrame(frameId);
    frameId = 0;
    stamp = 0;
    acc = 0;
    clearInput();
    S.quiet();
  }
  function toPage(v) {
    token++;
    halt();
    hideDialog(false);
    phase = 'idle';
    page = v;
    el('race').hidden = v !== 'race';
    el('salon').hidden = v === 'race';
    el('home').hidden = v !== 'home';
    el('library').hidden = v !== 'library';
    if (v !== 'race') window.scrollTo(0, 0);
  }
  function home() {
    toPage('home');
    const n = D.opened(),
      m = D.medals();
    el('cup-button').textContent =
      n === 20 ? 'Kupa pistlerini aç' : n ? 'Kupaya devam' : 'Kupaya başla';
    el('home-m').textContent = num(m.filter(Boolean).length);
    const saved = D.draft();
    el('resume').hidden = !saved;
    if (saved) el('resume').textContent = 'İnişe dön · ' + courses[saved.id].name;
    el('regions').innerHTML = KarDaglari.map(
      (r, i) =>
        '<button class="range" data-region="' +
        i +
        '"><canvas aria-hidden="true"></canvas><span class="caption"><strong>' +
        r.name +
        '</strong><small>' +
        m.slice(i * 5, i * 5 + 5).filter(Boolean).length +
        ' / 5 pist</small></span></button>',
    ).join('');
    document
      .querySelectorAll('.range canvas')
      .forEach((c, i) => panorama(c, i, courses[i * 5].seed, true));
  }
  function tabs(items, active, property) {
    return items
      .map(
        ([v, t]) =>
          '<button class="tab" data-' +
          property +
          '="' +
          v +
          '" aria-pressed="' +
          (v === active) +
          '">' +
          t +
          '</button>',
      )
      .join('');
  }
  function library(type = 'courses', r = region, tab = recordTab) {
    toPage('library');
    section = type;
    region = r;
    recordTab = tab;
    el('lib-heading').textContent = type === 'courses' ? 'Pist defteri' : 'Yarış karnem';
    if (type === 'courses') {
      el('tabs').innerHTML = tabs(
        KarDaglari.map((d, i) => [i, d.name]),
        r,
        'tab',
      );
      const reg = KarDaglari[r],
        m = D.medals();
      el('shelf').innerHTML =
        '<div class="region-brief"><canvas id="district-art" aria-hidden="true"></canvas><div><h2>' +
        reg.name +
        '</h2><p>' +
        reg.description +
        '</p></div></div><div class="course-grid">' +
        courses
          .filter((t) => t.region === r)
          .map(
            (t) =>
              '<button class="course" data-course="' +
              t.id +
              '"><span class="slope-number">PİST ' +
              num(t.id + 1) +
              '</span><h3>' +
              t.name +
              '</h3><small>' +
              km(t.length) +
              ' · ' +
              t.gates +
              ' kapı · ' +
              (m[t.id] ? medal[m[t.id]] : t.difficulty) +
              '</small></button>',
          )
          .join('') +
        '</div>';
      panorama(el('district-art'), r, courses[r * 5].seed);
    } else {
      el('tabs').innerHTML = tabs(
        [
          ['all', 'Pist dereceleri'],
          ['daily', 'Günlük yarışlar'],
        ],
        tab,
        'recordtab',
      );
      const entries =
        tab === 'daily'
          ? (D.read('tarihler', []) || [])
              .map((day) => D.record(A.hash(day) % 20, day))
              .filter(Boolean)
          : courses.map((t) => D.record(t.id)).filter(Boolean);
      el('shelf').innerHTML = entries.length
        ? entries
            .map(
              (e) =>
                '<button class="record-row" data-entry="' +
                e.id +
                '" data-day="' +
                e.day +
                '"><span><strong>' +
                courses[e.id].name +
                '</strong><small>' +
                (e.day || KarDaglari[courses[e.id].region].name) +
                ' · ' +
                e.hits +
                ' / ' +
                e.count +
                ' kapı</small></span><b>' +
                fmtTime(e.total) +
                ' · ' +
                medal[e.medal] +
                '</b></button>',
            )
            .join('')
        : '<p class="empty">' +
          (tab === 'daily'
            ? 'Günün yarışını bitirdiğinde süre ve iniş kaydın burada görünecek.'
            : 'İlk kez finişe ulaştığında dereceni ve o inişin tekrarını burada bulacaksın.') +
          '</p>';
    }
  }
  function intro(id, m, day = '') {
    selected = { id, mode: m, day };
    const t = courses[id],
      limits = Y.targets(t);
    const best = D.record(id, day),
      saved = D.draft(),
      can = saved?.id === id && saved.mode === m && saved.day === day;
    dialog(
      'intro',
      modes[m] + (day ? ' · ' + day : ''),
      t.name,
      '<canvas class="card-art" id="intro-art" aria-hidden="true"></canvas><p>' +
        t.tip +
        '</p>' +
        stat('Pist', km(t.length) + ' · ' + t.gates + ' kapı') +
        stat('Altın hedefi', fmtTime(limits.gold)) +
        (best ? stat('En iyi süren', fmtTime(best.total)) : '') +
        '<p class="subtle">Sol ve sağ ile dön. Çömelerek hızlan, frenle dönüşü daralt. Kaçan her kapı üç saniye ekler.</p>' +
        actions(
          button('start', m === 'free' ? 'Serbest kay' : 'İnişe başla', 'primary'),
          m === 'cup' ? button('free-start', 'Serbest kay') : '',
          can ? button('resume', 'Kaldığın yerden') : '',
          button('back', 'Geri', 'under'),
        ),
    );
    panorama(el('intro-art'), t.region, t.seed, true);
  }
  function daily() {
    const day = A.dayKey();
    intro(A.hash(day) % 20, 'daily', day);
  }
  async function launch(sel, saved = null, watch = null, startAt = 0) {
    if (!sel || !courses[sel.id]) return;
    const request = ++token;
    halt();
    dialog(
      'loading',
      'Pist hazırlığı',
      courses[sel.id].name,
      '<p>Kar yüzeyi hazırlanıyor…</p>' + actions(button('cancel-load', 'Geri')),
    );
    try {
      await A.load(sel.id);
    } catch {
      if (request === token)
        dialog(
          'loaderror',
          'Pist hazırlığı',
          'Pist açılamadı',
          '<p>Bağlantını kontrol edip yeniden dene.</p>' +
            actions(button('retryload', 'Yeniden dene', 'primary'), button('home', 'Ana ekran')),
        );
      return;
    }
    if (request !== token) return;
    toPage('race');
    mode = watch ? 'replay' : sel.mode;
    selected = sel;
    race = Y.create(A.compile(sel.id), sel.day);
    previous = D.record(sel.id, sel.day);
    if (saved) D.restore(race, saved);
    replay = watch;
    race.surface = race.mesh.surface(race.s, race.x);
    el('race-name').textContent = race.track.name;
    el('race-mode').textContent = modes[mode] + '  /  ' + KarDaglari[race.track.region].name;
    el('countdown').hidden = !!watch;
    el('race-notice').textContent = '';
    document.querySelector('.touch').style.visibility = watch ? 'hidden' : '';
    count = saved ? 0.9 : 2.75;
    countMarker = 4;
    phase = watch ? 'replay' : 'countdown';
    replayTime = 0;
    eventCursor = 0;
    replayRate = 1;
    el('replay-tools').hidden = !watch;
    el('rate').textContent = '1×';
    if (watch && startAt > 0) seekReplay(startAt);
    lastHud = -1;
    lastDraft = race.t;
    if (!saved && !watch) D.write('taslak', null);
    if (watch) el('keys-hint').textContent = 'Kayıtlı iniş · Esc Duraklat';
    else el('keys-hint').innerHTML = '← → Dön <i>·</i> ↑ Çömel <i>·</i> ↓ Fren';
    hud();
    paint();
    loopStart();
  }
  function paint() {
    const g = opts.ghost && previous && mode !== 'replay' ? Y.ghost(previous.trace, race.t) : null;
    M.render(el('view'), race, opts, g);
  }
  function map() {
    const c = el('map').getContext('2d'),
      w = 116,
      h = 155,
      t = race.track,
      mesh = race.mesh,
      pad = 10;
    c.clearRect(0, 0, w, h);
    const p = (s, x = 0) => [
      w / 2 + (mesh.line(s).center + x) * 1.63,
      h - pad - ((h - 2 * pad) * s) / t.length,
    ];
    c.beginPath();
    for (let i = 0; i <= 60; i++) {
      const a = p((t.length * i) / 60);
      if (!i) c.moveTo(...a);
      else c.lineTo(...a);
    }
    c.strokeStyle = '#638594';
    c.lineWidth = 6;
    c.lineJoin = 'round';
    c.stroke();
    for (const g of race.gates) {
      const [x, y] = p(g.z, g.x);
      c.fillStyle = g.status < 0 ? '#ff987b' : g.status ? '#96d8c5' : '#f2f3e7';
      c.fillRect(x - 2, y - 1.4, 4, 2.8);
    }
    const [x, y] = p(race.s, race.x);
    c.fillStyle = '#ff805a';
    c.beginPath();
    c.arc(x, y, 4.6, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = 'white';
    c.lineWidth = 1.3;
    c.stroke();
  }
  function hud() {
    const r = race,
      t = r.track,
      g = r.gates[r.next];
    el('time').textContent = fmtTime(r.t + r.penalty);
    el('speed').textContent = Math.round(r.v * 3.6);
    el('snow').textContent =
      r.surface.ice > 0.42 ? 'Mavi buz' : r.surface.powder > 0.53 ? 'Yumuşak kar' : 'Sıkı kar';
    el('height').textContent = Math.round(t.altitude - r.mesh.line(r.s).drop) + ' m';
    el('gate-label').textContent = g ? 'KAPI ' + num(r.next + 1) + ' / ' + num(t.gates) : 'FİNİŞ';
    const dx = g ? g.x + r.mesh.line(g.z).center - (r.x + r.mesh.line(r.s).center) : 0;
    el('gate-dir').textContent = g
      ? Math.abs(dx) < g.w * 0.41
        ? 'Karşıda'
        : dx < 0
          ? 'Solda'
          : 'Sağda'
      : 'Düz devam';
    el('gate-dist').textContent = Math.ceil(Math.max(0, (g ? g.z : t.length) - r.s)) + ' m';
    el('progress').textContent = Math.round((100 * r.s) / t.length) + '%';
    el('line-fill').style.width = (100 * r.s) / t.length + '%';
    let notice = r.messageTime > 0 ? r.message : '';
    if (
      notice &&
      r.next &&
      previous?.gates?.[r.next - 1] &&
      mode !== 'replay' &&
      !notice.startsWith('Engele')
    ) {
      const delta = r.gateTimes[r.next - 1] - previous.gates[r.next - 1];
      notice += ' · ' + (delta >= 0 ? '+' : '−') + Math.abs(delta).toFixed(1) + ' sn';
    }
    if (el('race-notice').textContent !== notice) el('race-notice').textContent = notice;
    map();
  }
  function input() {
    const held = (k) => keySet.has(k) || [...fingers.values()].includes(k);
    return {
      steer: Number(held('right')) - Number(held('left')),
      tuck: held('tuck'),
      brake: held('brake'),
    };
  }
  function traceInk(r) {
    if (!r.ink.length || r.s - r.ink.at(-1).s > 0.45) {
      r.ink.push({ s: r.s, x: r.x });
      if (r.ink.length > 42) r.ink.shift();
    }
  }
  function endRace() {
    halt();
    phase = 'result';
    el('countdown').hidden = true;
    hud();
    paint();
    lastEntry = Y.result(race);
    lastMode = mode;
    lastSaved = D.finish(lastEntry, mode);
    if (lastEntry.medal > 1) S.cue('medal');
    result();
  }
  function result(fromArchive = false) {
    const e = lastEntry,
      t = courses[e.id],
      limit = Y.targets(t);
    const title = fromArchive
      ? t.name
      : lastMode === 'cup' && e.id === 19
        ? 'Dağ Kupası tamamlandı'
        : 'Finiş çizgisi';
    analysisFromArchive = fromArchive;
    const text = fromArchive ? 'Kayıtlı derece' : lastSaved.pb ? 'Kişisel rekor' : 'İniş süresi';
    const next = !fromArchive && lastMode === 'cup' && e.id < 19;
    dialog(
      fromArchive ? 'record' : 'result',
      modes[lastMode] || 'Yarış karnem',
      title,
      '<span class="medal">' +
        medal[e.medal] +
        ' madalya · ' +
        text +
        '</span><div class="score">' +
        fmtTime(e.total) +
        '</div>' +
        stat('Kayma süresi', fmtTime(e.time)) +
        stat('Ceza', '+' + e.penalty + ' sn') +
        stat('Kapılar', e.hits + ' / ' + e.count) +
        stat('En yüksek hız', Math.round(e.speed * 3.6) + ' km/sa') +
        (e.medal < 3
          ? stat(
              e.medal === 1 ? 'Gümüş hedefi' : 'Altın hedefi',
              fmtTime(e.medal === 1 ? limit.silver : limit.gold),
            )
          : '') +
        actions(
          next ? button('next', 'Sonraki pist', 'primary') : '',
          button('watch', 'İnişi izle', next ? 'secondary' : 'primary'),
          button('review', 'Kapı analizi'),
          button('retry', 'Tekrar kay'),
          button(fromArchive ? 'back' : 'records', fromArchive ? 'Karneye dön' : 'Karnem', 'under'),
          fromArchive ? '' : button('home', 'Ana ekran', 'under'),
        ),
    );
  }
  function replayFrame(dt) {
    replayTime += dt * replayRate;
    if (replayTime >= replay.time) {
      halt();
      phase = 'result';
      el('countdown').hidden = true;
      lastEntry = replay;
      dialog(
        'replayend',
        'Kayıtlı iniş',
        'Tekrar tamamlandı',
        stat('Derece', fmtTime(replay.total)) +
          actions(
            button('watch', 'Yeniden izle', 'primary'),
            button('records', 'Karnem'),
            button('home', 'Ana ekran', 'under'),
          ),
      );
      return;
    }
    positionReplay(dt, true);
  }
  function positionReplay(dt, sound) {
    const p = Y.ghost(replay.trace, replayTime);
    if (!p) return;
    Object.assign(race, p);
    race.t = replayTime;
    race.surface = race.mesh.surface(race.s, race.x);
    while (
      eventCursor < replay.events.length &&
      replay.events[eventCursor][0] <= replayTime * 1000
    ) {
      const [, kind, idx] = replay.events[eventCursor++];
      if (kind === 'hit') {
        race.penalty += 2;
        race.skid = 0.6;
        if (sound) S.cue('hit');
      } else {
        const g = race.gates[idx];
        g.status = kind === 'gate' ? 1 : -1;
        if (g.status < 0) race.penalty += 3;
        race.next = idx + 1;
        if (sound) S.cue(kind);
      }
    }
    race.skid = Math.max(0, race.skid - dt);
    traceInk(race);
  }
  function seekReplay(time) {
    replayTime = A.clamp(time, 0, Math.max(0, replay.time - 0.05));
    race.next = 0;
    race.penalty = 0;
    race.skid = 0;
    eventCursor = 0;
    race.ink.length = 0;
    race.gates.forEach((g) => (g.status = 0));
    positionReplay(0, false);
    hud();
  }
  function analysis() {
    const e = lastEntry,
      events = e.events.filter((q) => q[1] !== 'hit');
    dialog(
      'analysis',
      'İniş analizi',
      courses[e.id].name,
      stat('Tam ortadan', e.clean + ' / ' + e.count) +
        stat('En uzun kapı serisi', e.streak) +
        '<p class="subtle">Bir kapıyı seçerek inişini o dönüşün hemen öncesinden izle.</p><div class="gate-list">' +
        events
          .map(
            ([ms, kind, i]) =>
              '<button class="gate-row" data-split="' +
              ms +
              '"><b>Kapı ' +
              num(i + 1) +
              '</b><span class="' +
              (kind === 'miss' ? 'miss' : 'passed') +
              '">' +
              (kind === 'miss' ? 'Kaçtı · +3 sn' : 'Geçildi') +
              '</span><strong>' +
              fmtTime(e.gates[i]) +
              '</strong></button>',
          )
          .join('') +
        '</div>' +
        actions(button('back', 'Dereceye dön', 'primary')),
    );
  }
  function animate(now) {
    if (!['running', 'countdown', 'replay'].includes(phase)) return;
    const raw = stamp ? (now - stamp) / 1000 : 0;
    stamp = now;
    const dt = Math.min(raw, 0.14);
    if (phase === 'countdown') {
      count -= dt;
      if (count <= 0) {
        phase = 'running';
        el('countdown').hidden = true;
        S.cue('start');
      } else if (Math.ceil(count) !== countMarker) {
        countMarker = Math.ceil(count);
        el('countdown').textContent = countMarker;
        S.cue('count');
      }
    } else if (phase === 'replay') {
      replayFrame(dt);
      if (phase !== 'replay') return;
    } else {
      acc += dt;
      const controls = input();
      while (acc >= 1 / 90 && !race.done) {
        Y.tick(race, controls, 1 / 90, S.cue);
        traceInk(race);
        acc -= 1 / 90;
      }
      if (race.done) {
        endRace();
        return;
      }
      if (race.t - lastDraft >= 3) {
        D.saveRace(race, mode);
        lastDraft = race.t;
      }
    }
    if (now - lastHud > 72 || lastHud < 0) {
      hud();
      if (phase === 'running' || phase === 'replay')
        S.ride(race.v / 38, Math.max(Math.abs(race.lean) * 0.77, race.brake), race.surface.ice);
      lastHud = now;
    }
    paint();
    frameId = requestAnimationFrame(animate);
  }
  function loopStart() {
    stamp = 0;
    acc = 0;
    frameId = requestAnimationFrame(animate);
  }
  function pause() {
    if (!['countdown', 'running', 'replay'].includes(phase)) return;
    pausedPhase = phase;
    phase = 'pause';
    halt();
    if (mode !== 'replay') D.saveRace(race, mode);
    pausePanel();
  }
  function pausePanel() {
    dialog(
      'pause',
      modes[mode],
      mode === 'replay' ? 'Tekrar duraklatıldı' : 'Pist molası',
      '<p>' +
        race.track.name +
        ' · ' +
        Math.round(race.s) +
        ' / ' +
        race.track.length +
        ' m</p>' +
        actions(
          button('continue', 'Devam et', 'primary'),
          button('settings', 'Ayarlar'),
          button('help', 'Kontroller'),
          mode === 'replay' ? '' : button('restart', 'İnişi baştan al', 'under'),
          button('home', 'Ana ekran', 'under'),
        ),
    );
  }
  function resumeRun() {
    hideDialog(false);
    phase = pausedPhase;
    clearInput();
    loopStart();
  }
  function settings() {
    const items = [
      ['audio', 'Ses'],
      ['line', 'Pist kılavuzu'],
      ['ghost', 'Rekor kayakçısı'],
    ];
    dialog(
      'settings',
      'Kar İzi',
      'Ayarlar',
      items
        .map(
          ([k, n]) =>
            '<div class="setting"><strong>' +
            n +
            '</strong><button data-option="' +
            k +
            '" aria-pressed="' +
            opts[k] +
            '">' +
            (opts[k] ? 'Açık' : 'Kapalı') +
            '</button></div>',
        )
        .join('') +
        '<p class="subtle">Rekor kayakçısı, aynı pistteki en hızlı kayıtlı inişini seninle birlikte kayar.</p>' +
        actions(button('back', 'Geri', 'primary')),
    );
  }
  function help() {
    dialog(
      'help',
      'Kayak okulu',
      'İlk inişin',
      '<p>Her kapıda iki aynı renkli bayrağın arasından geç. Bir kapıyı kaçırırsan üç, pistteki bir engele dokunursan iki ceza saniyesi eklenir.</p>' +
        stat('← → veya A / D', 'Dön') +
        stat('↑ veya W', 'Çömel ve hızlan') +
        stat('↓ veya S', 'Frenle') +
        stat('Esc veya P', 'Duraklat') +
        '<p class="subtle">Telefonda iki parmağınla aynı anda dönebilir ve frenleyebilirsin. Mavi buzda dönüşe erken gir. Yumuşak kenar karında hız düşer.</p>' +
        actions(button('back', 'Geri dön', 'primary')),
    );
  }
  function back() {
    if (panel === 'analysis') {
      result(analysisFromArchive);
      return;
    }
    if (panel === 'pause') {
      resumeRun();
      return;
    }
    if (['help', 'settings', 'restart'].includes(panel) && phase === 'pause') {
      pausePanel();
      return;
    }
    if (panel === 'intro' && page === 'race' && phase === 'result') {
      result();
      return;
    }
    if (panel === 'result' || panel === 'replayend') {
      home();
      return;
    }
    if (panel === 'loading' || panel === 'loaderror') {
      token++;
      if (page === 'race') {
        home();
        return;
      }
    }
    if (panel === 'record') {
      library('records', region, recordTab);
      return;
    }
    hideDialog();
  }
  function doAct(a) {
    if (a === 'home') {
      if (
        page === 'race' &&
        race &&
        mode !== 'replay' &&
        ['running', 'countdown', 'pause'].includes(phase)
      )
        D.saveRace(race, mode);
      home();
      return;
    }
    if (a === 'back' || a === 'cancel-load') {
      back();
      return;
    }
    if (a === 'courses' || a === 'records') {
      library(a);
      return;
    }
    if (a === 'cup') {
      if (D.opened() === 20) library('courses', 0);
      else intro(D.opened(), 'cup');
      return;
    }
    if (a === 'daily') {
      daily();
      return;
    }
    if (a === 'settings') {
      settings();
      return;
    }
    if (a === 'help') {
      help();
      return;
    }
    if (a === 'free-start') {
      launch({ ...selected, mode: 'free', day: '' });
      return;
    }
    if (a === 'start' || a === 'retryload') {
      launch(selected);
      return;
    }
    if (a === 'resume') {
      const d = D.draft();
      if (d) launch({ id: d.id, mode: d.mode, day: d.day }, d);
      return;
    }
    if (a === 'pause') {
      pause();
      return;
    }
    if (a === 'continue') {
      resumeRun();
      return;
    }
    if (a === 'restart') {
      dialog(
        'restart',
        'Dağ Kupası',
        'Baştan kayılsın mı?',
        '<p>Bu inişe başlangıç çizgisinden döneceksin.</p>' +
          actions(button('start', 'Baştan kay', 'primary'), button('back', 'Vazgeç')),
      );
      return;
    }
    if (a === 'next') {
      intro(Math.min(19, lastEntry.id + 1), 'cup');
      return;
    }
    if (a === 'review') {
      analysis();
      return;
    }
    if (['rewind', 'forward', 'rate'].includes(a) && phase === 'replay') {
      if (a === 'rate') {
        replayRate = replayRate === 1 ? 2 : replayRate === 2 ? 0.5 : 1;
        el('rate').textContent = String(replayRate).replace('.', ',') + '×';
      } else seekReplay(replayTime + (a === 'rewind' ? -5 : 5));
      return;
    }
    if (a === 'watch') {
      launch(
        { id: lastEntry.id, mode: lastEntry.day ? 'daily' : 'free', day: lastEntry.day },
        null,
        lastEntry,
      );
      return;
    }
    if (a === 'retry') {
      intro(
        lastEntry.id,
        lastEntry.day ? 'daily' : lastMode === 'cup' ? 'cup' : 'free',
        lastEntry.day,
      );
      return;
    }
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled || b.dataset.key) return;
    const v = b.dataset;
    S.unlock();
    if (v.split !== undefined && panel === 'analysis') {
      launch(
        { id: lastEntry.id, mode: lastEntry.day ? 'daily' : 'free', day: lastEntry.day },
        null,
        lastEntry,
        Number(v.split) / 1000 - 2.5,
      );
      return;
    }
    if (v.option) {
      opts[v.option] = !opts[v.option];
      D.write('options', opts);
      S.enable(opts.audio);
      if (opts.audio) S.unlock();
      settings();
      el('dialog')
        .querySelector('[data-option="' + v.option + '"]')
        ?.focus();
      return;
    }
    if (v.act) {
      if (!['pause', 'continue'].includes(v.act)) S.cue('click');
      doAct(v.act);
      return;
    }
    if (v.region !== undefined || v.tab !== undefined)
      library('courses', Number(v.region ?? v.tab));
    else if (v.recordtab) library('records', region, v.recordtab);
    else if (v.course !== undefined)
      intro(Number(v.course), Number(v.course) <= D.opened() ? 'cup' : 'free');
    else if (v.entry !== undefined) {
      const entry = D.record(Number(v.entry), v.day);
      if (entry) {
        lastEntry = entry;
        lastMode = entry.day ? 'daily' : 'free';
        result(true);
      }
    }
  });
  const bindings = {
    ArrowLeft: 'left',
    KeyA: 'left',
    ArrowRight: 'right',
    KeyD: 'right',
    ArrowUp: 'tuck',
    KeyW: 'tuck',
    ArrowDown: 'brake',
    KeyS: 'brake',
  };
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (panel) {
      if (e.code === 'Escape' && !e.repeat) {
        e.preventDefault();
        back();
      }
      if (e.code === 'Tab') {
        const bs = [...el('dialog').querySelectorAll('button:not(:disabled)')];
        if (
          e.shiftKey &&
          (document.activeElement === bs[0] || document.activeElement === el('dialog'))
        ) {
          e.preventDefault();
          bs.at(-1)?.focus();
        } else if (!e.shiftKey && document.activeElement === bs.at(-1)) {
          e.preventDefault();
          bs[0]?.focus();
        }
      }
      return;
    }
    if (page !== 'race') return;
    if (e.code === 'Escape' || e.code === 'KeyP') {
      e.preventDefault();
      if (!e.repeat) pause();
      return;
    }
    if (bindings[e.code]) {
      e.preventDefault();
      keySet.add(bindings[e.code]);
      S.unlock();
    }
  });
  document.addEventListener('keyup', (e) => {
    if (bindings[e.code]) keySet.delete(bindings[e.code]);
  });
  for (const b of document.querySelectorAll('[data-key]')) {
    b.addEventListener('pointerdown', (e) => {
      if (panel) return;
      e.preventDefault();
      S.unlock();
      fingers.set(e.pointerId, b.dataset.key);
      b.classList.add('on');
      b.setPointerCapture(e.pointerId);
    });
    const release = (e) => {
      fingers.delete(e.pointerId);
      if (![...fingers.values()].includes(b.dataset.key)) b.classList.remove('on');
    };
    b.addEventListener('pointerup', release);
    b.addEventListener('pointercancel', release);
    b.addEventListener('lostpointercapture', release);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
  });
  window.addEventListener('blur', () => {
    if (page === 'race') pause();
  });
  window.addEventListener('pagehide', () => {
    if (page === 'race' && mode !== 'replay' && phase !== 'result' && race) D.saveRace(race, mode);
  });
  window.addEventListener('resize', () => {
    if (page === 'race' && race && phase === 'pause') paint();
  });
  S.enable(opts.audio);
  home();
})();
