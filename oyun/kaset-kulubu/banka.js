'use strict';
const KasetBanka = (() => {
  const kitCode = new Map(),
    trackCode = new Map(),
    kits = new Map(),
    songs = new Map(),
    inFlight = new Map();
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
  const titles = KasetBesteler.flatMap((ep, e) =>
    ep.tracks.map((t, i) => ({
      ...t,
      id: e * 4 + i,
      ep: e,
      index: i,
      album: ep.name,
      genre: ep.genre,
      colors: ep.colors,
    })),
  );
  const names = ['Kick', 'Trampet', 'Hi-hat', 'Vurgu'];
  const keys = ['D', 'F', 'J', 'K'];
  const colors = ['#ff9067', '#fad478', '#82dbc7', '#bca7ff'];
  const levels = ['Isınma', 'Sahne', 'Usta'];
  const num = (n) => String(n).padStart(2, '0');
  const time = (n) => Math.floor(Math.max(0, n) / 60) + ':' + num(Math.floor(Math.max(0, n) % 60));
  const hash = (s) => {
    let h = 2166136261;
    for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return h >>> 0;
  };
  const date = (d = new Date()) =>
    new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'Europe/Istanbul',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(d);
  function load(table, id, url) {
    if (table.has(id)) return Promise.resolve();
    if (inFlight.has(url)) return inFlight.get(url);
    const task = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = url;
      const fail = () => {
        inFlight.delete(url);
        s.remove();
        reject(new Error('Kaset okunamadı.'));
      };
      s.onload = () => (table.has(id) ? resolve() : fail());
      s.onerror = fail;
      document.head.append(s);
    });
    inFlight.set(url, task);
    return task;
  }
  const kit = (id, make) => kitCode.set(id, make);
  const track = (id, bars, make) => trackCode.set(id, { bars, make });
  async function sounds(id) {
    await load(kitCode, id, 'sesler/set-' + num(id + 1) + '.js');
    return readKit(id);
  }
  async function open(id) {
    await Promise.all([
      load(trackCode, id, 'kasetler/yuz-' + num(id + 1) + '.js'),
      sounds(titles[id].ep),
    ]);
    return read(id);
  }
  function readKit(id) {
    if (kits.has(id)) return kits.get(id);
    const samples = [];
    let voice,
      at = 0;
    kitCode.get(id)(
      (hz, length) => {
        voice = { hz, left: new Float32Array(length), right: new Float32Array(length) };
        samples.push(voice);
        at = 0;
      },
      (l, r) => {
        voice.left[at] = l / 32768;
        voice.right[at++] = r / 32768;
      },
    );
    kits.set(id, samples);
    return samples;
  }
  function read(id) {
    if (songs.has(id)) return songs.get(id);
    const meta = titles[id],
      { bars, make } = trackCode.get(id),
      events = [],
      charts = [[], [], []],
      stepTime = 15 / meta.bpm;
    make(
      (step, voice, pitch, level, len) =>
        events.push({
          step,
          t: step * stepTime,
          voice,
          pitch,
          level: level / 100,
          duration: len * stepTime,
        }),
      (difficulty, step, lane, hold) =>
        charts[difficulty].push({
          step,
          t: step * stepTime,
          lane,
          end: (step + hold) * stepTime,
          hold,
        }),
    );
    const song = {
      ...meta,
      events,
      charts,
      stepTime,
      beat: stepTime * 4,
      bars,
      duration: bars * 16 * stepTime,
    };
    songs.set(id, song);
    return song;
  }
  return {
    kit,
    track,
    sounds,
    open,
    read,
    readKit,
    titles,
    names,
    colors,
    keys,
    levels,
    clamp,
    num,
    time,
    date,
    hash,
  };
})();
