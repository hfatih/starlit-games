'use strict';
const YelAtlas = (() => {
  const builders = new Map(),
    charts = new Map(),
    pending = new Map();
  function register(id, meta, make) {
    builders.set(id, { meta, make });
  }
  function open(id) {
    if (charts.has(id)) return Promise.resolve(charts.get(id));
    if (builders.has(id)) return Promise.resolve(read(id));
    if (pending.has(id)) return pending.get(id);
    const promise = new Promise((resolve, reject) => {
      const el = document.createElement('script');
      el.src = 'atlas/harita-' + String(id + 1).padStart(2, '0') + '.js';
      const fail = () => {
        pending.delete(id);
        el.remove();
        reject(new Error('Harita yüklenemedi.'));
      };
      el.onerror = fail;
      el.onload = () => {
        if (builders.has(id)) resolve(read(id));
        else fail();
      };
      document.head.append(el);
    });
    pending.set(id, promise);
    return promise;
  }
  function read(id) {
    if (charts.has(id)) return charts.get(id);
    const { meta, make } = builders.get(id),
      chart = { ...meta, id, region: Math.floor(id / 4) };
    const size = meta.w * meta.h,
      depth = new Int16Array(size),
      current = new Int8Array(size);
    const routes = Array.from({ length: meta.ports.length + 1 }, () => ({
      dir: new Int8Array(size * 6).fill(-1),
      eta: new Uint16Array(size * 6).fill(65535),
    }));
    let cellIndex = 0,
      scan = null,
      ix = 0;
    const scans = [];
    make(
      (cm, flow) => {
        depth[cellIndex] = cm;
        current[cellIndex++] = flow;
      },
      (goal, pos, phase, dir, cost) => {
        const k = YelDeniz.stateKey(pos, phase);
        routes[goal].dir[k] = dir;
        routes[goal].eta[k] = cost;
      },
      (n) => {
        scan = { height: new Int16Array(n), tone: new Uint8Array(n) };
        scans.push(scan);
        ix = 0;
      },
      (cm, tone) => {
        scan.height[ix] = cm;
        scan.tone[ix++] = tone;
      },
    );
    function sample(x, y) {
      const nx = YelDeniz.clamp((x + 1) / (meta.w + 1.7), 0, 0.999999),
        ny = YelDeniz.clamp((y + 1) / (meta.h * 0.8660254 + 1.28), 0, 0.999999);
      const ky = ny * (scans.length - 1),
        iy = Math.floor(ky),
        fy = ky - iy,
        a = scans[iy],
        b = scans[iy + 1];
      const ax = nx * (a.height.length - 1),
        ai = Math.floor(ax),
        af = ax - ai;
      const bx = nx * (b.height.length - 1),
        bi = Math.floor(bx),
        bf = bx - bi;
      return [
        YelDeniz.lerp(
          YelDeniz.lerp(a.height[ai], a.height[ai + 1], af),
          YelDeniz.lerp(b.height[bi], b.height[bi + 1], bf),
          fy,
        ),
        YelDeniz.lerp(
          YelDeniz.lerp(a.tone[ai], a.tone[ai + 1], af),
          YelDeniz.lerp(b.tone[bi], b.tone[bi + 1], bf),
          fy,
        ),
      ];
    }
    Object.assign(chart, {
      depth,
      current,
      routes,
      scans,
      sample,
      targets: [...meta.ports, meta.bottle],
    });
    for (const [i, p] of chart.targets.entries())
      for (let phase = 0; phase < 6; phase++) routes[i].eta[p * 6 + phase] = 0;
    if (charts.size >= 4) charts.delete(charts.keys().next().value);
    charts.set(id, chart);
    return chart;
  }
  return { register, open, read };
})();
