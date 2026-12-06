'use strict';
const EnkazKilavuz = (() => {
  const policies = new Map(),
    pending = new Map(),
    cuts = [0, 18, 40, 78, 138, 230, 385, 650, 1600],
    clamp = EnkazVeri.clamp,
    out = new Float64Array(3);
  function define(profile, slab, fn) {
    policies.set(profile * 8 + slab, fn);
  }
  const file = (p, s) => 'kontrol/ucus-' + p + '-' + s + '.js';
  async function ready(p) {
    await Promise.all(
      Array.from({ length: 8 }, (_, s) => {
        const id = p * 8 + s;
        if (policies.has(id)) return;
        if (pending.has(id)) return pending.get(id);
        const job = new Promise((yes, no) => {
          const el = document.createElement('script'),
            embedded = document.getElementById('ucus-' + p + '-' + s);
          if (embedded) {
            el.text = embedded.textContent;
            document.head.append(el);
            el.remove();
            if (!policies.has(id)) {
              no(Error('Gömülü uçuş yordamı okunamadı'));
              return;
            }
            embedded.remove();
            yes();
            return;
          }
          el.src = file(p, s);
          el.onload = () => (policies.has(id) ? yes() : no(Error('Uçuş yordamı eksik')));
          el.onerror = () => no(Error('Uçuş yordamı yüklenemedi'));
          document.head.append(el);
        }).finally(() => pending.delete(id));
        pending.set(id, job);
        return job;
      }),
    );
  }
  function axis(profile, delta, velocity, relative, slip, field) {
    const sign = delta < 0 ? -1 : 1,
      range = Math.min(1599.99, Math.abs(delta)),
      slab = cuts.findIndex((c, i) => i && range < c) - 1,
      fn = policies.get(profile * 8 + slab);
    if (!fn) throw Error('Uçuş bilgisayarı hazır değil');
    fn(
      range / 1600,
      clamp((sign * velocity) / 265, -1, 1),
      clamp((sign * relative) / 132, -1, 1),
      clamp((sign * slip) / 160, -1, 1),
      clamp((sign * field) / 32, -1, 1),
      out,
    );
    return {
      thrust: sign * clamp(out[0], -1, 1),
      speed: sign * 265 * clamp(out[1], -1.2, 1.2),
      risk: clamp(out[2], 0, 1),
    };
  }
  return { define, ready, axis };
})();
