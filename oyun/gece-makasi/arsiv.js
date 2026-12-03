'use strict';
const MakasArsiv = (() => {
  const chunks = new Map(),
    jobs = new Map(),
    loading = new Map(),
    done = new Set();
  function kume(id, fn) {
    chunks.set(id, fn);
  }
  function ekle(id, yard, start, phase, trains, path) {
    jobs.set(id, {
      key: 'a' + id,
      index: id,
      yard,
      start,
      phase,
      name: 'Sefer defteri ' + String(id).padStart(4, '0'),
      brief:
        'Bu gecenin hareket ve varış saatleri tarifede. Örnek vardiyayı sonuç ekranından izleyebilirsin.',
      trains: trains.map(([entry, target, type, ready, depart, due]) => ({
        entry,
        target,
        type,
        ready,
        depart,
        due,
      })),
      path,
      limit: path.length + 12,
    });
  }
  async function al(id) {
    if (!Number.isInteger(id) || id < 1 || id > MakasDizin.total)
      throw Error('Geçersiz defter numarası');
    const group = Math.floor((id - 1) / MakasDizin.size);
    if (!chunks.has(group)) {
      if (!loading.has(group))
        loading.set(
          group,
          new Promise((resolve, reject) => {
            const s = document.createElement('script');
            s.src = 'arsiv/defter-' + String(group + 1).padStart(3, '0') + '.js';
            s.onload = () => {
              if (chunks.has(group)) resolve();
              else reject(Error('Defter okunamadı'));
            };
            s.onerror = () => reject(Error('Defter açılamadı'));
            document.head.append(s);
          }).finally(() => loading.delete(group)),
        );
      await loading.get(group);
    }
    if (!done.has(group)) {
      chunks.get(group)();
      done.add(group);
    }
    return jobs.get(id);
  }
  function today(date = new Date()) {
    const ds = new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'Europe/Istanbul',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date);
    const days = Math.floor((Date.parse(ds + 'T00:00:00Z') - Date.UTC(2026, 0, 1)) / 86400000);
    return (((days % MakasDizin.total) + MakasDizin.total) % MakasDizin.total) + 1;
  }
  return { kume, ekle, al, today };
})();
