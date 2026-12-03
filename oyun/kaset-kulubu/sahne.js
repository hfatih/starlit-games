'use strict';
const KasetSahne = (() => {
  const B = KasetBanka,
    R = KasetRitim,
    S = KasetSes;
  const words = {
    perfect: 'Tam isabet',
    good: 'İyi',
    near: 'Yakın',
    miss: 'Kaçtı',
    stray: 'Boş vuruş',
  };
  function display(canvas) {
    const c = canvas.getContext('2d');
    function symbol(x, y, r, l, color) {
      c.strokeStyle = color;
      c.lineWidth = Math.max(1.4, r * 0.21);
      c.beginPath();
      if (l === 0) c.arc(x, y, r, 0, Math.PI * 2);
      if (l === 1) c.rect(x - r * 0.8, y - r * 0.8, r * 1.6, r * 1.6);
      if (l === 2) {
        c.moveTo(x, y - r);
        c.lineTo(x + r, y + r * 0.75);
        c.lineTo(x - r, y + r * 0.75);
        c.closePath();
      }
      if (l === 3) {
        c.moveTo(x, y - r);
        c.lineTo(x + r, y);
        c.lineTo(x, y + r);
        c.lineTo(x - r, y);
        c.closePath();
      }
      c.stroke();
    }
    function draw(r, t, held, settings, backTo) {
      const w = canvas.clientWidth,
        h = canvas.clientHeight,
        dpr = Math.min(devicePixelRatio || 1, 2),
        W = Math.round(w * dpr),
        H = Math.round(h * dpr);
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      const hit = h * 0.846,
        span = Math.max(0.95, Math.min(2.15, r.song.beat * 3)),
        px = hit / span,
        mul = 0.86,
        wTop = w * mul;
      const left = (y, i) => {
        const k = Math.max(0, Math.min(1, y / h));
        return ((w - wTop) * (1 - k)) / 2 + (i * (wTop + (w - wTop) * k)) / 4;
      };
      const yFor = (v) => hit - (v - t) * px;
      c.fillStyle = '#1b1721';
      c.fillRect(0, 0, w, h);
      for (let l = 0; l < 4; l++) {
        c.fillStyle = held[l].size ? B.colors[l] + '38' : l % 2 ? '#302737' : '#28222f';
        c.beginPath();
        c.moveTo(left(0, l) + 1, 0);
        c.lineTo(left(0, l + 1) - 1, 0);
        c.lineTo(left(h, l + 1) - 1, h);
        c.lineTo(left(h, l) + 1, h);
        c.fill();
      }
      for (let b = Math.floor((t - 0.4) / r.song.beat); b <= (t + span + 0.1) / r.song.beat; b++) {
        const yy = yFor(b * r.song.beat);
        if (yy < 0 || yy > h) continue;
        c.strokeStyle = b % 4 === 0 ? '#a78da9' : '#5b5061';
        c.lineWidth = b % 4 === 0 ? 1.6 : 1;
        c.beginPath();
        c.moveTo(left(yy, 0), yy);
        c.lineTo(left(yy, 4), yy);
        c.stroke();
        if (b >= 0 && b % 4 === 0 && yy < hit - 10) {
          c.fillStyle = '#b8a6b8';
          c.font = '10px monospace';
          c.fillText(B.num(b / 4 + 1), left(yy, 0) + 4, yy - 4);
        }
      }
      c.fillStyle = '#efe5d6';
      c.fillRect(left(hit, 0), hit - 1, left(hit, 4) - left(hit, 0), 2);
      for (let l = 0; l < 4; l++) {
        const mid = (left(hit, l) + left(hit, l + 1)) / 2;
        symbol(mid, hit, 8, l, held[l].size ? '#ffffff' : B.colors[l]);
      }
      for (const n of r.notes) {
        if (n.t > t + span + 0.15) break;
        if (n.end < t - 0.3 || n.state === 'done' || n.state === 'miss') continue;
        const l = n.lane,
          yy = n.state === 'held' ? hit : yFor(n.t),
          xx = (left(yy, l) + left(yy, l + 1)) / 2,
          nw = (left(yy, l + 1) - left(yy, l)) * 0.65;
        if (n.hold) {
          const ey = Math.max(-5, yFor(n.end)),
            ex = (left(ey, l) + left(ey, l + 1)) / 2;
          c.lineCap = 'round';
          c.strokeStyle = B.colors[l] + '88';
          c.lineWidth = Math.max(5, nw * 0.17);
          c.beginPath();
          c.moveTo(xx, yy);
          c.lineTo(ex, ey);
          c.stroke();
          c.lineCap = 'butt';
        }
        c.fillStyle = B.colors[l];
        c.beginPath();
        c.roundRect(xx - nw / 2, yy - 7, nw, 14, 5);
        c.fill();
        symbol(xx, yy, 4.7, l, '#27202b');
      }
      const f = r.feedback;
      const countUntil = backTo ?? r.start;
      if (t < countUntil - 0.01) {
        const n = Math.max(1, Math.ceil((countUntil - t) / r.song.beat));
        c.fillStyle = '#211c2af2';
        c.fillRect(w * 0.27, h * 0.23, w * 0.46, h * 0.27);
        c.textAlign = 'center';
        c.font = 'bold ' + Math.round(h * 0.13) + 'px Archivo, sans-serif';
        c.fillStyle = B.colors[1];
        c.fillText(n, w / 2, h * 0.41);
        c.textAlign = 'left';
      } else if (f && t - f.at < 0.56 * r.rate && t >= f.at - 0.05) {
        const text = f.tail && f.type === 'perfect' ? 'Tuttun' : words[f.type],
          hint =
            f.offset === null || Math.abs(f.offset) < 10
              ? ''
              : (f.offset > 0 ? 'Geç ' : 'Erken ') + Math.abs(f.offset) + ' ms';
        c.save();
        const alpha = settings.motion
          ? Math.max(0, Math.min(1, (0.56 - (t - f.at) / r.rate) * 5))
          : 1;
        c.globalAlpha = alpha;
        c.textAlign = 'center';
        c.font = 'bold 21px Barlow, sans-serif';
        const ww = Math.max(122, c.measureText(text).width + 20);
        c.fillStyle = '#211c2aee';
        c.fillRect(w / 2 - ww / 2, 13, ww, hint ? 52 : 32);
        c.fillStyle = f.type === 'miss' || f.type === 'stray' ? '#ff9a86' : '#f5efde';
        c.fillText(text, w / 2, 36);
        if (hint) {
          c.font = '12px monospace';
          c.fillStyle = '#d9cddc';
          c.fillText(hint, w / 2, 53);
        }
        c.restore();
      }
    }
    return draw;
  }
  function mount(el, song, opts, settings, finish, exit) {
    const {
      level,
      first = 0,
      last = song.bars,
      rate = 1,
      practice = false,
      loop = false,
      daily = false,
    } = opts;
    let r = R.create(song, level, first, last, rate),
      lap = 1,
      previousLap = null,
      anchor = 0,
      wall = 0,
      event = 0,
      beat = 0,
      from = r.start,
      paused = false,
      active = true,
      raf,
      pausedAt = 0,
      resumeTarget = null,
      lastTape = -Infinity;
    const held = [new Set(), new Set(), new Set(), new Set()],
      owned = new Map();
    el.innerHTML =
      '<div class="stage-top"><div><p class="eyebrow">' +
      (practice ? 'PROVA' : daily ? 'GÜNÜN KASETİ' : 'SAHNE') +
      ' / ' +
      B.levels[level].toLocaleUpperCase('tr') +
      '</p><h2>' +
      song.name +
      '</h2></div><button id="pause">Ⅱ Duraklat</button></div><div class="stage-grid"><div class="deck"><div class="readout"><span>PUAN <b id="score">0</b></span><span>SERİ <b id="combo">0</b></span><span id="bar">ÖLÇÜ 01</span></div><canvas class="highway" aria-label="Dört kanallı nota yolu"></canvas><div class="pads">' +
      B.keys
        .map(
          (k, l) =>
            '<button class="pad" style="--c:' +
            B.colors[l] +
            '" data-pad="' +
            l +
            '" aria-label="' +
            k +
            ' ' +
            B.names[l] +
            '"><strong>' +
            k +
            '</strong><small>' +
            B.names[l] +
            '</small></button>',
        )
        .join('') +
      '</div><div class="pausebox" hidden><div><h2>Kaset durdu</h2><p>Geri sayımla aynı yerden sürdür.</p><div class="actions"><button class="primary" id="resume">▶ Devam et</button>' +
      (practice ? '<button id="review">Provayı bitir</button>' : '') +
      '<button id="leave">Rafa dön</button></div></div></div></div><aside class="sheet stage-side"><p class="eyebrow">' +
      song.album.toLocaleUpperCase('tr') +
      '</p><h3>' +
      song.genre +
      '</h3><canvas class="tape" width="400" height="230" aria-hidden="true"></canvas><div class="time" id="countertime"></div><div class="track-progress"><i></i></div><p class="hint">' +
      (practice
        ? 'Ölçüler ' + (first + 1) + '–' + last + ' · %' + Math.round(rate * 100) + ' tempo. '
        : '') +
      'Nota çizgiye geldiğinde tuşa bas. Kuyruklu notayı sonuna kadar tut.</p><p class="hint" style="margin-top:12px">' +
      song.hook +
      '</p><p class="hint" id="lap-result"></p></aside></div>';
    const q = (s) => el.querySelector(s),
      pads = [...el.querySelectorAll('.pad')],
      over = q('.pausebox'),
      paint = display(q('.highway')),
      tape = q('.tape'),
      tc = tape.getContext('2d'),
      score = q('#score'),
      combo = q('#combo'),
      barEl = q('#bar'),
      counter = q('#countertime'),
      progress = q('.track-progress i');
    const pos = () => anchor + (S.now() - wall) * rate;
    function rewind(start, beats) {
      S.reset();
      from = start;
      anchor = start - beats * song.beat;
      wall = S.now() + 0.035;
      event = song.events.findIndex((e) => e.t >= start - 0.000001);
      if (event < 0) event = song.events.length;
      beat = Math.ceil(anchor / song.beat - 1e-8);
    }
    function schedule(t) {
      const limit = t + 0.16 * rate;
      while (event < song.events.length) {
        const e = song.events[event];
        if (e.t >= r.end - 0.00001 || e.t > limit) break;
        event++;
        if (e.t >= t - 0.09 * rate) S.note(song.ep, e, wall + (e.t - anchor) / rate, rate);
      }
      while (beat * song.beat <= limit && beat * song.beat < r.end - 0.00001) {
        const bt = beat++ * song.beat;
        if ((bt < from - 0.00001 || settings.metro) && bt >= t - 0.09 * rate)
          S.click(wall + (bt - anchor) / rate, Math.round(bt / song.beat) % 4 === 0);
      }
    }
    function releaseAll() {
      owned.clear();
      for (let i = 0; i < 4; i++) {
        held[i].clear();
        pads[i].classList.remove('held');
      }
    }
    function frame() {
      if (!active || paused) return;
      const t = pos();
      schedule(t);
      if (resumeTarget !== null && t >= resumeTarget) {
        for (let l = 0; l < 4; l++) if (r.holds[l] && !held[l].size) R.release(r, l, resumeTarget);
        resumeTarget = null;
      }
      const judged = t - settings.offset * 0.001 * rate;
      if (resumeTarget === null) R.advance(r, judged);
      if (t >= r.end + (0.25 + Math.max(0, settings.offset * 0.001)) * rate) {
        if (practice && loop) {
          previousLap = R.result(r);
          q('#review').textContent = 'Son turun sonucu';
          q('#lap-result').textContent =
            'Son tur · %' +
            Math.round(previousLap.accuracy) +
            ' isabet · ' +
            previousLap.max +
            ' seri';
          lap++;
          r = R.create(song, level, first, last, rate);
          releaseAll();
          rewind(r.start, 2);
          raf = requestAnimationFrame(frame);
          return;
        }
        active = false;
        finish(R.result(r));
        return;
      }
      paint(r, t, held, settings, resumeTarget);
      score.textContent = r.score.toLocaleString('tr');
      combo.textContent = r.combo;
      barEl.textContent =
        'ÖLÇÜ ' + B.num(B.clamp(Math.floor(t / (song.beat * 4)) + 1, first + 1, last));
      counter.textContent =
        (loop ? 'Tur ' + lap + ' · ' : '') +
        B.time(Math.max(0, t - r.start) / rate) +
        ' / ' +
        B.time((r.end - r.start) / rate);
      progress.style.width = B.clamp(((t - r.start) / (r.end - r.start)) * 100, 0, 100) + '%';
      if (tape.clientWidth && (Math.abs(t - lastTape) > 0.09 || !Number.isFinite(lastTape))) {
        tc.clearRect(0, 0, 400, 230);
        KasetSanat.tape(tc, 200, 115, 380, 210, song.ep, song.index, settings.motion ? t * 0.6 : 0);
        lastTape = t;
      }
      raf = requestAnimationFrame(frame);
    }
    function down(l, source) {
      if (!active || paused || owned.has(source)) return;
      const t = pos();
      owned.set(source, l);
      const fresh = !held[l].size;
      held[l].add(source);
      pads[l].classList.add('held');
      if (fresh && (resumeTarget === null || t >= resumeTarget)) {
        R.press(r, l, t - settings.offset * 0.001 * rate);
      }
    }
    function up(source) {
      const l = owned.get(source);
      if (l === undefined) return;
      owned.delete(source);
      held[l].delete(source);
      if (!held[l].size) {
        pads[l].classList.remove('held');
        if (active && !paused && resumeTarget === null)
          R.release(r, l, pos() - settings.offset * 0.001 * rate);
      }
    }
    function pause() {
      if (!active || paused) return;
      pausedAt = Math.max(r.start, resumeTarget ?? pos());
      paused = true;
      cancelAnimationFrame(raf);
      S.reset();
      releaseAll();
      over.hidden = false;
      q('#pause').disabled = true;
      q('#resume').focus();
    }
    async function resume() {
      if (!active || !paused) return;
      await S.unlock();
      if (!active || !paused) return;
      paused = false;
      over.hidden = true;
      q('#pause').disabled = false;
      resumeTarget = pausedAt;
      rewind(pausedAt, 2);
      frame();
    }
    function keydown(e) {
      if (e.code === 'Escape') {
        e.preventDefault();
        if (e.repeat) return;
        if (paused) resume();
        else pause();
        return;
      }
      const l = ['KeyD', 'KeyF', 'KeyJ', 'KeyK'].indexOf(e.code);
      if (l >= 0 && !paused) {
        e.preventDefault();
        if (!e.repeat) down(l, e.code);
      }
    }
    function keyup(e) {
      up(e.code);
    }
    const hide = () => {
      if (document.hidden) pause();
    };
    for (let l = 0; l < 4; l++) {
      const p = pads[l];
      p.onpointerdown = (e) => {
        e.preventDefault();
        p.setPointerCapture(e.pointerId);
        down(l, e.pointerId);
      };
      p.onpointerup = p.onpointercancel = p.onlostpointercapture = (e) => up(e.pointerId);
    }
    const highway = q('.highway');
    highway.onpointerdown = (e) => {
      e.preventDefault();
      const rect = highway.getBoundingClientRect(),
        l = B.clamp(Math.floor(((e.clientX - rect.left) / rect.width) * 4), 0, 3);
      highway.setPointerCapture(e.pointerId);
      down(l, e.pointerId);
    };
    highway.onpointerup =
      highway.onpointercancel =
      highway.onlostpointercapture =
        (e) => up(e.pointerId);
    q('#pause').onclick = pause;
    q('#resume').onclick = resume;
    q('#leave').onclick = exit;
    if (practice)
      q('#review').onclick = () => {
        active = false;
        if (!previousLap) R.advance(r, r.end + rate);
        finish(previousLap ?? R.result(r));
      };
    window.addEventListener('keydown', keydown);
    window.addEventListener('keyup', keyup);
    window.addEventListener('blur', pause);
    window.addEventListener('kasetsesdurdu', pause);
    document.addEventListener('visibilitychange', hide);
    rewind(r.start, 4);
    frame();
    return () => {
      active = false;
      cancelAnimationFrame(raf);
      S.reset();
      window.removeEventListener('keydown', keydown);
      window.removeEventListener('keyup', keyup);
      window.removeEventListener('blur', pause);
      window.removeEventListener('kasetsesdurdu', pause);
      document.removeEventListener('visibilitychange', hide);
    };
  }
  return { mount };
})();
