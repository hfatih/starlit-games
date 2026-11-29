'use strict';

(() => {
  const E = Expedition,
    I = Instruments,
    A = Atlas;
  const by = (id) => document.getElementById(id);
  const ui = {
    title: by('title-screen'),
    harbor: by('harbor'),
    dive: by('dive'),
    modal: by('modal'),
    sheet: by('sheet'),
  };
  let storage = null;
  try {
    storage = window.localStorage;
  } catch {}
  let restored = E.read(storage),
    p = restored || E.profile(),
    prefs = { mute: false, still: matchMedia('(prefers-reduced-motion: reduce)').matches };
  try {
    const v = JSON.parse(storage.getItem('dip-atlasi.prefs'));
    if (v) prefs = { mute: v.mute === true, still: v.still === true };
  } catch {}
  let screen = 'title',
    tab = 'route',
    selected = Math.min(p.records.length, 5),
    contract = 0,
    panel = '',
    focusBefore = null,
    returnPanel = '',
    objects = [],
    hazards = [],
    decor = null;
  let importCandidate = null;
  let puzzle = null,
    puzzleTimer = 0,
    saveClock = 0,
    frameTime = 0,
    accum = 0,
    hudClock = 0,
    anim = 0;
  const held = new Set(),
    touches = new Map(),
    interval = 1 / 60;
  const actionButton = (action, label, cls = 'quiet', attrs = '') =>
    '<button class="' + cls + '" data-action="' + action + '" ' + attrs + '>' + label + '</button>';
  const fmtTime = (s) => Math.floor(s / 60) + ' dk ' + Math.floor(s % 60) + ' sn';
  const lastEnding = () => p.records.length === 6 && !p.ending;
  function store() {
    const ok = E.save(storage, p);
    by('storage-alert').hidden = ok;
    if (ok) restored = p;
  }
  function storePrefs() {
    try {
      storage.setItem('dip-atlasi.prefs', JSON.stringify(prefs));
    } catch {}
  }
  function saveSound() {
    I.audio.setMute(prefs.mute);
    for (const el of document.querySelectorAll('.sound')) {
      el.innerHTML =
        '<span class="eq ' +
        (prefs.mute ? 'off' : '') +
        '" aria-hidden="true"><i></i><i></i><i></i><i></i></span> Ses ' +
        (prefs.mute ? 'kapalı' : 'açık');
      el.setAttribute('aria-pressed', String(!prefs.mute));
    }
    I.audio.active(screen === 'dive' && !panel);
  }
  function title() {
    by('play-label').textContent = p.dive
      ? 'Dalışa devam et'
      : restored
        ? 'Limana dön'
        : 'Sefere başla';
    by('route-preview').innerHTML = A.sites
      .map((s, i) =>
        actionButton(
          'preview',
          '<i></i><span>' + s.name + '</span>',
          'route-point ' + (p.records.includes(i) ? 'done' : ''),
          'data-site="' + i + '"',
        ),
      )
      .join('');
  }
  function change(next) {
    held.clear();
    touches.clear();
    screen = next;
    for (const id of ['title', 'harbor', 'dive']) ui[id].hidden = id !== next;
    if (next === 'title') title();
    if (next === 'harbor') harbor();
    if (next === 'dive') {
      frameTime = 0;
      accum = 0;
      hudClock = 0;
      paintHud();
    }
    I.audio.active(next === 'dive' && !panel);
  }
  function close() {
    clearTimeout(puzzleTimer);
    puzzleTimer = 0;
    const old = panel;
    panel = '';
    ui.modal.hidden = true;
    held.clear();
    touches.clear();
    frameTime = 0;
    accum = 0;
    if (focusBefore?.isConnected && focusBefore.getClientRects().length)
      focusBefore.focus({ preventScroll: true });
    focusBefore = null;
    I.audio.active(screen === 'dive');
    return old;
  }
  function dismiss() {
    const old = panel;
    if (old === 'ending' && !p.ending) return;
    close();
    if ((old === 'help' || old === 'settings') && returnPanel === 'pause' && screen === 'dive') {
      returnPanel = '';
      pause();
    }
    if (old === 'result' && lastEnding()) ending();
  }
  function sheet(id, name, body, opts = {}) {
    if (!panel) focusBefore = document.activeElement;
    clearTimeout(puzzleTimer);
    puzzleTimer = 0;
    panel = id;
    held.clear();
    touches.clear();
    I.audio.active(false);
    ui.sheet.className = 'sheet' + (opts.wide ? ' wide' : '');
    ui.sheet.innerHTML =
      '<div class="modal-head"><h3 id="modal-title">' +
      name +
      '</h3>' +
      (opts.fixed ? '' : actionButton('close', '×', 'close', 'aria-label="Kapat"')) +
      '</div>' +
      body;
    ui.modal.hidden = false;
    ui.sheet.focus({ preventScroll: true });
  }
  function harbor() {
    by('credit-head').textContent = p.credits + ' kredi';
    const tabs = [
      ['route', 'Dalış rotası'],
      ['yard', 'Tersane'],
      ['crew', 'Mürettebat'],
      ['atlas', 'Seyir defteri'],
    ];
    by('harbor-tabs').innerHTML = tabs
      .map(([id, label]) =>
        actionButton(
          'tab',
          label,
          '',
          'data-tab="' + id + '" aria-selected="' + (tab === id) + '"',
        ),
      )
      .join('');
    const cont = by('harbor-content');
    if (tab === 'route') {
      const s = A.sites[selected],
        locked = selected > p.records.length;
      let extra = lastEnding()
        ? '<p class="empty-note">' +
          actionButton('ending', 'Son makarayı dinle', 'primary') +
          '</p>'
        : '';
      if (p.ending)
        extra +=
          '<p class="empty-note">' +
          (p.ending === 'open'
            ? 'Açık atlas ağı etkin. Canlı gözlem alanları haritada işaretli.'
            : 'Sessiz koruma hattı etkin. Her dalışa 20 birim ek oksijenle çıkarsın.') +
          '</p>';
      cont.innerHTML =
        extra +
        '<div class="harbor-grid"><div class="route-column"><div class="site-list" aria-label="Keşif sahaları">' +
        A.sites
          .map((v, i) =>
            actionButton(
              'select',
              v.name +
                '<small>' +
                (p.records.includes(i) ? '✓ ' : i > p.records.length ? '◇ ' : '') +
                v.depth +
                ' m</small>',
              'site-item ' +
                (selected === i ? 'current ' : '') +
                (i > p.records.length ? 'locked' : ''),
              'data-site="' + i + '" aria-pressed="' + (selected === i) + '"',
            ),
          )
          .join('') +
        '</div><img class="site-portrait" alt="" src="assets/saha-' +
        selected +
        '.webp"></div><article class="paper"><div class="kicker">' +
        s.region +
        '</div><h3>' +
        s.name +
        '</h3><div class="facts"><span>' +
        s.depth +
        ' m isobat</span><span>' +
        s.land +
        '</span><span>' +
        s.risk +
        '</span></div><p>' +
        s.intro +
        '</p><blockquote>“' +
        s.line +
        '”<br><small>' +
        s.voice +
        '</small></blockquote>' +
        (locked
          ? '<p>Bu rotanın koordinatları ' + A.sites[selected - 1].name + ' kaydında.</p>'
          : '<label for="contract">Liman siparişi</label><select id="contract">' +
            A.contracts
              .map(
                (c, i) =>
                  '<option value="' +
                  i +
                  '" ' +
                  (contract === i ? 'selected' : '') +
                  '>' +
                  c.name +
                  ' · ' +
                  c.pay +
                  ' kredi</option>',
              )
              .join('') +
            '</select><p class="contract-info" id="order-text">' +
            A.contracts[contract].text +
            '</p>' +
            actionButton('launch', 'Dalışa çık', 'primary')) +
        '</article></div>';
    } else if (tab === 'yard') {
      cont.innerHTML =
        '<p class="section-intro">Topladığın hurda ve kayıtlar tersane masraflarını karşılar. Takılan parçalar her dalışta yanında kalır.</p><div class="cards">' +
        Object.entries(A.upgrades)
          .map(([k, u]) => {
            const n = p.parts[k],
              price = u.cost[n];
            return (
              '<article class="card"><span class="kicker">Kademe ' +
              n +
              ' / 3</span><h3>' +
              u.name +
              '</h3><p>' +
              u.text +
              '</p>' +
              actionButton(
                'buy',
                price === undefined ? 'Tam donanımlı' : price + ' kredi · Geliştir',
                'quiet',
                'data-part="' +
                  k +
                  '" ' +
                  (price === undefined || price > p.credits ? 'disabled' : ''),
              ) +
              '</article>'
            );
          })
          .join('') +
        '</div>';
    } else if (tab === 'crew') {
      cont.innerHTML =
        '<p class="section-intro">İkinci koltuk için bir ekip arkadaşı seç. Uzmanlığı bir sonraki dalışın boyunca geçerli.</p><div class="cards">' +
        Object.entries(A.crew)
          .map(
            ([k, v]) =>
              '<article class="card"><span class="kicker">' +
              v.role +
              '</span><h3>' +
              v.name +
              '</h3><p>' +
              v.perk +
              '</p>' +
              actionButton(
                'crew',
                p.crew === k ? 'Gemide' : 'Ekibe al',
                'quiet',
                'data-crew="' + k + '" ' + (p.crew === k ? 'disabled' : ''),
              ) +
              '</article>',
          )
          .join('') +
        '</div>';
    } else {
      cont.innerHTML =
        '<div class="facts"><span>' +
        p.trips +
        ' dalış</span><span>' +
        p.bestDepth +
        ' m en derin nokta</span><span>' +
        p.totalSalvage +
        ' sandık</span><span>' +
        p.contracts +
        ' sipariş</span><span>' +
        (p.buoys || 0) +
        ' şamandıra</span></div><h3 class="section-sub">Sefer kayıtları · ' +
        p.records.length +
        '/6</h3>' +
        (p.records.length
          ? p.records
              .map(
                (i) =>
                  '<details class="story-row"><summary>' +
                  A.sites[i].name +
                  ' · ' +
                  A.sites[i].item +
                  '</summary><p>' +
                  A.sites[i].log +
                  '</p></details>',
              )
              .join('')
          : '<p class="empty-note">İlk kayıt Sedef Sahanlığı’ndaki hidrofonun izinde.</p>') +
        '<h3 class="section-sub">Şişe postası · ' +
        p.letters.length +
        '/6</h3>' +
        (p.letters.length
          ? p.letters
              .map(
                (i) =>
                  '<details class="story-row"><summary>' +
                  A.sites[i].wreck +
                  '</summary><p>' +
                  A.sites[i].letter +
                  '</p></details>',
              )
              .join('')
          : '<p class="empty-note">Batıkların yakınındaki mühürlü zarfları limana getir.</p>') +
        '<h3 class="section-sub">Canlı atlası · ' +
        p.fauna.length +
        '/12</h3>' +
        (p.fauna.length
          ? '<div class="cards">' +
            p.fauna
              .map((i) => {
                const a = A.species[i];
                return (
                  '<article class="card"><canvas data-specimen="' +
                  i +
                  '" aria-hidden="true"></canvas><small class="kicker">' +
                  a[1] +
                  '</small><h3>' +
                  a[0] +
                  '</h3><p>' +
                  a[2] +
                  '</p></article>'
                );
              })
              .join('') +
            '</div>'
          : '<p class="empty-note">Canlı sürülerine yaklaş ve bir gözlem al. Kıyıya ulaşınca tür sayfası açılır.</p>');
      cont
        .querySelectorAll('[data-specimen]')
        .forEach((el) => Sea.speciesArt(el, Number(el.dataset.specimen)));
    }
  }
  function help() {
    const rows = [
      ['W A S D / oklar', 'Denizaltıyı veya robotu sür.'],
      ['Shift', 'İtkiyi artır. Aküyü daha hızlı tüketir.'],
      ['Q', 'Sonar gönder ve çevredeki yankıları haritana işle.'],
      ['E', 'Yakındaki düzeneği kullan, buluntu topla veya canlı gözlemle.'],
      ['F', 'Mercan keşif robotunu indir veya geri sar.'],
      ['R', 'Bir defalık yedek oksijen ve enerji kullan.'],
      ['M / Esc', 'Haritayı aç veya dalışı duraklat.'],
    ];
    sheet(
      'help',
      'Seyir rehberi',
      '<p>Önce istasyonun bağlantısını aç. Turuncu hedef halkasını izleyip kayıt yuvasına yaklaş. Robotu indir, kaydı al ve ana şamandırada teslim et.</p><dl class="key-list">' +
        rows.map(([k, v]) => '<dt>' + k + '</dt><dd>' + v + '</dd>').join('') +
        '</dl><p>Dokunmatik ekranda yön ve aygıt düğmelerini kullan. Akü, denizaltı hareketsizken dolar. Her sahada bir ikmal kapsülü vardır. Ölçüm şamandırasına E ile kanca takabilirsin. Yedekteyken uzun süre hızlı itki kullanırsan kanca açılır. Harita açıkken sefer saati durur.</p>',
    );
  }
  function settings() {
    sheet(
      'settings',
      'Kumanda ayarları',
      '<div class="setting"><span>Makine ve sonar sesleri</span>' +
        actionButton(
          'sound',
          prefs.mute ? 'Kapalı' : 'Açık',
          'choice',
          'aria-pressed="' + !prefs.mute + '"',
        ) +
        '</div><div class="setting"><span>Çevre animasyonları</span>' +
        actionButton('motion', prefs.still ? 'Azaltılmış' : 'Tam', 'choice') +
        '</div><p>Seferin bu tarayıcıda saklanır. Bir dosya indirerek başka cihaza taşıyabilir veya farklı bir final için saklayabilirsin.</p><div class="button-row">' +
        actionButton('export', 'Kaydı indir') +
        actionButton('import', 'Kayıt yükle') +
        actionButton('fresh', 'Yeni sefer') +
        '</div><input id="import-file" type="file" accept=".json,application/json" hidden><p class="feedback" id="file-status" aria-live="polite"></p>',
    );
  }
  function pause() {
    sheet(
      'pause',
      'Dalış duraklatıldı',
      '<p>' +
        A.sites[p.dive.site].name +
        ' · ' +
        fmtTime(p.dive.elapsed) +
        '</p><div class="button-row">' +
        actionButton('close', 'Dalışa dön', 'primary') +
        actionButton('help', 'Seyir rehberi') +
        actionButton('settings', 'Ayarlar') +
        actionButton('saveQuit', 'Kaydet ve çık') +
        actionButton('recall', 'Acil tahliye') +
        '</div>',
    );
  }
  function setupDive() {
    objects = E.field(p.dive.site);
    if (p.dive.tow) {
      const buoy = objects.find((o) => o.id === 'buoy');
      buoy.x = p.dive.tow.x;
      buoy.y = p.dive.tow.y;
    }
    hazards = E.dangers(p.dive.site);
    decor = Sea.scenery(p.dive.site);
    change('dive');
  }
  function waypoint(d) {
    return objects.find(
      (o) =>
        o.id === d.waypoint &&
        !d.taken.includes(o.id) &&
        !(o.type === 'relay' && d.relay) &&
        !(o.type === 'tow' && d.towAttached),
    );
  }
  function chart() {
    const d = p.dive,
      order = A.contracts[d.contract],
      active = waypoint(d),
      pilot = E.pilot(d);
    const opportunities = objects
      .filter(
        (o) =>
          d.seen.includes(o.id) &&
          !d.taken.includes(o.id) &&
          !(o.type === 'relay' && d.relay) &&
          !(o.type === 'tow' && d.towAttached),
      )
      .sort((a, b) => E.distance(a, pilot) - E.distance(b, pilot));
    const units =
      order.kind === 'tow'
        ? Number(d.towAttached)
        : objects.filter((o) => o.type === order.kind && d.taken.includes(o.id)).length;
    const pins = opportunities
      .map((o) =>
        actionButton(
          'pin',
          o.name + ' · ' + Math.round(E.distance(o, pilot)) + ' m',
          'choice',
          'data-object="' + o.id + '" aria-pressed="' + (active?.id === o.id) + '"',
        ),
      )
      .join('');
    sheet(
      'chart',
      'Seyir haritası',
      '<p>' +
        A.sites[d.site].name +
        ' · ' +
        E.task(p, objects) +
        '</p><canvas class="chart" id="chart" aria-label="Taralı sütunlar gezilen alanları, turuncu halka görevi, beyaz ok aracını gösterir."></canvas><p>Beyaz ok aracın, turuncu halka ana hedefin. Bir yankı seçerek pusulanı o noktaya çevirebilirsin.</p><div class="facts"><span>' +
        order.name +
        ' · ' +
        Math.min(units, order.goal) +
        '/' +
        order.goal +
        '</span><span>' +
        d.seen.length +
        ' yankı</span></div><div class="pin-list">' +
        pins +
        '</div><div class="button-row">' +
        (active ? actionButton('unpin', 'Ana hedefe dön') : '') +
        actionButton('close', 'Dalışa dön', 'primary') +
        '</div>',
      { wide: true },
    );
    I.map(by('chart'), p, objects, active);
  }
  function result(safe, reason = '') {
    const r = E.settle(p, safe, reason),
      s = A.sites[r.site];
    store();
    close();
    selected = Math.min(p.records.length, 5);
    tab = 'route';
    change('harbor');
    const report = safe
      ? r.newRecord
        ? '<p>' + s.log + '</p>'
        : '<p>Denizaltı ana şamandıraya bağlandı. Ambar ve gözlem kayıtları kıyı ekibine teslim edildi.</p>'
      : '<p>' + reason + ' Ekip kurtarma çanıyla limana döndü. Bu dalışın ambarı sahada kaldı.</p>';
    sheet(
      'result',
      safe ? (r.newRecord ? 'Kayıt kıyıda' : 'Limana dönüş') : 'Kurtarma çanı',
      report +
        '<div class="facts"><span>' +
        r.depth +
        ' m</span><span>' +
        fmtTime(r.time) +
        '</span><span>+' +
        r.pay +
        ' kredi</span></div>' +
        (r.life.length
          ? '<p>Atlasa eklenenler: ' + r.life.map((i) => A.species[i][0]).join(', ') + '.</p>'
          : '') +
        (r.buoy ? '<p>Ölçüm şamandırası yedekte limana getirildi.</p>' : '') +
        (r.contract ? '<p>Liman siparişi tamamlandı.</p>' : '') +
        (r.gotLetter ? '<p>Şişe postası seyir defterine aktarıldı.</p>' : '') +
        actionButton('close', lastEnding() ? 'Makarayı dinle' : 'Limana geç', 'primary'),
    );
    I.audio.cue(safe ? 'success' : 'error');
  }
  function ending() {
    sheet(
      'ending',
      'Son yayın',
      '<p>Rasathaneden kıyıya canlı bir ses düşüyor. “Koordinatlar sizde. Bundan sonra buraya kimin gelebileceğine karar verin.” İpek iki anahtarı önüne koyuyor.</p><div class="cards"><article class="card"><h3>Açık atlas</h3><p>Seferi bütün araştırma gemilerine aç. Sonraki dalışlarda gözlem ağının canlı işaretlerini alırsın.</p>' +
        actionButton('choose', 'Koordinatları yayımla', 'primary', 'data-end="open"') +
        '</article><article class="card"><h3>Sessiz sığınak</h3><p>Koordinatları mühürle ve rasathaneye ikmal götür. Sonraki seferlerde 20 birim ek oksijenin olur.</p>' +
        actionButton('choose', 'Hattı koru', 'primary', 'data-end="quiet"') +
        '</article></div>',
      { wide: true, fixed: true },
    );
  }
  function paintHud() {
    const d = p.dive;
    if (!d) return;
    const a = E.pilot(d),
      s = A.sites[d.site],
      pin = waypoint(d),
      target = pin || E.target(d, objects),
      o = E.nearby(p, objects);
    by('dive-site').textContent = s.name;
    by('mission').textContent = E.task(p, objects);
    by('depth').textContent = Math.round((a.y / 820) * s.depth) + ' m';
    const bars = [
      ['Oksijen', d.oxygen, E.airCapacity(p)],
      ['Akü', d.battery, 100],
      ['Gövde', d.hull, 100],
    ];
    by('meters').innerHTML = bars
      .map(
        ([label, n, max]) =>
          '<div class="meter"><span>' +
          label +
          '</span><i><em style="width:' +
          E.clamp((n / max) * 100, 0, 100) +
          '%;' +
          (n < 25 ? 'background:#ed9a82' : '') +
          '"></em></i><b>' +
          Math.ceil(n) +
          '</b></div>',
      )
      .join('');
    by('course').textContent =
      I.direction(a, target) +
      ' ' +
      Math.round(E.distance(a, target)) +
      ' m · ' +
      (pin ? pin.name : d.core ? 'Şamandıra' : d.relay ? 'Kayıt' : 'İstasyon');
    by('notice').textContent =
      d.noticeFor > 0
        ? d.notice
        : d.oxygen < 22
          ? 'Oksijen azalıyor. Yedek tüpü veya ikmal kapsülünü kullan.'
          : d.heat || '';
    const label = d.rov
      ? 'Mercan · ' + Math.round(E.distance(d.rov, d.ship)) + '/' + E.tether(p) + ' m kablo'
      : 'Sedef · ' + (d.elapsed < 35 ? 'WASD / oklar ile sür' : 'Denizaltı kumandası');
    by('helm-label').textContent = d.towAttached
      ? 'Şamandıra yedekte · gerginlik %' + Math.round(d.strain * 100)
      : label;
    by('interact').hidden = !o;
    if (o) {
      const lab = {
        dock: 'Limana yanaş',
        relay: 'İstasyonu aç',
        core: 'Kaydı al',
        bio: 'Gözlemle',
        salvage: 'Sandığı al',
        letter: 'Mektubu al',
        air: 'İkmal yap',
        tow: 'Kanca tak',
      }[o.type];
      by('interact').innerHTML = lab + ' <kbd>E</kbd>';
      by('interact').setAttribute('aria-label', lab + ' · ' + o.name);
    }
    const rb = d.rov ? 'Robotu geri al' : 'Robotu indir';
    by('robot').innerHTML = rb + ' <kbd>F</kbd>';
    by('reserve').disabled = !d.reserve;
  }
  function use() {
    const o = E.nearby(p, objects);
    if (!o) return;
    const res = E.interact(p, o);
    if (res === 'dock') {
      sheet(
        'dock',
        'Şamandıraya bağlan',
        p.dive.core
          ? '<p>Kayıt gemide. Vinç hazır, liman ekibi seni bekliyor.</p>'
          : '<p>Şimdi dönersen topladığın buluntular kıyıya çıkar. Sahanın kaydını almak için yeniden dalabilirsin.</p>',
      );
      ui.sheet.insertAdjacentHTML(
        'beforeend',
        '<div class="button-row">' +
          actionButton('deliver', 'Limana dön', 'primary') +
          actionButton('close', 'Dalışı sürdür') +
          '</div>',
      );
    } else if (res === 'puzzle') openPuzzle();
    else if (res) {
      I.audio.cue('take');
      store();
    }
    paintHud();
  }
  function openPuzzle() {
    const d = p.dive,
      s = A.sites[d.site];
    puzzle = {
      kind: s.puzzle,
      goal: [...s.code],
      dial: [1, 0],
      pipes: I.pipes(d.site === 4),
      input: [],
      playing: false,
    };
    let body = '';
    if (s.puzzle === 'wave')
      body =
        '<p>Kesik yeşil iz referans sinyali. Turuncu izi onunla çakıştırmak için iki kadranı ayarla.</p><canvas id="wave" class="plot" aria-label="Hedef ve alınan dalga"></canvas><div id="dials"></div>';
    else if (s.puzzle === 'pipe')
      body =
        '<p>Parçalara basarak çevir. Sinyali solda ' +
        (d.site === 4 ? 'alt' : 'üst') +
        ' sıradan al ve sağda ' +
        (d.site === 4 ? 'üst' : 'alt') +
        ' sıraya bağla. Yeşil parçalar girişe bağlı.</p><div class="pipe-grid" id="pipes"></div>';
    else
      body =
        '<p>İstasyonun üç tonlu çağrısını dinle. Semboller de çalınan sırayı gösterir. Aynı sırayı aşağıdaki tuşlarla yanıtla.</p>' +
        actionButton('listen', 'Diziyi oynat', 'quiet') +
        '<div class="signal-keys" style="margin-top:12px">' +
        I.names
          .map((n, i) =>
            actionButton('note', I.symbols[i] + ' ' + n, 'choice', 'data-note="' + i + '"'),
          )
          .join('') +
        '</div>';
    sheet(
      'puzzle',
      s.landmark,
      body +
        '<p id="feedback" class="feedback" aria-live="polite"></p><div class="button-row">' +
        (s.puzzle === 'memory' ? '' : actionButton('check', 'Bağlantıyı dene', 'primary')) +
        actionButton('close', 'Dalışa dön') +
        '</div>',
    );
    updatePuzzle();
    if (s.puzzle === 'memory') listen();
  }
  function updatePuzzle() {
    if (puzzle.kind === 'wave') {
      I.wave(by('wave'), puzzle.dial, puzzle.goal);
      by('dials').innerHTML = ['Frekans', 'Faz']
        .map(
          (label, j) =>
            '<div class="dial-row"><span>' +
            label +
            ' · hedef ' +
            puzzle.goal[j] +
            '</span><div>' +
            actionButton(
              'dial',
              '−',
              'choice',
              'data-dial="' + j + '" data-inc="-1" aria-label="' + label + ' azalt"',
            ) +
            ' <b>' +
            puzzle.dial[j] +
            '</b> ' +
            actionButton(
              'dial',
              '+',
              'choice',
              'data-dial="' + j + '" data-inc="1" aria-label="' + label + ' artır"',
            ) +
            '</div></div>',
        )
        .join('');
    } else if (puzzle.kind === 'pipe') {
      const { lit } = I.trace(puzzle.pipes);
      by('pipes').innerHTML = puzzle.pipes.tiles
        .map((t, i) =>
          actionButton(
            'rotate',
            t.straight ? ['│', '─'][t.r % 2] : ['└', '┌', '┐', '┘'][t.r],
            'tile ' + (lit.includes(i) ? 'live' : ''),
            'data-tile="' +
              i +
              '" aria-label="' +
              (Math.floor(i / 3) + 1) +
              '. sıra ' +
              ((i % 3) + 1) +
              '. sütun, ' +
              (t.straight ? 'düz' : 'dirsek') +
              ' boru, bağlantılar ' +
              I.pairs(t)
                .map((k) => ['üst', 'sağ', 'alt', 'sol'][k])
                .join(' ve ') +
              '"',
          ),
        )
        .join('');
    }
  }
  function listen() {
    clearTimeout(puzzleTimer);
    const q = puzzle;
    q.input = [];
    q.playing = true;
    let idx = 0;
    const keys = [...ui.sheet.querySelectorAll('[data-note]')];
    keys.forEach((b) => (b.disabled = true));
    const next = () => {
      if (panel !== 'puzzle' || puzzle !== q) return;
      keys.forEach((b) => b.classList.remove('lit'));
      if (idx >= q.goal.length) {
        q.playing = false;
        keys.forEach((b) => (b.disabled = false));
        by('feedback').textContent = 'Sıra sende.';
        return;
      }
      const n = q.goal[idx++];
      I.audio.cue('note', n);
      keys[n].classList.add('lit');
      by('feedback').textContent = idx + '. ton · ' + I.symbols[n] + ' ' + I.names[n];
      puzzleTimer = setTimeout(() => {
        keys[n].classList.remove('lit');
        by('feedback').textContent = '·';
        puzzleTimer = setTimeout(next, 180);
      }, 630);
    };
    next();
  }
  function finishPuzzle(ok) {
    if (!ok) {
      I.audio.cue('error');
      by('feedback').textContent = 'Bağlantı kurulamadı. Ayarı değiştirip yeniden dene.';
      return;
    }
    E.solve(p);
    I.audio.cue('success');
    close();
    store();
    paintHud();
  }
  function command(id, el) {
    I.audio.awaken();
    if (id === 'sound') {
      prefs.mute = !prefs.mute;
      if (!prefs.mute) {
        I.audio.setMute(false);
        I.audio.awaken();
      }
      storePrefs();
      saveSound();
      if (panel === 'settings') settings();
      return;
    }
    if (id === 'close') {
      dismiss();
      return;
    }
    if (id === 'help' || id === 'settings') {
      if (panel !== 'fresh' && panel !== 'importConfirm')
        returnPanel = panel === 'pause' ? 'pause' : '';
      if (id === 'help') help();
      else settings();
      return;
    }
    if (panel === 'settings' && id === 'export') {
      const blob = new Blob([JSON.stringify(p, null, 2)], { type: 'application/json' }),
        link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.href = url;
      link.download = 'dip-atlasi-sefer.json';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      by('file-status').textContent = 'Sefer dosyası indirilmeye hazır.';
      return;
    }
    if (panel === 'settings' && id === 'import') {
      by('import-file').click();
      return;
    }
    if (panel === 'settings' && id === 'fresh') {
      sheet(
        'fresh',
        'Yeni sefer açılsın mı?',
        '<p>Etkin seferin ve geliştirmelerin yerini boş bir seyir defteri alacak. Mevcut seferi saklamak için önce Ayarlar bölümünden kaydı indir.</p><div class="button-row">' +
          actionButton('resetConfirm', 'Yeni defteri aç', 'primary') +
          actionButton('settings', 'Vazgeç') +
          '</div>',
      );
      return;
    }
    if (
      (panel === 'fresh' && id === 'resetConfirm') ||
      (panel === 'importConfirm' && id === 'loadConfirm' && importCandidate)
    ) {
      p = id === 'resetConfirm' ? E.profile() : importCandidate;
      importCandidate = null;
      store();
      close();
      tab = 'route';
      selected = Math.min(p.records.length, 5);
      change('title');
      return;
    }
    if (id === 'motion') {
      prefs.still = !prefs.still;
      storePrefs();
      settings();
      return;
    }
    if (id === 'preview') {
      const s = A.sites[Number(el.dataset.site)];
      sheet(
        'preview',
        s.name,
        '<div class="facts"><span>' +
          s.region +
          '</span><span>' +
          s.depth +
          ' m</span><span>' +
          s.risk +
          '</span></div><p>' +
          s.intro +
          '</p>' +
          actionButton('close', 'Rotaya dön', 'primary'),
      );
      return;
    }
    if (id === 'play') {
      if (p.dive) setupDive();
      else {
        change('harbor');
        if (lastEnding()) ending();
      }
      return;
    }
    if (id === 'title' || id === 'saveQuit') {
      if (panel) close();
      store();
      change('title');
      return;
    }
    if (id === 'tab') {
      tab = el.dataset.tab;
      harbor();
      return;
    }
    if (id === 'select') {
      selected = Number(el.dataset.site);
      harbor();
      return;
    }
    if (id === 'crew') {
      p.crew = el.dataset.crew;
      store();
      harbor();
      return;
    }
    if (id === 'buy') {
      if (E.buy(p, el.dataset.part)) {
        store();
        I.audio.cue('take');
      }
      harbor();
      return;
    }
    if (id === 'launch') {
      if (E.start(p, selected, contract)) {
        setupDive();
        store();
        I.audio.cue('take');
      }
      return;
    }
    if (id === 'ending') {
      if (lastEnding()) ending();
      return;
    }
    if (id === 'choose' && panel === 'ending' && lastEnding()) {
      p.ending = el.dataset.end;
      store();
      close();
      harbor();
      I.audio.cue('success');
      sheet(
        'epilogue',
        p.ending === 'open' ? 'Açık atlas' : 'Sessiz sığınak',
        '<p>' +
          (p.ending === 'open'
            ? 'İpek vericiyi açıyor. Sabah olduğunda limanın önünde ilk araştırma teknesi var. Artık on iki türün izini başka gemilerin gözlemleriyle de sürebilirsin.'
            : 'Ekin koordinat bandını mühürlüyor. İkmal şamandırasının altına fazladan bir hava tüpü takılıyor. Rasathane, sesini yalnız seni tanıyınca yükseltecek.') +
          '</p><p>Altı sahanın tümü serbest keşfe açık. Eksik mektuplar ve canlı gözlemleri seyir defterinde seni bekliyor.</p>' +
          actionButton('close', 'Limana dön', 'primary'),
      );
      return;
    }
    if (!p.dive || screen !== 'dive') return;
    if (panel === 'chart' && (id === 'pin' || id === 'unpin')) {
      p.dive.waypoint = id === 'pin' ? el.dataset.object : '';
      chart();
      paintHud();
      return;
    }
    if (id === 'recall') {
      sheet(
        'recall',
        'Acil tahliye',
        '<p>Kurtarma çanı ekibi hemen yüzeye alır. Bu dalıştaki buluntular ambarda kalır.</p><div class="button-row">' +
          actionButton('rescue', 'Tahliyeyi başlat', 'primary') +
          actionButton('close', 'Dalışa dön') +
          '</div>',
      );
      return;
    }
    if (id === 'rescue') {
      result(false, 'Acil tahliye kolu çekildi.');
      return;
    }
    if (id === 'deliver' && panel === 'dock') {
      result(true);
      return;
    }
    if (panel === 'puzzle') {
      if (id === 'dial') {
        const j = Number(el.dataset.dial);
        puzzle.dial[j] = E.clamp(puzzle.dial[j] + Number(el.dataset.inc), j ? 0 : 1, j ? 5 : 6);
        updatePuzzle();
        ui.sheet
          .querySelector('[data-dial="' + j + '"][data-inc="' + el.dataset.inc + '"]')
          ?.focus();
        return;
      }
      if (id === 'rotate') {
        const idx = Number(el.dataset.tile),
          tile = puzzle.pipes.tiles[idx];
        tile.r = (tile.r + 1) % 4;
        updatePuzzle();
        by('pipes').children[idx].focus();
        return;
      }
      if (id === 'check') {
        finishPuzzle(
          puzzle.kind === 'pipe'
            ? I.trace(puzzle.pipes).ok
            : puzzle.dial.every((v, i) => v === puzzle.goal[i]),
        );
        return;
      }
      if (id === 'listen') {
        listen();
        return;
      }
      if (id === 'note' && !puzzle.playing) {
        const n = Number(el.dataset.note);
        I.audio.cue('note', n);
        if (n !== puzzle.goal[puzzle.input.length]) {
          puzzle.input = [];
          by('feedback').textContent = 'Dizi uyuşmadı. Baştan yanıtla veya yeniden dinle.';
          return;
        }
        puzzle.input.push(n);
        by('feedback').textContent = puzzle.input.map((v) => I.symbols[v]).join(' ');
        if (puzzle.input.length === puzzle.goal.length) finishPuzzle(true);
        return;
      }
    }
    if (panel) return;
    if (id === 'use') use();
    else if (id === 'chart') chart();
    else if (id === 'pause') {
      store();
      pause();
    } else if (id === 'ping') {
      if (E.ping(p, objects)) I.audio.cue('ping');
    } else if (id === 'robot') {
      if (E.robot(p)) I.audio.cue('robot');
    } else if (id === 'reserve') {
      if (E.useReserve(p)) I.audio.cue('take');
    }
    if (p.dive) paintHud();
  }
  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-action]');
    if (el && !el.disabled) command(el.dataset.action, el);
  });
  document.addEventListener('change', async (ev) => {
    if (ev.target.id === 'import-file') {
      const file = ev.target.files[0];
      if (!file) return;
      try {
        if (file.size > 250000) throw Error();
        const data = JSON.parse(await file.text());
        if (!E.valid(data)) throw Error();
        if (panel !== 'settings') return;
        importCandidate = data;
        sheet(
          'importConfirm',
          'Sefer dosyası yüklensin mi?',
          '<p>Dosyada ' +
            data.records.length +
            ' istasyon kaydı ve ' +
            data.fauna.length +
            ' canlı gözlemi var. Bu dosya etkin seferin yerini alacak.</p><div class="button-row">' +
            actionButton('loadConfirm', 'Bu seferi yükle', 'primary') +
            actionButton('settings', 'Vazgeç') +
            '</div>',
        );
      } catch {
        if (by('file-status'))
          by('file-status').textContent =
            'Bu dosya okunabilir bir Dip Atlası sefer kaydı içermiyor.';
      }
      return;
    }
    if (ev.target.id === 'contract') {
      contract = Number(ev.target.value);
      by('order-text').textContent = A.contracts[contract].text;
    }
  });
  const keys = {
    KeyW: 'up',
    ArrowUp: 'up',
    KeyS: 'down',
    ArrowDown: 'down',
    KeyA: 'left',
    ArrowLeft: 'left',
    KeyD: 'right',
    ArrowRight: 'right',
    ShiftLeft: 'boost',
    ShiftRight: 'boost',
  };
  const shortcuts = {
    KeyE: 'use',
    KeyQ: 'ping',
    KeyF: 'robot',
    KeyR: 'reserve',
    KeyM: 'chart',
    Escape: 'pause',
  };
  document.addEventListener('keydown', (ev) => {
    if (panel) {
      if (ev.code === 'Escape' || (ev.code === 'KeyM' && panel === 'chart')) {
        ev.preventDefault();
        if (!ev.repeat) dismiss();
        return;
      }
      if (ev.key === 'Tab') {
        const nodes = [...ui.sheet.querySelectorAll('button:not(:disabled),select,summary')];
        if (!nodes.length) return;
        const first = nodes[0],
          last = nodes.at(-1);
        if (
          ev.shiftKey &&
          (document.activeElement === first || document.activeElement === ui.sheet)
        ) {
          ev.preventDefault();
          last.focus();
        } else if (!ev.shiftKey && document.activeElement === last) {
          ev.preventDefault();
          first.focus();
        }
      }
      return;
    }
    if (screen !== 'dive' || ev.altKey || ev.metaKey || ev.ctrlKey) return;
    if (keys[ev.code]) {
      ev.preventDefault();
      held.add(ev.code);
    } else if (shortcuts[ev.code]) {
      ev.preventDefault();
      if (!ev.repeat) command(shortcuts[ev.code]);
    }
  });
  document.addEventListener('keyup', (ev) => held.delete(ev.code));
  document.addEventListener('pointerdown', (ev) => {
    const el = ev.target.closest('[data-dir]');
    if (el && screen === 'dive' && !panel) {
      ev.preventDefault();
      el.setPointerCapture(ev.pointerId);
      touches.set(ev.pointerId, el.dataset.dir);
    }
  });
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture'])
    document.addEventListener(ev, (e) => touches.delete(e.pointerId));
  function background() {
    held.clear();
    touches.clear();
    if (screen === 'dive' && p.dive) {
      store();
      if (!panel) pause();
    }
  }
  window.addEventListener('blur', background);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) background();
  });
  window.addEventListener('pagehide', () => {
    if (screen === 'dive' && p.dive) store();
  });
  function draw(ms) {
    if (screen === 'dive' && p.dive) {
      const delta = frameTime ? Math.min(0.15, (ms - frameTime) / 1000) : 0;
      frameTime = ms;
      if (!panel) {
        const dirs = new Set([...Array.from(held, (k) => keys[k]), ...touches.values()]);
        const input = {
          x: Number(dirs.has('right')) - Number(dirs.has('left')),
          y: Number(dirs.has('down')) - Number(dirs.has('up')),
          boost: dirs.has('boost'),
        };
        accum += delta;
        while (accum >= interval && p.dive) {
          const fail = E.step(p, objects, hazards, input, interval);
          accum -= interval;
          if (fail) {
            result(false, fail);
            break;
          }
        }
        anim += delta;
        hudClock += delta;
        saveClock += delta;
        if (p.dive && saveClock >= 5) {
          saveClock = 0;
          store();
        }
        if (p.dive && hudClock >= 0.12) {
          hudClock = 0;
          paintHud();
        }
      }
      if (p.dive && (!panel || by('sea').width === 300))
        Sea.render(by('sea'), p, objects, hazards, decor, anim, prefs.still);
    }
    requestAnimationFrame(draw);
  }
  title();
  saveSound();
  requestAnimationFrame(draw);
})();
