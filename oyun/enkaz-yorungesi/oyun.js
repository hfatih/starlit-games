'use strict';
(() => {
  const V = EnkazVeri,
    U = EnkazUcus,
    B = EnkazKayit,
    G = EnkazGoruntu,
    $ = (s) => document.querySelector(s),
    all = (s) => [...document.querySelectorAll(s)],
    dialog = $('#dialog'),
    db = $('#db');
  const held = new Set(),
    audio = new Map(),
    labels = ['Gövde', 'Kalkan', 'Enerji', 'Halat gerilimi'],
    tones = ['#dae1d7', '#79d8c9', '#f7ba71', '#bd9af0'];
  let mode = 'home',
    s = null,
    film = null,
    rep = null,
    acc = 0,
    uiClock = 0,
    checkpoint = 0,
    serial = 0,
    toastTime = 0,
    noteTime = 0,
    music = '',
    audible = B.get('ses', false) === true,
    manual = { x: 0, y: 0 },
    award = 0;
  const asset = G.asset,
    profile = B.profile,
    medal = (r) => (r?.stars ? '★'.repeat(r.stars) : 'Açık çağrı');
  function snd(k, vol = 0.65, loop = false) {
    if (!audible || document.hidden) return;
    try {
      let a = audio.get(k);
      if (!a) {
        a = new Audio(asset('ses/' + k + '.ogg'));
        audio.set(k, a);
      }
      a.volume = vol;
      a.loop = loop;
      if (!loop) a.currentTime = 0;
      a.play().catch(() => {});
    } catch {}
  }
  function musicFor() {
    const k = mode === 'flight' && !dialog.open ? 'ucus' : 'hangar';
    if (music !== k) audio.get(music)?.pause();
    music = k;
    if (audible && !document.hidden) snd(k, 0.39, true);
  }
  function soundLabel() {
    $('#sound').textContent = audible ? 'Ses açık' : 'Ses kapalı';
    $('#sound').setAttribute('aria-pressed', String(audible));
  }
  $('#sound').onclick = () => {
    audible = !audible;
    B.put('ses', audible);
    if (!audible) audio.forEach((a) => a.pause());
    else musicFor();
    soundLabel();
  };
  soundLabel();
  document.addEventListener('pointerdown', () => musicFor(), { once: true });
  function notify(t) {
    $('#toast').textContent = t;
    clearTimeout(toastTime);
    toastTime = setTimeout(() => ($('#toast').textContent = ''), 2600);
  }
  function tell(t) {
    $('#pilot-note').textContent = t;
    noteTime = 3.1;
    $('#objective').textContent = t;
  }
  function clearInput() {
    held.clear();
    manual = { x: 0, y: 0 };
    $('#stick i').style.transform = 'none';
  }
  function modal(kind, title, html, closable = true) {
    clearInput();
    $('#dk').textContent = kind;
    db.innerHTML = '<h2 id="dt"></h2>' + html;
    $('#dt').textContent = title;
    $('#x').hidden = !closable;
    if (!dialog.open) dialog.showModal();
    musicFor();
  }
  function shut() {
    if (dialog.open) dialog.close();
    acc = 0;
    musicFor();
  }
  function home() {
    if (mode === 'flight' && s) B.save(s, film);
    serial++;
    mode = 'home';
    rep = null;
    G.close();
    shut();
    clearInput();
    $('#flight').hidden = true;
    $('#home').hidden = false;
    $('#pilot-note').textContent = '';
    const record = profile().records;
    $('#homestat').textContent = Object.keys(record).length + ' / 16 GÖREV';
    const resume = B.resume();
    $('#continue').hidden = !resume;
    $('#quick').textContent = record[0] ? 'Sıradaki çağrı' : 'İlk çağrıya git';
    $('#sectorlist').innerHTML = V.sectors
      .map(
        (z, i) =>
          '<button class="sector" data-sector="' +
          i +
          '"><img src="' +
          asset('sektor-' + (i + 1) + '.webp') +
          '" width="800" height="800" alt=""><span><strong>' +
          z.name +
          '</strong><small>' +
          z.tag +
          ' · 4 görev</small></span></button>',
      )
      .join('');
    all('[data-sector]').forEach((b) => (b.onclick = () => contracts(+b.dataset.sector)));
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  function contracts(zone = 0) {
    const p = profile();
    modal(
      'GÖREV KONTROL',
      'Kurtarma çağrıları',
      '<div class="actions">' +
        V.sectors
          .map(
            (z, i) =>
              '<button data-zone="' +
              i +
              '" aria-pressed="' +
              (i === zone) +
              '">' +
              z.name +
              '</button>',
          )
          .join('') +
        '</div><div class="list">' +
        V.manifests
          .slice(zone * 4, zone * 4 + 4)
          .map((m, j) => {
            const id = zone * 4 + j;
            return (
              '<button class="choice" data-id="' +
              id +
              '"><strong>' +
              String(id + 1).padStart(2, '0') +
              ' · ' +
              m[0] +
              '</strong><small>' +
              (m.length - 2) +
              ' yük · ' +
              medal(p.records[id]) +
              '</small></button>'
            );
          })
          .join('') +
        '</div>',
    );
    all('[data-zone]').forEach((b) => (b.onclick = () => contracts(+b.dataset.zone)));
    all('[data-id]').forEach((b) => (b.onclick = () => brief(+b.dataset.id)));
  }
  function brief(id) {
    const m = V.mission(id),
      r = profile().records[id],
      rec = B.recording(id);
    modal(
      V.sectors[m.zone].name.toLocaleUpperCase('tr'),
      m.name,
      '<p>' +
        m.brief +
        '</p><div class="stats">' +
        stat('Kurtarılacak yük', m.pods.length) +
        stat('Hedef süre', V.time(m.par)) +
        stat('En iyi derece', r ? '★'.repeat(r.stars) : '—') +
        '</div><p>' +
        m.pods
          .map(
            (p) =>
              p.name +
              (p.heavy ? ' (ağır)' : '') +
              (p.kind === 'optic' ? ' · hassas optik' : p.kind === 'cryo' ? ' · soğuk zincir' : ''),
          )
          .join(' · ') +
        '</p><div class="actions"><button class="primary" id="launch">Çağrıyı kabul et</button><button id="backjobs">Görevlere dön</button>' +
        (rec ? '<button id="lastfilm">En iyi uçuşu izle</button>' : '') +
        '</div>',
    );
    $('#launch').onclick = () => newFlight(id);
    $('#backjobs').onclick = () => contracts(m.zone);
    if (rec) $('#lastfilm').onclick = () => watch(id, rec, false);
  }
  function stat(k, v) {
    return '<div class="box"><b>' + v + '</b><small>' + k + '</small></div>';
  }
  function fleet() {
    const p = profile();
    modal(
      'YÖRÜNGE TERSANESİ',
      'Hangar',
      '<p>Bir sonraki çağrıda kullanacağın gemiyi ve donanımı seç. Her yeni görev yıldızı bir tersane parçası kazandırır.</p><div class="fleet">' +
        V.ships
          .map(
            (h, i) =>
              '<button class="choice" data-ship="' +
              i +
              '" aria-pressed="' +
              (p.ship === i) +
              '"><img src="' +
              asset('gemi-' + (i + 1) + '.png') +
              '" width="224" height="224" alt=""><strong>' +
              h.name +
              '</strong><small>' +
              h.type +
              '</small><small>' +
              h.speed +
              ' m/sn · ' +
              h.hull +
              ' gövde</small></button>',
          )
          .join('') +
        '</div><h3>Donanım · ' +
        p.credit +
        ' parça</h3><div class="upgrades">' +
        [
          ['Gövde plakası', '+14 gövde ve +4 kalkan'],
          ['Kanca tamburu', '+10 m menzil, +50 N dayanım'],
          ['Sinyal merceği', '+36 m tarama yarıçapı'],
        ]
          .map(
            ([k, d], i) =>
              '<div class="box"><b>' +
              k +
              '</b><small>' +
              d +
              ' · ' +
              p.mods[i] +
              '/2</small><button data-buy="' +
              i +
              '" ' +
              (p.mods[i] >= 2 || p.credit < B.cost(p.mods[i]) ? 'disabled' : '') +
              '>' +
              (p.mods[i] >= 2 ? 'Tamamlandı' : B.cost(p.mods[i]) + ' parçaya geliştir') +
              '</button></div>',
          )
          .join('') +
        '</div>',
    );
    all('[data-ship]').forEach(
      (b) =>
        (b.onclick = () => {
          B.hull(+b.dataset.ship);
          fleet();
        }),
    );
    all('[data-buy]').forEach(
      (b) =>
        (b.onclick = () => {
          if (B.buy(+b.dataset.buy)) snd('teslim');
          fleet();
        }),
    );
  }
  function help() {
    modal(
      'PİLOT EL KİTABI',
      'İlk kurtarma uçuşun',
      '<ol><li><b>F</b> veya <b>Seyir yardımı</b> seçili yükün yanına götürür. Elle uçmak için WASD, ok tuşları veya dokunmatik itki kolunu kullan. Uzay boşluğuna dokunarak bir ara hedef de koyabilirsin.</li><li>Yük 84 metrelik kanca menziline girdiğinde ve bağıl hızın düşükken <b>E</b> ile kancayı bağla. Mora yakın, zayıf sinyalleri önce <b>R</b> ile tara.</li><li>Bağlı yükle limana dön. Halat gerilimi yükselirse ek itkiyi bırak. <b>Boşluk</b> fren, <b>Shift</b> ek itkidir. Yük ve gemi liman halkasında yavaşladığında vinç teslim alır.</li><li><b>C</b> ile sıradaki yükü seç. Liman ve yeşil hücreler enerji verir. Tarama 12 enerji tüketir. İyon dalgası sırasında enerji azalır.</li><li><b>T</b> halat tamburunu 40, 54 ve 70 metre arasında değiştirir. Hassas optikler darbeden daha çok etkilenir. Soğuk yükle ek itki kullanırsan sıcaklık artar. Bilgisayar, bağlı yük için öngördüğü manevra yükü %82’ye çıkınca ek itkiyi keser. Mor araştırma şamandırasına 135 m yaklaş ve tara. İlk başarılı geri dönüşte fazladan bir parça kazanırsın.</li><li>Yükleri teslim etmek ilk yıldızı getirir. İkinci yıldız için ortalama bütünlük en az %85 olmalı ve halat hiç kopmamalı. Üçüncü yıldız hedef süreyi de gerektirir.</li></ol><div class="actions"><button class="primary" id="ok">Anladım</button></div>',
    );
    $('#ok').onclick = closeDialog;
  }
  function closeDialog() {
    if (mode === 'load') return;
    if (mode === 'result') home();
    else shut();
  }
  $('#x').onclick = closeDialog;
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeDialog();
  });
  function newFlight(id) {
    const existing = mode === 'flight' ? { s } : B.resume();
    if (existing) {
      modal(
        'KURTARMA ÇAĞRISI',
        'Yeni göreve geçilsin mi?',
        '<p>' +
          existing.s.m.name +
          ' için devam eden bir uçuşun var. Yeni çağrıyı kabul edersen o uçuşun kaydı kapanır.</p><div class="actions"><button class="primary" id="replace">Yeni göreve başla</button><button id="keep">Mevcut uçuşu sürdür</button></div>',
      );
      $('#replace').onclick = () => start(id);
      $('#keep').onclick = () => (mode === 'flight' ? shut() : start(existing.s.m.id, existing));
      return;
    }
    start(id);
  }
  async function loadSurface(id, ship, types) {
    const token = ++serial;
    mode = 'load';
    $('#home').hidden = true;
    $('#flight').hidden = false;
    modal(
      'UÇUŞ HAZIRLIĞI',
      'Sistemler açılıyor',
      '<p>Gemi görselleri ve seçili yüke uygun uçuş yordamları yükleniyor.</p>',
      false,
    );
    try {
      await Promise.all([
        G.init(tick, waypoint),
        ...types.map((t) => EnkazKilavuz.ready(ship * 3 + t)),
      ]);
      if (token !== serial) return false;
      return true;
    } catch {
      if (token === serial) {
        home();
        modal(
          'UÇUŞ HAZIRLIĞI',
          'Uçuş dosyaları açılamadı',
          '<p>Bağlantıyı kontrol edip çağrıyı tekrar açabilirsin. Çevrimdışı sürüm bütün dosyaları içerir.</p><button id="againload">Göreve dön</button>',
        );
        $('#againload').onclick = () => brief(id);
      }
      return false;
    }
  }
  async function start(id, resume = null) {
    if (mode === 'load') return;
    G.close();
    const p = profile(),
      m = V.mission(id),
      craft = resume ? resume.s.ship : p.ship,
      types = [...new Set([0, ...m.pods.map((x) => (x.heavy ? 2 : 1))])];
    if (!(await loadSurface(id, craft, types))) return;
    s = resume?.s || U.fresh(m, craft, p.mods);
    film = resume?.film || { interval: 2, rows: [] };
    B.capture(film, s, true);
    mode = 'flight';
    rep = null;
    acc = uiClock = checkpoint = 0;
    clearInput();
    shut();
    G.open(s);
    $('#controls').hidden = false;
    $('#playback').hidden = true;
    $('#stick').hidden = false;
    $('#pause').hidden = false;
    $('#pilot-note').textContent = '';
    tell(
      resume ? 'Uçuş kaydı geri yüklendi.' : 'Seyir yardımıyla yüke yaklaş, E ile kancayı bağla.',
    );
    B.save(s, film);
    hud();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  function tick(delta) {
    if (document.hidden || dialog.open) return;
    if (mode === 'replay') {
      if (rep.play) {
        rep.time = Math.min(rep.max, rep.time + delta);
        if (rep.time >= rep.max) rep.play = false;
        paintReplay();
      }
      return;
    }
    if (mode !== 'flight') return;
    acc = Math.min(0.15, acc + delta);
    const input = {
      x:
        manual.x +
        Number(held.has('KeyD') || held.has('ArrowRight')) -
        Number(held.has('KeyA') || held.has('ArrowLeft')),
      y:
        manual.y +
        Number(held.has('KeyS') || held.has('ArrowDown')) -
        Number(held.has('KeyW') || held.has('ArrowUp')),
      boost: held.has('ShiftLeft') || held.has('ShiftRight') || held.has('boost'),
      brake: held.has('Space') || held.has('brake'),
    };
    while (acc >= U.DT && s.status === 'flight') {
      U.step(s, input);
      acc -= U.DT;
      B.capture(film, s);
    }
    events();
    if (s.status !== 'flight') {
      B.capture(film, s, true);
      award = B.finish(s, film);
      mode = 'result';
      hud();
      report();
      return;
    }
    uiClock += delta;
    checkpoint += delta;
    noteTime -= delta;
    if (noteTime < 0) $('#pilot-note').textContent = '';
    if (uiClock > 0.085) {
      hud();
      uiClock = 0;
    }
    if (checkpoint >= 4) {
      B.save(s, film);
      checkpoint = 0;
    }
  }
  function events() {
    for (const e of s.events) {
      tell(e.text);
      if (['kanca', 'ayir', 'darbe', 'tarama', 'teslim', 'son'].includes(e.kind)) snd(e.kind);
      if (e.kind === 'hucre') snd('teslim', 0.4);
    }
    s.events.length = 0;
  }
  function hud() {
    const target = U.target(s),
      p = s.pods[s.tow],
      speed = Math.hypot(s.vx, s.vy),
      near =
        s.tow < 0 &&
        s.pods.some((q) => q.seen && !q.safe && V.distance(q, s) <= 84 + s.mods[1] * 10);
    $('#zone').textContent =
      V.sectors[s.m.zone].name.toLocaleUpperCase('tr') +
      ' / GÖREV ' +
      String(s.m.id + 1).padStart(2, '0');
    $('#call').textContent = s.m.name;
    $('#clock').textContent = V.time(s.t);
    $('#hullname').textContent = V.ships[s.ship].name;
    $('#mode').textContent =
      mode === 'replay' ? 'KARA KUTU' : s.auto ? 'SEYİR YARDIMI' : 'ELLE UÇUŞ';
    $('#cargocount').textContent = s.delivered + ' / ' + s.pods.length + ' TESLİM';
    $('#dest').textContent = s.waypoint
      ? 'Ara hedef'
      : p
        ? 'Aktarma limanı'
        : s.pods[s.target]?.name || 'Aktarma limanı';
    $('#range').textContent = Math.round(V.distance(s, target)) + ' m';
    $('#speed').textContent = Math.round(speed) + ' m/sn';
    $('#forecast').textContent =
      mode === 'replay'
        ? 'Kayıt'
        : Math.round(Math.hypot(...s.predict)) + ' m/sn · %' + Math.round(s.risk * 100);
    const vals = [
      (s.hp / s.maxHp) * 100,
      (s.shield / (35 + s.mods[0] * 4)) * 100,
      s.energy,
      Math.min(120, s.stress * 100),
    ];
    vals.forEach((v, i) => {
      const g = $('#g' + i);
      g.querySelector('em').style.width = Math.min(100, v) + '%';
      g.querySelector('b').textContent = '%' + Math.round(v);
    });
    $('#autopilot').setAttribute('aria-pressed', String(s.auto));
    $('#autopilot').innerHTML = (s.auto ? 'Seyri kapat' : 'Seyir yardımı') + ' <kbd>F</kbd>';
    $('#hook').innerHTML = (p ? 'Halatı bırak' : 'Kanca') + ' <kbd>E</kbd>';
    $('#scan').disabled = s.cool > 0 || s.energy < 12;
    $('#winch').disabled = !p;
    $('#winch').innerHTML =
      (p ? 'Halat ' + Math.round(s.ropeGoal) + ' m' : 'Tambur') + ' <kbd>T</kbd>';
    $('#payload').hidden = !p;
    if (p)
      $('#payload').textContent =
        'Yük %' +
        Math.round(p.hp) +
        (p.kind === 'cryo'
          ? ' · Isı %' + Math.round(p.heat)
          : p.kind === 'optic'
            ? ' · Hassas optik'
            : ' · ' + (p.heavy ? 'Ağır' : 'Standart'));
    $('#objective').textContent =
      s.status === 'success'
        ? 'Kurtarma tamamlandı.'
        : U.pulse(s)
          ? 'İyon dalgası · Enerjiyi koru.'
          : p
            ? s.dockProgress
              ? 'Liman vinci devrede.'
              : p.name + ' bağlı · limanda yavaşla.'
            : near
              ? 'Kanca menzilindesin. E ile bağla.'
              : s.pods[s.target]?.seen === false
                ? 'Zayıf sinyale 250 m yaklaş ve tara.'
                : 'Turuncu işaretli yüke yaklaş.';
    G.radar($('#radar'), s);
  }
  function waypoint(x, y) {
    if (mode !== 'flight' || dialog.open) return;
    s.waypoint = { x: V.clamp(x, 15, s.m.w - 15), y: V.clamp(y, 15, s.m.h - 15) };
    s.auto = true;
    s.guideTick = 0;
    tell('Ara hedef seçildi. Elle itkiyle iptal edebilirsin.');
    hud();
  }
  function action(k) {
    if (mode !== 'flight' || dialog.open) return;
    if (k === 'chart') {
      showChart();
      return;
    }
    if (k === 'winch' && s.tow >= 0) {
      s.ropeGoal = s.ropeGoal < 48 ? 54 : s.ropeGoal < 62 ? 70 : 40;
      tell('Tambur ' + s.ropeGoal + ' metreye ayarlandı.');
    }
    if (k === 'hook') U.hook(s);
    if (k === 'scan') U.scan(s);
    if (k === 'auto') {
      s.auto = !s.auto;
      s.waypoint = null;
      s.guideTick = 0;
      tell(s.auto ? 'Seyir yardımı etkin.' : 'Elle uçuş etkin.');
    }
    if (k === 'cycle') {
      if (s.tow >= 0) {
        tell('Önce bağlı yükü teslim et veya bırak.');
        return;
      }
      const arr = s.pods.map((p, i) => (p.safe ? -1 : i)).filter((i) => i >= 0);
      s.target = arr[(arr.indexOf(s.target) + 1) % arr.length];
      s.waypoint = null;
      s.guideTick = 0;
      tell(s.pods[s.target].name + ' seçildi.');
    }
    events();
    hud();
  }
  function showChart() {
    modal(
      'SEKTÖR RADARI',
      'Seyir planı',
      '<canvas id="planradar" class="big-radar" width="700" height="360" aria-label="Ara hedef seçmek için radara dokun"></canvas><p class="keyline">Beyaz gemi · Yeşil liman · Turuncu yük · Mor şamandıra veya zayıf sinyal · Gri enkaz</p><p>Radara dokunarak ara hedef koyabilirsin.</p><div class="actions"><button id="direct">Görev hedefine git</button>' +
        (s.m.beacon && !s.survey
          ? '<button id="surveyroute">Araştırma şamandırasına git</button>'
          : '') +
        '</div>',
    );
    const cv = $('#planradar');
    G.radar(cv, s);
    cv.onclick = (e) => {
      const r = cv.getBoundingClientRect();
      shut();
      waypoint(
        ((((e.clientX - r.left) / r.width) * cv.width - 5) / (cv.width - 10)) * s.m.w,
        ((((e.clientY - r.top) / r.height) * cv.height - 5) / (cv.height - 10)) * s.m.h,
      );
    };
    $('#direct').onclick = () => {
      shut();
      s.auto = true;
      s.waypoint = null;
      s.guideTick = 0;
      hud();
    };
    if ($('#surveyroute'))
      $('#surveyroute').onclick = () => {
        shut();
        waypoint(s.m.beacon.x, s.m.beacon.y);
      };
  }
  function pause() {
    if (mode === 'replay') {
      rep.play = false;
      paintReplay();
      return;
    }
    if (mode !== 'flight') return;
    B.save(s, film);
    modal(
      'UÇUŞ KAYDI',
      'Uçuş duraklatıldı',
      '<p>' +
        s.m.name +
        ' · ' +
        V.time(s.t) +
        ' · ' +
        s.delivered +
        '/' +
        s.pods.length +
        ' yük teslim edildi.</p><div class="actions"><button class="primary" id="resume">Uçuşa dön</button><button id="savehome">Kaydet ve hangara dön</button></div>',
    );
    $('#resume').onclick = shut;
    $('#savehome').onclick = home;
  }
  function report() {
    const r = U.result(s);
    modal(
      'GÖREV RAPORU',
      s.status === 'success' ? 'Yükler limanda' : 'Kurtarma yarıda kaldı',
      '<p>' +
        s.m.name +
        ' · ' +
        (r.stars ? '★'.repeat(r.stars) : 'Kayıp sinyal') +
        ' · ' +
        award +
        ' yeni tersane parçası</p><div class="stats">' +
        stat('Süre', V.time(r.time)) +
        stat('Yük bütünlüğü', '%' + Math.round(r.quality)) +
        stat('Teslim edilen', r.delivered + ' / ' + s.pods.length) +
        '</div><p>Halat kopması ' +
        r.breaks +
        ' · Uçuş puanı ' +
        r.score +
        '</p><div class="actions"><button class="primary" id="nextcall">' +
        (r.stars ? 'Sonraki çağrı' : 'Tekrar dene') +
        '</button><button id="viewfilm">Kara kutuyu izle</button><button id="finishhome">Üsse dön</button></div>',
    );
    $('#nextcall').onclick = () => start(r.stars ? (s.m.id + 1) % 16 : s.m.id);
    $('#viewfilm').onclick = () => watch(s.m.id, { ship: s.ship, mods: s.mods, film }, true);
    $('#finishhome').onclick = home;
  }
  async function watch(id, rec, fromReport) {
    const back = fromReport ? { s, film, award } : null;
    if (mode === 'flight') B.save(s, film);
    G.close();
    if (!(await loadSurface(id, rec.ship, []))) return;
    s = U.fresh(V.mission(id), rec.ship, rec.mods);
    mode = 'replay';
    rep = {
      rows: rec.film.rows,
      time: 0,
      max: rec.film.rows.at(-1)[0] / 10,
      play: true,
      index: 0,
      back,
    };
    $('#controls').hidden = true;
    $('#playback').hidden = false;
    $('#pause').hidden = true;
    $('#stick').hidden = true;
    $('#pilot-note').textContent = '';
    $('#seek').max = rep.max;
    shut();
    G.open(s);
    paintReplay();
  }
  function paintReplay() {
    const rows = rep.rows;
    let i = rep.index;
    while (i > 0 && rows[i][0] > rep.time * 10) i--;
    while (i < rows.length - 1 && rows[i + 1][0] <= rep.time * 10) i++;
    rep.index = i;
    const a = rows[i],
      b = rows[i + 1] || a;
    B.project(s, a, b, V.clamp((rep.time * 10 - a[0]) / (b[0] - a[0] || 1), 0, 1));
    G.setState(s);
    hud();
    $('#seek').value = rep.time;
    $('#film-time').textContent = V.time(rep.time) + ' / ' + V.time(rep.max);
    $('#playfilm').textContent = rep.play ? 'Duraklat' : 'Oynat';
  }
  $('#playfilm').onclick = () => {
    if (rep.time >= rep.max) rep.time = 0;
    rep.play = !rep.play;
    paintReplay();
  };
  $('#seek').oninput = (e) => {
    rep.play = false;
    rep.time = +e.target.value;
    paintReplay();
  };
  $('#endfilm').onclick = () => {
    const old = rep.back;
    if (!old) {
      home();
      return;
    }
    rep = null;
    s = old.s;
    film = old.film;
    award = old.award;
    mode = 'result';
    G.open(s);
    $('#playback').hidden = true;
    report();
  };
  for (const [id, k] of [
    ['#hook', 'hook'],
    ['#scan', 'scan'],
    ['#cycle', 'cycle'],
    ['#autopilot', 'auto'],
    ['#winch', 'winch'],
    ['#chart', 'chart'],
  ])
    $(id).onclick = () => action(k);
  $('#pause').onclick = pause;
  for (const id of ['brake', 'boost']) {
    const b = $('#' + id);
    b.onpointerdown = (e) => {
      e.preventDefault();
      b.setPointerCapture(e.pointerId);
      held.add(id);
      if (id === 'boost') snd('itki', 0.42);
    };
    b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => held.delete(id);
  }
  const stick = $('#stick');
  let pointer = null;
  function move(e) {
    if (pointer !== e.pointerId) return;
    const rect = stick.getBoundingClientRect(),
      x = (e.clientX - rect.left - rect.width / 2) / 30,
      y = (e.clientY - rect.top - rect.height / 2) / 30,
      n = Math.max(1, Math.hypot(x, y));
    manual = { x: x / n, y: y / n };
    $('#stick i').style.transform = 'translate(' + manual.x * 22 + 'px,' + manual.y * 22 + 'px)';
  }
  stick.onpointerdown = (e) => {
    e.preventDefault();
    pointer = e.pointerId;
    stick.setPointerCapture(pointer);
    move(e);
  };
  stick.onpointermove = move;
  stick.onpointerup =
    stick.onpointercancel =
    stick.onlostpointercapture =
      (e) => {
        if (e.pointerId === pointer) {
          pointer = null;
          manual = { x: 0, y: 0 };
          $('#stick i').style.transform = 'none';
        }
      };
  window.addEventListener('keydown', (e) => {
    if (dialog.open || mode !== 'flight' || e.ctrlKey || e.altKey || e.metaKey) return;
    const k = e.code;
    if (
      [
        'KeyW',
        'KeyA',
        'KeyS',
        'KeyD',
        'ArrowUp',
        'ArrowDown',
        'ArrowLeft',
        'ArrowRight',
        'Space',
        'ShiftLeft',
        'ShiftRight',
      ].includes(k)
    ) {
      e.preventDefault();
      held.add(k);
      if (!e.repeat && k.startsWith('Shift')) snd('itki', 0.35);
      return;
    }
    if (!e.repeat) {
      const names = {
        KeyE: 'hook',
        KeyR: 'scan',
        KeyF: 'auto',
        KeyC: 'cycle',
        KeyT: 'winch',
        KeyM: 'chart',
      };
      if (names[k]) action(names[k]);
      if (k === 'Escape' || k === 'KeyP') pause();
    }
  });
  window.addEventListener('keyup', (e) => held.delete(e.code));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearInput();
      audio.forEach((a) => a.pause());
      if (mode === 'flight' && !dialog.open) pause();
      if (rep) rep.play = false;
    } else musicFor();
  });
  window.addEventListener('blur', () => {
    clearInput();
    if (mode === 'flight' && !dialog.open) pause();
  });
  window.addEventListener('pagehide', () => {
    if (mode === 'flight') B.save(s, film);
  });
  $('#homebtn').onclick = home;
  $('#contracts').onclick = () => contracts(s && mode !== 'home' ? s.m.zone : 0);
  $('#hangar').onclick = fleet;
  $('#help').onclick = help;
  $('#missionbtn').onclick = () => contracts();
  $('#quick').onclick = () => {
    const r = profile().records,
      id = V.manifests.findIndex((_, i) => !r[i]);
    newFlight(id < 0 ? 0 : id);
  };
  $('#continue').onclick = () => {
    const v = B.resume();
    if (v) start(v.s.m.id, v);
    else home();
  };
  $('#gauges').innerHTML = labels
    .map(
      (n, i) =>
        '<div class="gauge" id="g' +
        i +
        '" style="--color:' +
        tones[i] +
        '"><span>' +
        n +
        '</span><b></b><i><em></em></i></div>',
    )
    .join('');
  home();
})();
