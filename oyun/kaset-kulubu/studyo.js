'use strict';
const KasetStudyo = (() => {
  const kits = KasetBesteler,
    B = KasetBanka,
    S = KasetSes,
    K = KasetKayit;
  function blank() {
    return {
      name: 'İlk döngüm',
      ep: 0,
      bpm: 105,
      swing: 0,
      grid: ['2000100020001000', '0000200000002000', '1010101010101010', '0000000100000010'].map(
        (s) => Array.from(s, Number),
      ),
    };
  }
  function clean(value) {
    const d = blank();
    if (!value || typeof value !== 'object') return d;
    d.name = typeof value.name === 'string' ? value.name.slice(0, 40) : d.name;
    for (const [k, min, max] of [
      ['ep', 0, 5],
      ['bpm', 65, 175],
      ['swing', 0, 45],
    ])
      if (Number.isFinite(value[k])) d[k] = B.clamp(Math.round(value[k]), min, max);
    if (
      Array.isArray(value.grid) &&
      value.grid.length === 4 &&
      value.grid.every((row) => Array.isArray(row) && row.length === 16)
    )
      d.grid = value.grid.map((row) => row.map((x) => ([1, 2].includes(x) ? x : 0)));
    return d;
  }
  const offset = (i, p) => ((i + (i % 2 ? p.swing / 100 : 0)) * 15) / p.bpm;
  function wav(pattern, samples) {
    const p = clean(pattern),
      rate = 32000,
      frames = Math.ceil(offset(64, p) * rate);
    const channels = [new Float32Array(frames), new Float32Array(frames)];
    for (let step = 0; step < 64; step++)
      for (let lane = 0; lane < 4; lane++) {
        const hit = p.grid[lane][step % 16];
        if (!hit) continue;
        const s = samples[lane],
          start = Math.round(offset(step, p) * rate),
          len = Math.ceil((s.left.length * rate) / s.hz);
        for (let i = 0; i < len; i++) {
          const at = (i * s.hz) / rate,
            j = Math.floor(at),
            f = at - j,
            target = (start + i) % frames;
          for (let c = 0; c < 2; c++) {
            const data = c ? s.right : s.left;
            channels[c][target] +=
              (data[j] * (1 - f) + (data[j + 1] ?? 0) * f) * (hit === 2 ? 0.91 : 0.61);
          }
        }
      }
    const data = new ArrayBuffer(44 + frames * 4),
      v = new DataView(data);
    const str = (at, s) => {
      for (let j = 0; j < s.length; j++) v.setUint8(at + j, s.charCodeAt(j));
    };
    str(0, 'RIFF');
    v.setUint32(4, 36 + frames * 4, true);
    str(8, 'WAVE');
    str(12, 'fmt ');
    v.setUint32(16, 16, true);
    v.setUint16(20, 1, true);
    v.setUint16(22, 2, true);
    v.setUint32(24, rate, true);
    v.setUint32(28, rate * 4, true);
    v.setUint16(32, 4, true);
    v.setUint16(34, 16, true);
    str(36, 'data');
    v.setUint32(40, frames * 4, true);
    for (let i = 0; i < frames; i++)
      for (let c = 0; c < 2; c++)
        v.setInt16(44 + i * 4 + c * 2, Math.round(Math.tanh(channels[c][i]) * 32767), true);
    return data;
  }
  function mount(el, notify) {
    let p = clean(K.get('taslak', null)),
      slot = 0,
      active = true,
      playing = false,
      token = 0,
      timer = null,
      origin = 0,
      next = 0,
      lit = -1;
    const sel = (s) => el.querySelector(s),
      each = (s, f) => el.querySelectorAll(s).forEach(f);
    function store() {
      K.set('taslak', p);
    }
    function highlight(i) {
      if (i === lit) return;
      each('.current', (x) => x.classList.remove('current'));
      if (i >= 0) each('[data-step="' + i + '"]', (x) => x.classList.add('current'));
      lit = i;
    }
    function stop() {
      token++;
      playing = false;
      clearInterval(timer);
      timer = null;
      highlight(-1);
      S.reset();
      if (sel('#loopplay')) sel('#loopplay').textContent = '▶ Döngüyü çal';
    }
    function tick() {
      if (!playing) return;
      const now = S.now(),
        limit = now + 0.13;
      while (origin + offset(next, p) < limit) {
        const when = origin + offset(next, p);
        if (when >= now - 0.07)
          for (let l = 0; l < 4; l++) {
            const hit = p.grid[l][next % 16];
            if (hit) S.drum(p.ep, l, when, hit === 2 ? 0.91 : 0.61);
          }
        next++;
      }
      if (now >= origin) {
        let s = Math.max(0, Math.floor(((now - origin) * p.bpm) / 15));
        if (origin + offset(s, p) > now) s--;
        highlight((s + 16) % 16);
      }
    }
    async function start() {
      const request = ++token;
      try {
        await Promise.all([S.unlock(), B.sounds(p.ep)]);
        if (!active || request !== token) return;
        S.reset();
        origin = S.now() + 0.04;
        next = 0;
        playing = true;
        sel('#loopplay').textContent = '■ Durdur';
        tick();
        timer = setInterval(tick, 24);
      } catch {
        if (active) notify('Davul seti yüklenemedi. Tekrar dene.');
      }
    }
    function cell(btn) {
      const l = +btn.dataset.lane,
        i = +btn.dataset.step,
        v = p.grid[l][i];
      btn.classList.toggle('on', v === 1);
      btn.classList.toggle('accent', v === 2);
      btn.textContent = ['', '•', '◆'][v];
      btn.setAttribute(
        'aria-label',
        B.names[l] + ', adım ' + (i + 1) + ', ' + ['sus', 'vuruş', 'vurgu'][v],
      );
    }
    function draw() {
      el.innerHTML =
        '<div class="subhead"><p class="eyebrow">KAYIT ODASI</p><h2>Ritim stüdyosu</h2><p>Bir kareye dokunarak sus, vuruş ve vurgu arasında geç. Her dört sütun bir vuruş sürer.</p></div><div class="sheet"><div class="fields"><label>Kayıt adı<input id="loopname" class="studio-name" maxlength="40"></label><label>Davul seti<select id="kit">' +
        kits.map((e, i) => '<option value="' + i + '">' + e.name + '</option>').join('') +
        '</select></label><label>Tempo (BPM)<input type="number" id="tempo" min="65" max="175"></label><label>Swing<select id="swing">' +
        [0, 15, 30, 45].map((n) => '<option value="' + n + '">%' + n + '</option>').join('') +
        '</select></label></div><div class="studio-grid" aria-label="On altı adımlı davul düzeni"><div class="beat-row ticks"><span></span>' +
        Array.from(
          { length: 16 },
          (_, i) => '<span>' + (i % 4 === 0 ? 1 + i / 4 : '·') + '</span>',
        ).join('') +
        '</div>' +
        B.names
          .map(
            (n, l) =>
              '<div class="beat-row"><strong>' +
              n +
              '</strong>' +
              Array.from(
                { length: 16 },
                (_, i) =>
                  '<button class="step" style="--c:' +
                  B.colors[l] +
                  '" data-lane="' +
                  l +
                  '" data-step="' +
                  i +
                  '"></button>',
              ).join('') +
              '</div>',
          )
          .join('') +
        '</div><div class="actions"><button class="primary" id="loopplay">▶ Döngüyü çal</button><button id="wave">WAV indir</button></div></div><div class="sheet"><h3>Kayıt çekmecesi</h3><div class="fields"><label>Kaset yuvası<select id="slot"></select></label><button id="save">Yuvaya kaydet</button><button id="restore">Yuvadan yükle</button></div><p class="hint" style="margin-top:12px">WAV dosyası, döngünün dört ölçülük stereo kaydıdır.</p></div>';
      sel('#loopname').value = p.name;
      sel('#tempo').value = p.bpm;
      sel('#kit').value = p.ep;
      sel('#swing').value = p.swing;
      each('.step', cell);
      const slots = sel('#slot');
      for (let i = 0; i < 4; i++) {
        const x = K.get('yuva.' + i, null);
        slots.add(new Option(i + 1 + ' · ' + (x ? clean(x).name || 'İsimsiz' : 'Boş'), i));
      }
      slots.value = slot;
      sel('#restore').disabled = !K.get('yuva.' + slot, null);
      slots.onchange = () => {
        slot = +slots.value;
        sel('#restore').disabled = !K.get('yuva.' + slot, null);
      };
      sel('#loopname').oninput = (e) => {
        p.name = e.target.value;
        store();
      };
      for (const [id, key] of [
        ['#kit', 'ep'],
        ['#tempo', 'bpm'],
        ['#swing', 'swing'],
      ])
        sel(id).onchange = async (e) => {
          const resume = playing;
          stop();
          p = clean({ ...p, [key]: Number(e.target.value) });
          e.target.value = p[key];
          store();
          if (resume) await start();
        };
      each(
        '.step',
        (btn) =>
          (btn.onclick = async () => {
            const lane = +btn.dataset.lane,
              i = +btn.dataset.step;
            p.grid[lane][i] = (p.grid[lane][i] + 1) % 3;
            cell(btn);
            store();
            if (!playing && p.grid[lane][i]) {
              const which = p.ep;
              try {
                await Promise.all([S.unlock(), B.sounds(which)]);
                if (active && !playing && p.ep === which)
                  S.drum(which, lane, S.now(), p.grid[lane][i] === 2 ? 0.91 : 0.61);
              } catch {
                notify('Ses yüklenemedi.');
              }
            }
          }),
      );
      sel('#loopplay').onclick = () => (playing ? stop() : start());
      sel('#save').onclick = () => {
        stop();
        const ok = K.set('yuva.' + slot, p);
        draw();
        notify(ok ? 'Döngü yuvaya kaydedildi.' : 'Tarayıcı kayıt alanı kullanılamıyor.');
      };
      sel('#restore').onclick = () => {
        const saved = K.get('yuva.' + slot, null);
        if (saved) {
          stop();
          p = clean(saved);
          store();
          draw();
          notify('Kaset yüklendi.');
        }
      };
      sel('#wave').onclick = async () => {
        const snapshot = clean(p),
          btn = sel('#wave');
        btn.disabled = true;
        try {
          const samples = await B.sounds(snapshot.ep);
          if (!active) return;
          const url = URL.createObjectURL(
              new Blob([wav(snapshot, samples)], { type: 'audio/wav' }),
            ),
            a = document.createElement('a');
          a.href = url;
          a.download = (snapshot.name.trim() || 'Kaset Kulübü') + '.wav';
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 3000);
          notify('Stereo WAV dosyası hazır.');
        } catch {
          notify('WAV hazırlanamadı.');
        } finally {
          btn.disabled = false;
        }
      };
    }
    draw();
    const hidden = () => {
      if (document.hidden) stop();
    };
    window.addEventListener('kasetsesdurdu', stop);
    document.addEventListener('visibilitychange', hidden);
    return () => {
      active = false;
      stop();
      window.removeEventListener('kasetsesdurdu', stop);
      document.removeEventListener('visibilitychange', hidden);
    };
  }
  return { mount, wav, blank, clean, offset };
})();
