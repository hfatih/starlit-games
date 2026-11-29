'use strict';
(() => {
  const M = Panayir,
    $ = (id) => document.getElementById(id),
    board = new Kabin.Board($('board'));
  const nf = new Intl.NumberFormat('tr-TR'),
    format = (n) => nf.format(Math.floor(n));
  const labels = { classic: 'Klasik', sprint: 'Zamana karşı' };
  const key = 'starlit.gece-panayiri.';
  let storage;
  try {
    storage = localStorage;
  } catch {}
  const memory = new Map();
  let memoryOnly = !storage;
  function read(name, fallback = null) {
    let raw = memory.get(name);
    if (!memoryOnly) {
      try {
        const stored = storage.getItem(key + name);
        if (stored !== null) {
          raw = stored;
          memory.set(name, stored);
        }
      } catch {
        memoryOnly = true;
      }
    }
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function write(name, value) {
    const raw = JSON.stringify(value);
    memory.set(name, raw);
    try {
      storage.setItem(key + name, raw);
    } catch {
      memoryOnly = true;
      $('save-warning').hidden = false;
    }
  }
  document.fonts?.ready.then(() => {
    board.base = null;
  });
  const savedPrefs = read('options', {}),
    prefs = {
      sound: savedPrefs?.sound !== false,
      music: savedPrefs?.music === true,
      reduced: savedPrefs?.reduced ?? matchMedia('(prefers-reduced-motion: reduce)').matches,
    };
  let mode = read('mode', 'classic');
  if (!Object.hasOwn(labels, mode)) mode = 'classic';
  let game = null,
    screen = 'home',
    panel = '',
    parent = '',
    saved = null,
    lastFocus = null,
    lastFrame = 0,
    uiTime = 0,
    saveTime = 0,
    ended = false,
    lastRun = null,
    rankMode = mode;
  const input = new Map();
  const music = PanayirSesi;
  const act = (id, label, cls = 'secondary', args = '') =>
    '<button data-do="' + id + '" class="' + cls + '" ' + args + '>' + label + '</button>';
  const showName = (current) => M.stages[current.stage].name;
  function records(which) {
    const list = read('rank-' + which, []);
    return Array.isArray(list)
      ? list
          .filter(
            (x) =>
              x &&
              typeof x.id === 'string' &&
              Number.isSafeInteger(x.score) &&
              x.score >= 0 &&
              Number.isFinite(x.date) &&
              Number.isSafeInteger(x.finals),
          )
          .slice(0, 5)
      : [];
  }
  function applyPrefs() {
    music.prefs(prefs);
    document.querySelector('.sound-bars').classList.toggle('off', !prefs.sound);
  }
  function loadCurrent() {
    const state = read('table');
    try {
      saved = state && M.Game.restore(state, () => {}) ? state : null;
    } catch {
      saved = null;
    }
  }
  function saveCurrent() {
    if (!game || game.s.phase === 'over') return;
    saved = game.s;
    write('table', saved);
  }
  function homeUI() {
    for (const el of document.querySelectorAll('[data-mode]'))
      el.setAttribute('aria-pressed', String(el.dataset.mode === mode));
    const best = records(mode)[0];
    $('best-home').textContent = best ? format(best.score) : '—';
    $('continue').hidden = !saved;
    if (saved)
      $('continue').textContent =
        'Kaldığın yerden sürdür · ' + labels[saved.mode] + ' · ' + format(saved.score) + ' puan';
  }
  function goHome() {
    clearInputs();
    screen = 'home';
    document.body.classList.remove('playing');
    $('table').hidden = true;
    $('home').hidden = false;
    loadCurrent();
    homeUI();
    $('start').focus({ preventScroll: true });
  }
  function enter(restoring = false) {
    const restored = restoring && M.Game.restore(saved, onEvent);
    if (restoring && !restored) {
      loadCurrent();
      homeUI();
      return;
    }
    closeDialog();
    game = restored || new M.Game(mode, Math.floor(Math.random() * 4294967296), onEvent);
    mode = game.s.mode;
    write('mode', mode);
    screen = 'play';
    ended = false;
    board.reset();
    input.clear();
    document.body.classList.add('playing');
    $('home').hidden = true;
    $('table').hidden = false;
    lastFrame = 0;
    uiTime = 0;
    saveTime = 0;
    music.unlock();
    saveCurrent();
    update();
    board.draw(game.s, 0, prefs.reduced);
  }
  function soundEvent(e) {
    music.play(e);
  }
  function onEvent(e) {
    board.event(e, prefs.reduced);
    soundEvent(e);
    if (['show', 'wheel', 'finale', 'launch', 'drain', 'tilt', 'over'].includes(e.type))
      uiTime = 0.07;
    if (e.type === 'over') ended = true;
  }
  function finish() {
    ended = false;
    const s = game.s,
      entries = records(s.mode),
      oldBest = entries[0]?.score ?? -1;
    lastRun = {
      id: s.id,
      date: Date.now(),
      score: s.score,
      finals: s.finals,
      jackpots: s.jackpots,
      bestShot: s.bestShot,
      skill: s.skillShots,
      combo: s.maxCombo,
      mode: s.mode,
      record: s.score > oldBest,
    };
    const all = [lastRun, ...entries.filter((r) => r.id !== s.id)]
      .sort((a, b) => b.score - a.score || b.date - a.date)
      .slice(0, 5);
    write('rank-' + s.mode, all);
    write('table', null);
    saved = null;
    clearInputs();
    showResult();
  }
  function open(id, title, body, closable = true) {
    if (!panel) lastFocus = document.activeElement;
    clearInputs();
    panel = id;
    $('veil').hidden = false;
    document.querySelector('main').inert = true;
    document.querySelector('header.top').inert = true;
    $('dialog').innerHTML =
      '<div class="modal-head"><h2 id="dialog-title">' +
      title +
      '</h2>' +
      (closable ? act('back', '×', 'close', 'aria-label="Kapat"') : '') +
      '</div>' +
      body;
    $('dialog').focus({ preventScroll: true });
  }
  function closeDialog() {
    panel = '';
    parent = '';
    $('veil').hidden = true;
    document.querySelector('main').inert = false;
    document.querySelector('header.top').inert = false;
    lastFrame = 0;
    if (lastFocus?.isConnected && lastFocus.getClientRects().length)
      lastFocus.focus({ preventScroll: true });
    lastFocus = null;
  }
  function back() {
    if (panel === 'over') return;
    const prev = parent,
      old = panel;
    closeDialog();
    if (prev === 'pause' && screen === 'play') {
      pause();
      return;
    }
    if (prev === 'over' && lastRun) {
      showResult();
      return;
    }
    if (old === 'replace') homeUI();
  }
  function showResult() {
    const s = lastRun;
    open(
      'over',
      labels[s.mode] + ' tamamlandı',
      '<div class="eyebrow">' +
        (s.record ? 'Yeni masa rekoru' : 'Son skor') +
        '</div><div class="result-score">' +
        format(s.score) +
        '</div>' +
        '<div class="result-line"><span>Büyük final</span><b>' +
        s.finals +
        '</b></div><div class="result-line"><span>Usta atış</span><b>' +
        s.skill +
        '</b></div><div class="result-line"><span>En uzun seri</span><b>' +
        s.combo +
        '</b></div><div class="result-line"><span>Büyük ödül</span><b>' +
        s.jackpots +
        '</b></div><div class="result-line"><span>En değerli vuruş</span><b>' +
        format(s.bestShot) +
        '</b></div>' +
        '<div class="button-row">' +
        act('again', 'Tekrar oyna', 'primary') +
        act('home', 'Ana ekran') +
        act('ranks', 'Skor defteri') +
        '</div>',
      false,
    );
  }
  function pause() {
    if (screen !== 'play' || game.s.phase === 'over') return;
    saveCurrent();
    parent = '';
    open(
      'pause',
      'Masa duraklatıldı',
      '<p>' +
        labels[game.s.mode] +
        ' · ' +
        format(game.s.score) +
        ' puan</p><div class="button-row">' +
        act('back', 'Oyuna dön', 'primary') +
        act('guide', 'Masa rehberi') +
        act('settings', 'Ayarlar') +
        act('leave', 'Kaydet ve çık') +
        '</div>',
    );
  }
  function guide() {
    open(
      'guide',
      'Masa rehberi',
      '<p>Yayı basılı tutarak gücü seç, bırakınca topu gönder. Güç arttıkça top daha soldaki harfe düşer. Turkuaz halkalı harften geçmek usta atış kazandırır.</p>' +
        '<dl class="key-table"><dt>A / Sol ok</dt><dd>Sol palet</dd><dt>D / Sağ ok</dt><dd>Sağ palet</dd><dt>Boşluk</dt><dd>Yayı çek ve bırak</dd><dt>N</dt><dd>Masayı sars</dd><dt>P / Esc</dt><dd>Duraklat</dd></dl>' +
        '<p>Dokunmatikte ekran düğmelerini veya masanın iki yarısını kullan. Paleti basılı tutarak topu karşıla, biraz salıp yeniden vurarak atış açısını değiştir.</p>' +
        '<details open><summary>Üç gösteri nasıl açılır?</summary><p>Üç ayrı yıldızlı tampona vur. Sonra iki turkuaz yan geçitten toplam üç kez geçerek dönme dolabın altı kabinini yak. Merkez gonguna yaptığın atış üç topu birden serbest bırakır.</p></details>' +
        '<details><summary>Çarpan, kurtarma ve tilt</summary><p>P, A ve N harflerini tamamlamak puan çarpanını en fazla dörde çıkarır. Palet tuşları yanan harfleri kaydırır. Yakın aralıklı tampon, geçit ve gong vuruşları seri bonusu verir. Her yeni topun ilk sekiz saniyesinde bir kurtarma hakkın var. Peş peşe üç sarsıntı paletleri kısa süre kilitler.</p></details><div class="button-row">' +
        act('back', 'Anladım', 'primary') +
        '</div>',
    );
  }
  function settings() {
    const row = (key, label, desc, on, off) =>
      '<div class="setting"><span><b>' +
      label +
      '</b><small>' +
      desc +
      '</small></span>' +
      act(
        'pref',
        prefs[key] ? on : off,
        'option',
        'data-pref="' + key + '" aria-pressed="' + Boolean(prefs[key]) + '"',
      ) +
      '</div>';
    open(
      'settings',
      'Kabin ayarları',
      row('sound', 'Ses', 'Paletler, çanlar ve masa sesleri', 'Açık', 'Kapalı') +
        row('music', 'Panayır valsi', 'Oyun sırasında çalan müzik', 'Açık', 'Kapalı') +
        row(
          'reduced',
          'Az hareket',
          'Işık halkalarını ve masa sarsıntısını azaltır',
          'Açık',
          'Kapalı',
        ) +
        '<div class="button-row">' +
        act('back', 'Tamam', 'primary') +
        '</div>',
    );
  }
  function ranks() {
    const entries = records(rankMode);
    open(
      'ranks',
      'Skor defteri',
      '<div class="button-row">' +
        ['classic', 'sprint']
          .map((v) =>
            act(
              'rank-mode',
              labels[v],
              'rank-mode',
              'data-rank="' + v + '" aria-pressed="' + (rankMode === v) + '"',
            ),
          )
          .join('') +
        '</div>' +
        (entries.length
          ? '<ol class="record-list">' +
            entries
              .map(
                (r, i) =>
                  '<li class="rank-row"><span>' +
                  (i + 1) +
                  '.</span><b>' +
                  format(r.score) +
                  '</b><small>' +
                  new Date(r.date).toLocaleDateString('tr-TR') +
                  ' · ' +
                  r.finals +
                  ' final</small></li>',
              )
              .join('') +
            '</ol>'
          : '<p style="margin-top:16px">Bu masada henüz tamamlanmış oyun yok.</p>') +
        '<div class="button-row">' +
        act('back', 'Geri', 'primary') +
        '</div>',
    );
  }
  function readout(s) {
    if (s.phase === 'ready')
      return s.pulling ? 'Yay gücü %' + Math.round(s.power * 100) : 'Yayı basılı tut, sonra bırak.';
    if (s.tilt > 0) return 'TİLT · ' + Math.ceil(s.tilt) + ' sn';
    if (s.messageTime > 0 && s.message) return s.message;
    if (s.saver > 0) return 'Kurtarma kapısı açık · ' + Math.ceil(s.saver) + ' sn';
    if (s.stage === 1) return 'Yanan kabinler · ' + s.cabins + '/6';
    if (s.stage === 3) return 'Büyük final · ' + s.balls.length + ' top';
    return M.stages[s.stage].goal;
  }
  function update() {
    const s = game.s,
      stage = M.stages[s.stage],
      score = String(s.score).padStart(6, '0'),
      info = s.mode === 'classic' ? 'Top ' + s.ballNo + ' / 3' : Math.ceil(s.timeLeft) + ' sn';
    $('mode-title').textContent = labels[s.mode];
    $('score').textContent = score;
    $('mini-score').textContent = format(s.score);
    $('mult').textContent = '×' + s.mult;
    $('ball-info').textContent = info;
    $('combo').textContent =
      s.combo > 1 ? s.combo + ' vuruşluk seri' : s.stage === 3 ? 'Çoklu top' : '';
    $('show').textContent = stage.name;
    $('goal').textContent = stage.goal;
    const count = stage.max,
      progress = M.progress(s);
    const lamps = Array.from(
      { length: count },
      (_, i) =>
        '<i class="' + ((s.stage === 0 ? s.lights[i] : i < progress) ? 'on' : '') + '"></i>',
    ).join('');
    if ($('lamps').innerHTML !== lamps) $('lamps').innerHTML = lamps;
    $('live').textContent = readout(s);
    $('mini-note').textContent =
      s.phase === 'live' && s.messageTime <= 0 && !s.tilt
        ? stage.name +
          ' · ' +
          (s.stage === 0
            ? progress + '/3 fener'
            : s.stage === 1
              ? s.cabins + '/6 kabin'
              : s.stage === 2
                ? 'Gonga vur'
                : s.balls.length + ' top')
        : readout(s);
    $('mini-status').textContent = info + '  ·  ×' + s.mult;
    $('charge').style.width = s.power * 100 + '%';
    $('launch').disabled = s.phase !== 'ready';
    $('launch').innerHTML =
      s.phase === 'ready'
        ? (s.pulling ? 'Fırlatmak için bırak' : 'Yayı çek') + ' <kbd>Boşluk</kbd>'
        : 'Top oyunda';
    const mid = $('mobile-middle');
    mid.textContent =
      s.phase === 'ready' ? (s.pulling ? '%' + Math.round(s.power * 100) : 'Yayı çek') : 'Sars';
    mid.disabled = s.phase === 'between';
    for (const el of document.querySelectorAll('[data-hold="left"],[data-hold="right"]'))
      el.classList.toggle('active', s.held[el.dataset.hold === 'left' ? 0 : 1]);
  }
  function action(id, el) {
    music.unlock();
    if (id === 'mode') {
      mode = el.dataset.mode;
      write('mode', mode);
      homeUI();
      return;
    }
    if (id === 'start') {
      if (saved) {
        open(
          'replace',
          'Yeni oyun açılsın mı?',
          '<p>Yarım kalan ' +
            labels[saved.mode] +
            ' masanın yerini yeni oyun alacak.</p><div class="button-row">' +
            act('new', 'Yeni masayı aç', 'primary') +
            act('continue', 'Eski masayı sürdür') +
            act('back', 'Vazgeç') +
            '</div>',
        );
      } else enter();
      return;
    }
    if (id === 'new' || id === 'again') {
      enter();
      return;
    }
    if (id === 'continue') {
      if (saved) enter(true);
      return;
    }
    if (id === 'pause') {
      if (!panel) pause();
      return;
    }
    if (id === 'back') {
      back();
      return;
    }
    if (id === 'settings' || id === 'guide' || id === 'ranks') {
      if (panel === 'pause' || panel === 'over') parent = panel;
      else if (!panel && screen === 'play') parent = 'pause';
      else if (!panel) parent = '';
      if (screen === 'play' && game.s.phase !== 'over') saveCurrent();
      if (id === 'settings') settings();
      else if (id === 'guide') guide();
      else {
        rankMode = mode;
        ranks();
      }
      return;
    }
    if (id === 'pref') {
      const k = el.dataset.pref;
      prefs[k] = !prefs[k];
      write('options', prefs);
      applyPrefs();
      if (prefs.sound) music.unlock();
      settings();
      $('dialog')
        .querySelector('[data-pref="' + k + '"]')
        .focus();
      return;
    }
    if (id === 'rank-mode') {
      rankMode = el.dataset.rank;
      ranks();
      return;
    }
    if (id === 'leave' || id === 'home') {
      if (id === 'leave') saveCurrent();
      closeDialog();
      goHome();
      return;
    }
    if (id === 'nudge' && screen === 'play' && !panel) {
      game.nudge();
      update();
    }
  }
  function clearInputs() {
    input.clear();
    if (game) game.releaseControls();
  }
  function hold(source, what) {
    if (screen !== 'play' || panel || input.has(source) || game.s.phase === 'over') return;
    music.unlock();
    input.set(source, what);
    if ([...input.values()].filter((v) => v === what).length > 1) return;
    if (what === 'spring') game.pull(true);
    else if (what === 'nudge') game.nudge();
    else game.setFlipper(what === 'left' ? 0 : 1, true);
    update();
  }
  function release(source, cancel = false) {
    const what = input.get(source);
    if (!what) return;
    input.delete(source);
    if ([...input.values()].includes(what) || !game) return;
    if (what === 'spring') {
      if (cancel) {
        game.s.pulling = false;
        game.s.power = 0;
      } else game.pull(false);
    } else if (what !== 'nudge') game.setFlipper(what === 'left' ? 0 : 1, false);
    if (screen === 'play') update();
  }
  document.addEventListener('click', (e) => {
    const el = e.target.closest('button');
    if (!el || el.disabled) return;
    if (el.dataset.do) {
      action(el.dataset.do, el);
      return;
    }
    if (e.detail === 0 && el.dataset.hold && !panel) {
      let v = el.dataset.hold;
      if (el.id === 'mobile-middle' && game.s.phase !== 'ready') v = 'nudge';
      if (v === 'spring') {
        game.pull(!game.s.pulling);
        update();
      } else {
        hold('button', v);
        setTimeout(() => release('button'), 110);
      }
    }
  });
  const keyMap = {
    KeyA: 'left',
    ArrowLeft: 'left',
    KeyD: 'right',
    ArrowRight: 'right',
    Space: 'spring',
    KeyN: 'nudge',
  };
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (panel) {
      if (e.code === 'Escape') {
        e.preventDefault();
        if (!e.repeat) back();
      }
      if (e.key === 'Tab') {
        const items = [...$('dialog').querySelectorAll('button:not(:disabled),summary')];
        if (!items.length) return;
        if (
          e.shiftKey &&
          (document.activeElement === items[0] || document.activeElement === $('dialog'))
        ) {
          e.preventDefault();
          items.at(-1).focus();
        } else if (!e.shiftKey && document.activeElement === items.at(-1)) {
          e.preventDefault();
          items[0].focus();
        }
      }
      return;
    }
    if (screen !== 'play') return;
    if (e.code === 'Escape' || e.code === 'KeyP') {
      e.preventDefault();
      if (!e.repeat) pause();
      return;
    }
    const v = keyMap[e.code];
    if (v) {
      e.preventDefault();
      if (!e.repeat) hold(e.code, v);
    }
  });
  document.addEventListener('keyup', (e) => release(e.code));
  document.addEventListener('pointerdown', (e) => {
    if (screen !== 'play' || panel || e.button !== 0) return;
    const el = e.target.closest('[data-hold],#board');
    if (!el || el.disabled) return;
    let v = el.dataset.hold;
    if (el.id === 'board') {
      const box = el.getBoundingClientRect();
      v =
        game.s.phase === 'ready'
          ? 'spring'
          : e.clientX < box.left + box.width / 2
            ? 'left'
            : 'right';
    }
    if (el.id === 'mobile-middle' && game.s.phase !== 'ready') v = 'nudge';
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    hold('p' + e.pointerId, v);
  });
  document.addEventListener('pointerup', (e) => release('p' + e.pointerId));
  for (const evt of ['pointercancel', 'lostpointercapture'])
    document.addEventListener(evt, (e) => release('p' + e.pointerId, true));
  function away() {
    if (screen === 'play' && game && game.s.phase !== 'over') {
      if (!panel) pause();
      else {
        clearInputs();
        saveCurrent();
      }
    }
  }
  window.addEventListener('blur', away);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) away();
  });
  window.addEventListener('pagehide', () => {
    if (screen === 'play') {
      clearInputs();
      saveCurrent();
    }
  });
  window.addEventListener('storage', (e) => {
    if (e.key === key + 'table' && screen === 'home') {
      loadCurrent();
      homeUI();
    }
  });
  function loop(ms) {
    const dt = lastFrame ? Math.min(0.1, (ms - lastFrame) / 1000) : 0;
    lastFrame = ms;
    if (screen === 'play' && game && !panel) {
      game.advance(dt);
      board.draw(game.s, dt, prefs.reduced);
      music.tick(true);
      uiTime += dt;
      saveTime += dt;
      if (uiTime > 0.065) {
        uiTime = 0;
        update();
      }
      if (ended) {
        update();
        finish();
      } else if (saveTime >= 2.5) {
        saveTime = 0;
        saveCurrent();
      }
    } else music.tick(false);
    requestAnimationFrame(loop);
  }
  loadCurrent();
  homeUI();
  applyPrefs();
  requestAnimationFrame(loop);
})();
