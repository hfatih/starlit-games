'use strict';
(() => {
  const N = Nakliyat,
    $ = (s) => document.querySelector(s),
    $$ = (s) => Array.from(document.querySelectorAll(s));
  let store = null;
  try {
    store = window.localStorage;
  } catch {}
  const p = N.load(store),
    modal = $('#modal'),
    held = new Set();
  const down = { gas: false, brake: false, steer: 0 },
    touch = new Map();
  let run = null,
    paused = false,
    mode = '',
    chosenRig = '',
    lastTick = 0,
    accum = 0,
    hudTick = 0,
    saveTick = 0,
    raf = 0,
    exitAction = null;
  let context = null,
    engine = null,
    volume = null,
    music = null;
  const km = (n) =>
    (n / 1000).toLocaleString('tr-TR', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 2,
    }) + ' km';
  const tn = (n) => n.toLocaleString('tr-TR', { maximumFractionDigits: 1 });
  const asset = (n) => 'varlik/' + n;
  const stars = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);
  const bestCount = () => Object.keys(p.best).length;
  const nextJob = () =>
    N.jobs.find((j) => N.open(p, j.id) && !p.best[j.id])?.id ?? 0;
  function persist() {
    try {
      store?.setItem(N.key, JSON.stringify(p));
    } catch {}
  }
  function save() {
    if (run?.status === 'drive') {
      p.save = N.saveRun(run);
      persist();
    }
  }
  function toggleSound() {
    p.sound = !p.sound;
    persist();
    renderSound();
    syncSound();
  }
  function renderSound() {
    $('#audio').setAttribute('aria-pressed', p.sound);
    $('#soundtext').textContent = p.sound ? 'Ses açık' : 'Ses kapalı';
  }
  function syncSound() {
    if (!p.sound || !run || paused || run.status !== 'drive') {
      music?.pause();
      if (volume && context)
        volume.gain.setTargetAtTime(0, context.currentTime, 0.04);
      return;
    }
    try {
      if (!context) {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (AudioCtor) {
          context = new AudioCtor();
          engine = context.createOscillator();
          volume = context.createGain();
          const cutoff = context.createBiquadFilter();
          cutoff.type = 'lowpass';
          cutoff.frequency.value = 170;
          engine.type = 'sawtooth';
          engine.frequency.value = 37;
          volume.gain.value = 0;
          engine.connect(cutoff).connect(volume).connect(context.destination);
          engine.start();
        }
      }
      context?.resume()?.catch(() => {});
      if (!music) {
        music = new Audio(asset('yol-radyosu.ogg'));
        music.loop = true;
        music.volume = 0.3;
      }
      music.play().catch(() => {});
      mixEngine();
    } catch {}
  }
  function mixEngine() {
    if (!context || !engine || !p.sound || paused || !run) return;
    const rpm = run.low ? run.v * 1.5 : run.v % 6;
    engine.frequency.setTargetAtTime(
      29 + rpm * 2 + (down.gas ? 7 : 0),
      context.currentTime,
      0.16,
    );
    volume.gain.setTargetAtTime(
      down.gas ? 0.032 : 0.014,
      context.currentTime,
      0.18,
    );
  }
  function effect(hz) {
    if (!context || !p.sound) return;
    const osc = context.createOscillator(),
      gain = context.createGain(),
      t = context.currentTime;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(hz, t);
    osc.frequency.exponentialRampToValueAtTime(hz * 1.3, t + 0.12);
    gain.gain.setValueAtTime(0.055, t);
    gain.gain.exponentialRampToValueAtTime(0.0002, t + 0.25);
    osc.connect(gain).connect(context.destination);
    osc.start(t);
    osc.stop(t + 0.26);
  }
  function bind(sel, fn) {
    const el = $(sel);
    if (el) el.onclick = fn;
  }
  function resetKeys() {
    physical.clear();
    held.clear();
    touch.clear();
    down.gas = down.brake = false;
    down.steer = 0;
    $$('[data-hold]').forEach((el) => delete el.dataset.down);
  }
  function nav(sel) {
    $$('nav button').forEach((b) => b.classList.toggle('active', b.id === sel));
  }
  function show(kicker, title, html, tag, onClose) {
    mode = tag;
    exitAction = onClose || null;
    $('#modal-kicker').textContent = kicker;
    $('#modal-title').textContent = title;
    $('#modal-body').innerHTML = html;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
  }
  function dismiss() {
    if (modal.open) modal.close();
    mode = '';
    exitAction = null;
    nav('navboard');
  }
  function closeModal() {
    const action = exitAction;
    if (action) action();
    else dismiss();
  }
  modal.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeModal();
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      const b = modal.getBoundingClientRect();
      if (
        e.clientX < b.left ||
        e.clientX > b.right ||
        e.clientY < b.top ||
        e.clientY > b.bottom
      )
        closeModal();
    }
  });
  bind('#close', closeModal);
  function lobby() {
    cancelAnimationFrame(raf);
    raf = 0;
    save();
    run = null;
    paused = false;
    resetKeys();
    syncSound();
    dismiss();
    $('#drive').hidden = true;
    $('#lobby').hidden = false;
    renderLobby();
    window.scrollTo(0, 0);
  }
  function renderLobby() {
    const n = bestCount();
    $('#metric-jobs').textContent = n + ' / 9';
    $('#metric-stars').textContent =
      Object.values(p.best).reduce((a, b) => a + b.stars, 0) + ' / 27';
    $('#metric-points').textContent = N.points(p);
    $('#quick-label').textContent = p.save
      ? 'Sefere devam et'
      : n === 9
        ? 'Yeniden sefere çık'
        : n
          ? 'Sıradaki sefere çık'
          : 'İlk sefere çık';
    $('#routes').innerHTML = N.regions
      .map(
        (r, i) =>
          '<button class="route" data-zone="' +
          i +
          '"><span class="postcard"><img src="' +
          asset(r.pic + '.webp') +
          '" alt=""><span class="roadno">' +
          r.road +
          '</span></span><span class="routefoot"><span><b>' +
          r.name +
          '</b><small>' +
          r.weather +
          ' · ' +
          N.jobs.filter((j) => j.zone === i && p.best[j.id]).length +
          '/3 teslimat</small></span><span class="round" aria-hidden="true">›</span></span></button>',
      )
      .join('');
    $$('[data-zone]').forEach(
      (b) => (b.onclick = () => board(+b.dataset.zone)),
    );
    renderSound();
  }
  function board(z) {
    const r = N.regions[z];
    show(
      r.road + ' / SEFER PANOSU',
      r.name,
      '<img class="cover" src="' +
        asset(r.pic + '.webp') +
        '" alt=""><p>' +
        r.summary +
        '</p><div class="list">' +
        N.jobs
          .filter((j) => j.zone === z)
          .map((j) => {
            const b = p.best[j.id],
              open = N.open(p, j.id);
            return (
              '<button class="row" data-job="' +
              j.id +
              '" ' +
              (open ? '' : 'disabled') +
              '><span><b>' +
              j.name +
              '</b><small>' +
              j.cargo +
              ' · ' +
              km(j.length) +
              '</small></span><strong>' +
              (b ? stars(b.stars) : open ? 'Seç ›' : 'Önceki seferi bitir') +
              '</strong></button>'
            );
          })
          .join('') +
        '</div>',
      'board',
    );
    $$('[data-job]').forEach(
      (b) => (b.onclick = () => manifest(+b.dataset.job)),
    );
  }
  function manifest(id) {
    if (!N.open(p, id)) return;
    const j = N.jobs[id],
      r = N.regions[j.zone];
    chosenRig = j.fragility;
    show(
      r.road + ' / SEVK BELGESİ',
      j.name,
      '<div class="chips"><span>' +
        j.cargo +
        '</span><span>' +
        tn(j.weight) +
        ' ton</span><span>' +
        km(j.length) +
        '</span></div><p>' +
        j.brief +
        '</p><h3>Yükü nasıl sabitleyeceksin?</h3><div class="list">' +
        N.rigging
          .map(
            (o) =>
              '<button class="rig" data-rig="' +
              o.id +
              '" aria-pressed="' +
              (o.id === chosenRig) +
              '"><span><b>' +
              o.name +
              '</b><small>' +
              o.desc +
              '</small></span></button>',
          )
          .join('') +
        '</div>' +
        (p.save
          ? '<p class="notice">Yola çıkınca kayıtlı seferin yerini bu sefer alır.</p>'
          : '') +
        '<div class="actions"><button class="primary" id="launch">Motoru çalıştır</button><button class="secondary" id="returnboard">Hatta dön</button></div>',
      'manifest',
      () => board(j.zone),
    );
    $$('[data-rig]').forEach(
      (b) =>
        (b.onclick = () => {
          chosenRig = b.dataset.rig;
          $$('[data-rig]').forEach((x) =>
            x.setAttribute('aria-pressed', x === b),
          );
        }),
    );
    bind('#launch', () => begin(N.start(id, chosenRig, p.mods)));
    bind('#returnboard', () => board(j.zone));
  }
  function onQuick() {
    if (p.save) {
      const resumed = N.restore(p.save);
      if (resumed) {
        begin(resumed);
        return;
      }
      p.save = null;
      persist();
    }
    manifest(nextJob());
  }
  function garage() {
    stopForModal();
    nav('garage');
    show(
      'SERVİS ATÖLYESİ',
      'Garaj',
      '<p>Her yeni sefer yıldızı bir servis puanı kazandırır. Geliştirmeler bir sonraki kalkışta kamyonuna takılır.</p><div class="chips"><span>' +
        N.points(p) +
        ' servis puanı</span></div><h3>Kamyon geliştirmeleri</h3><div class="list">' +
        N.upgrades
          .map((u, i) => {
            const level = p.mods[i],
              cost = level + 2;
            return (
              '<button class="row" data-buy="' +
              i +
              '" ' +
              (level >= 2 || N.points(p) < cost ? 'disabled' : '') +
              '><span><b>' +
              u.name +
              ' · ' +
              level +
              '/2</b><small>' +
              u.desc +
              '</small></span><strong>' +
              (level === 2 ? 'Tamamlandı' : cost + ' puan') +
              '</strong></button>'
            );
          })
          .join('') +
        '</div>',
      'garage',
      returnFromInfo,
    );
    $$('[data-buy]').forEach(
      (b) =>
        (b.onclick = () => {
          if (N.buy(p, +b.dataset.buy)) {
            persist();
            renderLobby();
            garage();
          }
        }),
    );
  }
  function log() {
    stopForModal();
    nav('log');
    const records = N.jobs.filter((j) => p.best[j.id]);
    show(
      'SÜRÜCÜ KAYDI',
      'Seyir defteri',
      records.length
        ? '<p>' +
            records.length +
            ' / 9 teslimat tamamlandı. Her sefer için en iyi derece, süre ve yük bütünlüğü saklanır.</p><div class="list">' +
            records
              .map((j) => {
                const b = p.best[j.id];
                return (
                  '<div class="row"><span><b>' +
                  j.name +
                  '</b><small>' +
                  N.clock(b.time) +
                  ' · %' +
                  Math.round(b.health) +
                  ' bütünlük</small></span><strong>' +
                  stars(b.stars) +
                  '</strong></div>'
                );
              })
              .join('') +
            '</div>'
        : '<p>Defterin ilk sayfası boş. İlk yükünü depoya bıraktığında süreni, yıldızlarını ve yükün durumunu burada göreceksin.</p>',
      'log',
      returnFromInfo,
    );
  }
  function help() {
    stopForModal();
    show(
      'SÜRÜCÜ EL KİTABI',
      'Yola çıkmadan',
      '<ul><li><b>W / yukarı</b> gaz, <b>S / aşağı</b> veya <b>Boşluk</b> fren. <b>A / D</b> ya da ok tuşlarıyla direksiyonu çevir. Telefonda düğmelere basılı tut.</li><li><b>E</b> motor frenini açar. Düşük vites hızı sınırlar, gazı bırakınca frenleri ısıtmadan yavaşlatır.</li><li>Altın renkli yol mühürlerinin üzerinden geç. Çukurları, çalışma bariyerlerini ve buz lekelerini diğer taraftan dolaş.</li><li>Depo tabelasından sonra dur. Teslimata bir yıldız, en az %85 yük bütünlüğüne bir yıldız, tüm mühürleri toplamaya bir yıldız verilir.</li><li><b>P / Esc</b> duraklatır. Sefer otomatik kaydolur. Her hattın ilk seferi açıktır.</li></ul><div class="actions"><button id="ok" class="primary">Anladım</button></div>',
      'help',
      returnFromInfo,
    );
    bind('#ok', returnFromInfo);
  }
  function stopForModal() {
    if (run?.status === 'drive') {
      paused = true;
      resetKeys();
      save();
      syncSound();
    }
  }
  function returnFromInfo() {
    if (run?.status === 'drive') pauseMenu();
    else if (run) finish();
    else dismiss();
  }
  function begin(s) {
    run = s;
    dismiss();
    paused = false;
    resetKeys();
    $('#lobby').hidden = true;
    $('#drive').hidden = false;
    window.scrollTo(0, 0);
    const j = N.jobs[run.id],
      r = N.regions[j.zone];
    $('#drive-route').textContent =
      r.road + ' / ' + r.name.toLocaleUpperCase('tr');
    $('#drive-name').textContent = j.name;
    $('#rig-label').textContent = N.rigging.find((o) => o.id === run.rig).name;
    save();
    startLoop();
    syncSound();
  }
  function updateInput() {
    const pressed = (key) => held.has(key) || [...touch.values()].includes(key);
    down.gas = pressed('gas');
    down.brake = pressed('brake');
    down.steer = Number(pressed('right')) - Number(pressed('left'));
    $$('[data-hold]').forEach((b) => {
      b.dataset.down = String(pressed(b.dataset.hold));
    });
  }
  function instruments() {
    const s = run,
      j = N.jobs[s.id],
      inYard = s.d >= j.length;
    $('#km').textContent = inYard
      ? 'Teslimat deposu'
      : Math.ceil(j.length - s.d) + ' m kaldı';
    $('#collect').textContent =
      '⬡ ' +
      s.stamps +
      ' / ' +
      s.events.filter((e) => e.type === 'stamp').length +
      ' mühür';
    $('#progress').style.width = N.clamp((s.d / j.length) * 100, 0, 100) + '%';
    $('#speed').textContent = Math.round(s.v * 3.6);
    $('#gear').textContent = s.low
      ? 'Düşük vites'
      : 'Otomatik · D' + Math.min(5, 1 + Math.floor(s.v / 5.8));
    $('#low').setAttribute('aria-pressed', s.low);
    $('#health').textContent = '%' + Math.ceil(s.health);
    $('#healthbar').value = s.health;
    $('#heat').textContent = '%' + Math.round(s.heat);
    $('#heatbar').value = s.heat;
    $('#clock').textContent = N.clock(s.time);
    const gd = Math.round(N.grade(j, s.d) * 100),
      bend = N.bends(j, s.d + 38);
    $('#grade').textContent = (inYard ? '0' : (gd > 0 ? '+' : '') + gd) + '%';
    $('#curve').textContent = inYard
      ? 'Depo sahası'
      : Math.abs(bend) < 0.24
        ? 'Yol düz'
        : bend > 0
          ? 'Sağa viraj'
          : 'Sola viraj';
    const next = s.events[s.passed],
      labels = {
        stamp: 'Mühür',
        pothole: 'Çukur',
        work: 'Bariyer',
        ice: 'Buz',
      };
    $('#next').textContent = next
      ? labels[next.type] +
        ' · ' +
        (next.x > 0.2 ? 'sağ' : next.x < -0.2 ? 'sol' : 'orta') +
        ' · ' +
        Math.ceil(next.d - s.d) +
        ' m'
      : 'Depo · ' + Math.max(0, Math.ceil(j.length - s.d)) + ' m';
    $('#note').textContent =
      s.noticeTime > 0
        ? s.notice
        : inYard
          ? 'Teslim için frenle'
          : s.time < 7 && s.d < 28
            ? 'Gazı basılı tut · altın mühürleri topla'
            : s.heat > 83
              ? 'Frenler sıcak · motor frenini aç'
              : '';
  }
  function frame(t) {
    if (!run || paused || run.status !== 'drive') {
      raf = 0;
      return;
    }
    accum += Math.min(0.12, (t - lastTick) / 1000 || 0);
    lastTick = t;
    const stamps = run.stamps,
      hit = run.hit;
    while (accum >= 1 / 60 && run.status === 'drive') {
      N.step(run, down, 1 / 60);
      accum -= 1 / 60;
    }
    if (run.hit !== hit) effect(80);
    else if (run.stamps !== stamps) effect(570);
    if (t - hudTick > 90) {
      instruments();
      mixEngine();
      hudTick = t;
    }
    Manzara.draw($('#road'), run, down);
    if (run.status !== 'drive') {
      raf = 0;
      instruments();
      finish();
      return;
    }
    if (t - saveTick > 3500) {
      save();
      saveTick = t;
    }
    raf = requestAnimationFrame(frame);
  }
  function startLoop() {
    cancelAnimationFrame(raf);
    lastTick = performance.now();
    saveTick = lastTick;
    hudTick = 0;
    accum = 0;
    instruments();
    Manzara.draw($('#road'), run, down);
    raf = requestAnimationFrame(frame);
  }
  function resume() {
    if (!run || run.status !== 'drive') return;
    dismiss();
    paused = false;
    resetKeys();
    startLoop();
    syncSound();
  }
  function pauseMenu() {
    if (!run || run.status !== 'drive') return;
    stopForModal();
    show(
      'SEFER KAYDEDİLDİ',
      'Mola',
      '<p>' +
        N.jobs[run.id].name +
        ' · ' +
        km(run.d) +
        ' yol alındı. Yük bütünlüğü %' +
        Math.ceil(run.health) +
        '.</p><div class="actions"><button class="primary" id="resume">Yola devam et</button><button class="secondary" id="savehome">Sefer merkezine dön</button><button class="secondary" id="guide">Kumandalar</button></div>',
      'pause',
      resume,
    );
    bind('#resume', resume);
    bind('#savehome', lobby);
    bind('#guide', help);
  }
  function finish() {
    const s = run,
      j = N.jobs[s.id],
      ok = s.status === 'won';
    paused = true;
    resetKeys();
    syncSound();
    if (ok) N.reward(p, s);
    else p.save = null;
    persist();
    const total = bestCount(),
      nxt = nextJob();
    show(
      ok ? 'TESLİM TUTANAĞI' : 'SEFER RAPORU',
      ok
        ? total === 9
          ? 'Toros hattı tamamlandı'
          : 'Teslimat tamamlandı'
        : 'Yük hasar gördü',
      (ok
        ? '<div class="stars" aria-label="' +
          N.stars(s) +
          ' yıldız">' +
          stars(N.stars(s)) +
          '</div>'
        : '') +
        '<p>' +
        (ok
          ? total === 9
            ? 'Dokuz yük de yerine ulaştı. Defterine son teslimat işlendi.'
            : j.cargo +
              ' depoya ulaştı. Yeni yıldızlarını garajda kullanabilirsin.'
          : 'Yükün bütünlüğü tükendi. Viraja daha yavaş girip yol bozukluklarını kenardan geçebilirsin.') +
        '</p><div class="metrics"><div><b>' +
        N.clock(s.time) +
        '</b><small>Sefer süresi</small></div><div><b>%' +
        Math.ceil(s.health) +
        '</b><small>Yük bütünlüğü</small></div><div><b>' +
        s.stamps +
        ' / ' +
        s.events.filter((e) => e.type === 'stamp').length +
        '</b><small>Yol mührü</small></div></div><div class="actions">' +
        (ok && total < 9
          ? '<button class="primary" id="nextjob">Sonraki sefer</button>'
          : '') +
        '<button class="' +
        (ok ? 'secondary' : 'primary') +
        '" id="retry">Yeniden sür</button><button class="secondary" id="backhome">Merkeze dön</button></div>',
      'result',
      lobby,
    );
    bind('#backhome', lobby);
    bind('#retry', () => {
      lobby();
      manifest(j.id);
    });
    bind('#nextjob', () => {
      lobby();
      manifest(nxt);
    });
  }
  function low() {
    if (!run || paused || run.status !== 'drive') return;
    run.low = !run.low;
    instruments();
  }
  const keys = {
    KeyW: 'gas',
    ArrowUp: 'gas',
    KeyS: 'brake',
    ArrowDown: 'brake',
    Space: 'brake',
    KeyA: 'left',
    ArrowLeft: 'left',
    KeyD: 'right',
    ArrowRight: 'right',
  };
  const physical = new Set();
  window.addEventListener('keydown', (e) => {
    if (!run || paused || modal.open || run.status !== 'drive') return;
    if (keys[e.code]) {
      e.preventDefault();
      physical.add(e.code);
      held.add(keys[e.code]);
      updateInput();
    } else if (!e.repeat && ['KeyE', 'KeyP', 'Escape'].includes(e.code)) {
      e.preventDefault();
      if (e.code === 'KeyE') low();
      else pauseMenu();
    }
  });
  window.addEventListener('keyup', (e) => {
    physical.delete(e.code);
    if (
      keys[e.code] &&
      ![...physical].some((code) => keys[code] === keys[e.code])
    ) {
      held.delete(keys[e.code]);
      updateInput();
    }
  });
  $$('[data-hold]').forEach((b) => {
    b.addEventListener('pointerdown', (e) => {
      if (!run || paused) return;
      e.preventDefault();
      b.setPointerCapture(e.pointerId);
      touch.set(e.pointerId, b.dataset.hold);
      updateInput();
    });
    const release = (e) => {
      touch.delete(e.pointerId);
      updateInput();
    };
    b.addEventListener('pointerup', release);
    b.addEventListener('lostpointercapture', release);
    b.addEventListener('pointercancel', release);
  });
  const leave = () => {
    physical.clear();
    if (run?.status === 'drive' && !paused) pauseMenu();
  };
  window.addEventListener('blur', leave);
  window.addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) leave();
  });
  bind('#audio', toggleSound);
  bind('#pause', pauseMenu);
  bind('#low', low);
  bind('#help', help);
  bind('#garage', garage);
  bind('#log', log);
  bind('#quick', onQuick);
  bind('#home', lobby);
  bind('#navboard', lobby);
  renderLobby();
})();
