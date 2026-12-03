'use strict';
(() => {
  const Y = MakasSahalar,
    K = MakasKule,
    A = MakasArsiv,
    I = MakasIstasyon,
    $ = (s) => document.querySelector(s),
    all = (s) => [...document.querySelectorAll(s)];
  const dialog = $('#dialog'),
    body = $('#dialog-body'),
    clock = (t) => Y.clock(job.start, t),
    stars = ['Tamamlanmadı', 'Bronz fener', 'Gümüş fener', 'Altın fener'];
  let job,
    y,
    s,
    frames = [],
    path = [],
    sel = 0,
    timer = null,
    replay = null,
    loader = 0,
    hint = false,
    toastTimer = 0;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)'),
    pad = (n) => String(n).padStart(4, '0');
  function toast(text) {
    $('#toast').textContent = text;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => ($('#toast').textContent = ''), 2800);
  }
  function modal(kicker, title, content) {
    stop();
    $('#dialog-kicker').textContent = kicker;
    body.innerHTML = '<h2 id="dialog-title"></h2>' + content;
    $('#dialog-title').textContent = title;
    if (!dialog.open) dialog.showModal();
  }
  function close() {
    if (dialog.open) dialog.close();
  }
  function stop() {
    if (timer !== null) clearInterval(timer);
    timer = null;
    if (job) {
      $('#auto').textContent = 'Otomatik';
      $('#replayplay').textContent = 'Oynat';
      $('#running').textContent = replay
        ? 'TEKRAR'
        : K.finished(job, s)
          ? 'VARDİYA SONU'
          : 'ADIM ADIM';
    }
  }
  function save() {
    I.set('son', job.key);
    I.set('oturum.' + job.key, { path, bits: s.bits, gates: s.gates, selected: sel });
  }
  function state() {
    return replay ? replay.frames[replay.at] : s;
  }
  function activeIndex(st) {
    const i = st.trains.findIndex((t) => t.pos >= 0);
    return i >= 0
      ? i
      : Math.max(
          0,
          st.trains.findIndex((t) => t.pos === -1),
        );
  }
  function choose(i) {
    sel = i;
    hint = false;
    if (!replay) save();
    render();
  }
  function flip(l) {
    if (replay || K.finished(job, s)) return;
    s.bits ^= 1 << l;
    I.play('makas');
    hint = false;
    save();
    render();
  }
  function gate(g) {
    if (replay || K.finished(job, s)) return;
    s.gates ^= 1 << g;
    I.play('makas');
    hint = false;
    save();
    render();
  }
  const board = MakasPano.mount($('#map'), flip, gate, choose);
  function buildControls() {
    $('#switches').innerHTML = y.points
      .map(
        (_, i) =>
          '<button class="lever" data-lever="' +
          i +
          '"><i aria-hidden="true"></i>M' +
          (i + 1) +
          '</button>',
      )
      .join('');
    $('#gates').innerHTML = y.entry
      .map(
        (_, i) =>
          '<button class="gate" data-gate="' +
          i +
          '"><i aria-hidden="true"></i>G' +
          (i + 1) +
          ' <span></span></button>',
      )
      .join('');
    all('[data-lever]').forEach((b) => (b.onclick = () => flip(+b.dataset.lever)));
    all('[data-gate]').forEach((b) => (b.onclick = () => gate(+b.dataset.gate)));
    $('#timetable').innerHTML =
      '<div class="tt-head"><span>Tren</span><span>Peron</span><span>Hareket</span><span>Varış</span></div>' +
      job.trains
        .map(
          (t, i) =>
            '<button class="train-row" data-train="' +
            i +
            '"><span>' +
            K.number(job, i) +
            '<small></small></span><span class="pc" style="--col:' +
            Y.colors[t.target] +
            '">' +
            Y.letters[t.target] +
            '</span><span>' +
            clock(t.depart) +
            '</span><span>' +
            clock(t.due) +
            '</span></button>',
        )
        .join('');
    all('[data-train]').forEach((b) => (b.onclick = () => choose(+b.dataset.train)));
  }
  function status(i, st) {
    const tr = st.trains[i],
      t = job.trains[i];
    if (tr.pos === -2) return tr.station === t.target ? 'Ulaştı' : 'Yanlış peron';
    if (tr.pos === -1) return 'Sırada';
    const node = y.nodes[tr.pos];
    return node.gate >= 0 ? 'G' + (node.gate + 1) + ' girişi' : 'Hatta';
  }
  function detailLine(st) {
    const tr = st.trains[sel],
      t = job.trains[sel];
    if (tr.pos === -2)
      return (
        K.number(job, sel) +
        ' · ' +
        Y.letters[tr.station] +
        ' peronuna ' +
        clock(tr.at) +
        ' saatinde ulaştı.'
      );
    const id = tr.pos < 0 ? y.entry[t.entry] : tr.pos,
      route = K.route(y, id, st.bits),
      connected = y.nodes[route.at(-1)].platform;
    return (
      K.number(job, sel) +
      ' · Hedef ' +
      Y.letters[t.target] +
      ' · Şu an bağlı peron ' +
      Y.letters[connected]
    );
  }
  function tip(st) {
    const tr = st.trains[sel],
      t = job.trains[sel];
    if (tr.pos >= 0 && !Number.isFinite(y.dist[tr.pos][y.platform[t.target]]))
      return 'Seçili tren hedef kolu geçti. Geri al ile son makasa dön.';
    const advice = K.guide(job, st),
      steps = [];
    for (const [i, node] of y.points.entries())
      if (K.bit(advice.bits, i) !== K.bit(st.bits, i))
        steps.push('M' + (i + 1) + ' makasını değiştir');
    for (let i = 0; i < y.entry.length; i++)
      if (K.bit(advice.gates, i) !== K.bit(st.gates, i))
        steps.push('G' + (i + 1) + ' sinyalini ' + (K.bit(advice.gates, i) ? 'kapat' : 'aç'));
    return steps.length
      ? steps.join(' · ') + '.'
      : 'Makaslar ve giriş sinyalleri hazır. Bir dakika ilerlet.';
  }
  function logs(f, index) {
    const lines = [];
    for (let k = index; k >= Math.max(index - 8, 1) && lines.length < 3; k--) {
      const events = f[k].events;
      for (const e of events) {
        if (lines.length >= 3) break;
        const t = f[k].trains[e.i],
          id = K.number(job, e.i);
        let msg;
        if (e.kind === 'arrive') msg = id + ' ' + Y.letters[t.station] + ' peronuna ulaştı.';
        else if (e.kind === 'wrong')
          msg = id + ' yanlış perona girdi · ' + Y.letters[t.station] + '.';
        else if (e.kind === 'yield') msg = id + ' kavşakta geçiş sırasını bekliyor.';
        else if (k === index) msg = id + ' sinyalde bekliyor.';
        if (msg && !lines.some((x) => x.msg === msg)) lines.push({ msg, k });
      }
    }
    if (!lines.length)
      lines.push({
        msg: index
          ? 'Hat açık. Trenler tarifede ilerliyor.'
          : job.trains.length + ' tren için gece vardiyası açıldı.',
        k: index,
      });
    $('#log').innerHTML = lines
      .map((e) => '<p><time>' + clock(e.k) + '</time>' + e.msg + '</p>')
      .join('');
  }
  function render(prior = null) {
    const st = state(),
      end = K.finished(job, st),
      isReplay = !!replay,
      summary = K.summary(job, st);
    $('#district').textContent =
      (job.key[0] === 'v' ? 'VARDİYA ' + Y.num(job.index + 1) : 'DEFTER ' + pad(job.index)) +
      ' / ' +
      y.place.toLocaleUpperCase('tr');
    $('#place').textContent = y.name;
    $('#mission').textContent =
      job.name + ' · ' + job.trains.length + ' tren · ' + y.platform.length + ' peron';
    $('#clock').textContent = clock(st.tick);
    const maintenance = y.closure;
    let routeStatus = 'Ana hat açık';
    if (maintenance) {
      const held = K.blocked(job, maintenance.node, st.tick);
      let duration = 1;
      while (
        duration < maintenance.period &&
        K.blocked(job, maintenance.node, st.tick + duration) === held
      )
        duration++;
      routeStatus = maintenance.name + ' ' + (held ? 'kapalı' : 'açık') + ' · ' + duration + ' dk';
    }
    $('#mapcode').textContent = y.code + ' / ' + routeStatus;
    $('#maptrain').textContent =
      K.number(job, sel) +
      ' · Hedef ' +
      Y.letters[job.trains[sel].target] +
      ' · ' +
      clock(job.trains[sel].due);
    $('#running').textContent = isReplay
      ? 'TEKRAR'
      : end
        ? 'VARDİYA SONU'
        : timer
          ? 'OTOMATİK'
          : 'ADIM ADIM';
    $('#progress').textContent = summary.correct + ' / ' + summary.total;
    $('#ledger-foot').textContent = detailLine(st);
    $('#brief').textContent = job.brief;
    $('#brief-label').textContent = 'NÖBET NOTU';
    all('[data-train]').forEach((b, i) => {
      b.setAttribute('aria-pressed', String(i === sel));
      b.querySelector('small').textContent = status(i, st);
    });
    all('[data-lever]').forEach((b, i) => {
      const v = K.bit(st.bits, i);
      b.dataset.bit = v;
      b.setAttribute('aria-pressed', String(!!v));
      b.setAttribute('aria-label', 'M' + (i + 1) + ' makası, ' + (v + 1) + '. kol. Değiştir');
      b.title = 'M' + (i + 1) + ' · ' + (v + 1) + '. kol · ' + (i + 1) + ' tuşu';
      b.disabled = end || isReplay;
    });
    all('[data-gate]').forEach((b, i) => {
      const held = !!K.bit(st.gates, i);
      b.setAttribute('aria-pressed', String(held));
      b.querySelector('span').textContent = held ? 'Kapalı' : 'Açık';
      b.disabled = end || isReplay;
    });
    $('#hintbox').hidden = !hint || isReplay || end;
    $('#hintbox').textContent = hint ? tip(st) : '';
    $('#hint').disabled = end || isReplay;
    $('#transport').hidden = isReplay;
    $('#replay-controls').hidden = !isReplay;
    $('#step').disabled = end;
    $('#auto').disabled = end;
    $('#undo').disabled = path.length === 0 && s.bits === 0 && s.gates === 0;
    $('#resultbutton').hidden = isReplay || !end;
    $('#restart').hidden = isReplay;
    if (isReplay) {
      $('#scrub').max = replay.frames.length - 1;
      $('#scrub').value = replay.at;
      $('#scrub-label').textContent = replay.at + ' / ' + (replay.frames.length - 1);
      $('#replay-name').textContent = replay.name;
    }
    logs(isReplay ? replay.frames : frames, st.tick);
    board.update(job, st, prior, sel, !reduced.matches);
  }
  function reset() {
    stop();
    replay = null;
    s = K.init(job);
    path = [];
    frames = [s];
    sel = activeIndex(s);
    hint = false;
    save();
    render();
  }
  async function load(key, restore = true) {
    const request = ++loader;
    stop();
    try {
      let j;
      if (/^v(?:[0-9]|1[0-5])$/.test(key)) j = K.campaign(Number(key.slice(1)));
      else if (/^a[1-9][0-9]*$/.test(key)) j = await A.al(Number(key.slice(1)));
      else j = K.campaign(0);
      if (request !== loader) return;
      close();
      job = j;
      y = Y.yards[j.yard];
      replay = null;
      s = K.init(job);
      path = [];
      frames = [s];
      sel = 0;
      hint = false;
      const v = restore ? I.validate(job, I.get('oturum.' + job.key, null)) : null;
      if (v) {
        for (const c of v.path) {
          if (K.finished(job, s)) break;
          path.push(c);
          s = K.tick(job, s, ...c);
          frames.push(s);
        }
        s.bits = v.bits;
        s.gates = v.gates;
        sel = v.selected;
      }
      buildControls();
      save();
      render();
      $('#announce').textContent = y.name + ' · ' + job.name;
    } catch {
      if (request !== loader) return;
      if (!job) {
        I.set('son', 'v0');
        load('v0', false);
      }
      toast('Sefer defteri açılamadı. Yeniden seçebilirsin.');
    }
  }
  function step() {
    if (replay || K.finished(job, s)) return;
    const old = s,
      c = [s.bits, s.gates];
    path.push(c);
    s = K.tick(job, old, ...c);
    frames.push(s);
    hint = false;
    if (s.trains[sel].pos === -2) sel = activeIndex(s);
    const bad = s.events.some((e) => e.kind === 'wrong'),
      ok = s.events.some((e) => e.kind === 'arrive');
    I.play(bad ? 'uyari' : ok ? 'peron' : s.tick === 1 ? 'duduk' : 'saat', ok || bad ? 0.7 : 0.48);
    save();
    if (K.finished(job, s)) {
      stop();
      const b = K.summary(job, s);
      I.record(job.key, b);
      render(old);
      I.play('vardiya');
      report();
    } else render(old);
  }
  function undo() {
    if (replay) return;
    stop();
    hint = false;
    if (path.length) {
      const c = path.pop();
      frames.pop();
      s = frames.at(-1);
      s.bits = c[0];
      s.gates = c[1];
    } else {
      s.bits = 0;
      s.gates = 0;
    }
    sel = activeIndex(s);
    save();
    render();
    $('#announce').textContent = clock(s.tick) + ' dakikasına dönüldü.';
  }
  function toggleAuto() {
    if (replay || K.finished(job, s)) return;
    if (timer) {
      stop();
      render();
      return;
    }
    $('#auto').textContent = 'Duraklat';
    timer = setInterval(step, 1250);
    render();
  }
  function replayMode(model) {
    close();
    stop();
    const script = model ? job.path : path;
    let cur = K.init(job);
    const list = [cur];
    for (const c of script) {
      cur.bits = c[0];
      cur.gates = c[1];
      cur = K.tick(job, cur, ...c);
      list.push(cur);
    }
    replay = {
      at: 0,
      frames: list,
      name: model ? 'Örnek vardiya' : 'Senin vardiyan',
      savedSel: sel,
    };
    sel = activeIndex(list[0]);
    render();
  }
  function navigateReplay(i, animate = false) {
    if (!replay) return;
    const old = state();
    replay.at = Math.max(0, Math.min(replay.frames.length - 1, i));
    if (state().trains[sel].pos === -2) sel = activeIndex(state());
    if (replay.at === replay.frames.length - 1) stop();
    render(animate ? old : null);
  }
  function exitReplay() {
    if (!replay) return;
    stop();
    sel = replay.savedSel;
    replay = null;
    render();
    if (K.finished(job, s)) report();
  }
  function replayPlay() {
    if (!replay) return;
    if (timer) {
      stop();
      return;
    }
    if (replay.at === replay.frames.length - 1) navigateReplay(0);
    $('#replayplay').textContent = 'Duraklat';
    timer = setInterval(() => navigateReplay(replay.at + 1, true), 850);
  }
  function report() {
    const r = K.summary(job, s),
      next =
        job.key[0] === 'v'
          ? 'v' + ((job.index + 1) % 16)
          : 'a' + ((job.index % MakasDizin.total) + 1);
    modal(
      'VARDİYA RAPORU',
      stars[r.stars],
      '<p>' +
        y.name +
        ' · ' +
        job.name +
        '</p><div class="facts">' +
        [
          ['Doğru peron', r.correct + ' / ' + r.total],
          ['Tam saatinde', r.onTime],
          ['Erken / geç', r.early + ' / ' + r.late],
          ['Puan', r.score],
        ]
          .map(([t, v]) => '<div class="fact"><b>' + v + '</b><span>' + t + '</span></div>')
          .join('') +
        '</div><div class="report-list">' +
        s.trains
          .map(
            (tr, i) =>
              '<div>' +
              K.number(job, i) +
              ' · ' +
              (tr.pos !== -2
                ? 'Hat üzerinde kaldı'
                : Y.letters[tr.station] +
                  ' · ' +
                  clock(tr.at) +
                  (tr.station !== job.trains[i].target
                    ? ' · yanlış peron'
                    : tr.at === job.trains[i].due
                      ? ' · zamanında'
                      : tr.at < job.trains[i].due
                        ? ' · erken'
                        : ' · geç')) +
              '</div>',
          )
          .join('') +
        '</div><div class="modal-actions"><button class="primary" id="next">Sonraki vardiya</button><button id="own-replay">Kendi tekrarın</button><button id="model-replay">Örnek vardiya</button><button id="retry">Yeniden oyna</button></div>',
    );
    $('#next').onclick = () => load(next);
    $('#own-replay').onclick = () => replayMode(false);
    $('#model-replay').onclick = () => replayMode(true);
    $('#retry').onclick = () => {
      close();
      reset();
    };
  }
  function timetableDetail() {
    const st = state(),
      t = job.trains[sel],
      tr = st.trains[sel],
      due = t.due,
      travel = y.dist[y.entry[t.entry]][y.platform[t.target]];
    modal(
      'TREN KARTI',
      K.number(job, sel) + ' · ' + Y.types[t.type],
      '<p>G' +
        (t.entry + 1) +
        ' girişinden ' +
        Y.letters[t.target] +
        ' peronuna · ' +
        status(sel, st) +
        '</p><div class="facts">' +
        [
          ['Girişe geliş', clock(t.ready)],
          ['Hareket', clock(t.depart)],
          ['Varış', clock(due)],
          ['En kısa yol', travel + ' dk'],
        ]
          .map(([k, v]) => '<div class="fact"><b>' + v + '</b><span>' + k + '</span></div>')
          .join('') +
        '</div><p>' +
        detailLine(st) +
        '. Bekleme süresi ' +
        tr.wait +
        ' dakika.</p>',
    );
  }
  function help() {
    modal(
      'KULE KILAVUZU',
      'Bir treni karşıla',
      '<ol class="rulelist"><li>Tarifeden bir tren seç. Hedefi A, B, C veya D harfidir. Panodaki renkli ray, seçili trenin mevcut makaslarla gideceği yolu gösterir.</li><li>Numaralı makasa veya alttaki M düğmesine bas. İlk kolda kol işareti eğik, ikinci kolda yatay görünür. Trenin üstünde durduğu makası da hareket etmeden önce kurabilirsin.</li><li><b>Bir dakika ilerlet</b> ile her tren bir ray bölümünü geçer. <b>Otomatik</b> aynı işlemi düzenli aralıklarla yapar. <b>Geri al</b> son dakikayı yeniden denetir.</li><li>Hareket saatini bekleyen treni G1 veya G2 sinyalini kapatarak girişte tut. Tablodaki hareket saati geldiğinde sinyali aç ve ilerlet.</li><li>Kavşakta aynı bölüme giren trenlerde ekspres, yolcu ve yük sırası geçerlidir. Eşitlikte önce girişe gelen tren geçer. Altın fener için hepsini doğru perona tam saatinde ulaştır.</li></ol><h3>Klavye</h3><p>1–5 makaslar · Q ve W giriş sinyalleri · Boşluk bir dakika · P otomatik · Z geri al · Esc pencereyi kapat</p><div class="modal-actions"><button class="primary" id="understood">Panoya dön</button></div>',
    );
    $('#understood').onclick = close;
  }
  function shiftPicker(tab = job.yard) {
    const medals = Y.shifts.map((_, i) => I.records('v' + i)?.stars || 0);
    modal(
      'İSTASYON DEFTERİ',
      'Vardiyalar',
      '<p>16 vardiya · ' +
        medals.filter((n) => n > 0).length +
        ' tamamlandı · ' +
        medals.filter((n) => n === 3).length +
        ' altın fener</p><div class="yard-tabs">' +
        Y.yards
          .map(
            (x, i) =>
              '<button data-tab="' +
              i +
              '" aria-pressed="' +
              (i === tab) +
              '">' +
              x.name +
              '</button>',
          )
          .join('') +
        '</div><div class="shift-list">' +
        Y.shifts
          .slice(tab * 4, tab * 4 + 4)
          .map(([name, , count], j) => {
            const i = tab * 4 + j;
            return (
              '<button data-shift="v' +
              i +
              '"><strong>' +
              Y.num(i + 1) +
              ' · ' +
              name +
              '</strong><small>' +
              count +
              ' tren · ' +
              (medals[i] ? stars[medals[i]] : 'Açık vardiya') +
              '</small></button>'
            );
          })
          .join('') +
        '</div><h3>Tarife arşivi</h3><p>' +
        MakasDizin.total.toLocaleString('tr') +
        ' ayrı defterden birini açabilir veya İstanbul saatine göre seçilen bugünkü tarifeyi oynayabilirsin.</p><form class="archive-pick"><label>Defter numarası<input type="number" required min="1" max="' +
        MakasDizin.total +
        '" id="archive-id" value="' +
        (job.key[0] === 'a' ? job.index : A.today()) +
        '"></label><button type="submit">Defteri aç</button><button type="button" id="daily">Günün tarifesi</button><button type="button" id="random">Rastgele defter</button></form>',
    );
    all('[data-tab]').forEach((b) => (b.onclick = () => shiftPicker(+b.dataset.tab)));
    all('[data-shift]').forEach((b) => (b.onclick = () => load(b.dataset.shift)));
    $('.archive-pick').onsubmit = (e) => {
      e.preventDefault();
      load('a' + Number($('#archive-id').value));
    };
    $('#daily').onclick = () => load('a' + A.today());
    $('#random').onclick = () => load('a' + (Math.floor(Math.random() * MakasDizin.total) + 1));
  }
  function dismiss() {
    loader++;
    close();
  }
  dialog.addEventListener('cancel', () => {
    loader++;
  });
  $('#close').onclick = dismiss;
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        close();
    }
  });
  $('#help').onclick = help;
  $('#shifts').onclick = () => shiftPicker();
  $('#step').onclick = step;
  $('#auto').onclick = toggleAuto;
  $('#undo').onclick = undo;
  $('#hint').onclick = () => {
    hint = !hint;
    render();
    if (hint) $('#announce').textContent = tip(s);
  };
  $('#detail').onclick = timetableDetail;
  $('#resultbutton').onclick = report;
  $('#restart').onclick = () => {
    modal(
      'KUMANDA MASASI',
      'Vardiya başa alınsın mı?',
      '<p>Bu seferin hareketleri silinir. Kazandığın fenerler defterde kalır.</p><div class="modal-actions"><button class="primary" id="confirm">Baştan başlat</button><button id="cancel">Devam et</button></div>',
    );
    $('#confirm').onclick = () => {
      close();
      reset();
    };
    $('#cancel').onclick = close;
  };
  $('#scrub').oninput = (e) => {
    stop();
    navigateReplay(+e.target.value);
  };
  $('#replayplay').onclick = replayPlay;
  $('#replayexit').onclick = exitReplay;
  function soundLabel() {
    $('#sound').textContent = I.sound() ? 'Ses açık' : 'Ses kapalı';
    $('#sound').setAttribute('aria-pressed', String(I.sound()));
  }
  $('#sound').onclick = () => {
    I.soundOn(!I.sound());
    soundLabel();
    if (I.sound()) I.play('peron', 0.45);
  };
  soundLabel();
  document.addEventListener('keydown', (e) => {
    if (
      !job ||
      dialog.open ||
      e.repeat ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      e.target.matches('input,select,textarea')
    )
      return;
    if (replay) return;
    const key = e.key.toLowerCase();
    if (key === ' ') {
      if (e.target.closest('button') && e.target !== $('#step')) return;
      e.preventDefault();
      step();
    } else if (/^[1-5]$/.test(key) && +key <= y.points.length) {
      e.preventDefault();
      flip(+key - 1);
    } else if (key === 'q') gate(0);
    else if (key === 'w' && y.entry.length > 1) gate(1);
    else if (key === 'z') undo();
    else if (key === 'p') toggleAuto();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stop();
      if (job) render();
    }
  });
  window.addEventListener('pagehide', stop);
  load(I.get('son', 'v0'));
})();
