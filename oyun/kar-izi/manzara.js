'use strict';
const KarManzara = (() => {
  const { clamp, lerp } = KarAtlas;
  const daylight = [
    [
      [202, 221, 234],
      [249, 251, 247],
      [130, 184, 208],
    ],
    [
      [180, 210, 232],
      [239, 249, 253],
      [105, 171, 206],
    ],
    [
      [205, 189, 205],
      [255, 237, 218],
      [147, 159, 185],
    ],
    [
      [120, 146, 175],
      [197, 219, 230],
      [103, 169, 182],
    ],
  ];
  const scenery = new Map();
  function sprite(kind, variant) {
    const key = kind + ':' + (variant % 12);
    if (!scenery.has(key)) {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 147;
      KayakFigur.prop(c.getContext('2d'), kind, 128, 131, 117, variant % 12);
      scenery.set(key, c);
    }
    return scenery.get(key);
  }
  function poly(c, points, color) {
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) c.lineTo(points[i].x, points[i].y);
    c.closePath();
    c.fill();
  }
  function stroke(c, points, col, width) {
    c.beginPath();
    c.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) c.lineTo(points[i].x, points[i].y);
    c.strokeStyle = col;
    c.lineWidth = width;
    c.stroke();
  }
  function guideX(r, s) {
    let i = 0;
    while (i < r.gates.length && r.gates[i].z < s) i++;
    const from = i ? r.gates[i - 1] : { x: 0, z: 0 },
      to = r.gates[i] || { x: 0, z: r.track.length };
    const t = clamp((s - from.z) / (to.z - from.z || 1), 0, 1);
    return lerp(from.x, to.x, t * t * (3 - 2 * t));
  }
  function render(canvas, r, options = {}, rival = null) {
    const rect = canvas.getBoundingClientRect(),
      w = rect.width,
      h = rect.height;
    if (!w || !h) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.6, 1750 / w);
    if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
    }
    const c = canvas.getContext('2d', { alpha: false });
    c.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
    const mesh = r.mesh,
      line = mesh.line(r.s),
      track = r.track,
      region = track.region;
    const focal = clamp(w * 0.91, h * 0.64, h * 0.97),
      behind = 9.2;
    const yaw = (mesh.line(r.s + 40).center - line.center) / 40 + 0.03 * r.lean;
    const cx = line.center + r.x,
      me = r.surface?.height ?? mesh.surface(r.s, r.x).height;
    const at = (s, x, sample = null, section = null) => {
      const dz = s - r.s,
        z = dz + behind;
      const l = section || mesh.line(s);
      const height = sample ?? mesh.surface(s, x).height;
      const scale = focal / Math.max(0.5, z);
      return {
        x: w * 0.5 + (l.center + x - cx - yaw * dz) * scale,
        y: h * 0.426 + (3.14 + me + (l.drop - line.drop) - track.grade * dz - height) * scale,
        k: scale,
        z,
      };
    };
    KarUfuk.paint(c, w, h, region, track.seed, clamp(yaw * 3, -1, 1));
    const near = r.s - behind + 1.0,
      far = r.s + 244;
    const offsets = [-105, -66, -43, -29, -21, -15, -10, -5, 0, 5, 10, 15, 21, 29, 43, 66, 105];
    function cross(s) {
      const section = mesh.line(s);
      return offsets.map((x) => {
        const actual = Math.abs(x) === 15 ? Math.sign(x) * section.width : x;
        const m = mesh.surface(s, actual);
        return { ...at(s, actual, m.height, section), m };
      });
    }
    const ds = [
      1, 2, 3.4, 5, 7, 9, 11.5, 14.4, 17.5, 21.5, 26, 31.2, 37, 43.5, 51, 59, 68, 79, 91, 105, 121,
      140, 163, 190, 220, 253,
    ];
    let back = cross(far);
    const colors = daylight[region];
    for (let j = ds.length - 2; j >= 0; j--) {
      const d = ds[j],
        s = near + d - 1,
        front = cross(s),
        fog = clamp(d / 320, 0, 0.55);
      for (let i = 0; i < offsets.length - 1; i++) {
        const f = front[i],
          g = front[i + 1],
          b = back[i + 1],
          a = back[i];
        if (Math.max(f.x, g.x, a.x, b.x) < -3 || Math.min(f.x, g.x, a.x, b.x) > w + 3) continue;
        const light = clamp(
          (f.m.light + b.m.light) * 0.5 + 0.14 - (f.m.powder + b.m.powder) * 0.084,
          0,
          1,
        );
        const ice = clamp((f.m.ice + b.m.ice) * 0.36, 0, 0.68);
        const tone = colors[0].map((v, k) =>
          Math.round(
            lerp(lerp(lerp(v, colors[1][k], light), colors[2][k], ice), colors[0][k], fog),
          ),
        );
        const col = 'rgb(' + tone.join(',') + ')';
        poly(c, [a, b, g, f], col);
        // A fine overlapping edge keeps the unbroken snowfield free of tile seams.
        c.lineWidth = 0.6;
        c.strokeStyle = col;
        c.stroke();
      }
      back = front;
    }
    const d0 = Math.floor((r.s - 5) / 8) * 8;
    for (let z = d0 + 176; z >= d0; z -= 8) {
      if (z < 0) continue;
      const a = mesh.line(z);
      for (const side of [-1, 1]) {
        const x = side * (a.width - 0.5);
        const p = at(z, x),
          q = at(z + 7.9, side * (mesh.line(z + 7.9).width - 0.5));
        stroke(
          c,
          [p, q],
          region === 3 ? 'rgba(114,169,192,.70)' : 'rgba(107,155,184,.46)',
          Math.max(0.6, p.k * 0.043),
        );
      }
      if (options.line && z < track.length - 5) {
        const p = at(z, guideX(r, z)),
          q = at(z + 3.7, guideX(r, z + 3.7));
        stroke(
          c,
          [p, q],
          region === 3 ? 'rgba(70,125,147,.74)' : 'rgba(70,139,155,.53)',
          Math.max(1, p.k * 0.083),
        );
      }
      const seed = (Math.abs(z) * 99 + track.seed) % 97;
      const x = (seed % 25) - 12,
        p = at(z, x);
      if (p.z > 2 && p.y < 1.1 * h) {
        const ice = mesh.surface(z, x).ice;
        stroke(
          c,
          [p, at(z + 2.5, x + 0.04)],
          ice > 0.34 ? 'rgba(251,255,255,.72)' : 'rgba(135,160,181,.31)',
          Math.max(0.6, p.k * 0.026),
        );
        if (ice > 0.34)
          stroke(
            c,
            [at(z + 0.5, x + 0.24), at(z + 4, x + 0.48)],
            'rgba(241,255,255,.62)',
            Math.max(1, p.k * 0.047),
          );
      }
    }
    const history = r.ink;
    for (let i = 1; i < history.length; i++) {
      const a = history[i - 1],
        b = history[i];
      if (a.s < r.s - behind + 1 || b.s > r.s + 0.2) continue;
      for (const side of [-1, 1]) {
        const p = at(a.s, a.x + side * 0.19),
          q = at(b.s, b.x + side * 0.19);
        stroke(
          c,
          [p, q],
          region === 3 ? 'rgba(88,114,150,.59)' : 'rgba(140,165,187,.61)',
          Math.max(1, q.k * 0.052),
        );
      }
    }
    const list = [];
    for (const o of r.objects) {
      if (o.z > r.s + 222) break;
      if (o.z > r.s - behind + 1.9) list.push({ ...o, type: 'prop' });
    }
    for (
      let iz = Math.max(0, Math.floor((r.s - 6) / 26));
      iz * 26 < Math.min(r.s + 165, track.length);
      iz++
    ) {
      for (const side of [-1, 1])
        list.push({ z: iz * 26, x: side * (mesh.line(iz * 26).width + 0.35), type: 'pole', side });
    }
    r.gates.forEach((g, i) => {
      if (g.z > r.s - behind + 1.9 && g.z < r.s + 190)
        for (const side of [-1, 1])
          list.push({ z: g.z, x: g.x + (side * g.w) / 2, type: 'gate', i, side });
    });
    if (track.length < r.s + 220)
      list.push({ z: track.length, x: 0, type: 'prop', kind: 'finish', size: 12.2, variant: 0 });
    if (
      rival &&
      Math.abs(rival.s - r.s) < 110 &&
      rival.s > r.s - behind + 2 &&
      (Math.abs(rival.x - r.x) > 0.38 || Math.abs(rival.s - r.s) > 1.3)
    )
      list.push({ z: rival.s, x: rival.x, type: 'ghost' });
    list.push({ z: r.s, x: r.x, type: 'skier' });
    list.sort((a, b) => b.z - a.z);
    for (const o of list) {
      const p = at(o.z, o.x),
        k = p.k;
      if (p.z < 1.8 || p.x < -k * 13 || p.x > w + k * 13) continue;
      if (o.type === 'pole') {
        stroke(
          c,
          [p, { x: p.x, y: p.y - 0.98 * k }],
          o.side < 0 ? '#5d8498' : '#bd776e',
          Math.max(1, 0.052 * k),
        );
      } else if (o.type === 'prop') {
        const size = o.size * k;
        if (size < 1.8) continue;
        if (o.z > r.s + 65) {
          c.globalAlpha = clamp(1 - (o.z - r.s - 65) / 380, 0.62, 1);
        }
        const im = sprite(o.kind, o.variant);
        c.drawImage(
          im,
          p.x - (size * 128) / 117,
          p.y - (size * 131) / 117,
          (size * 256) / 117,
          (size * 147) / 117,
        );
        c.globalAlpha = 1;
      } else if (o.type === 'gate') {
        const side = o.side,
          high = 2.25 * k,
          col = o.i % 2 ? '#116993' : '#cd4436',
          light = o.i % 2 ? '#8acee3' : '#ff9c73';
        stroke(
          c,
          [p, { x: p.x + high * 0.6, y: p.y + high * 0.066 }],
          'rgba(73,98,127,.30)',
          Math.max(1, k * 0.093),
        );
        stroke(c, [p, { x: p.x, y: p.y - high }], col, Math.max(1.3, k * 0.092));
        const banner = [
          { x: p.x, y: p.y - high },
          { x: p.x + side * k * 0.85, y: p.y - high + k * 0.09 },
          { x: p.x + side * k * 0.83, y: p.y - high + k * 0.76 },
          { x: p.x, y: p.y - high + k * 0.66 },
        ];
        poly(c, banner, col);
        stroke(c, [banner[0], banner[1]], light, Math.max(1, k * 0.055));
      } else if (o.type === 'ghost') {
        KayakFigur.skier(c, p.x, p.y, k * 2.08, rival.lean, rival.tuck, 0, r.t * 4, true);
      } else {
        const edge = Math.max(Math.abs(r.lean), r.brake * 0.9, r.skid);
        if (edge > 0.13) {
          const spray = r.lean > 0 ? -1 : 1;
          for (let i = 0; i < 15; i++) {
            const a = (r.t * (1.8 + (i % 3) * 0.21) + i * 0.173) % 1,
              width = (0.25 + (i % 4) * 0.093) * k;
            c.globalAlpha = (1 - a) * edge * 0.74;
            c.fillStyle = i % 4 ? '#fffdf8' : '#c3d9e7';
            c.beginPath();
            c.ellipse(
              p.x + spray * (0.38 * k + a * width * (1 + (i % 4))),
              p.y + k * (0.16 + a * 0.27) - k * Math.sin(a * Math.PI) * 0.28,
              Math.max(0.65, (1 - a) * k * 0.075),
              Math.max(0.55, (1 - a) * k * 0.045),
              0,
              0,
              Math.PI * 2,
            );
            c.fill();
          }
          c.globalAlpha = 1;
        }
        KayakFigur.skier(c, p.x, p.y, k * 2.08, r.lean, r.tuck, r.brake, r.t * 5 + r.s * 0.03);
      }
    }
  }
  return { render, guideX };
})();
