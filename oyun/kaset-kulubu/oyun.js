'use strict';
(() => {
  const B = KasetBanka,
    K = KasetKayit,
    S = KasetSes,
    eps = KasetBesteler;
  const q = (s, el = document) => el.querySelector(s),
    all = (s, el = document) => [...el.querySelectorAll(s)],
    panel = q('#panel'),
    home = q('#home');
  let settings = K.settings(),
    cleanup = null,
    serial = 0,
    selection = 0,
    level = 0,
    date = null,
    busy = false,
    toastTimer;
  const fmt = (n) => Math.round(n).toLocaleString('tr-TR');
  const opt = (v, label, selected = false) =>
    '<option value="' + v + '" ' + (selected ? 'selected' : '') + '>' + label + '</option>';
  const back = '<button class="back" data-go="library">← Kaset rafı</button>';
  function notify(message) {
    q('#notice').textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (q('#notice').textContent = ''), 3200);
  }
  function mix() {
    S.mix(settings.volume / 100, settings.drums / 100, settings.tones / 100);
  }
  function openView(name) {
    serial++;
    busy = false;
    if (cleanup) {
      cleanup();
      cleanup = null;
    }
    const atHome = name === 'home';
    home.hidden = !atHome;
    panel.hidden = atHome;
    panel.innerHTML = '';
    for (const b of all('nav button')) {
      b.classList.toggle(
        'active',
        b.dataset.go === (['album', 'daily'].includes(name) ? 'library' : name),
      );
    }
    if (name !== 'stage')
      document.title =
        (name === 'home'
          ? ''
          : ({
              settings: 'Ayarlar',
              library: 'Kaset rafı',
              studio: 'Ritim stüdyosu',
              album: 'Parça seçimi',
              daily: 'Günün kaseti',
              result: 'Performans',
            }[name] || '') + ' · ') + 'Kaset Kulübü';
    window.scrollTo({ top: 0, behavior: 'instant' });
    q('#icerik').focus({ preventScroll: true });
    return serial;
  }
  function covers(el) {
    for (const c of all('[data-art]', el)) {
      const [ep, t] = c.dataset.art.split('-').map(Number);
      const size = c.width;
      KasetSanat.cover(c.getContext('2d'), size / 2, size / 2, size, ep, t);
    }
  }
  function albums() {
    return eps
      .map(
        (e, i) =>
          '<button class="album" data-album="' +
          i +
          '" aria-label="' +
          e.name +
          ' · ' +
          e.genre +
          '"><canvas data-art="' +
          i +
          '-0" width="300" height="300" aria-hidden="true"></canvas><span class="album-info"><strong>' +
          e.name +
          '</strong><small>' +
          e.genre +
          ' · 4 parça</small></span></button>',
      )
      .join('');
  }
  function completed() {
    return B.titles.filter((t) => [0, 1, 2].some((l) => (K.best(t.id, l)?.accuracy ?? 0) >= 65))
      .length;
  }
  function refreshDaily() {
    const d = K.daily(),
      s = B.titles[d.id];
    q('#daily-name').textContent = s.name;
    q('#daily-meta').textContent = s.album + ' · ' + B.levels[d.level] + ' · ' + s.bpm + ' BPM';
  }
  function library() {
    openView('library');
    panel.innerHTML =
      '<div class="subhead"><p class="eyebrow">KOLEKSİYON</p><h2>Kaset rafı</h2><p>Altı kasetten birini seç. Bir parçayı %65 isabetle bitirdiğinde rafına işlenir.</p></div><div class="albums">' +
      albums() +
      '</div><div class="daily"><div><p class="eyebrow">SAHNE DEFTERİ</p><h3>' +
      completed() +
      ' / 24 parça tamamlandı</h3></div><button data-go="daily">Günün kaseti →</button></div>';
    covers(panel);
  }
  function homePage() {
    openView('home');
    refreshDaily();
  }
  function stageOptions(song, extra = {}) {
    return {
      id: song.id,
      level,
      practice: false,
      rate: 1,
      first: 0,
      last: song.bars,
      loop: false,
      daily: date,
      ...extra,
    };
  }
  async function album(id = selection, dailyDate = null, practiceBar = null) {
    selection = id;
    date = dailyDate;
    const meta = B.titles[id],
      ep = eps[meta.ep],
      token = openView(date ? 'daily' : 'album');
    const locked = !!date;
    panel.innerHTML =
      back +
      '<div class="subhead"><p class="eyebrow">' +
      (locked
        ? 'GÜNÜN KASETİ · ' + date
        : 'EP ' + B.num(meta.ep + 1) + ' / ' + ep.genre.toLocaleUpperCase('tr')) +
      '</p><h2>' +
      ep.name +
      '</h2></div><div class="split"><div class="sheet"><div class="cover-wrap"><canvas class="album-art" data-art="' +
      meta.ep +
      '-' +
      meta.index +
      '" width="400" height="400" aria-hidden="true"></canvas></div><div class="tracks" aria-label="Kasetteki parçalar">' +
      ep.tracks
        .map(
          (t, i) =>
            '<button class="track" data-track="' +
            (meta.ep * 4 + i) +
            '" aria-pressed="' +
            (meta.index === i) +
            '" ' +
            (locked && meta.index !== i ? 'disabled' : '') +
            '><span class="code">' +
            B.num(i + 1) +
            '</span><strong>' +
            t.name +
            '</strong><small class="code">' +
            t.bpm +
            '</small></button>',
        )
        .join('') +
      '</div></div><div class="track-details"><div class="sheet"><p class="eyebrow">PARÇA ' +
      B.num(meta.index + 1) +
      '</p><h2>' +
      meta.name +
      '</h2><p style="margin-top:14px">' +
      meta.hook +
      '</p><p class="code" id="trackfacts">' +
      meta.bpm +
      ' BPM</p><div class="pills" aria-label="Zorluk">' +
      B.levels
        .map(
          (n, i) =>
            '<button data-level="' +
            i +
            '" aria-pressed="' +
            (i === level) +
            '" ' +
            (locked && i !== level ? 'disabled' : '') +
            '>' +
            n +
            '</button>',
        )
        .join('') +
      '</div><p class="hint" id="record" style="margin-top:12px"></p><button class="primary" id="perform" disabled><i class="play"></i> Sahneye çık</button></div><div class="sheet" id="practicebox"><h3>Ölçü provası</h3><p class="hint">Başlangıcı, sonu ve hızı seç. Tekrar açıksa aynı aralığı yeniden çalarsın.</p><div class="fields" id="practicefields"></div><button id="practice" style="margin-top:16px" disabled>Provayı başlat</button></div></div></div>';
    covers(panel);
    const rec = () => {
      const b = K.best(id, level, date || '');
      q('#record').textContent = b
        ? 'En iyi kayıt · ' + fmt(b.score) + ' puan · %' + Math.round(b.accuracy) + ' · ' + b.grade
        : 'Bu zorlukta ilk kaydını al.';
    };
    rec();
    all('[data-track]', panel).forEach((b) => (b.onclick = () => album(+b.dataset.track, date)));
    const pickLevel = (i) => {
      level = i;
      for (const b of all('[data-level]', panel))
        b.setAttribute('aria-pressed', +b.dataset.level === i);
      rec();
    };
    all('[data-level]', panel).forEach((b) => (b.onclick = () => pickLevel(+b.dataset.level)));
    try {
      const song = await B.open(id);
      if (token !== serial) return;
      q('#trackfacts').textContent =
        song.bpm + ' BPM  /  ' + song.bars + ' ÖLÇÜ  /  ' + B.time(song.duration);
      q('#perform').disabled = false;
      q('#practice').disabled = false;
      const bars = Array.from({ length: song.bars }, (_, i) => i + 1),
        first = practiceBar ?? 1,
        last = Math.min(song.bars, first + 3);
      q('#practicefields').innerHTML =
        '<label>İlk ölçü<select id="first">' +
        bars.map((v) => opt(v, v, v === first)).join('') +
        '</select></label><label>Son ölçü<select id="last">' +
        bars.map((v) => opt(v, v, v === last)).join('') +
        '</select></label><label>Hız<select id="rate">' +
        [60, 75, 90, 100].map((v) => opt(v, '%' + v, v === 75)).join('') +
        '</select></label><label class="check"><input type="checkbox" id="repeat"> Tekrarla</label>';
      q('#first').onchange = () => {
        if (+q('#last').value < +q('#first').value) q('#last').value = q('#first').value;
      };
      q('#last').onchange = () => {
        if (+q('#first').value > +q('#last').value) q('#first').value = q('#last').value;
      };
      q('#perform').onclick = () => launch(stageOptions(song));
      q('#practice').onclick = () =>
        launch(
          stageOptions(song, {
            practice: true,
            daily: null,
            rate: +q('#rate').value / 100,
            first: +q('#first').value - 1,
            last: +q('#last').value,
            loop: q('#repeat').checked,
          }),
        );
      if (practiceBar) q('#practicebox').scrollIntoView({ block: 'center', behavior: 'instant' });
    } catch {
      if (token === serial) {
        q('#trackfacts').textContent = 'Kaset yüklenemedi.';
        const b = q('#perform');
        b.disabled = false;
        b.textContent = 'Yeniden yükle';
        b.onclick = () => album(id, date, practiceBar);
      }
    }
  }
  async function launch(opts) {
    if (busy) return;
    busy = true;
    const token = serial;
    selection = opts.id;
    level = opts.level;
    try {
      const [song, audible] = await Promise.all([B.open(opts.id), S.unlock()]);
      if (token !== serial) return;
      openView('stage');
      mix();
      if (!audible) notify('Ses açılamadı. Nota yolu ve tuşlar çalışıyor.');
      document.title = song.name + ' · Kaset Kulübü';
      cleanup = KasetSahne.mount(
        panel,
        song,
        opts,
        settings,
        (r) => results(song, opts, r),
        () => album(song.id, opts.daily || null),
      );
    } catch {
      if (token === serial) {
        busy = false;
        notify('Kaset açılamadı. Tekrar dene.');
      }
    }
  }
  function results(song, opts, r) {
    const improved = !opts.practice && K.record(song.id, opts.level, r),
      dailyBest = opts.daily && K.record(song.id, opts.level, r, opts.daily);
    openView('result');
    const stats = [
      ['Puan', fmt(r.score)],
      ['İsabet', '%' + r.accuracy.toFixed(1).replace('.', ',')],
      ['En uzun seri', r.max],
      ['Tam isabet', r.counts.perfect],
      ['İyi', r.counts.good],
      ['Yakın', r.counts.near],
      ['Kaçan', r.counts.miss],
      ['Boş vuruş', r.counts.stray],
    ];
    panel.innerHTML =
      back +
      '<div class="sheet"><p class="eyebrow">' +
      (opts.practice ? 'PROVA SONUCU' : opts.daily ? 'GÜNÜN KASETİ' : 'SAHNE SONUCU') +
      '</p><div class="result-hero"><div class="grade" aria-label="Derece ' +
      r.grade +
      '">' +
      r.grade +
      '</div><div><h2>' +
      song.name +
      '</h2><p>' +
      song.album +
      ' · ' +
      B.levels[opts.level] +
      (dailyBest ? ' · Günün en iyi kaydı' : improved ? ' · Yeni kişisel rekor' : '') +
      '</p></div></div><div class="stats">' +
      stats
        .map(([s, n]) => '<div class="stat"><b>' + n + '</b><small>' + s + '</small></div>')
        .join('') +
      '</div><div class="actions"><button class="primary" id="again">↻ Tekrar çal</button><button id="weak">Zor ölçüyü çalış</button><button id="nextsong">Sıradaki parça →</button></div></div><div class="sheet"><h3>Ölçü defteri</h3><p style="margin-bottom:14px">' +
      (r.offset === null
        ? 'Henüz zamanlanmış vuruş yok.'
        : Math.abs(r.offset) < 5
          ? 'Vuruşların ortalama çizginin üzerinde.'
          : 'Vuruşların ortalama ' +
            Math.abs(r.offset) +
            ' ms ' +
            (r.offset > 0 ? 'geç.' : 'erken.')) +
      ' Prova yapmak istediğin ölçüyü seç.</p><div class="measure-list">' +
      r.bars
        .map(
          (b) =>
            '<button data-bar="' +
            b.number +
            '" title="' +
            b.number +
            '. ölçüyü prova et">' +
            B.num(b.number) +
            ' · %' +
            b.accuracy +
            '</button>',
        )
        .join('') +
      '</div></div>';
    q('#again').onclick = () => launch({ ...opts });
    q('#nextsong').onclick = () => album((song.id + 1) % B.titles.length);
    q('#weak').onclick = () => album(song.id, null, r.weak);
    all('[data-bar]', panel).forEach(
      (b) => (b.onclick = () => album(song.id, null, +b.dataset.bar)),
    );
  }
  function options() {
    openView('settings');
    panel.innerHTML =
      '<div class="subhead"><p class="eyebrow">TEYP AYARLARI</p><h2>Ses ve zamanlama</h2></div><div class="sheet settingbox"><h3>Karışım</h3>' +
      [
        ['volume', 'Ana ses'],
        ['drums', 'Davullar'],
        ['tones', 'Melodi ve bas'],
        ['offset', 'Vuruş düzeltmesi'],
      ]
        .map(
          ([key, title]) =>
            '<label class="settings-row">' +
            title +
            '<input type="range" data-setting="' +
            key +
            '" min="' +
            (key === 'offset' ? -180 : 0) +
            '" max="' +
            (key === 'offset' ? 180 : 100) +
            '" value="' +
            settings[key] +
            '"><output id="out-' +
            key +
            '"></output></label>',
        )
        .join('') +
      '<label class="check"><input id="metro" type="checkbox"> Çalarken metronom</label><label class="check"><input id="motion" type="checkbox"> Makara ve geçiş animasyonları</label></div><div class="sheet settingbox"><h3>Kulaklık kalibrasyonu</h3><p>Tık sesine eşlik ederek en az dört kez vur. Ölçülen gecikmeyi tuş zamanlamana uygularız.</p><div class="actions"><button id="cal">Tıkları başlat</button><button id="tapcal" disabled>Vur · Boşluk</button></div><p id="calinfo" class="hint" role="status" style="margin-top:12px"></p></div>';
    const refresh = () => {
      for (const b of all('[data-setting]', panel)) {
        const k = b.dataset.setting;
        b.value = settings[k];
        q('#out-' + k).textContent = k === 'offset' ? settings[k] + ' ms' : '%' + settings[k];
      }
    };
    refresh();
    const save = () => {
      K.set('ayar', settings);
      mix();
    };
    all('[data-setting]', panel).forEach(
      (b) =>
        (b.oninput = () => {
          settings[b.dataset.setting] = Number(b.value);
          refresh();
          save();
        }),
    );
    for (const key of ['metro', 'motion']) {
      const b = q('#' + key);
      b.checked = settings[key];
      b.onchange = () => {
        settings[key] = b.checked;
        save();
      };
    }
    let active = true,
      start = null,
      hits = [],
      timer,
      seen = new Set();
    const end = () => {
      clearTimeout(timer);
      if (!active) return;
      S.reset();
      start = null;
      q('#tapcal').disabled = true;
      q('#cal').disabled = false;
      if (hits.length >= 4) {
        hits.sort((a, b) => a - b);
        const mid = Math.floor(hits.length / 2);
        settings.offset = B.clamp(
          Math.round(hits.length % 2 ? hits[mid] : (hits[mid - 1] + hits[mid]) / 2),
          -180,
          180,
        );
        save();
        refresh();
        q('#calinfo').textContent = 'Düzeltme kaydedildi · ' + settings.offset + ' ms.';
      } else q('#calinfo').textContent = 'Dört vuruş alınamadı. Tıkları yeniden başlatabilirsin.';
    };
    q('#cal').onclick = async () => {
      const b = q('#cal');
      b.disabled = true;
      const ok = await S.unlock();
      if (!active) return;
      if (!ok) {
        b.disabled = false;
        notify('Kalibrasyon için ses gerekli.');
        return;
      }
      S.reset();
      start = S.now() + 0.65;
      hits = [];
      seen.clear();
      for (let i = 0; i < 12; i++) S.click(start + i * 0.6, i % 4 === 0);
      q('#tapcal').disabled = false;
      q('#calinfo').textContent = 'Tıklara eşlik et · 0 vuruş';
      timer = setTimeout(end, 7800);
    };
    const tap = () => {
      if (start === null) return;
      const t = S.now() - start,
        i = Math.round(t / 0.6),
        diff = t - i * 0.6;
      if (i < 0 || i > 11 || Math.abs(diff) > 0.235 || seen.has(i)) return;
      seen.add(i);
      hits.push(diff * 1000);
      q('#calinfo').textContent = hits.length + ' vuruş alındı.';
      if (hits.length === 12) end();
    };
    q('#tapcal').onpointerdown = (e) => {
      e.preventDefault();
      tap();
    };
    q('#tapcal').onclick = (e) => {
      if (e.detail === 0) tap();
    };
    const key = (e) => {
      if (e.code === 'Space' && start !== null) {
        e.preventDefault();
        if (!e.repeat) tap();
      }
    };
    window.addEventListener('keydown', key);
    cleanup = () => {
      active = false;
      clearTimeout(timer);
      S.reset();
      window.removeEventListener('keydown', key);
    };
  }
  function go(to) {
    if (to === 'home') homePage();
    else if (to === 'library') library();
    else if (to === 'studio') {
      openView('studio');
      cleanup = KasetStudyo.mount(panel, notify);
    } else if (to === 'settings') options();
    else if (to === 'daily') {
      const d = K.daily();
      level = d.level;
      album(d.id, d.date);
    }
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-album]'),
      nav = e.target.closest('[data-go]');
    if (a) {
      album(+a.dataset.album * 4);
      return;
    }
    if (nav) go(nav.dataset.go);
  });
  q('#quick').onclick = () => {
    date = null;
    launch({ id: 0, level: 0, rate: 1, practice: false });
  };
  mix();
  q('#home-albums').innerHTML = albums();
  covers(home);
  refreshDaily();
})();
