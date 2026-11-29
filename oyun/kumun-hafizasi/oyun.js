'use strict';
(() => {
  const M = KumZamani,
    D = RasatOdalar,
    $ = (id) => document.getElementById(id),
    levels = D.rooms.map(M.build);
  globalThis.RasatModel = M;
  let storage;
  try {
    storage = localStorage;
  } catch {}
  const prefix = 'starlit.kumun-hafizasi.1.',
    memory = new Map();
  let volatile = !storage;
  function read(k, fallback = null) {
    let raw = memory.get(k);
    if (!volatile) {
      try {
        const v = storage.getItem(prefix + k);
        if (v !== null) raw = v;
        memory.set(k, raw);
      } catch {
        volatile = true;
      }
    }
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function save(k, v) {
    const data = JSON.stringify(v);
    memory.set(k, data);
    try {
      if (!storage) throw Error();
      storage.setItem(prefix + k, data);
    } catch {
      volatile = true;
      $('save-alert').hidden = false;
    }
  }
  const opt = read('settings', {}),
    prefs = {
      sound: opt?.sound !== false,
      music: opt?.music === true,
      still: opt?.still ?? matchMedia('(prefers-reduced-motion: reduce)').matches,
      plan: opt?.plan === true,
      trail: opt?.trail !== false,
    };
  const results = () =>
    levels.map((_, i) => {
      const a = read('result' + i);
      return a && Number.isSafeInteger(a.best) && a.best > 0
        ? { best: a.best, moon: a.moon === true }
        : null;
    });
  const unlocked = () => {
    const i = results().findIndex((r) => !r);
    return i < 0 ? 11 : i;
  };
  const target = (i) => RasatKilavuz[i].length + 2;
  const points = (i, r) => (r ? 1 + Number(r.moon) + Number(r.best <= target(i)) : 0);
  const complete = () => results().filter(Boolean).length;
  let screen = 'home',
    room = 0,
    run = null,
    scene = null,
    no3d = false,
    viewDirty = true,
    panel = '',
    parent = '',
    focusBefore = null,
    tab = 0,
    hintNo = 0,
    hintText = '',
    walkTimer = 0,
    noticeTimer = 0,
    sceneFrame = 0,
    prev = 0,
    repeatAt = 0,
    generation = 0;
  let inspection = 0;
  let selected = read('recent', 0);
  if (!Number.isInteger(selected) || selected < 0 || selected > 11) selected = 0;
  const btn = (id, label, cls = 'glass', attr = '') =>
    '<button class="' + cls + '" data-act="' + id + '" ' + attr + '>' + label + '</button>';
  const facts = () => {
    const r = results();
    return {
      done: r.filter(Boolean).length,
      moons: r.filter((v) => v?.moon).length,
      master: r.filter((v, i) => v && v.best <= target(i)).length,
    };
  };
  const portal = $('brand').getAttribute('href');
  const wing = () => D.wings[Math.floor(room / 3)],
    planOn = () => no3d || prefs.plan;
  function title() {
    $('play').textContent =
      complete() === 12
        ? 'Rasathaneye dön'
        : complete() || read('draft' + selected)?.length
          ? 'Sefere devam et'
          : 'Rasathaneye gir';
    $('home-wings').innerHTML = D.wings
      .map((v, i) => {
        const n = results()
          .slice(i * 3, i * 3 + 3)
          .filter(Boolean).length;
        return btn(
          'wing',
          '<span>' + v.name + '</span><small>' + n + ' / 3 oda</small>',
          'wing-link',
          'data-i="' + i + '"',
        );
      })
      .join('');
  }
  function cancelWalk() {
    generation++;
    clearTimeout(walkTimer);
  }
  function clearNotice() {
    clearTimeout(noticeTimer);
    $('notice').textContent = '';
  }
  function info(msg) {
    clearNotice();
    if (!msg) return;
    $('notice').textContent = msg;
    noticeTimer = setTimeout(() => ($('notice').textContent = ''), 2900);
  }
  function home() {
    cancelWalk();
    close();
    screen = 'home';
    document.body.classList.remove('playing');
    $('home').hidden = false;
    $('playfield').hidden = true;
    $('brand').title = portal === '#home' ? 'Oyun ana ekranı' : 'Oyun salonu';
    $('brand').href = portal;
    title();
  }
  function open(id, titleTxt, body, wide = false, closable = true) {
    cancelWalk();
    if (!panel) focusBefore = document.activeElement;
    panel = id;
    $('veil').hidden = false;
    $('dialog').className = wide ? 'wide' : '';
    document.querySelector('main').inert = true;
    document.querySelector('.mast').inert = true;
    $('dialog').innerHTML =
      '<div class="dialog-head"><h2 id="dialog-title">' +
      titleTxt +
      '</h2>' +
      (closable ? btn('back', '×', 'xbtn', 'aria-label="Kapat"') : '') +
      '</div>' +
      body;
    $('dialog').focus({ preventScroll: true });
  }
  function close() {
    panel = '';
    parent = '';
    $('veil').hidden = true;
    document.querySelector('main').inert = false;
    document.querySelector('.mast').inert = false;
    if (focusBefore?.isConnected && focusBefore.getClientRects().length)
      focusBefore.focus({ preventScroll: true });
    focusBefore = null;
    prev = 0;
    viewDirty = true;
  }
  function back() {
    const old = panel,
      from = parent;
    if (old === 'win') {
      next();
      return;
    }
    if (old === 'ending') {
      close();
      home();
      return;
    }
    close();
    if (from === 'pause' && screen === 'game') pause();
    else if (from === 'win' && run?.s.won) winCard();
    else if (from === 'ending' && run?.s.won) next();
  }
  function remember() {
    if (run && !run.s.won) save('draft' + room, run.commands.join(''));
  }
  function openRoom(i, reset = false) {
    if (!Number.isInteger(i) || i < 0 || i > unlocked()) return;
    const old = room;
    cancelWalk();
    clearNotice();
    close();
    room = i;
    selected = i;
    save('recent', i);
    const l = levels[i];
    let stored = reset ? '' : read('draft' + i, '');
    if (typeof stored !== 'string') stored = '';
    run = M.Run.restore(l, [...stored]) || new M.Run(l);
    if (run.s.won) run = new M.Run(l);
    hintNo = 0;
    hintText = '';
    const reload = screen !== 'game' || old !== i;
    screen = 'game';
    document.body.classList.add('playing');
    $('home').hidden = true;
    $('playfield').hidden = false;
    $('brand').href = '#';
    $('brand').title = 'Oyun ana ekranı';
    $('stage').style.setProperty('--land', 'url("assets/kanat-' + Math.floor(i / 3) + '.webp")');
    $('tile-label').textContent = '';
    if (!planOn()) init3d(reload);
    sync(true);
    remember();
    window.scrollTo(0, 0);
  }
  function init3d(reload) {
    if (no3d || !run) return;
    try {
      if (!scene) {
        scene = new Rasat3B.Sahne($('view'));
        reload = true;
      }
      if (reload || scene.l !== run.level) scene.load(run.level, wing());
    } catch (e) {
      no3d = true;
      console.warn('Plan görünümü etkin.', e?.message || e);
      info('Bu cihazda plan görünümü etkin. Bütün odalar buradan oynanabilir.');
    }
  }
  function pause() {
    parent = '';
    open(
      'pause',
      'Sefer duraklatıldı',
      '<p>' +
        levels[room].name +
        ' · ' +
        run.commands.length +
        ' hamle</p><div class="modal-actions">' +
        btn('back', 'Odaya dön', 'primary') +
        btn('guide', 'Oyun rehberi') +
        btn('settings', 'Ayarlar') +
        btn('restart', 'Odayı sıfırla') +
        btn('home', 'Kaydet ve çık') +
        '</div>',
    );
  }
  function atlas() {
    const rec = results(),
      limit = unlocked(),
      w = D.wings[tab];
    const tabs = D.wings
      .map((v, i) =>
        btn('chapter', v.name, 'choice', 'data-i="' + i + '" aria-pressed="' + (tab === i) + '"'),
      )
      .join('');
    const cards = levels
      .slice(tab * 3, tab * 3 + 3)
      .map((l) => {
        const i = l.index,
          r = rec[i];
        return btn(
          'room',
          '<small>Oda ' +
            String(i + 1).padStart(2, '0') +
            '</small><b>' +
            l.name +
            '</b><small>' +
            (i > limit
              ? 'Önceki oda bekleniyor'
              : r
                ? points(i, r) + '/3 nişan · ' + r.best + ' hamle'
                : read('draft' + i)?.length
                  ? 'Yürüyüş kaydedildi'
                  : 'Keşfe açık') +
            '</small>',
          'room-card',
          'data-i="' + i + '" ' + (i > limit ? 'disabled' : ''),
        );
      })
      .join('');
    open(
      'atlas',
      'Rasathane odaları',
      '<div class="chapter-tabs">' +
        tabs +
        '</div><div class="chapter-banner" style="--land:url(assets/kanat-' +
        tab +
        '.webp)"><h3>' +
        w.name +
        '</h3><p>' +
        w.entry +
        '</p></div><div class="room-list">' +
        cards +
        '</div>',
      true,
    );
  }
  function book() {
    const r = results(),
      f = facts();
    open(
      'book',
      'Rasathane defteri',
      '<div class="mini-facts"><span>' +
        f.done +
        '/12 oda</span><span>' +
        f.moons +
        '/12 ay yazıtı</span><span>' +
        f.master +
        '/12 ustalık nişanı</span></div>' +
        (f.done
          ? D.wings
              .map((w, n) => {
                const list = levels.slice(n * 3, n * 3 + 3).filter((l) => r[l.index]);
                if (!list.length) return '';
                return (
                  '<h3>' +
                  w.name +
                  '</h3>' +
                  list
                    .map(
                      (l) =>
                        '<details class="entry"><summary>' +
                        l.name +
                        ' · ' +
                        points(l.index, r[l.index]) +
                        '/3 nişan</summary><p>' +
                        l.story +
                        '</p><div class="mini-facts">En iyi yürüyüş ' +
                        r[l.index].best +
                        ' hamle · Ustalık hedefi ' +
                        target(l.index) +
                        '</div></details>',
                    )
                    .join('')
                );
              })
              .join('')
          : '<p>Her çıkış halkası rasathanenin geçmişinden bir kaydı açar. İlk kayıt Güneş Avlusu’nda.</p>') +
        '<div class="modal-actions">' +
        btn('back', 'Geri', 'primary') +
        '</div>',
    );
  }
  function guide() {
    open(
      'guide',
      'Zamanın kuralları',
      '<p>Altın güneş mühürlerini aynı yürüyüşte toplayarak çıkış halkasına ulaş. Gümüş ay yazıtı ek bir nişan kazandırır.</p><dl class="keylist"><dt>W A S D / oklar</dt><dd>Bir kare yürü. Fareyle veya dokunarak ulaşılabilir bir döşeme de seçebilirsin.</dd><dt>R</dt><dd>Yürüyüşünü kaydet ve girişe dön. Yankın her yeni adımında bir adım ilerler. Son konumunda kalır.</dd><dt>Boşluk</dt><dd>Bir vuruş bekle. Yankılar yürümeye devam eder.</dd><dt>F</dt><dd>Üzerinde durduğun bakır aynayı çevir.</dd><dt>Z</dt><dd>Son hamleyi geri al. İz bırakma işlemi de geri alınabilir.</dd><dt>P / Esc</dt><dd>Menüyü aç veya pencereyi kapat.</dd></dl><p>İz bıraktığında mühürler, aynalar ve kırık taşlar ilk durumuna döner. Yankılar kaydedilmiş konumlarını tekrarlar ve baskı taşlarını çalıştırır. Kapıya adım attığın vuruşta ilgili taşa basılıyor olmalı.</p><p>Plan görünümünde K, G, D ve B yönleri sırasıyla yukarı, aşağı, sağ ve soldur. İzometrik görünümde ekrandaki yön düğmeleri yön değişimini gösterir.</p>' +
        btn('back', 'Anladım', 'primary'),
    );
  }
  function settings() {
    const row = (k, name, desc) =>
      '<div class="setting"><div><b>' +
      name +
      '</b><br><small>' +
      desc +
      '</small></div>' +
      btn(
        'pref',
        prefs[k] ? 'Açık' : 'Kapalı',
        'choice',
        'data-pref="' + k + '" aria-pressed="' + prefs[k] + '"',
      ) +
      '</div>';
    open(
      'settings',
      'Sefer ayarları',
      row('sound', 'Sesler', 'Adımlar, mühürler ve zaman yankısı') +
        row('music', 'Rasathane ezgisi', 'Her kanada özgü yumuşak çalgı sesleri') +
        row('still', 'Azaltılmış hareket', 'Süzülme ve dönüş animasyonlarını durdurur') +
        '<p>İlerleme ve oda kayıtları bu tarayıcıda tutulur.</p>' +
        btn('back', 'Tamam', 'primary'),
    );
  }
  function hint() {
    const l = run.level;
    open(
      'hint',
      'Oda ipucu',
      '<p>' +
        l.hint[Math.min(hintNo, l.hint.length - 1)] +
        '</p>' +
        (hintText ? '<div class="mini-facts">' + hintText + '</div>' : '') +
        '<div class="modal-actions">' +
        (hintNo < l.hint.length - 1 ? btn('morehint', 'İkinci ipucu') : '') +
        btn('stepHint', 'Bir hamle öner') +
        btn('back', 'Odaya dön', 'primary') +
        '</div>',
    );
  }
  function stepHint() {
    const l = run.level,
      record = run.commands.join(''),
      reference = RasatKilavuz[room];
    let k = '';
    if (reference.startsWith(record)) k = reference[record.length];
    else if (Math.max(0, ...run.tapes.map((a) => a.length)) < 75)
      k = M.search(l, run.s, run.tapes, (s) => s.won, ['N', 'E', 'S', 'W', '.', 'F'], 24000)?.[0];
    const txt = {
      N: 'Bir kare kuzeye (W) yürü.',
      S: 'Bir kare güneye (S) yürü.',
      E: 'Bir kare doğuya (D) yürü.',
      W: 'Bir kare batıya (A) yürü.',
      '.': 'Bir vuruş bekle.',
      R: 'Burada iz bırak ve girişe dön.',
      F: 'Üzerindeki aynayı çevir.',
    };
    hintText =
      txt[k] ||
      'Bu yürüyüşte çıkışa rota bulunamadı. Yankının hangi taşı tuttuğunu kontrol et. Geri al ile kaydını değiştirebilirsin.';
    hint();
  }
  function win() {
    cancelWalk();
    const s = run.s,
      old = results()[room],
      score = run.commands.length;
    save('result' + room, {
      best: Math.min(old?.best ?? Infinity, score),
      moon: s.moon || Boolean(old?.moon),
    });
    save('draft' + room, '');
    save('recent', Math.min(room + 1, 11));
    selected = Math.min(room + 1, 11);
    winCard();
  }
  function winCard() {
    const s = run.s,
      l = run.level;
    parent = '';
    open(
      'win',
      l.name + ' açıldı',
      '<div class="eyebrow">Deftere geçen kayıt</div><p>' +
        l.story +
        '</p><div class="award-line">Güneş mühürleri<b>' +
        M.count(s.marks) +
        ' / ' +
        l.marks.length +
        '</b></div><div class="award-line">Ay yazıtı<b>' +
        (s.moon ? 'Bulundu' : 'Odada kaldı') +
        '</b></div><div class="award-line">Ustalık · en fazla ' +
        target(room) +
        ' hamle<b>' +
        run.commands.length +
        ' hamle' +
        (run.commands.length <= target(room) ? ' ✓' : '') +
        '</b></div><div class="modal-actions">' +
        btn('next', room === 11 ? 'Kubbeyi aç' : 'Sonraki oda', 'primary') +
        btn('again', 'Tekrar oyna') +
        btn('atlas', 'Oda seç') +
        '</div>',
      false,
      false,
    );
  }
  function next() {
    if (room < 11) {
      openRoom(room + 1);
      return;
    }
    const f = facts();
    open(
      'ending',
      'Gökyüzü yeniden açık',
      '<div class="epilogue"></div><p>Avlunun eşiğine düştüğünde güneş çizgisi hiç kesilmiyor. Aşağıda, çölde yürüyen biri başını kaldırıp kubbedeki ışığı görüyor. Rasathane tekrar yol gösteriyor.</p><p>' +
        (f.moons === 12
          ? 'On iki ay yazıtı bir araya geldi. Defterin son sayfasında bekçinin kızının kendi eliyle çizdiği takımyıldız tamamlandı.'
          : 'Ay yazıtlarının yerleri defterde açık kaldı. İstediğin odaya dönüp yıldız haritasını tamamlayabilirsin.') +
        '</p><div class="mini-facts">' +
        f.moons +
        ' / 12 yazıt · ' +
        f.master +
        ' / 12 ustalık</div><div class="modal-actions">' +
        btn('home', 'Ana ekrana dön', 'primary') +
        btn('atlas', 'Odaları gez') +
        '</div>',
      false,
      false,
    );
  }
  function tileSymbol(c, s, id) {
    if ((c === '*' && s.marks & run.level.markBits[id]) || (c === 'o' && s.moon)) return '·';
    if (c === 'x' && s.broken & run.level.crackBits[id]) return '×';
    if (M.isBeat(c)) return String(Number(c) + 1);
    if (M.isMirror(c)) return M.mirrorAt(run.level, id, s.mirrors);
    return (
      {
        '.': '·',
        S: '◎',
        E: '◉',
        '*': '✦',
        o: '☾',
        a: '○',
        A: '○',
        b: '◇',
        B: '◇',
        G: '☼',
        '#': '▣',
        x: 'ϟ',
        r: '⊙',
        '>': '→',
        '<': '←',
        '^': '↑',
        v: '↓',
      }[c] || ''
    );
  }
  function drawRuler() {
    const l = run.level,
      tapes = run.tapes,
      positions = tapes.map((a) => M.echoAt(a, inspection));
    const grid = $('ruler-grid');
    grid.style.setProperty('--pw', l.w);
    grid.innerHTML = l.cells
      .map((c, id) => {
        if (c === '-') return '<i class="r-void"></i>';
        const held = positions.includes(id),
          trace = tapes.some((a) => a.includes(id));
        const marker = positions
          .map((v, i) => (v === id ? String(i + 1) : ''))
          .filter(Boolean)
          .join('+');
        const sign =
          c === 'a' || c === 'A'
            ? '○'
            : c === 'b' || c === 'B'
              ? '◇'
              : c === 'E'
                ? '◉'
                : c === 'S'
                  ? '◎'
                  : c === '#'
                    ? '▪'
                    : '';
        return (
          '<i class="' +
          (held ? 'r-actor ' : trace ? 'r-trace ' : '') +
          (c === '#' ? 'r-wall' : '') +
          '">' +
          (marker || sign) +
          '</i>'
        );
      })
      .join('');
    $('ruler-step').textContent = inspection + '. vuruş';
    $('ruler-range').value = inspection;
    $('ruler-status').innerHTML = positions
      .map(
        (id, i) =>
          '<span>Yankı ' +
          (i + 1) +
          ' · ' +
          M.name(l.cells[id]) +
          (inspection >= tapes[i].length - 1 ? ' · son konum' : '') +
          '</span>',
      )
      .join('');
    $('ruler-prev').disabled = inspection === 0;
    $('ruler-next').disabled = inspection >= Math.max(...tapes.map((t) => t.length - 1));
  }
  function ruler() {
    const max = Math.max(...run.tapes.map((t) => t.length - 1));
    inspection = Math.min(max, run.s.t);
    open(
      'timeline',
      'Zaman cetveli',
      '<p>Kaydı ileri geri sararak yankılarının hangi vuruşta hangi taşı tuttuğunu incele.</p><div id="ruler-grid"></div><div class="setting"><b id="ruler-step"></b><span>' +
        max +
        ' kayıtlı vuruş</span></div><input id="ruler-range" type="range" min="0" max="' +
        max +
        '" value="' +
        inspection +
        '" aria-label="İncelenen vuruş"><div class="mini-facts" id="ruler-status"></div><div class="modal-actions">' +
        btn('ruler-prev', 'Önceki', 'glass', 'id="ruler-prev"') +
        btn('ruler-next', 'Sonraki', 'glass', 'id="ruler-next"') +
        btn('back', 'Odaya dön', 'primary') +
        '</div>',
    );
    drawRuler();
  }
  function plan() {
    const l = run.level,
      s = run.s,
      now = run.tapes.map((t) => M.echoAt(t, s.t)),
      marked = new Set(prefs.trail ? run.tapes.flat() : []),
      rays = M.beam(l, s.mirrors),
      light = new Set(rays.segments.flat());
    $('plan').style.setProperty('--pw', l.w);
    $('plan').innerHTML = l.cells
      .map((c, id) => {
        if (c === '-') return '<span class="square void"></span>';
        const g = 'ABG'.includes(c),
          moon = (c === 'o' && !s.moon) || (c === '*' && !(s.marks & l.markBits[id]));
        const cls =
          c === '#' || (c === 'x' && s.broken & l.crackBits[id])
            ? 'wall'
            : g
              ? M.gateOpen(l, s, run.tapes, id)
                ? 'open'
                : 'gate'
              : moon
                ? 'gem'
                : M.isMirror(c)
                  ? 'mirror'
                  : '';
        const desc =
          M.name(c) +
          ' · ' +
          ((id % l.w) + 1) +
          '. sütun, ' +
          (Math.floor(id / l.w) + 1) +
          '. sıra';
        return (
          '<button class="square ' +
          cls +
          (marked.has(id) ? ' marked' : '') +
          '" data-cell="' +
          id +
          '" title="' +
          desc +
          '" aria-label="' +
          desc +
          (s.pos === id ? ' · buradasın' : '') +
          '">' +
          (light.has(id) ? '<i class="raydot"></i>' : '') +
          tileSymbol(c, s, id) +
          (s.pos === id ? '<span class="traveler">◆</span>' : '') +
          now
            .map((v, i) => (v === id ? '<i class="echo-dot ' + (i ? 'second' : '') + '"></i>' : ''))
            .join('') +
          '</button>'
        );
      })
      .join('');
  }
  function sync(instant = false) {
    const l = run.level,
      s = run.s,
      isPlan = planOn();
    $('wing-title').textContent =
      wing().name + ' · Oda ' + String(room + 1).padStart(2, '0') + ' / 12';
    $('room-title').textContent = l.name;
    $('brief').textContent = l.brief;
    $('seals').textContent = M.count(s.marks) + ' / ' + l.marks.length;
    $('moon').textContent = s.moon ? 'Bulundu' : 'Aranıyor';
    $('moves').textContent = String(run.commands.length);
    $('clock-row').hidden = !l.cells.some(M.isBeat);
    $('beat').innerHTML = [0, 1, 2]
      .map((n) => '<i class="' + ((s.t + 1) % 3 === n ? 'on' : '') + '">' + (n + 1) + '</i>')
      .join('');
    $('memories').innerHTML = Array.from({ length: l.slots }, (_, i) => {
      const t = run.tapes[i];
      return (
        '<div class="slot ' +
        (t ? '' : 'empty') +
        '"><div class="slot-head"><b>Yankı ' +
        (i + 1) +
        '</b><small>' +
        (t
          ? s.t >= t.length - 1
            ? 'Son taşta'
            : Math.min(s.t, t.length - 1) + ' / ' + (t.length - 1) + ' adım'
          : 'Boş yuva') +
        '</small></div>' +
        (t
          ? '<div class="slot-path">' +
            Array.from(
              { length: Math.min(t.length, 16) },
              (_, j) =>
                '<i class="' +
                (j / Math.max(1, Math.min(t.length, 16) - 1) <= s.t / Math.max(1, t.length - 1)
                  ? 'played'
                  : '') +
                '"></i>',
            ).join('') +
            '</div>'
          : '') +
        '</div>'
      );
    }).join('');
    $('memories').hidden = !l.slots;
    $('cast').hidden = !l.slots;
    $('cast').disabled = run.tapes.length >= l.slots || run.path.length < 2;
    $('undo').disabled = !run.commands.length;
    $('mirror').hidden = !M.isMirror(M.at(l, s.pos));
    $('ruler').hidden = !run.tapes.length;
    $('trace-btn').hidden = !run.tapes.length;
    $('trace-btn').setAttribute('aria-pressed', String(prefs.trail));
    $('view-btn').textContent = no3d
      ? 'Plan görünümü'
      : isPlan
        ? 'İzometrik görünüm'
        : 'Plan görünümü';
    $('view-btn').disabled = no3d;
    $('plan-wrap').hidden = !isPlan;
    $('view').hidden = isPlan;
    document.querySelector('.pad').classList.toggle('top-down', isPlan);
    if (isPlan) plan();
    else if (scene) {
      scene.sync(run, { instant, trail: prefs.trail });
      viewDirty = true;
    }
  }
  function apply(key, manual = true) {
    if (screen !== 'game' || panel || !run) return false;
    if (manual) cancelWalk();
    const ans = run.apply(key);
    if (!ans.ok) {
      info(ans.msg);
      RasatSes.play('blocked');
      return false;
    }
    hintText = '';
    clearNotice();
    RasatSes.play(ans.event, run.s.t);
    sync(key === 'R');
    if (run.s.won) {
      win();
      return true;
    }
    remember();
    if (ans.event === 'cast') info('İz bırakıldı. Yeni yürüyüşün başladı.');
    else if (ans.event === 'seal')
      info('Güneş mührü alındı · ' + M.count(run.s.marks) + '/' + run.level.marks.length);
    else if (ans.event === 'moon') info('Ay yazıtını çıkışa taşı.');
    else if (ans.event === 'mirror' && M.beam(run.level, run.s.mirrors).on)
      info('Alıcı aydınlandı. Güneş kapısı açık.');
    return true;
  }
  function moveTo(id) {
    if (screen !== 'game' || panel || id < 0) return;
    cancelWalk();
    const l = run.level;
    if (id === run.s.pos) {
      if (M.isMirror(M.at(l, id))) apply('F');
      else info(M.name(M.at(l, id)) + ' · Buradasın.');
      return;
    }
    const path = M.walk(run, id);
    if (!path || !path.length) {
      const dir = M.faces.find((k) => M.neighbor(l, run.s.pos, k) === id);
      if (dir) {
        apply(dir);
        return;
      }
      info('Bu taş için açık bir yürüyüş yolu yok. Mühür, ayna ve bekleme adımlarını ayrı seç.');
      return;
    }
    const gen = generation;
    let i = 0;
    const go = () => {
      if (generation !== gen || panel) return;
      if (!apply(path[i++], false)) return;
      if (i < path.length && !run.s.won) walkTimer = setTimeout(go, prefs.still ? 70 : 175);
    };
    go();
  }
  function action(id, el) {
    RasatSes.unlock();
    if (id === 'back') {
      back();
      return;
    }
    if (id === 'home') {
      if (screen === 'game') remember();
      home();
      return;
    }
    if (id === 'play') {
      openRoom(Math.min(selected, unlocked()));
      return;
    }
    if (id === 'atlas' || id === 'wing') {
      parent = ['win', 'pause', 'ending'].includes(panel) ? panel : '';
      tab =
        id === 'wing'
          ? Number(el.dataset.i)
          : Math.floor((screen === 'game' ? room : Math.min(selected, unlocked())) / 3);
      atlas();
      return;
    }
    if (id === 'chapter') {
      tab = Number(el.dataset.i);
      atlas();
      return;
    }
    if (id === 'room') {
      openRoom(Number(el.dataset.i));
      return;
    }
    if (id === 'settings' || id === 'book' || id === 'guide') {
      parent = panel === 'pause' ? 'pause' : '';
      ({ settings, book, guide })[id]();
      return;
    }
    if (id === 'pref') {
      const k = el.dataset.pref;
      prefs[k] = !prefs[k];
      save('settings', prefs);
      RasatSes.prefs(prefs);
      RasatSes.unlock();
      viewDirty = true;
      settings();
      return;
    }
    if (screen !== 'game') return;
    if (id === 'pause') {
      pause();
      return;
    }
    if (id === 'next') {
      next();
      return;
    }
    if (id === 'again') {
      openRoom(room, true);
      return;
    }
    if (id === 'restart') {
      parent = 'pause';
      open(
        'restart',
        'Bu yürüyüş sıfırlansın mı?',
        '<p>Bu odadaki adımlar ve yankılar silinir. Deftere geçmiş nişanların saklanır.</p><div class="modal-actions">' +
          btn('again', 'Odayı sıfırla', 'primary') +
          btn('back', 'Vazgeç') +
          '</div>',
      );
      return;
    }
    if (id === 'timeline' && run.tapes.length) {
      parent = '';
      ruler();
      return;
    }
    if (panel === 'timeline' && (id === 'ruler-prev' || id === 'ruler-next')) {
      inspection += id === 'ruler-prev' ? -1 : 1;
      drawRuler();
      return;
    }
    if (id === 'hint') {
      parent = '';
      hint();
      return;
    }
    if (id === 'morehint') {
      hintNo++;
      hint();
      return;
    }
    if (id === 'stepHint') {
      stepHint();
      return;
    }
    if (panel) return;
    if (id === 'undo') {
      cancelWalk();
      if (run.undo()) {
        RasatSes.play('undo');
        hintText = '';
        clearNotice();
        sync(true);
        remember();
      }
      return;
    }
    if (id === 'view') {
      cancelWalk();
      prefs.plan = !prefs.plan;
      if (!prefs.plan) init3d(false);
      save('settings', prefs);
      sync(true);
      return;
    }
    if (id === 'trace') {
      prefs.trail = !prefs.trail;
      save('settings', prefs);
      sync();
      return;
    }
    if (id === 'cast') apply('R');
    else if (id === 'mirror') apply('F');
    else if (id === 'wait') apply('.');
  }
  document.addEventListener('click', (e) => {
    const el = e.target.closest('button');
    if (!el || el.disabled) return;
    RasatSes.unlock();
    if (el.dataset.cell !== undefined) {
      moveTo(Number(el.dataset.cell));
      return;
    }
    if (el.dataset.key) {
      apply(el.dataset.key);
      return;
    }
    if (el.dataset.act) action(el.dataset.act, el);
  });
  document.addEventListener('input', (e) => {
    if (e.target.id === 'ruler-range' && panel === 'timeline') {
      inspection = Number(e.target.value);
      drawRuler();
    }
  });
  $('brand').addEventListener('click', (e) => {
    if (screen === 'game') {
      e.preventDefault();
      remember();
      home();
    }
  });
  $('view').addEventListener('click', (e) => {
    if (scene && !planOn()) {
      RasatSes.unlock();
      moveTo(scene.pick(e.clientX, e.clientY));
    }
  });
  $('view').addEventListener('pointermove', (e) => {
    if (!scene || planOn() || e.pointerType === 'touch' || panel) return;
    const id = scene.pick(e.clientX, e.clientY);
    scene.hover(id);
    $('tile-label').textContent =
      id >= 0 && M.at(run.level, id) !== '-' ? M.name(M.at(run.level, id)) : '';
    viewDirty = true;
  });
  $('view').addEventListener('pointerleave', () => {
    scene?.hover(-1);
    $('tile-label').textContent = '';
    viewDirty = true;
  });
  $('view').addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    no3d = true;
    if (screen === 'game') {
      sync(true);
      info('Görüntü plan kipine geçti. Yürüyüşüne devam edebilirsin.');
    }
  });
  const keys = {
    KeyW: 'N',
    ArrowUp: 'N',
    KeyD: 'E',
    ArrowRight: 'E',
    KeyS: 'S',
    ArrowDown: 'S',
    KeyA: 'W',
    ArrowLeft: 'W',
    KeyR: 'R',
    KeyF: 'F',
    Space: '.',
  };
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (panel) {
      if (e.code === 'Escape') {
        e.preventDefault();
        if (!e.repeat) back();
      }
      if (e.key === 'Tab') {
        const nodes = [
          ...$('dialog').querySelectorAll('button:not(:disabled),summary,input:not(:disabled)'),
        ];
        if (!nodes.length) return;
        if (
          e.shiftKey &&
          (document.activeElement === nodes[0] || document.activeElement === $('dialog'))
        ) {
          e.preventDefault();
          nodes.at(-1).focus();
        } else if (!e.shiftKey && document.activeElement === nodes.at(-1)) {
          e.preventDefault();
          nodes[0].focus();
        }
      }
      return;
    }
    if (screen !== 'game') return;
    if (!keys[e.code] && !['KeyZ', 'Escape', 'KeyP'].includes(e.code)) return;
    e.preventDefault();
    RasatSes.unlock();
    if (e.repeat && (!M.dirs[keys[e.code]] || performance.now() - repeatAt < 160)) return;
    repeatAt = performance.now();
    if (e.code === 'Escape' || e.code === 'KeyP') {
      pause();
      return;
    }
    if (e.code === 'KeyZ') {
      action('undo');
      return;
    }
    apply(keys[e.code]);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelWalk();
      if (screen === 'game' && !panel) pause();
    }
    prev = 0;
  });
  window.addEventListener('pagehide', cancelWalk);
  window.addEventListener('blur', cancelWalk);
  window.addEventListener('resize', () => {
    viewDirty = true;
  });
  function frame(ms) {
    if (screen === 'game' && !panel && !document.hidden) {
      const dt = prev ? Math.min(0.12, (ms - prev) / 1000) : 0;
      if (!planOn() && scene && (viewDirty || (!prefs.still && ms - sceneFrame > 32))) {
        scene.draw(dt, prefs.still);
        sceneFrame = ms;
        prev = ms;
        viewDirty = false;
      }
      RasatSes.tick(true, Math.floor(room / 3));
    } else RasatSes.tick(false, 0);
    requestAnimationFrame(frame);
  }
  title();
  RasatSes.prefs(prefs);
  requestAnimationFrame(frame);
})();
