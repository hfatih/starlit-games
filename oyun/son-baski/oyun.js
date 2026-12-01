'use strict';
(() => {
  const C = MatbaaKatalog,
    T = Tezgah,
    B = BaskiCizim,
    S = BaskiKaydi,
    A = PressAudio,
    $ = (id) => document.getElementById(id);
  const prefs = S.get('settings', {}),
    options = {
      sound: prefs?.sound !== false,
      manual: prefs?.manual ?? matchMedia('(prefers-reduced-motion: reduce)').matches,
    };
  let page = 'home',
    collection = 0,
    libraryType = 'jobs',
    group = 'story',
    job = null,
    state = null,
    selected = 0,
    pal = 0,
    history = [],
    guides = true,
    ghost = false,
    solo = false;
  let panel = '',
    previousFocus = null,
    backPanel = '',
    pull = null,
    result = null,
    archiveItem = null,
    drag = null,
    animation = 0,
    resizeFrame = 0;
  const btn = (act, txt, main = false) =>
    '<button data-act="' +
    act +
    '" class="' +
    (main ? 'solid' : 'outline') +
    '">' +
    txt +
    '</button>';
  const buttons = (...parts) => '<div class="modal-actions">' + parts.join('') + '</div>';
  const swatch = (color) =>
    '<i class="swatch" style="--swatch:' + color + '" aria-hidden="true"></i>';
  const pct = (n) => '%' + n;
  const modeLabel = { story: 'Vardiya', daily: 'Günün baskısı', free: 'Serbest atölye' };
  const draftKey = () =>
    job.mode === 'daily' ? 'draft.daily.' + job.key : 'draft.' + job.mode + '.' + job.id;
  function say(msg) {
    $('feedback').textContent = msg;
  }
  function storeDraft() {
    if (!job || !state) return;
    S.set(draftKey(), { state, selected, pal, guides, ghost, solo });
  }
  function pageTo(name) {
    page = name;
    for (const id of ['home', 'game', 'library']) $(id).hidden = id !== name;
    window.scrollTo(0, 0);
  }
  function stopGauge() {
    cancelAnimationFrame(animation);
    animation = 0;
  }
  function close() {
    stopGauge();
    panel = '';
    backPanel = '';
    $('veil').hidden = true;
    document.querySelector('main').inert = false;
    document.querySelector('.mast').inert = false;
    if (previousFocus?.isConnected && previousFocus.getClientRects().length)
      previousFocus.focus({ preventScroll: true });
    previousFocus = null;
  }
  function dialog(id, kicker, title, html) {
    if (!panel) previousFocus = document.activeElement;
    stopGauge();
    drag = null;
    panel = id;
    $('veil').hidden = false;
    document.querySelector('main').inert = true;
    document.querySelector('.mast').inert = true;
    $('modal').innerHTML =
      '<div class="eyebrow">' + kicker + '</div><h2 id="dialog-title">' + title + '</h2>' + html;
    $('modal').focus({ preventScroll: true });
  }
  function home() {
    close();
    pageTo('home');
    const n = S.next();
    $('start').textContent =
      n === 24 ? 'Koleksiyonları aç' : n ? 'Vardiyaya devam' : 'Vardiyaya başla';
    $('home-count').textContent = n + ' / 24 sipariş tamamlandı';
    $('home-chapters').innerHTML = C.chapters
      .map(
        (ch, i) =>
          '<button class="chapter-link" data-chapter="' +
          i +
          '"><canvas aria-hidden="true"></canvas><span>' +
          ch[0] +
          '<small>' +
          [0, 1, 2, 3].filter((k) => S.story(4 * i + k)).length +
          ' / 4 baskı</small></span></button>',
      )
      .join('');
    [...$('home-chapters').querySelectorAll('canvas')].forEach((c, i) =>
      B.copyThumb(c, T.ticket(i * 4)),
    );
    $('foot-state').textContent = S.persistent()
      ? 'Kâğıt & mürekkep'
      : 'İlerleme bu oturumda saklanıyor';
    B.collage($('hero-art'));
  }
  function collectionTabs() {
    return C.chapters
      .map(
        (v, i) =>
          '<button data-tab="' +
          i +
          '" aria-pressed="' +
          (i === collection) +
          '">' +
          v[0] +
          '</button>',
      )
      .join('');
  }
  function library(type, chapter = collection) {
    close();
    pageTo('library');
    libraryType = type;
    collection = chapter;
    const free = type === 'free',
      archive = type === 'gallery';
    $('lib-kicker').textContent = archive ? 'Bitmiş edisyonlar' : 'Atölye kataloğu';
    $('lib-title').textContent = archive
      ? 'Baskı arşivi'
      : free
        ? 'Serbest atölye'
        : 'Sipariş defteri';
    $('lib-desc').textContent = archive
      ? 'Sakladığın baskıyı aç, yakından incele veya PNG olarak indir.'
      : free
        ? 'Bir çizim seç. Kalıpların konumunu, yüzünü, renk paletini ve baskı sırasını kendin belirle.'
        : C.chapters[collection][2];
    $('tabs').innerHTML = archive
      ? [
          ['story', 'Siparişler'],
          ['daily', 'Günlük'],
          ['free', 'Serbest'],
        ]
          .map(
            ([key, n]) =>
              '<button data-group="' +
              key +
              '" aria-pressed="' +
              (group === key) +
              '">' +
              n +
              '</button>',
          )
          .join('')
      : collectionTabs();
    const cards = $('cards');
    cards.replaceChildren();
    const card = (title, caption, enabled, action, paint) => {
      const b = document.createElement('button');
      b.className = 'card';
      b.disabled = !enabled;
      b.onclick = action;
      const can = document.createElement('canvas'),
        t = document.createElement('b'),
        sub = document.createElement('small');
      t.textContent = title;
      sub.textContent = caption;
      b.append(can, t, sub);
      cards.append(b);
      paint(can);
    };
    if (archive) {
      const editions = S.list(group + '.')
        .map(S.edition)
        .filter(Boolean)
        .sort((a, b) => (group === 'story' ? a.id - b.id : b.time - a.time));
      for (const e of editions) {
        const j = T.ticket(e.id, e.mode, e.day);
        card(
          e.state.design?.title || j.title,
          e.mode === 'free'
            ? 'Özgün edisyon · ' + new Date(e.time).toLocaleDateString('tr-TR')
            : (e.mode === 'daily' ? e.day + ' · ' : '') +
                pct(e.score) +
                ' · ' +
                e.stars +
                '/3 damga',
          true,
          () => viewEdition(e),
          (can) => B.mount(can, j, e.state, { pressure: e.pressure, palette: e.pal }),
        );
      }
      if (!editions.length)
        cards.innerHTML =
          '<p class="blank">Bu rafta henüz baskı yok. ' +
          (group === 'free'
            ? 'Serbest atölyede bir tasarımı basarak ekleyebilirsin.'
            : group === 'daily'
              ? 'Günün baskısını tamamladığında burada göreceksin.'
              : 'İlk siparişini tamamladığında afişin burada görünecek.') +
          '</p>';
    } else {
      const n = S.next();
      for (const j of C.jobs.slice(collection * 4, collection * 4 + 4)) {
        const best = S.story(j.id),
          enabled = free || j.id <= n;
        card(
          j.title,
          free
            ? 'Üç renk · Palet seçilebilir'
            : best
              ? pct(best.score) + ' · ' + best.stars + '/3 damga'
              : enabled
                ? 'Tezgâha hazır'
                : 'Önceki sipariş bekleniyor',
          enabled,
          () => begin(j.id, free ? 'free' : 'story'),
          (can) => B.copyThumb(can, T.ticket(j.id)),
        );
      }
    }
  }
  function begin(id, mode = 'story', day = '') {
    if (!S.validId(id) || (mode === 'story' && id > S.next())) return;
    close();
    job = T.ticket(id, mode, day);
    const draft = S.get(draftKey());
    const use = draft && T.validateState(draft.state);
    state = use ? T.clone(draft.state) : T.setup(job);
    selected = use && job.active.includes(draft.selected) ? draft.selected : job.active[0];
    pal =
      use && mode === 'free' && Number.isInteger(draft.pal) && C.palettes[draft.pal]
        ? draft.pal
        : job.pal;
    history = [];
    guides = use ? draft.guides !== false : true;
    ghost = use ? !!draft.ghost : false;
    solo = use ? !!draft.solo : false;
    pull = null;
    result = null;
    pageTo('game');
    $('work-id').textContent =
      modeLabel[mode] +
      '  /  ' +
      (mode === 'daily' ? day : C.chapters[job.chapter][0] + '  /  ' + B.number(id + 1));
    $('work-title').textContent = job.title;
    $('client').textContent = mode === 'free' ? 'Kendi edisyonun' : job.client;
    $('brief').textContent =
      mode === 'free'
        ? 'Renkleri ve çakışmaları istediğin gibi düzenle. Bitmiş edisyonunu arşive ekleyip indirebilirsin.'
        : mode === 'daily'
          ? 'Bugünkü kalıpları orijinal provayla hizala. Mürekkepleri iş emrindeki sırada bas ve günün en iyi kopyasını sakla.'
          : job.brief;
    B.copyThumb($('sample'), job);
    say('');
    sync();
    storeDraft();
  }
  function stackNames(indices, ns, col) {
    return indices
      .map(
        (idx, k) =>
          '<span class="ink-step">' + (k + 1) + '. ' + swatch(col[idx]) + ns[idx] + '</span>',
      )
      .join('');
  }
  function sync() {
    $('work-title').textContent = state.design?.title || job.title;
    const ns = B.names(pal),
      col = B.colors(pal);
    $('plates').innerHTML = [0, 1, 2]
      .map(
        (i) =>
          '<button class="plate" data-ink="' +
          i +
          '" aria-pressed="' +
          (i === selected) +
          '" ' +
          (job.active.includes(i) ? '' : 'disabled') +
          '>' +
          swatch(col[i]) +
          '<b>' +
          ns[i] +
          '</b><small>' +
          (job.active.includes(i)
            ? job.mode === 'free'
              ? 'Kalıp ' + (i + 1)
              : T.fit(state.plates[i]) === 100
                ? 'Hizalı'
                : pct(T.fit(state.plates[i]))
            : 'Sabit') +
          '</small></button>',
      )
      .join('');
    $('rot-tools').hidden = !job.rotate;
    $('flip').hidden = !job.mirror;
    $('undo').disabled = history.length === 0;
    $('hint').hidden = job.mode === 'free';
    $('guide-btn').setAttribute('aria-pressed', String(guides));
    $('ghost-btn').setAttribute('aria-pressed', String(ghost));
    $('solo-btn').setAttribute('aria-pressed', String(solo));
    $('order-ticket').innerHTML =
      job.stack && job.mode !== 'free'
        ? '<div class="ticket"><strong>İstenen sıra</strong><div class="ticket-list">' +
          stackNames(job.order, ns, col) +
          '</div></div>'
        : '';
    $('stack-tools').innerHTML = job.stack
      ? '<b>Tezgâhtaki sıra</b><div class="stack-list">' +
        state.order
          .map(
            (i, k) =>
              '<span class="chip">' +
              swatch(col[i]) +
              ns[i] +
              '</span>' +
              (k === 2
                ? ''
                : '<button class="stack-btn" data-swap="' +
                  k +
                  '" aria-label="' +
                  (k + 1) +
                  '. ve ' +
                  (k + 2) +
                  '. kalıpların sırasını değiştir">⇄</button>'),
          )
          .join('') +
        '</div>'
      : '';
    $('palette-tools').hidden = job.mode !== 'free';
    if (job.mode === 'free')
      $('palette-tools').innerHTML =
        btn('design', 'Kalıp ve başlık seç') +
        '<b>Mürekkep paleti</b><div class="palette-grid">' +
        C.palettes
          .map(
            (v, i) =>
              '<button class="ink-option" data-palette="' +
              i +
              '" aria-label="Palet ' +
              (i + 1) +
              ' · ' +
              B.names(i).join(', ') +
              '" aria-pressed="' +
              (i === pal) +
              '">' +
              B.colors(i).map(swatch).join('') +
              '</button>',
          )
          .join('') +
        '</div>';
    $('bed-caption').textContent =
      (job.linked && selected === 0 ? 'Ortak kızak · ' : '') + ns[selected] + ' kalıbı';
    drawSheet();
  }
  function drawSheet() {
    if (page === 'game' && job)
      B.mount($('sheet'), job, state, {
        palette: pal,
        selected,
        guides,
        ghost,
        solo: solo ? selected : null,
      });
  }
  function modify(edit, fx) {
    const before = { state: T.clone(state), pal };
    if (!edit()) return false;
    history.push(before);
    if (history.length > 180) history.shift();
    A.fx(fx);
    say('');
    sync();
    storeDraft();
    return true;
  }
  function move(op) {
    if (
      !modify(
        () => T.transform(job, state, selected, op),
        op === 'mirror' ? 'flip' : op === 'cw' || op === 'ccw' ? 'rotate' : 'nudge',
      )
    )
      say('Kızak sınırına ulaştın.');
  }
  function undo() {
    const prior = history.pop();
    if (!prior) return;
    state = prior.state;
    pal = prior.pal;
    A.fx('undo');
    sync();
    say('Son ayar geri alındı.');
    storeDraft();
  }
  function guide() {
    dialog(
      'help',
      'Atölye el kitabı',
      'İlk baskın',
      '<p>Bir renk kalıbı seç. Kalıptaki halkalar kâğıttaki iki artının üzerine geldiğinde hizalama tamamdır. Kâğıdı sürükleyebilir veya ok düğmelerini kullanabilirsin.</p><dl class="keygrid"><dt>1 / 2 / 3</dt><dd>Renk kalıbı seç.</dd><dt>Oklar</dt><dd>Seçili kalıbı bir diş kaydır.</dd><dt>Q / E</dt><dd>Döner kalıbı bir çentik çevir.</dd><dt>F / Z</dt><dd>Ayna çevir veya son ayarı geri al.</dd><dt>Boşluk</dt><dd>Baskıya geç veya rakleyi indir.</dd></dl><p>Işık masası orijinal çizgileri gösterir. Baskıda ibre taralı alandayken rakleyi çek. Elle basınç seçeneğiyle de aynı sonucu alabilirsin.</p>' +
        buttons(btn('back', 'Tezgâha dön', true)),
    );
  }
  function reference() {
    dialog(
      'reference',
      'İş emri',
      'Orijinal prova',
      '<canvas id="large-reference" class="modal-print"></canvas><p>' +
        job.brief +
        '</p>' +
        buttons(btn('back', 'Tezgâha dön', true)),
    );
    const cv = $('large-reference'),
      im = B.thumb(job, 1.5);
    cv.width = im.width;
    cv.height = im.height;
    cv.getContext('2d').drawImage(im, 0, 0);
    A.fx('proof');
  }
  function settings(parent = '') {
    backPanel = parent;
    const row = (id, title, sub) =>
      '<div class="setting"><div><b>' +
      title +
      '</b><small>' +
      sub +
      '</small></div><button class="option" data-option="' +
      id +
      '" aria-pressed="' +
      !!options[id] +
      '">' +
      (options[id] ? 'Açık' : 'Kapalı') +
      '</button></div>';
    dialog(
      'settings',
      'Tezgâh tercihleri',
      'Ayarlar',
      row('sound', 'Atölye sesleri', 'Kızak, mürekkep ve rakle sesleri') +
        row('manual', 'Elle basınç ayarı', 'Hareketli ibre yerine sabit sürgü kullanır.') +
        buttons(btn('back', 'Tamam', true)),
    );
  }
  function pause() {
    backPanel = '';
    A.suspend();
    dialog(
      'pause',
      'Vardiya molası',
      'Tezgâh beklemede',
      '<p>Kalıpların son konumu bu tarayıcıda saklanır.</p>' +
        buttons(
          btn('back', 'Devam et', true),
          btn('settings', 'Ayarlar'),
          btn('reset', 'Ayarları başa al'),
          btn('home', 'Ana ekran'),
        ),
    );
  }
  function startPress() {
    pull = {
      n: 0,
      values: [0, 0, 0],
      start: 0,
      value: 0,
      manual: !!options.manual,
      previous: null,
    };
    pressPanel();
  }
  function pressureValue(ms) {
    const phase = ((ms - pull.start) / 1000) * (0.52 + job.chapter * 0.055);
    return (1 - Math.cos(phase * Math.PI)) / 2;
  }
  function displayGauge(v) {
    $('pointer').style.left = v * 100 + '%';
    $('readout').textContent = '%' + Math.round(v * 100);
  }
  function tick(ms) {
    if (panel !== 'press' || !pull || pull.manual) return;
    pull.value = pressureValue(ms);
    displayGauge(pull.value);
    animation = requestAnimationFrame(tick);
  }
  function pressPanel() {
    const i = state.order[pull.n],
      target = job.pressure[i],
      low = target - job.band / 2,
      high = target + job.band / 2,
      col = B.colors(pal),
      ns = B.names(pal);
    dialog(
      'press',
      'Rakle · Geçiş ' + (pull.n + 1) + ' / 3',
      ns[i] + ' mürekkep',
      '<p>' +
        (pull.manual
          ? 'Basınç sürgüsünü taralı alana getir, sonra rakleyi çek.'
          : 'İbre taralı alana girince rakleyi çek. Her renk ayrı bir geçiştir.') +
        '</p><div class="meter-head"><b>' +
        swatch(col[i]) +
        ' Hedef %' +
        Math.ceil(low * 100) +
        '–' +
        Math.floor(high * 100) +
        '</b><output id="readout"></output></div><div class="gauge"><i class="band" style="left:' +
        low * 100 +
        '%;width:' +
        job.band * 100 +
        '%"></i><i class="pointer" id="pointer"></i></div>' +
        (pull.manual
          ? '<input id="manual-gauge" class="slider" type="range" min="0" max="100" value="20" aria-label="Rakle basıncı">'
          : '') +
        (pull.previous ? '<p class="pressure-note">' + pull.previous + '</p>' : '') +
        buttons(
          btn('stroke', 'Rakleyi çek', true),
          btn('timing', pull.manual ? 'Hareketli ibre' : 'Elle basınç'),
          btn('cancelpress', 'Tezgâha dön'),
        ),
    );
    pull.start = performance.now();
    pull.value = pull.manual ? 0.2 : 0;
    displayGauge(pull.value);
    if (!pull.manual) animation = requestAnimationFrame(tick);
  }
  function stroke() {
    if (panel !== 'press' || !pull) return;
    stopGauge();
    const i = state.order[pull.n],
      value = pull.manual ? Number($('manual-gauge').value) / 100 : pull.value;
    pull.values[i] = value;
    const diff = value - job.pressure[i];
    pull.previous =
      B.names(pal)[i] +
      ' · ' +
      (Math.abs(diff) <= job.band / 2 ? 'Temiz baskı' : diff < 0 ? 'Hafif basınç' : 'Yoğun basınç');
    A.fx('press');
    if (++pull.n < 3) {
      pressPanel();
      return;
    }
    const grade = T.grade(job, state, pull.values);
    result = {
      ...grade,
      id: job.id,
      mode: job.mode,
      day: job.key,
      pal,
      state: T.clone(state),
      pressure: [...pull.values],
    };
    if (grade.pass) {
      result = S.record(job, state, pull.values, pal);
      S.set(draftKey(), null);
      A.fx(job.id === 23 && job.mode === 'story' ? 'finish' : 'complete');
    } else {
      storeDraft();
      A.fx('miss');
    }
    pull = null;
    resultPanel();
  }
  function resultPanel() {
    const r = result,
      free = job.mode === 'free',
      end = job.mode === 'story' && job.id === 23 && r.pass;
    const note = free
      ? 'Seçtiğin konum, renk ve basınçla serbest baskı rafına eklendi.'
      : !r.orderOK
        ? 'Renk sırası iş emrinden farklı. Komşu kalıpların yerini değiştir.'
        : r.reg < 85 || job.active.some((i) => r.fits[i] < 77)
          ? 'Bazı çizgiler üst üste gelmedi. Kayıt işaretlerini eşleştirip yeniden bas.'
          : r.mean < 63
            ? 'Basınç dağılımı dengesiz. Bir sonraki provada taralı aralığı hedefle.'
            : end
              ? 'Altı koleksiyonun 24 afişi de arşivde. Her edisyonu tekrar basabilir veya PNG olarak indirebilirsin.'
              : 'Edisyon arşive işlendi. Aynı siparişte en yüksek puanlı kopyan saklanır.';
    dialog(
      'result',
      modeLabel[job.mode],
      end
        ? 'Vardiya tamamlandı'
        : free
          ? 'Edisyon basıldı'
          : r.pass
            ? 'Baskı kabul edildi'
            : 'Yeni prova gerekli',
      '<canvas class="result-print" id="result-art"></canvas><div class="grade">' +
        pct(r.score) +
        '</div><div>' +
        r.stars +
        ' / 3 damga</div><div class="metric">Hizalama<b>' +
        pct(r.reg) +
        '</b></div><div class="metric">Basınç<b>' +
        pct(r.mean) +
        '</b></div><div class="clear"></div><p>' +
        note +
        '</p>' +
        buttons(
          r.pass && job.mode === 'story' && !end
            ? btn('next', 'Sonraki sipariş', true)
            : r.pass
              ? btn('gallery', 'Arşivi aç', true)
              : btn('returnwork', 'Tezgâha dön', true),
          r.pass ? btn('download', 'PNG indir') : '',
          r.pass ? btn('repeat', 'Tekrar bas') : btn('againpress', 'Yalnız basıncı yenile'),
          btn('home', 'Ana ekran'),
        ),
    );
    paintRecord($('result-art'), r);
  }
  function paintRecord(c, e) {
    const j = T.ticket(e.id, e.mode, e.day);
    B.mount(c, j, e.state, { pressure: e.pressure, palette: e.pal });
  }
  function viewEdition(e) {
    archiveItem = e;
    dialog(
      'edition',
      e.mode === 'free' ? 'Özgün edisyon' : modeLabel[e.mode] + ' · ' + pct(e.score),
      C.jobs[e.id].title,
      '<canvas class="modal-print" id="archive-art"></canvas>' +
        buttons(btn('download', 'PNG indir', true), btn('back', 'Rafa dön')),
    );
    if (e.mode === 'free' && e.state.design?.title)
      $('dialog-title').textContent = e.state.design.title;
    const c = $('archive-art'),
      j = T.ticket(e.id, e.mode, e.day),
      im = B.front(j, e.state, { pressure: e.pressure, palette: e.pal }, 1.5);
    c.width = im.width;
    c.height = im.height;
    c.getContext('2d').drawImage(im, 0, 0);
  }
  function download() {
    const e = panel === 'edition' ? archiveItem : result;
    if (!e) return;
    const j = T.ticket(e.id, e.mode, e.day);
    B.front(j, e.state, { pressure: e.pressure, palette: e.pal }, 3).toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob),
        a = document.createElement('a');
      a.href = url;
      a.download = 'son-baski-' + B.number(e.id + 1) + '-' + e.mode + '.png';
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 45000);
    }, 'image/png');
  }
  function selectInk(i) {
    if (!job.active.includes(i)) return;
    selected = i;
    A.fx('select');
    say('');
    sync();
    storeDraft();
  }
  function back() {
    const prev = backPanel;
    if (panel === 'result') {
      if (result.pass) {
        if (job.mode === 'story' && job.id < 23) begin(job.id + 1);
        else library('gallery');
      } else close();
      return;
    }
    if (panel === 'press') {
      pull = null;
      close();
      return;
    }
    close();
    if (prev === 'pause') pause();
  }
  function act(k) {
    if (k === 'home') {
      home();
      return;
    }
    if (k === 'start') {
      const n = S.next();
      if (n === 24) library('jobs', 0);
      else begin(n);
      return;
    }
    if (k === 'jobs' || k === 'free' || k === 'gallery') {
      if (k === 'gallery') group = panel === 'result' ? job.mode : 'story';
      library(k, k === 'jobs' ? Math.min(5, Math.floor(S.next() / 4)) : 0);
      return;
    }
    if (k === 'daily') {
      const day = T.dateKey();
      begin(T.hash(day) % 24, 'daily', day);
      return;
    }
    if (k === 'settings') {
      settings(panel === 'pause' ? 'pause' : '');
      return;
    }
    if (k === 'back') {
      back();
      return;
    }
    if (k === 'download') {
      download();
      return;
    }
    if (page !== 'game') return;
    if (k === 'design' && job.mode === 'free') {
      const choices = C.jobs
        .map((j) => '<option value="' + j.id + '">' + j.title + '</option>')
        .join('');
      dialog(
        'design',
        'Serbest atölye',
        'Kendi afişini kur',
        '<label class="field">Afiş başlığı<input id="custom-title" maxlength="32"></label>' +
          B.names(pal)
            .map(
              (name, i) =>
                '<label class="field">' +
                name +
                ' kalıbının çizimi<select id="source-' +
                i +
                '">' +
                choices +
                '</select></label>',
            )
            .join('') +
          buttons(btn('applydesign', 'Kalıpları yerleştir', true), btn('back', 'Vazgeç')),
      );
      $('custom-title').value = state.design?.title || job.title;
      for (let i = 0; i < 3; i++) $('source-' + i).value = state.design?.sources[i] ?? job.id;
      return;
    }
    if (k === 'applydesign' && panel === 'design') {
      const title = $('custom-title').value.trim().slice(0, 32),
        sources = [0, 1, 2].map((i) => Number($('source-' + i).value));
      close();
      modify(() => {
        state.design = { title, sources };
        return true;
      }, 'ink');
      return;
    }
    if (k === 'pause') {
      pause();
      return;
    }
    if (k === 'help') {
      guide();
      return;
    }
    if (k === 'reference') {
      reference();
      return;
    }
    if (k === 'reset') {
      dialog(
        'reset',
        'İş emri',
        'Kalıplar başa dönsün mü?',
        '<p>Bu denemenin ayarları sıfırlanacak. Arşivdeki baskın korunur.</p>' +
          buttons(btn('confirmreset', 'Başa al'), btn('back', 'Vazgeç', true)),
      );
      backPanel = 'pause';
      return;
    }
    if (k === 'confirmreset' || k === 'repeat') {
      S.set(draftKey(), null);
      begin(job.id, job.mode, job.key);
      return;
    }
    if (k === 'next') {
      begin(job.id + 1);
      return;
    }
    if (k === 'returnwork' || k === 'cancelpress') {
      pull = null;
      close();
      return;
    }
    if (k === 'againpress' || k === 'press') {
      startPress();
      return;
    }
    if (k === 'stroke') {
      stroke();
      return;
    }
    if (k === 'timing') {
      pull.manual = !pull.manual;
      pressPanel();
      return;
    }
    if (panel) return;
    if (k === 'undo') {
      undo();
      return;
    }
    if (k === 'hint') {
      say(T.advice(job, state, selected));
      return;
    }
    if (k === 'guides') guides = !guides;
    else if (k === 'ghost') {
      ghost = !ghost;
      A.fx('proof');
    } else if (k === 'solo') solo = !solo;
    else return;
    sync();
    storeDraft();
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    A.unlock();
    const d = b.dataset;
    if (d.option) {
      const k = d.option;
      options[k] = !options[k];
      S.set('settings', options);
      A.setEnabled(options.sound);
      settings(backPanel);
      return;
    }
    if (d.act) {
      act(d.act);
      return;
    }
    if (d.chapter != null) {
      library('jobs', Number(d.chapter));
      return;
    }
    if (d.tab != null) {
      library(libraryType, Number(d.tab));
      return;
    }
    if (d.group) {
      group = d.group;
      library('gallery');
      return;
    }
    if (page !== 'game' || panel) return;
    if (d.ink != null) selectInk(Number(d.ink));
    else if (d.op) move(d.op);
    else if (d.swap != null) modify(() => T.exchange(job, state, Number(d.swap)), 'select');
    else if (d.palette != null)
      modify(() => {
        pal = Number(d.palette);
        return true;
      }, 'ink');
  });
  document.addEventListener('input', (e) => {
    if (e.target.id === 'manual-gauge' && pull) {
      pull.value = Number(e.target.value) / 100;
      displayGauge(pull.value);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (panel) {
      if (e.code === 'Escape') {
        e.preventDefault();
        if (!e.repeat) back();
      } else if (panel === 'press' && e.code === 'Space') {
        e.preventDefault();
        if (!e.repeat) stroke();
      }
      if (e.code === 'Tab') {
        const nodes = [...$('modal').querySelectorAll('button:not(:disabled),input,select')];
        if (
          e.shiftKey &&
          (document.activeElement === nodes[0] || document.activeElement === $('modal'))
        ) {
          e.preventDefault();
          nodes.at(-1)?.focus();
        } else if (!e.shiftKey && document.activeElement === nodes.at(-1)) {
          e.preventDefault();
          nodes[0]?.focus();
        }
      }
      return;
    }
    if (page !== 'game') return;
    const dir = {
      ArrowLeft: 'left',
      ArrowRight: 'right',
      ArrowUp: 'up',
      ArrowDown: 'down',
      KeyQ: 'ccw',
      KeyE: 'cw',
      KeyF: 'mirror',
    }[e.code];
    if (dir) {
      e.preventDefault();
      if ((dir === 'mirror' && !job.mirror) || (['ccw', 'cw'].includes(dir) && !job.rotate)) return;
      A.unlock();
      move(dir);
      return;
    }
    if (!['Digit1', 'Digit2', 'Digit3', 'Space', 'Escape', 'KeyZ'].includes(e.code)) return;
    e.preventDefault();
    if (e.repeat) return;
    A.unlock();
    if (e.code.startsWith('Digit')) selectInk(Number(e.code.slice(-1)) - 1);
    else if (e.code === 'Space') startPress();
    else if (e.code === 'Escape') pause();
    else undo();
  });
  const sheet = $('sheet');
  // The paper handles the whole drag. Suppress the browser's follow-up tap gesture.
  sheet.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
  sheet.onpointerdown = (e) => {
    if (panel || page !== 'game' || e.button !== 0) return;
    e.preventDefault();
    A.unlock();
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    sheet.setPointerCapture(e.pointerId);
  };
  sheet.onpointermove = (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const unit = Math.max(6, (sheet.clientWidth / B.W) * 7.5),
      dx = Math.trunc((e.clientX - drag.x) / unit),
      dy = Math.trunc((e.clientY - drag.y) / unit);
    if (!dx && !dy) return;
    drag.x += dx * unit;
    drag.y += dy * unit;
    modify(() => {
      let moved = false;
      for (const [n, neg, pos] of [
        [dx, 'left', 'right'],
        [dy, 'up', 'down'],
      ])
        for (let i = 0; i < Math.min(12, Math.abs(n)); i++)
          moved = T.transform(job, state, selected, n < 0 ? neg : pos) || moved;
      return moved;
    }, 'nudge');
  };
  sheet.onpointerup =
    sheet.onpointercancel =
    sheet.onlostpointercapture =
      () => {
        drag = null;
      };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      drag = null;
      A.suspend();
      if (page === 'game' && (!panel || panel === 'press')) {
        pull = null;
        pause();
      }
    }
  });
  function redraw() {
    if (page === 'home') B.collage($('hero-art'));
    else if (page === 'game') drawSheet();
  }
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(redraw);
  });
  A.setEnabled(options.sound);
  home();
  Promise.all([
    document.fonts.load('400 22px "Archivo Black"'),
    document.fonts.load('600 16px Barlow'),
  ]).then(() => {
    B.clearThumbnails();
    if (page === 'home') {
      [...$('home-chapters').querySelectorAll('canvas')].forEach((c, i) =>
        B.copyThumb(c, T.ticket(i * 4)),
      );
      redraw();
    } else if (page === 'library') {
      if (!panel) library(libraryType);
    } else {
      B.copyThumb($('sample'), job);
      redraw();
    }
  });
})();
