(() => {
  const { byId, readRecord, saveRecord } = Starlit;
  const songs = [
    {
      bpm: 96, root: 50, voice: 'triangle', scale: [0, 3, 7, 10],
      measures: ['a.s.d.s.', 'a...d.s.', 'a.s.d.s.', 's.a.d...', 'd.s.a.s.', 'a.d.s...', 'a.s.d.a.', 's...x...'],
    },
    {
      bpm: 116, root: 55, voice: 'sine', scale: [0, 2, 5, 7],
      measures: ['a.sad.s.', 'd.sda.s.', 'a..sa.d.', 'd.sa..s.', 'y...d.sa', 'd.z.a.s.', 'a.sad.sd', 'a.d.s.y.','a.ssdd.a', 's.a.x...'],
    },
    {
      bpm: 138, root: 47, voice: 'triangle', scale: [0, 2, 3, 7],
      measures: ['a.sad.sa', 'd.sad.sd', 'a.ads.ds', 'y.sdz.as', 'x..da.ds', 's.ads.ad', 'a.zas.dy', 'd.sa.dxs', 'a.sadasd', 'd.sadsda', 'z.sxy.sd', 'a.sd.x..'],
    },
  ];
  const laneMapping = { a: [0], s: [1], d: [2], x: [0, 2], y: [0, 1], z: [1, 2] };
  const keyCodes = { KeyA: 0, KeyS: 1, KeyD: 2, KeyJ: 0, KeyK: 1, KeyL: 2 };
  const laneColors = ['#ffb694', '#94e8d2', '#d4b1ff'];
  const glyphs = ['▲', '●', '◆'];
  const limits = [{ perfect: .062, good: .132 }, { perfect: .104, good: .205 }];
  const pitch = midi => 440 * 2 ** ((midi - 69) / 12);
  const select = byId('song');
  const difficulty = byId('difficulty');
  const canvas = byId('lanes');
  const ctx = canvas.getContext('2d');
  const ui = Object.fromEntries(['score', 'combo', 'accuracy', 'best', 'overlay', 'title', 'summary', 'action', 'progress', 'feedback', 'pause', 'sound'].map(id => [id, byId(id)]));
  const pads = [...document.querySelectorAll('[data-lane]')];
  const recordKey = () => 'tempo:' + select.selectedIndex + ':' + difficulty.selectedIndex;
  let song, chart, audioEvents, beat, duration, score, combo, bestCombo, perfect, good, missed, record;
  let judgments, slices, feedback, cue, playhead, anchor, mode, noteStart, hitWindow;
  let soundOn = true;
  let audio, bus, audioIndex;
  let animation;

  function arrange() {
    const notes = [];
    const events = [];
    for (const [measure, pattern] of song.measures.entries()) {
      const base = song.root + [0, -2, -5, -3][measure % 4];
      for (const [division, symbol] of [...pattern].entries()) {
        const time = (measure * 4 + division / 2) * beat;
        const lanes = laneMapping[symbol] ?? [];
        for (const lane of lanes) {
          notes.push({ lane, time, state: 'ready' });
          events.push({ time, frequency: pitch(base + 12 + song.scale[lane + (division % 2)]), decay: beat * .46, volume: .072, voice: song.voice });
        }
        if (division % 2 === 0) {
          events.push({ time, frequency: pitch(base + (division % 4 === 0 ? 0 : 7)), decay: beat * .64, volume: .09, voice: 'sine' });
          events.push({ time, frequency: division % 4 === 0 ? 119 : 206, end: division % 4 === 0 ? 42 : 105, decay: .11, volume: .18, voice: 'sine' });
        } else {
          events.push({ time, frequency: 1320, end: 600, decay: .042, volume: .018, voice: 'square' });
        }
      }
    }
    for (let i = 3; i > 0; i--) {
      events.push({ time: -i * beat, frequency: i === 1 ? 630 : 440, decay: .12, volume: .11, voice: 'sine' });
    }
    return { notes, events: events.sort((a, b) => a.time - b.time) };
  }

  function stopAudio() {
    if (!bus) return;
    bus.disconnect();
    bus = null;
  }

  function startAudio() {
    stopAudio();
    const Sound = window.AudioContext || window.webkitAudioContext;
    if (!soundOn || !Sound) return;
    try {
      audio ??= new Sound();
      audio.resume().catch(() => {});
      bus = audio.createGain();
      bus.gain.value = .59;
      bus.connect(audio.destination);
      audioIndex = audioEvents.findIndex(note => note.time >= playhead - .025);
      if (audioIndex < 0) audioIndex = audioEvents.length;
    } catch {
      stopAudio();
    }
  }

  function scheduleAudio() {
    if (!bus || audio.state !== 'running') return;
    while (audioIndex < audioEvents.length && audioEvents[audioIndex].time <= playhead + .09) {
      const note = audioEvents[audioIndex++];
      if (note.time < playhead - .055) continue;
      const at = audio.currentTime + Math.max(0, note.time - playhead);
      const oscillator = audio.createOscillator();
      const envelope = audio.createGain();
      oscillator.type = note.voice;
      oscillator.frequency.setValueAtTime(note.frequency, at);
      if (note.end) oscillator.frequency.exponentialRampToValueAtTime(note.end, at + note.decay);
      envelope.gain.setValueAtTime(.001, at);
      envelope.gain.exponentialRampToValueAtTime(note.volume, at + .012);
      envelope.gain.exponentialRampToValueAtTime(.001, at + note.decay);
      oscillator.connect(envelope).connect(bus);
      oscillator.start(at);
      oscillator.stop(at + note.decay + .01);
    }
  }

  function setText(node, text) {
    if (node.textContent !== String(text)) node.textContent = text;
  }

  function accuracy() {
    const judged = perfect + good + missed;
    return judged ? Math.round((perfect + good * .6) / judged * 100) : null;
  }

  function refresh(message = feedback) {
    setText(ui.score, score);
    setText(ui.combo, combo ? combo + '×' : '—');
    setText(ui.accuracy, accuracy() === null ? '—' : '%' + accuracy());
    setText(ui.best, record ?? '—');
    setText(ui.feedback, message);
    feedback = message;
    ui.progress.value = Math.max(0, Math.min(1, playhead / duration));
    ui.pause.disabled = mode !== 'playing' && mode !== 'paused';
    setText(ui.pause, mode === 'paused' ? 'Devam et' : 'Duraklat');
    for (const [index, pad] of pads.entries()) {
      pad.disabled = mode !== 'playing';
      const active = judgments[index]?.until > playhead;
      if (pad.dataset.active !== String(active)) pad.dataset.active = String(active);
    }
  }

  function overlay(title, summary, action, focus = false) {
    ui.title.textContent = title;
    ui.summary.textContent = summary;
    ui.action.textContent = action;
    ui.overlay.hidden = false;
    if (focus) ui.action.focus({ preventScroll: true });
  }

  function prepare() {
    cancelAnimationFrame(animation);
    stopAudio();
    song = songs[select.selectedIndex];
    beat = 60 / song.bpm;
    duration = song.measures.length * beat * 4;
    hitWindow = limits[difficulty.selectedIndex];
    const arrangement = arrange();
    chart = arrangement.notes;
    audioEvents = arrangement.events;
    score = combo = bestCombo = perfect = good = missed = noteStart = 0;
    playhead = -beat * 3;
    cue = 0;
    record = readRecord(recordKey());
    judgments = [null, null, null];
    slices = [[], [], []];
    for (const note of chart) slices[note.lane].push(note);
    mode = 'ready';
    overlay('Konsol hazır', chart.length + ' nota · ' + Math.round(duration) + ' saniye. Başlamadan önce üç vuruş sayılır.', 'Parçayı başlat');
    refresh('Parçayı seç ve çalmaya başla.');
    paint();
  }

  function start() {
    if (mode === 'finished') prepare();
    mode = 'playing';
    anchor = performance.now() - playhead * 1000;
    ui.overlay.hidden = true;
    startAudio();
    refresh('Vuruş çizgisine odaklan.');
    canvas.focus({ preventScroll: true });
    animation = requestAnimationFrame(frame);
  }

  function pause(giveFocus) {
    if (mode !== 'playing') return;
    updateTime(performance.now());
    if (mode !== 'playing') return;
    mode = 'paused';
    cancelAnimationFrame(animation);
    stopAudio();
    overlay('Parça durdu', 'Hazır olduğunda aynı vuruştan devam et.', 'Devam et', giveFocus);
    refresh('Duraklatıldı.');
  }

  function finish() {
    mode = 'finished';
    stopAudio();
    const improvement = record === null || score > record;
    if (improvement) {
      record = score;
      saveRecord(recordKey(), score);
    }
    const detail = perfect + ' kusursuz, ' + good + ' iyi, ' + missed + ' kaçan nota. En uzun seri ' + bestCombo + '.';
    overlay(
      accuracy() >= 90 ? 'Konsol kusursuz!' : 'Parça tamamlandı',
      detail + (improvement && score > 0 ? ' Yeni rekor!' : ''),
      'Tekrar çal',
      true,
    );
    refresh(detail);
    paint();
  }

  function updateTime(now) {
    playhead = (now - anchor) / 1000;
    let dropped = false;
    while (noteStart < chart.length && chart[noteStart].time + hitWindow.good < playhead) {
      const note = chart[noteStart++];
      if (note.state !== 'ready') continue;
      note.state = 'miss';
      judgments[note.lane] = { label: 'Kaçtı', until: playhead + .28, good: false };
      missed++;
      combo = 0;
      dropped = true;
    }
    if (dropped) refresh('Nota kaçtı.');
    if (playhead >= duration + .25) finish();
  }

  function frame(now) {
    if (mode !== 'playing') return;
    updateTime(now);
    if (mode !== 'playing') return;
    scheduleAudio();
    const count = playhead < 0 ? Math.ceil(-playhead / beat) : 0;
    if (count !== cue) {
      cue = count;
      refresh(count ? 'Başlangıç ' + count : 'Başla!');
    } else refresh();
    paint();
    animation = requestAnimationFrame(frame);
  }

  function hit(lane) {
    if (mode !== 'playing') return;
    updateTime(performance.now());
    if (mode !== 'playing' || playhead < -hitWindow.good) return;
    let note;
    let nearest = hitWindow.good;
    for (const candidate of slices[lane]) {
      if (candidate.time > playhead + hitWindow.good) break;
      if (candidate.state !== 'ready') continue;
      const gap = Math.abs(playhead - candidate.time);
      if (gap <= nearest) {
        note = candidate;
        nearest = gap;
      }
    }
    if (!note) {
      combo = 0;
      judgments[lane] = { label: 'Boş vuruş', until: playhead + .22, good: false };
      refresh('Boş vuruş. Serin sıfırlandı.');
      return;
    }
    note.state = 'hit';
    const strong = nearest <= hitWindow.perfect;
    if (strong) perfect++;
    else good++;
    combo++;
    bestCombo = Math.max(bestCombo, combo);
    score += (strong ? 100 : 60) + Math.min(25, Math.floor(combo / 5) * 5);
    const label = strong ? 'Kusursuz' : 'İyi';
    judgments[lane] = { label, until: playhead + .31, good: true };
    refresh(label + ' vuruş · Seri ' + combo);
  }

  function paint() {
    const strikeY = 387;
    const scrollTravel = beat * 3.5;
    const sky = ctx.createLinearGradient(0, 0, 0, 480);
    sky.addColorStop(0, '#27203e');
    sky.addColorStop(.58, '#1e1c30');
    sky.addColorStop(1, '#281530');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 800, 480);

    for (let i = 0; i < 34; i++) {
      ctx.fillStyle = i % 3 ? '#a56bc626' : '#cfa2f467';
      const x = i * 65 % 800;
      const y = i * 173 % 480;
      if (x < 118 || x > 682) ctx.fillRect(x, y, i % 3 ? 13 : 24, 2);
    }
    for (let lane = 0; lane < 3; lane++) {
      const start = 122 + lane * 186;
      const center = start + 93;
      const color = laneColors[lane];
      ctx.fillStyle = lane % 2 ? '#18172e' : '#21192f';
      ctx.fillRect(start, 0, 184, 480);
      ctx.fillStyle = '#5b466d8b';
      ctx.fillRect(start, 0, 2, 480);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '700 26px system-ui';
      ctx.fillStyle = color;
      ctx.fillText(glyphs[lane], center, 443);

      const first = Math.max(0, Math.ceil((playhead - .5 * beat) / beat));
      ctx.fillStyle = '#8f78a935';
      for (let tick = first; tick * beat < playhead + scrollTravel; tick++) {
        const y = strikeY - (tick * beat - playhead) * strikeY / scrollTravel;
        ctx.fillRect(start + 5, y, 174, tick % 4 === 0 ? 3 : 1);
      }

      const judge = judgments[lane];
      const active = judge?.until > playhead;
      if (active) {
        ctx.fillStyle = judge.good ? color + '31' : '#e3849830';
        ctx.fillRect(start, strikeY - 18, 184, 36);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.strokeRect(start + 16, strikeY - 16, 151, 32);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(start, strikeY);
      ctx.lineTo(start + 184, strikeY);
      ctx.stroke();

      for (const note of slices[lane]) {
        if (note.state !== 'ready') continue;
        const y = strikeY - (note.time - playhead) * strikeY / scrollTravel;
        if (y < -14) break;
        if (y > strikeY + hitWindow.good * strikeY / scrollTravel) continue;
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.roundRect(center - 53, y - 12, 106, 24, 8);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#291e36';
        ctx.font = '700 18px system-ui';
        ctx.fillText(glyphs[lane], center, y);
      }
      if (active) {
        ctx.font = '800 20px system-ui';
        ctx.fillStyle = judge.good ? color : '#ffc0c4';
        ctx.fillText(judge.label, center, strikeY + 30);
      }
    }
    if (mode === 'playing' && playhead < 0) {
      ctx.fillStyle = '#251a3de8';
      ctx.beginPath();
      ctx.arc(400, 190, 66, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#d4b1ff';
      ctx.stroke();
      ctx.fillStyle = '#f4dcff';
      ctx.font = '800 63px system-ui';
      ctx.fillText(String(Math.ceil(-playhead / beat)), 400, 192);
    }
  }

  for (const [lane, pad] of pads.entries()) {
    pad.addEventListener('pointerdown', event => {
      if (event.button === 0) hit(lane);
    });
    pad.addEventListener('click', event => {
      if (event.detail === 0) hit(lane);
    });
  }
  document.addEventListener('keydown', event => {
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.code === 'Escape' && mode === 'playing') {
      event.preventDefault();
      pause(true);
      return;
    }
    if (Object.hasOwn(keyCodes, event.code) && !event.target.matches('select, input')) {
      if (mode === 'playing') event.preventDefault();
      hit(keyCodes[event.code]);
    }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(false); });
  window.addEventListener('blur', () => pause(false));
  ui.action.addEventListener('click', start);
  ui.pause.addEventListener('click', () => mode === 'paused' ? start() : pause(true));
  ui.sound.addEventListener('click', () => {
    soundOn = !soundOn;
    ui.sound.setAttribute('aria-pressed', String(soundOn));
    ui.sound.textContent = soundOn ? 'Ses açık' : 'Ses kapalı';
    if (mode === 'playing' && soundOn) startAudio();
    else stopAudio();
  });
  byId('reset').addEventListener('click', prepare);
  select.addEventListener('change', prepare);
  difficulty.addEventListener('change', prepare);
  prepare();
})();
