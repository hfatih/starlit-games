'use strict';
(() => {
  const D = YelDeniz,
    A = YelAtlas,
    S = YelSefer,
    B = YelDefter,
    H = YelHarita,
    F = YelCizgi,
    Audio = YelSes;
  const $ = (id) => document.getElementById(id),
    num = (n) => String(n).padStart(2, '0');
  const labels = { story: 'Posta hattı', open: 'Serbest sefer', daily: 'Günün seferi' };
  const medal = ['', 'Bronz', 'Gümüş', 'Altın'];
  const titles = (id) => YelPosta[Math.floor(id / 4)].jobs[id % 4];
  const button = (act, txt, cls = 'secondary') =>
    '<button data-act="' + act + '" class="' + cls + '">' + txt + '</button>';
  const actions = (...a) => '<div class="dialog-actions">' + a.join('') + '</div>';
  const metric = (name, txt) =>
    '<div class="metric"><span>' + name + '</span><b>' + txt + '</b></div>';
  let page = 'home',
    panel = '',
    focus = null,
    ticket = 0,
    region = 0,
    libType = 'catalog',
    group = 'story',
    entries = [],
    run = null,
    par = 0,
    brief = null,
    last = null;
  let anim = 0,
    replaying = false,
    playTimer = 0,
    modePlan = '',
    plan = null,
    hint = null,
    bottleReturn = 'album',
    recordFrom = '',
    dialogParent = '',
    routeChoices = [];
  let settings = { sound: true, grid: true, trail: true, ...B.get('options', {}) };
  const dailyId = (day) => D.hash(day + ':ada') % 24;
  function stamp(c, r, n) {
    if (!c) return;
    c.width = c.height = 185;
    F.stamp(c.getContext('2d'), 92.5, 92.5, 175, r, n);
  }
  function stopPlay() {
    clearTimeout(playTimer);
    playTimer = 0;
  }
  function close(refocus = true) {
    const had = !!panel;
    panel = '';
    $('veil').hidden = true;
    for (const e of document.querySelectorAll('body>header,body>main,body>footer')) e.inert = false;
    if (had && refocus && focus?.isConnected) focus.focus({ preventScroll: true });
    focus = null;
  }
  function modal(id, kicker, title, body) {
    if (!panel) focus = document.activeElement;
    panel = id;
    $('veil').hidden = false;
    for (const e of document.querySelectorAll('body>header,body>main,body>footer')) e.inert = true;
    $('dialog').innerHTML =
      '<p class="eyebrow"><i></i>' + kicker + '</p><h2 id="dlg-title">' + title + '</h2>' + body;
    $('dialog').focus({ preventScroll: true });
  }
  function save() {
    if (page === 'game' && run && !replaying && !S.done(run.chart, run.job, run.state))
      B.saveDraft(run);
  }
  function pageTo(name) {
    save();
    ticket++;
    stopPlay();
    cancelAnimationFrame(anim);
    close(false);
    page = name;
    for (const k of ['home', 'library', 'game']) $(k).hidden = k !== name;
    if (name !== 'game') replaying = false;
    window.scrollTo(0, 0);
  }
  function home() {
    pageTo('home');
    const next = B.next(),
      dr = B.draft();
    $('go').textContent =
      next === 24 ? 'Hatları yeniden gez' : next ? 'Hatta devam' : 'İlk sefere çık';
    $('resume').hidden = !dr;
    if (dr) $('resume').textContent = 'Yarım kalan sefer · ' + titles(dr.id).title;
    $('home-progress').textContent =
      Array.from({ length: 24 }, (_, i) => B.best(i, 'story')).filter(Boolean).length +
      ' / 24 sefer';
    $('districts').innerHTML = YelPosta.map(
      (r, i) =>
        '<button class="district" data-region="' +
        i +
        '"><canvas aria-hidden="true"></canvas><strong>' +
        r.name +
        '</strong><small>' +
        [0, 1, 2, 3].filter((j) => B.best(i * 4 + j, 'story')).length +
        ' / 4 pul</small></button>',
    ).join('');
    document.querySelectorAll('.district canvas').forEach((c, i) => stamp(c, i, i * 4 + 1));
  }
  function library(type = 'catalog', r = region, g = group) {
    pageTo('library');
    region = r;
    libType = type;
    group = g;
    $('lib-title').textContent = type === 'album' ? 'Pul albümü' : 'Sefer defteri';
    const btn = (key, val, text, current) =>
      '<button data-' +
      key +
      '="' +
      val +
      '" aria-pressed="' +
      (val === current) +
      '">' +
      text +
      '</button>';
    if (type === 'catalog') {
      $('tabs').innerHTML = YelPosta.map((v, i) => btn('region', i, v.name, r)).join('');
      $('shelf').innerHTML =
        '<div class="intro-line"><canvas id="region-stamp"></canvas><p>' +
        YelPosta[r].description +
        '</p></div><div class="orders">' +
        YelPosta[r].jobs
          .map((j, i) => {
            const id = r * 4 + i,
              entry = B.best(id, 'story'),
              line = entry
                ? medal[entry.grade] + ' pul'
                : id <= B.next()
                  ? 'Posta hattı açık'
                  : 'Serbest sefer açık';
            return (
              '<button class="order" data-job="' +
              id +
              '"><small>SEFER ' +
              num(id + 1) +
              '</small><strong>' +
              j.title +
              '</strong><span>' +
              j.recipient +
              '</span><small>' +
              line +
              '</small></button>'
            );
          })
          .join('') +
        '</div>';
      stamp($('region-stamp'), r, r * 4 + 1);
    } else {
      $('tabs').innerHTML = [
        ['story', 'Posta hattı'],
        ['daily', 'Günlük'],
        ['open', 'Serbest'],
        ['bottles', 'Şişeler'],
      ]
        .map(([k, l]) => btn('group', k, l, g))
        .join('');
      if (g === 'bottles') {
        const recovered = [
          ...new Set(
            B.specimens()
              .map((k) => B.entry(k.slice(7))?.id)
              .filter(B.validId),
          ),
        ].sort((a, b) => a - b);
        $('shelf').innerHTML = recovered.length
          ? '<p class="bottle-count">' +
            recovered.length +
            ' / 24 şişe açıldı</p><div class="orders">' +
            recovered
              .map(
                (id) =>
                  '<button class="order" data-bottle="' +
                  id +
                  '"><small>' +
                  YelPosta[Math.floor(id / 4)].name +
                  '</small><strong>' +
                  YelSiseler[id][0] +
                  '</strong><span>Şişeyi aç</span></button>',
              )
              .join('') +
            '</div>'
          : '<p class="empty">Haritadaki cam şişenin üzerinden geçip seferi bitirdiğinde içindeki notu burada saklayabilirsin.</p>';
        return;
      }
      entries = B.keys(g === 'daily' ? 'day.' : g + '.')
        .map(B.entry)
        .filter(Boolean)
        .sort((a, b) => (g === 'daily' ? b.day.localeCompare(a.day) : a.id - b.id));
      $('shelf').innerHTML = entries.length
        ? entries
            .map(
              (e, i) =>
                '<button class="album-entry" data-entry="' +
                i +
                '"><canvas aria-hidden="true"></canvas><span><b>' +
                titles(e.id).title +
                '</b><small>' +
                (e.day || YelPosta[Math.floor(e.id / 4)].name) +
                '</small></span><strong>' +
                medal[e.grade] +
                ' · ' +
                e.time +
                ' vardiya</strong></button>',
            )
            .join('')
        : '<p class="empty">Bu rafta henüz pul yok. Bir seferi bitirdiğinde mektubun, pulun ve seyir kaydın burada saklanır.</p>';
      document
        .querySelectorAll('.album-entry canvas')
        .forEach((c, i) => stamp(c, Math.floor(entries[i].id / 4), entries[i].id + 1));
    }
  }
  async function load(id, onReady) {
    const n = ++ticket;
    modal(
      'loading',
      'Deniz atlası',
      'Harita açılıyor',
      '<p>İskandil kayıtları hazırlanıyor…</p>' + actions(button('back', 'Geri')),
    );
    try {
      const ch = await A.open(id);
      if (ticket === n) onReady(ch);
    } catch (e) {
      if (ticket === n)
        modal(
          'error',
          'Deniz atlası',
          'Harita açılamadı',
          '<p>Seferi yeniden seçerek haritayı açabilirsin.</p>' +
            actions(button('home', 'Ana ekran', 'primary')),
        );
    }
  }
  function showBrief(id, mode, day = '') {
    if (!B.validId(id)) return;
    const obj = titles(id);
    load(id, (ch) => {
      const job = S.order(ch, mode, day),
        ideal = S.solve(ch, job, S.fresh(ch, job));
      brief = { ch, job, par: ideal.cost };
      modal(
        'brief',
        labels[mode] + (day ? ' · ' + day : ' · ' + num(id + 1)),
        obj.title,
        '<canvas class="stamp-lg" id="brief-stamp"></canvas><p><b>' +
          obj.recipient +
          '</b><br>' +
          obj.subject +
          '</p><p>' +
          YelPosta[ch.region].name +
          ' takımadalarından bir posta emri.</p><div class="clear"></div>' +
          metric('Çıkış', job.names[0]) +
          metric('Uğraklar', job.required.map((i) => job.names[i]).join(' · ')) +
          metric('Son durak', job.back ? job.names[0] + ' · Eve dön' : 'Son teslimat') +
          metric('Altın pul hedefi', ideal.cost + ' vardiya') +
          actions(
            button('sail', 'Yelken aç', 'primary'),
            mode === 'story' ? button('open-sail', 'Serbest sefer') : '',
            button('back', 'Geri', 'under'),
          ),
      );
      stamp($('brief-stamp'), ch.region, id + 1);
    });
  }
  function launch(ch, job, steps = [], watch = false, targetPar = null) {
    pageTo('game');
    run = S.create(ch, job, steps);
    par = targetPar ?? S.solve(ch, job, S.fresh(ch, job)).cost;
    replaying = watch;
    modePlan = '';
    plan = null;
    hint = null;
    dialogParent = '';
    if (!watch) {
      if (steps.length) B.saveDraft(run);
      else B.set('draft', null);
    }
    $('job-title').textContent = titles(job.id).title;
    $('job-id').textContent =
      (watch ? 'Seyir kaydı' : labels[job.mode]) +
      '  /  ' +
      (job.day || 'Sefer ' + num(job.id + 1));
    $('region-name').textContent = YelPosta[ch.region].name;
    $('replay-controls').hidden = !watch;
    $('steering').hidden = watch;
    document.querySelector('.table>.chart-actions').hidden = watch;
    $('pause').textContent = watch ? 'Zarfa dön' : 'Mola';
    $('feedback').textContent = watch
      ? 'Kaydırıcıyla seyir kaydında ileri geri gez.'
      : 'Yeşil kenarlı bir komşuya dokun. İçindeki sayı, yolculuğun kaç vardiya süreceğini gösterir.';
    $('scrub').max = watch ? last.steps.length : 0;
    $('scrub').value = watch ? steps.length : 0;
    sync();
    draw();
  }
  function draw(extra = {}) {
    if (page === 'game' && run)
      H.mount($('board'), run, {
        grid: settings.grid,
        trail: settings.trail,
        route: plan,
        hint,
        still: replaying,
        ...extra,
      });
  }
  function glide(from, d) {
    cancelAnimationFrame(anim);
    if (d === 6 || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      draw();
      return;
    }
    const start = performance.now();
    const frame = (now) => {
      if (page !== 'game') return;
      const t = D.clamp((now - start) / 215, 0, 1);
      draw({ from, t, dir: d });
      if (t < 1) anim = requestAnimationFrame(frame);
    };
    anim = requestAnimationFrame(frame);
  }
  function clipped(p) {
    if (!p) return null;
    const { chart, job } = run;
    let s = run.state;
    const cells = [s.pos],
      steps = [];
    for (const d of p.steps) {
      if (S.done(chart, job, s)) break;
      s = S.change(chart, job, s, d);
      if (!s) break;
      steps.push(d);
      cells.push(s.pos);
    }
    return { cells, steps, cost: s ? s.elapsed - run.state.elapsed : 0 };
  }
  function routeFor(k) {
    if (!k) return null;
    const { chart, job, state } = run;
    return k === 'best' || k === 'bonus'
      ? S.solve(chart, job, state, k === 'bonus')
      : clipped(S.passage(chart, state, Number(k)));
  }
  function routeName(k) {
    return k === 'best'
      ? 'Posta rotası'
      : k === 'bonus'
        ? 'Şişeli posta rotası'
        : Number(k) === 4
          ? 'Şişe'
          : run.job.names[Number(k)];
  }
  function sync() {
    const { chart, job, state } = run;
    $('turn').textContent = state.elapsed + ' vardiya · ' + run.steps.length + ' hamle';
    $('goals').innerHTML =
      [
        ...job.required.map((i) => [i, job.names[i], !!(state.mask & (1 << i))]),
        ...(job.back ? [['E', job.names[0] + ' · Dönüş', S.done(chart, job, state)]] : []),
      ]
        .map(
          ([i, txt, ok]) =>
            '<div class="goal ' +
            (ok ? 'ok' : '') +
            '"><i>' +
            (ok ? '✓' : i) +
            '</i><span>' +
            txt +
            '</span></div>',
        )
        .join('') +
      '<div class="goal optional ' +
      (state.bottle ? 'ok' : '') +
      '"><i>' +
      (state.bottle ? '✓' : '◇') +
      '</i><span>Şişe · isteğe bağlı</span></div>';
    $('weather').innerHTML =
      '<div class="weather-wrap"><span class="wind-rose"><i class="needle" style="transform:rotate(' +
      chart.wind[state.phase] * 60 +
      'deg)"></i></span><span><strong>' +
      D.dirs[chart.wind[state.phase]] +
      ' yönüne</strong><small>Gelgit · ' +
      D.tideName(state.phase) +
      '</small></span></div>';
    const keys = ['D', 'X', 'Z', 'A', 'Q', 'E'];
    $('steering').innerHTML = D.dirs
      .map((label, d) => {
        const m = D.transition(chart, state.pos, state.phase, d);
        return (
          '<button data-dir="' +
          d +
          '" aria-label="' +
          label +
          ' ' +
          (m ? m.cost + ' vardiya' : 'geçilemez') +
          '" title="' +
          D.explain(chart, state, d) +
          '" ' +
          (m ? '' : 'disabled') +
          '>' +
          label +
          '<small>' +
          keys[d] +
          ' · ' +
          (m ? m.cost : '×') +
          '</small></button>'
        );
      })
      .join('');
    $('undo').disabled = !run.steps.length;
    $('plan-note').textContent = replaying
      ? 'Kaydındaki kesik çizgi teknenin geçtiği yolu gösterir.'
      : plan
        ? routeName(modePlan) +
          ' · ' +
          plan.cost +
          ' vardiya · ' +
          plan.steps.filter((d) => d === 6).length +
          ' bekleme.'
        : 'Teslimat sırasını ve bekleme sürelerini haritada karşılaştır.';
    $('plan-step').hidden = replaying || !plan?.steps.length;
    document.querySelector('[data-act=plan]').hidden = replaying;
    if (replaying) {
      $('step-no').textContent = run.steps.length + ' / ' + last.steps.length;
      $('scrub').value = run.steps.length;
    }
  }
  function perform(d, quiet = false) {
    if (!run || page !== 'game' || panel || replaying) return;
    const prev = run.state;
    if (!S.move(run, d)) {
      $('feedback').textContent = D.explain(run.chart, prev, d);
      return;
    }
    const st = run.state,
      cost = st.elapsed - prev.elapsed;
    hint = null;
    let msg =
      d === 6 ? 'Demirde bekledin.' : D.dirs[d] + ' yönünde ' + cost + ' vardiya seyrettin.';
    let fx = d === 6 ? 'wait' : 'sail';
    if (st.mask !== prev.mask) {
      msg = run.job.names[run.chart.ports.indexOf(st.pos)] + ' iskelesine posta bırakıldı.';
      fx = 'dock';
    }
    if (!prev.bottle && st.bottle) {
      msg = 'Şişedeki mesajı gemiye aldın.';
      fx = 'bottle';
    }
    if (!quiet) Audio.cue(fx);
    $('feedback').textContent = msg;
    if (S.done(run.chart, run.job, st)) {
      plan = null;
      modePlan = '';
      sync();
      draw();
      const saved = B.finish(run, par);
      last = saved.e;
      recordFrom = 'result';
      Audio.cue('finish');
      result('result', saved.pb);
      return;
    }
    B.saveDraft(run);
    if (modePlan) {
      plan = routeFor(modePlan);
      if (!plan?.steps.length) {
        modePlan = '';
        plan = null;
      }
    }
    sync();
    glide(prev.pos, d);
  }
  function rewind() {
    if (replaying || !S.undo(run)) return;
    cancelAnimationFrame(anim);
    hint = null;
    plan = routeFor(modePlan);
    if (!run.steps.length) B.set('draft', null);
    else B.saveDraft(run);
    $('feedback').textContent = 'Son hamle geri alındı.';
    Audio.cue('undo');
    sync();
    draw();
  }
  function plans() {
    const { state, job, chart } = run;
    const combos = [
      'best',
      ...(!state.bottle ? ['bonus'] : []),
      ...chart.targets
        .map((_, i) => String(i))
        .filter((i) => state.pos !== chart.targets[Number(i)] && (i !== '4' || !state.bottle)),
    ];
    routeChoices = combos
      .map((key) => ({ key, path: routeFor(key) }))
      .filter((c) => c.path?.steps.length);
    modal(
      'plan',
      'Rota cetveli',
      'Nereye gidelim?',
      '<p>Bir rota seç. Kesik kırmızı çizgiyi izleyebilir veya ilk adımı cetvelden uygulayabilirsin.</p><div class="route-list">' +
        routeChoices
          .map(
            (o, i) =>
              '<button data-plan="' +
              i +
              '"><b>' +
              routeName(o.key) +
              '</b><small>' +
              o.path.cost +
              ' vardiya</small></button>',
          )
          .join('') +
        '</div>' +
        actions(
          modePlan ? button('clearplan', 'Rotayı sil') : '',
          button('back', 'Haritaya dön', 'under'),
        ),
    );
  }
  function forecast() {
    const { chart, state } = run;
    modal(
      'forecast',
      'Seyir havası',
      'Altı vardiyalık tahmin',
      Array.from({ length: 6 }, (_, i) => {
        const phase = (i + state.phase) % 6;
        return metric(
          i ? '+' + i + ' vardiya' : 'Şimdi',
          D.dirs[chart.wind[phase]] + ' · ' + D.tideName(phase),
        );
      }).join('') +
        '<p>Sığ geçitlerde varış anındaki su yüksekliği belirleyicidir. Akıntı okları yolculuk süresini değiştirebilir.</p>' +
        actions(button('back', 'Haritaya dön', 'primary')),
    );
  }
  function result(where = recordFrom, pb = false) {
    recordFrom = where;
    const e = last,
      story = titles(e.id),
      storedBottle = B.get('bottle.' + B.recordKey(e.id, e.mode, e.day), false);
    modal(
      where === 'result' ? 'result' : 'entry',
      where === 'result'
        ? e.id === 23 && e.mode === 'story'
          ? '24 sefer tamamlandı'
          : 'Posta teslim edildi'
        : 'Pul albümü',
      story.title,
      '<canvas class="stamp-lg" id="earned"></canvas><p><b>' +
        medal[e.grade] +
        ' pul</b><br>' +
        e.time +
        ' vardiya · ' +
        e.steps.length +
        ' hamle' +
        (pb ? ' · En iyi kayıt' : '') +
        '</p><div class="clear"></div><blockquote>' +
        story.letter +
        '</blockquote><p>' +
        story.recipient +
        ' için · ' +
        story.subject +
        '</p>' +
        (storedBottle ? metric('Şişe koleksiyonu', 'Mesaj bulundu') : '') +
        actions(
          where === 'result' && e.mode === 'story' && e.id < 23
            ? button('next', 'Sonraki sefer', 'primary')
            : '',
          button('replay', 'Seyir kaydını aç'),
          button('log', 'Gemi jurnali'),
          storedBottle ? button('bottle', 'Şişedeki not') : '',
          button('download', 'Kartpostal indir'),
          button('album', 'Pul albümü', 'under'),
          button('home', 'Ana ekran', 'under'),
        ),
    );
    stamp($('earned'), Math.floor(e.id / 4), e.id + 1);
  }
  function bottleNote(id, from) {
    bottleReturn = from;
    modal(
      'bottle',
      'Şişedeki not · ' + YelPosta[Math.floor(id / 4)].name,
      YelSiseler[id][0],
      '<blockquote>' +
        YelSiseler[id][1] +
        '</blockquote>' +
        actions(button('back', 'Geri', 'primary')),
    );
  }
  async function journal() {
    const e = last;
    load(e.id, (ch) => {
      const r = S.create(ch, S.order(ch, e.mode, e.day), e.steps);
      const details = r.steps.map((d, i) => {
        const before = r.states[i],
          after = r.states[i + 1];
        const detail =
          before.mask !== after.mask
            ? ' · Posta teslimi'
            : !before.bottle && after.bottle
              ? ' · Şişe alındı'
              : '';
        return (
          '<button data-log="' +
          (i + 1) +
          '"><b>' +
          num(i + 1) +
          ' · ' +
          (d === 6 ? 'Demirde' : D.dirs[d]) +
          '</b><small>' +
          D.tideName(after.phase) +
          detail +
          ' · ' +
          (after.elapsed - before.elapsed) +
          ' vardiya</small></button>'
        );
      });
      modal(
        'journal',
        'Seyir defteri',
        'Gemi jurnali',
        '<p>Haritada görmek istediğin hamleyi seç.</p><div class="route-list journal">' +
          details.join('') +
          '</div>' +
          actions(button('back', 'Zarfa dön', 'primary')),
      );
    });
  }
  function jump(i) {
    cancelAnimationFrame(anim);
    const { chart, job } = run;
    run = S.create(chart, job, last.steps.slice(0, i));
    hint = null;
    sync();
    draw();
  }
  function play() {
    if (playTimer) {
      stopPlay();
      document.querySelector('[data-act=play]').textContent = 'Oynat';
      return;
    }
    if (run.steps.length >= last.steps.length) jump(0);
    const b = document.querySelector('[data-act=play]');
    b.textContent = 'Duraklat';
    function step() {
      if (page !== 'game' || !replaying || panel) {
        stopPlay();
        b.textContent = 'Oynat';
        return;
      }
      if (run.steps.length < last.steps.length) jump(run.steps.length + 1);
      if (run.steps.length < last.steps.length) playTimer = setTimeout(step, 530);
      else {
        stopPlay();
        b.textContent = 'Oynat';
      }
    }
    playTimer = setTimeout(step, 120);
  }
  function pause() {
    modal(
      'pause',
      labels[run.job.mode],
      'Liman molası',
      '<p>' +
        run.state.elapsed +
        ' vardiyadır denizdesin. Son hamlen bu tarayıcıda saklanıyor.</p>' +
        actions(
          button('back', 'Sefere dön', 'primary'),
          button('settings', 'Ayarlar'),
          button('restart', 'Baştan başla'),
          button('home', 'Ana ekran', 'under'),
        ),
    );
  }
  function guide() {
    modal(
      'guide',
      'Seyir kılavuzu',
      'İlk yolculuk',
      '<p>Kızıl yelkenli tekne sensin. Numaralı kırmızı iskelelere mektup bırak. Manifestoda dönüş yazıyorsa son teslimattan sonra <b>E</b> işaretli ev iskelesine dön.</p>' +
        metric('Yeşil çerçeve', 'Geçilebilen komşu') +
        metric('Küçük sayı', 'Vardiya maliyeti') +
        metric('Dalgalı tarama', 'Sığ geçit') +
        '<p>Rüzgâr arkadan geldiğinde daha hızlı gidersin. Sığlığa varmak için en az 64 cm su gerekir. Bir vardiya demirleyerek rüzgârı ve su seviyesini değiştirebilirsin.</p><p>Haritaya dokunabilir veya altındaki yön düğmelerini kullanabilirsin. Klavyede Q, E, A, D, Z, X yön verir. Boşluk bekletir, Backspace son hamleyi geri alır.</p>' +
        actions(button('back', 'Geri', 'primary')),
    );
  }
  function prefs() {
    const a = [
      ['sound', 'Deniz sesleri'],
      ['grid', 'Altıgen sınırlar'],
      ['trail', 'Teknenin izi'],
    ];
    modal(
      'settings',
      'Yel Postası',
      'Ayarlar',
      a
        .map(
          ([k, t]) =>
            '<div class="setting"><strong>' +
            t +
            '</strong><button data-opt="' +
            k +
            '" aria-pressed="' +
            settings[k] +
            '">' +
            (settings[k] ? 'Açık' : 'Kapalı') +
            '</button></div>',
        )
        .join('') + actions(button('back', 'Geri', 'primary')),
    );
  }
  async function postcard() {
    const e = last,
      ch = await A.open(e.id),
      job = S.order(ch, e.mode, e.day),
      r = S.create(ch, job, e.steps);
    const c = document.createElement('canvas');
    c.width = 1400;
    c.height = 1060;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#f7f2df';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = '#1a494b';
    ctx.font = '600 26px Barlow';
    ctx.fillText('YEL POSTASI   /   ' + YelPosta[ch.region].name.toLocaleUpperCase('tr'), 50, 54);
    ctx.font = '49px "Archivo Black"';
    ctx.fillText(titles(e.id).title, 48, 124, 1070);
    F.stamp(ctx, 1270, 95, 145, ch.region, e.id + 1);
    ctx.save();
    ctx.translate(47, 188);
    H.draw(ctx, 1306, 740, r, { still: true, trail: true, grid: true });
    ctx.restore();
    ctx.fillStyle = '#1a494b';
    ctx.font = '600 27px Barlow';
    ctx.fillText(
      medal[e.grade] + ' pul  /  ' + e.time + ' vardiya  /  ' + e.steps.length + ' hamle',
      50,
      987,
    );
    ctx.font = '22px Barlow';
    ctx.fillText(titles(e.id).recipient + ' için · ' + titles(e.id).subject, 50, 1027);
    c.toBlob((blob) => {
      if (!blob) return;
      const u = URL.createObjectURL(blob),
        a = document.createElement('a');
      a.href = u;
      a.download = 'yel-postasi-' + num(e.id + 1) + '.png';
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(u), 45000);
    }, 'image/png');
  }
  function back() {
    if (panel === 'journal') {
      result(recordFrom);
      return;
    }
    if (panel === 'bottle') {
      if (bottleReturn === 'album') library('album', region, 'bottles');
      else result(recordFrom);
      return;
    }

    if (panel === 'loading') {
      ticket++;
      if (page === 'game' && run && S.done(run.chart, run.job, run.state)) {
        result(recordFrom);
        return;
      }
    }
    if (
      (panel === 'guide' || panel === 'settings' || panel === 'restart') &&
      dialogParent === 'pause'
    ) {
      dialogParent = '';
      pause();
      return;
    }
    if (panel === 'brief' && page === 'game' && run && S.done(run.chart, run.job, run.state)) {
      result(recordFrom);
      return;
    }
    if (panel === 'result' || panel === 'entry') {
      library('album', region, last.mode);
      return;
    }
    close();
    draw();
  }
  function act(k) {
    if (k === 'home') {
      home();
      return;
    }
    if (k === 'catalog') {
      library('catalog', region);
      return;
    }
    if (k === 'album') {
      library('album', region, last?.mode || 'story');
      return;
    }
    if (k === 'story') {
      const id = B.next();
      if (id < 24) showBrief(id, 'story');
      else library('catalog', 0);
      return;
    }
    if (k === 'daily') {
      const day = D.dayKey();
      showBrief(dailyId(day), 'daily', day);
      return;
    }
    if (k === 'resume') {
      const dr = B.draft();
      if (dr) load(dr.id, (ch) => launch(ch, S.order(ch, dr.mode, dr.day), dr.steps));
      return;
    }
    if (k === 'settings' || k === 'guide') {
      dialogParent = panel === 'pause' ? 'pause' : '';
      if (k === 'settings') prefs();
      else guide();
      return;
    }
    if (k === 'back') {
      back();
      return;
    }
    if (k === 'download') {
      postcard();
      return;
    }
    if (k === 'next') {
      showBrief(last.id + 1, 'story');
      return;
    }
    if (k === 'sail' || k === 'open-sail') {
      const { ch, job, par: p } = brief;
      launch(ch, k === 'open-sail' ? S.order(ch, 'open') : job, [], false, p);
      return;
    }
    if (k === 'bottle') {
      bottleNote(last.id, 'record');
      return;
    }
    if (k === 'log') {
      journal();
      return;
    }
    if (k === 'replay') {
      const e = last;
      load(e.id, (ch) => {
        launch(ch, S.order(ch, e.mode, e.day), [], true, e.par);
        document.querySelector('[data-act=play]').textContent = 'Oynat';
      });
      return;
    }
    if (page !== 'game' || !run) return;
    if (k === 'back-record' || (k === 'pause' && replaying)) {
      stopPlay();
      result('entry');
      return;
    }
    if (k === 'pause') {
      pause();
      return;
    }
    if (k === 'restart') {
      dialogParent = 'pause';
      modal(
        'restart',
        'Seyir defteri',
        'Sefer başa alınsın mı?',
        '<p>Teknen çıkış iskelesine dönecek.</p>' +
          actions(button('restart-now', 'Baştan başla', 'primary'), button('back', 'Vazgeç')),
      );
      return;
    }
    if (k === 'restart-now') {
      launch(run.chart, run.job, [], false, par);
      return;
    }
    if (k === 'forecast') {
      forecast();
      return;
    }
    if (k === 'play') {
      play();
      return;
    }
    if (replaying || S.done(run.chart, run.job, run.state)) return;
    if (k === 'wait') perform(6);
    if (k === 'undo') rewind();
    if (k === 'plan') plans();
    if (k === 'clearplan') {
      modePlan = '';
      plan = null;
      close();
      sync();
      draw();
    }
    if (k === 'planned' && plan?.steps.length) perform(plan.steps[0]);
    if (k === 'hint') {
      const best = S.solve(run.chart, run.job, run.state);
      hint = best?.steps[0];
      $('feedback').textContent =
        hint === 6
          ? 'Kılavuz bir vardiya demirlemeni öneriyor.'
          : 'Kılavuz ' +
            D.dirs[hint].toLocaleLowerCase('tr') +
            ' yönünü öneriyor. Kalan en kısa süre ' +
            best.cost +
            ' vardiya.';
      draw();
    }
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    const d = b.dataset;
    Audio.unlock();
    if (d.bottle !== undefined) {
      bottleNote(Number(d.bottle), 'album');
      return;
    }
    if (d.log !== undefined && panel === 'journal') {
      const e = last,
        i = Number(d.log);
      load(e.id, (ch) => {
        launch(ch, S.order(ch, e.mode, e.day), e.steps.slice(0, i), true, e.par);
        document.querySelector('[data-act=play]').textContent = 'Oynat';
      });
      return;
    }
    if (d.dir !== undefined) {
      perform(Number(d.dir));
      return;
    }
    if (d.opt) {
      settings[d.opt] = !settings[d.opt];
      B.set('options', settings);
      Audio.enable(settings.sound);
      if (settings.sound) Audio.unlock();
      prefs();
      $('dialog')
        .querySelector('[data-opt="' + d.opt + '"]')
        ?.focus();
      return;
    }
    if (d.act) {
      if (!['wait', 'undo', 'planned'].includes(d.act)) Audio.cue('click');
      act(d.act);
      return;
    }
    if (d.plan !== undefined) {
      const choice = routeChoices[Number(d.plan)];
      modePlan = choice.key;
      plan = choice.path;
      hint = null;
      close();
      sync();
      draw();
      return;
    }
    if (d.region !== undefined) {
      library('catalog', Number(d.region));
      return;
    }
    if (d.group) {
      library('album', region, d.group);
      return;
    }
    if (d.job !== undefined) {
      const id = Number(d.job);
      showBrief(id, id <= B.next() ? 'story' : 'open');
      return;
    }
    if (d.entry !== undefined) {
      last = entries[Number(d.entry)];
      result('entry');
    }
  });
  $('board').addEventListener('click', (e) => {
    if (panel || replaying || !run || S.done(run.chart, run.job, run.state)) return;
    Audio.unlock();
    const ch = run.chart,
      i = H.hit($('board'), ch, e.clientX, e.clientY);
    if (i < 0) return;
    const d = [0, 1, 2, 3, 4, 5].find((k) => D.neighbor(ch.w, ch.h, run.state.pos, k) === i);
    if (d !== undefined) {
      perform(d);
      return;
    }
    const p = ch.ports.indexOf(i);
    $('feedback').textContent =
      i === run.state.pos
        ? 'Tekne burada. Demirle düğmesiyle bir vardiya bekleyebilirsin.'
        : p >= 0
          ? run.job.names[p] + ' iskelesi. Rota cetvelinden bu limana yol çizebilirsin.'
          : i === ch.bottle
            ? 'Denizde bir şişe var. Üzerinden geçerek alabilirsin.'
            : ch.depth[i] <= 0
              ? 'Burada kara var.'
              : 'İskandil · ' +
                (ch.depth[i] + 36 * D.wave(run.state.phase)) +
                ' cm. Hareket için komşu bir alan seç.';
  });
  $('scrub').addEventListener('input', (e) => {
    if (!replaying) return;
    stopPlay();
    document.querySelector('[data-act=play]').textContent = 'Oynat';
    jump(Number(e.target.value));
  });
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
    if (panel) {
      if (e.code === 'Escape') {
        e.preventDefault();
        back();
      }
      if (e.code === 'Tab') {
        const b = [...$('dialog').querySelectorAll('button:not(:disabled)')];
        if (
          e.shiftKey &&
          (document.activeElement === b[0] || document.activeElement === $('dialog'))
        ) {
          e.preventDefault();
          b.at(-1)?.focus();
        } else if (!e.shiftKey && document.activeElement === b.at(-1)) {
          e.preventDefault();
          b[0]?.focus();
        }
      }
      return;
    }
    if (page !== 'game') return;
    if (e.code === 'Escape') {
      e.preventDefault();
      act('pause');
      return;
    }
    if (replaying || e.target.tagName === 'INPUT') return;
    const dir = {
      KeyD: 0,
      ArrowRight: 0,
      KeyX: 1,
      KeyZ: 2,
      KeyA: 3,
      ArrowLeft: 3,
      KeyQ: 4,
      KeyE: 5,
      Space: 6,
    }[e.code];
    if (dir !== undefined) {
      e.preventDefault();
      Audio.unlock();
      perform(dir);
    }
    if (e.code === 'Backspace') {
      e.preventDefault();
      rewind();
    }
  });
  window.addEventListener('resize', () => {
    cancelAnimationFrame(anim);
    draw();
  });
  window.addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      save();
      stopPlay();
      if (replaying) document.querySelector('[data-act=play]').textContent = 'Oynat';
    }
  });
  Audio.enable(settings.sound);
  home();
})();
