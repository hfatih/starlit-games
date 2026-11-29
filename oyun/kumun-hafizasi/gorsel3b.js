import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const tau = Math.PI * 2;
const K = () => globalThis.RasatModel;
const axis = new T.Vector3(0, 1, 0);
function random(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
export class Sahne {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new T.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    });
    this.renderer.setClearColor(0, 0);
    this.renderer.outputColorSpace = T.SRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = T.PCFSoftShadowMap;
    this.camera = new T.OrthographicCamera(-7, 7, 5, -5, 0.1, 65);
    this.camera.position.set(12, 13, 16);
    this.camera.lookAt(0, 0, 0);
    this.camera.updateMatrixWorld();
    this.ray = new T.Raycaster();
    this.plane = new T.Plane(new T.Vector3(0, 1, 0), -0.08);
    this.pt = new T.Vector3();
    this.w = 0;
    this.h = 0;
    this.geos = new Map();
    this.time = 0;
  }
  geometry(k, fn) {
    if (!this.geos.has(k)) this.geos.set(k, fn());
    return this.geos.get(k);
  }
  material(col, glow = 0, metal = 0, rough = 0.72) {
    const key = [col, glow, metal, rough].join(':');
    if (this.mats.has(key)) return this.mats.get(key);
    const m = new T.MeshStandardMaterial({
      color: col,
      emissive: glow,
      emissiveIntensity: 0.48,
      roughness: rough,
      metalness: metal,
    });
    this.mats.set(key, m);
    return m;
  }
  group(parent, x = 0, y = 0, z = 0) {
    const o = new T.Group();
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  }
  mesh(parent, geo, mat, x, y, z, sx = 1, sy = 1, sz = 1) {
    const o = new T.Mesh(geo, mat);
    o.position.set(x, y, z);
    o.scale.set(sx, sy, sz);
    o.castShadow = true;
    o.receiveShadow = true;
    parent.add(o);
    return o;
  }
  box(p, m, x, y, z, sx, sy, sz) {
    return this.mesh(
      p,
      this.geometry('box', () => new T.BoxGeometry(1, 1, 1)),
      m,
      x,
      y,
      z,
      sx,
      sy,
      sz,
    );
  }
  tube(p, m, x, y, z, top, bot, h, n = 12) {
    return this.mesh(
      p,
      this.geometry('c' + [top, bot, h, n].join(','), () => new T.CylinderGeometry(top, bot, h, n)),
      m,
      x,
      y,
      z,
    );
  }
  orb(p, m, x, y, z, r) {
    return this.mesh(
      p,
      this.geometry('sphere', () => new T.SphereGeometry(1, 12, 8)),
      m,
      x,
      y,
      z,
      r,
      r,
      r,
    );
  }
  ring(p, m, x, y, z, r, th, plane = true, arc = tau) {
    const o = this.mesh(
      p,
      this.geometry('t' + [r, th, arc].join(','), () => new T.TorusGeometry(r, th, 6, 32, arc)),
      m,
      x,
      y,
      z,
    );
    if (plane) o.rotation.x = Math.PI / 2;
    return o;
  }
  rod(p, m, x, y, z, xx, yy, zz, r = 0.018) {
    const a = new T.Vector3(xx - x, yy - y, zz - z),
      len = a.length();
    if (!len) return;
    const o = this.mesh(
      p,
      this.geometry('rod', () => new T.CylinderGeometry(1, 1, 1, 6)),
      m,
      (x + xx) / 2,
      (y + yy) / 2,
      (z + zz) / 2,
      r,
      len,
      r,
    );
    o.quaternion.setFromUnitVectors(axis, a.normalize());
    return o;
  }
  pack(root) {
    root.updateWorldMatrix(true, true);
    const inverse = root.matrixWorld.clone().invert(),
      batches = new Map();
    root.traverse((o) => {
      if (!o.isMesh) return;
      let geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      geo.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse, o.matrixWorld));
      if (!batches.has(o.material)) batches.set(o.material, []);
      batches.get(o.material).push(geo);
    });
    root.clear();
    for (const [mat, geos] of batches) {
      const g = mergeGeometries(geos);
      for (const v of geos) v.dispose();
      if (!g) continue;
      this.disposable.push(g);
      const obj = new T.Mesh(g, mat);
      obj.castShadow = true;
      obj.receiveShadow = true;
      root.add(obj);
    }
  }
  clearRoom() {
    this.scene?.clear();
    for (const g of this.disposable || []) g.dispose();
    for (const m of this.mats?.values() || []) m.dispose();
    if (this.sun?.shadow.map) this.sun.shadow.map.dispose();
    this.mats = new Map();
    this.disposable = [];
  }
  world(id) {
    return {
      x: (id % this.l.w) - (this.l.w - 1) / 2,
      z: Math.floor(id / this.l.w) - (this.l.h - 1) / 2,
    };
  }
  load(l, wing) {
    this.clearRoom();
    this.l = l;
    this.w = 0;
    this.h = 0;
    this.scene = new T.Scene();
    this.hovered = -1;
    this.traceKey = '';
    this.rayMask = -1;
    const p = (this.palette = {
      sand: this.material(wing.stone),
      face: this.material(wing.shade),
      pale: this.material(new T.Color(wing.stone).lerp(new T.Color(0xffe5bd), 0.43).getHex()),
      deep: this.material(new T.Color(wing.shade).multiplyScalar(0.65).getHex()),
      teal: this.material(wing.trim),
      turq: this.material(0x48c9bb, 0x156a60, 0.16),
      blue: this.material(0x3c6d79),
      gold: this.material(0xd99c49, 0x311900, 0.47, 0.33),
      shine: this.material(0xffdf82, 0xf4a62b, 0.28, 0.3),
      dark: this.material(0x384149),
      copper: this.material(0x8c5432, 0, 0.45, 0.48),
      moon: this.material(0xdde6ff, 0x829ac7, 0.36, 0.32),
      purple: this.material(0xb08acb, 0x622d77, 0.1),
      cloth: this.material(0x107a79),
      clothShade: this.material(0x144e59),
      foliage: this.material(0x476e59),
      echo: this.material(0x91e7d9, 0x52dfca, 0.1),
      echo2: this.material(0xd9b9ff, 0x9a62d4, 0.1),
    });
    this.scene.add(new T.HemisphereLight(0xffedcb, wing.sky, 2.0));
    const sun = (this.sun = new T.DirectionalLight(0xffe0b1, 2.5));
    sun.position.set(-5, 11, 7);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, {
      left: -11,
      right: 11,
      top: 10,
      bottom: -10,
      near: 0.3,
      far: 30,
    });
    sun.shadow.normalBias = 0.035;
    sun.shadow.bias = -0.0006;
    this.scene.add(sun);
    const cool = new T.DirectionalLight(0x9dd9ed, 1);
    cool.position.set(8, 5, -7);
    this.scene.add(cool);
    const stat = this.group(this.scene);
    this.visual = [];
    this.hero = null;
    this.echoes = [];
    const rand = random(41717 + l.index * 103);
    l.cells.forEach((c, id) => {
      if (c === '-') return;
      const { x, z } = this.world(id),
        dyn = c === 'x' || K().isBeat(c);
      const base = dyn ? this.group(this.scene, x, 0, z) : this.group(stat, x, 0, z),
        obj = { c, id, base: dyn ? base : null };
      this.visual.push(obj);
      const border = K().faces.filter((d) => K().at(l, K().neighbor(l, id, d)) === '-');
      const h = 0.3 + (border.length ? 0.48 + rand() * 0.53 : 0.38);
      if (!K().isBeat(c)) {
        this.box(base, p.deep, 0, -h * 0.5 - 0.14, 0, 0.964, h, 0.964);
        this.box(base, p.face, 0, -h * 0.49 - 0.07, 0, 0.974, h * 0.94, 0.972);
        this.box(base, p.deep, 0, -0.155, 0, 0.985, 0.045, 0.988);
        this.box(base, p.pale, 0, -0.085, 0, 1.002, 0.11, 1.002);
        this.box(base, rand() > 0.73 ? p.pale : p.sand, 0, -0.014, 0, 0.984, 0.092, 0.984);
        // Fine inserts sit flush with the paving and its exposed ledges.
        for (const d of border) {
          const [dx, dz] = K().dirs[d];
          this.box(
            base,
            p.gold,
            dx * 0.45,
            0.035,
            dz * 0.45,
            dx ? 0.024 : 0.9,
            0.009,
            dz ? 0.024 : 0.9,
          );
          this.box(
            base,
            p.teal,
            dx * 0.489,
            -0.24,
            dz * 0.489,
            dx ? 0.016 : 0.92,
            0.041,
            dz ? 0.016 : 0.92,
          );
          if (rand() > 0.33)
            this.box(
              base,
              p.sand,
              dx * 0.49,
              -h * 0.5,
              dz * 0.49,
              dx ? 0.017 : 0.74,
              0.055,
              dz ? 0.017 : 0.74,
            );
        }
        for (let j = 0; j < 3; j++) {
          const xx = (rand() - 0.5) * 0.77,
            zz = (rand() - 0.5) * 0.78;
          this.box(base, p.face, xx, 0.035, zz, 0.012 + rand() * 0.065, 0.003, 0.006);
        }
      } else {
        this.box(base, p.copper, 0, -0.1, 0, 0.89, 0.12, 0.77);
        for (let k = -2; k <= 2; k++)
          this.box(base, k % 2 ? p.blue : p.teal, k * 0.17, -0.005, 0, 0.155, 0.12, 0.9);
        for (let k = 0; k < Number(c) + 1; k++)
          this.tube(base, p.shine, (k - Number(c) / 2) * 0.17, 0.07, 0, 0.043, 0.043, 0.02, 8);
      }
      if (c === 'x') {
        for (const [u, v, uu, vv] of [
          [-0.49, -0.22, -0.16, -0.05],
          [-0.16, -0.05, -0.07, 0.13],
          [-0.07, 0.13, 0.48, 0.32],
          [-0.07, 0.13, -0.17, 0.41],
        ])
          this.rod(base, p.deep, u, 0.036, v, uu, 0.036, vv, 0.017);
      }
      if (c === '#') {
        this.column(base, rand() > 0.5 ? 0.83 : 1.15);
      }
      if (c === 'S') {
        this.ring(base, p.teal, 0, 0.053, 0, 0.34, 0.027);
        this.ring(base, p.gold, 0, 0.052, 0, 0.24, 0.015);
      }
      if (c === 'a' || c === 'b') {
        this.tube(base, p.dark, 0, 0.058, 0, 0.32, 0.34, 0.073, c === 'a' ? 24 : 4);
        obj.plate = this.group(this.scene, x, 0.11, z);
        this.tube(
          obj.plate,
          c === 'a' ? p.turq : p.purple,
          0,
          0,
          0,
          0.27,
          0.28,
          0.066,
          c === 'a' ? 24 : 4,
        );
        if (c === 'a') this.ring(obj.plate, p.pale, 0, 0.039, 0, 0.16, 0.018);
        else {
          const diamond = this.box(obj.plate, p.pale, 0, 0.04, 0, 0.21, 0.012, 0.21);
          diamond.rotation.y = Math.PI / 4;
        }
      }
      if ('ABG'.includes(c)) {
        const arch = this.group(base);
        arch.rotation.y = Math.PI / 2;
        for (const side of [-1, 1]) {
          this.box(arch, p.face, side * 0.43, 0.23, 0, 0.135, 0.48, 0.19);
          this.box(arch, p.gold, side * 0.43, 0.49, 0, 0.17, 0.065, 0.21);
        }
        const door = (obj.door = this.group(this.scene, x, 0, z));
        door.rotation.y = Math.PI / 2;
        const mat = c === 'A' ? p.turq : c === 'B' ? p.purple : p.gold;
        for (let k = -2; k <= 2; k++) {
          this.box(door, mat, k * 0.14, 0.27, 0, 0.109, 0.46 - Math.abs(k) * 0.045, 0.091);
        }
        this.box(door, p.copper, 0, 0.12, 0, 0.69, 0.048, 0.115);
      }
      if (c === '*' || c === 'o') {
        this.tube(base, p.copper, 0, 0.064, 0, 0.19, 0.24, 0.075, 8);
        this.ring(base, p.gold, 0, 0.11, 0, 0.19, 0.015);
        const prize = (obj.prize = this.group(this.scene, x, 0.38, z));
        if (c === '*') {
          this.mesh(
            prize,
            this.geometry('gem', () => new T.OctahedronGeometry(1)),
            p.shine,
            0,
            0,
            0,
            0.18,
            0.255,
            0.18,
          );
          this.ring(prize, p.gold, 0, 0, 0, 0.23, 0.013, false);
        } else {
          const moon = this.ring(prize, p.moon, 0, 0, 0, 0.148, 0.043, false, tau * 0.76);
          moon.rotation.z = 1.0;
          this.orb(prize, p.moon, 0.09, 0.095, 0, 0.035);
        }
      }
      if (c === 'E') {
        this.tube(base, p.blue, 0, 0.063, 0, 0.41, 0.47, 0.09, 12);
        this.ring(base, p.gold, 0, 0.12, 0, 0.37, 0.023);
        const gate = (obj.exit = this.group(this.scene, x, 0.47, z));
        gate.rotation.y = 0.62;
        this.ring(gate, p.gold, 0, 0, 0, 0.344, 0.045, false);
        obj.inner = this.ring(gate, p.shine, 0, 0, 0, 0.265, 0.019, false);
        for (const side of [-1, 1]) {
          this.box(base, p.face, side * 0.32, 0.18, 0, 0.16, 0.32, 0.17);
          this.box(base, p.gold, side * 0.32, 0.35, 0, 0.2, 0.055, 0.21);
        }
      }
      if (K().isMirror(c)) {
        this.tube(base, p.copper, 0, 0.13, 0, 0.18, 0.28, 0.15, 12);
        this.tube(base, p.gold, 0, 0.26, 0, 0.05, 0.09, 0.24, 12);
        const m = (obj.mirror = this.group(this.scene, x, 0.42, z));
        this.box(m, p.copper, 0, 0, 0, 0.7, 0.35, 0.09);
        this.box(m, p.moon, 0, 0, 0, 0.63, 0.275, 0.102);
        for (const side of [-1, 1]) this.orb(m, p.gold, side * 0.35, 0, 0, 0.054);
      }
      if ('><^v'.includes(c) || c === 'r') {
        this.tube(base, p.face, 0, 0.12, 0, 0.22, 0.3, 0.17, 12);
        this.tube(base, p.gold, 0, 0.25, 0, 0.13, 0.15, 0.18, 12);
        this.orb(base, c === 'r' ? p.teal : p.shine, 0, 0.43, 0, 0.125);
        const ring = this.ring(base, p.copper, 0, 0.42, 0, 0.227, 0.029, false);
        ring.rotation.y = 0.62;
        if (c === 'r') obj.receiver = this.orb(this.scene, p.shine, x, 0.44, z, 0.14);
      }
      if (dyn) this.pack(base);
    });
    this.pack(stat);
    this.hero = this.traveler(0);
    this.echoes = [this.traveler(1), this.traveler(2)];
    this.beams = this.group(this.scene);
    this.paths = this.group(this.scene);
    this.highlight = new T.Mesh(
      this.geometry('select', () => new T.RingGeometry(0.36, 0.39, 4)),
      p.shine,
    );
    this.highlight.rotation.x = -Math.PI / 2;
    this.highlight.rotation.z = Math.PI / 4;
    this.highlight.visible = false;
    this.scene.add(this.highlight);
    this.first = true;
    this.targets = [];
  }
  column(base, h) {
    const p = this.palette;
    this.box(base, p.face, 0, 0.082, 0, 0.62, 0.102, 0.62);
    this.box(base, p.pale, 0, 0.167, 0, 0.52, 0.075, 0.52);
    this.tube(base, p.sand, 0, 0.19 + h * 0.28, 0, 0.185, 0.22, h * 0.55, 8);
    this.tube(base, p.teal, 0, 0.23 + h * 0.49, 0, 0.211, 0.214, 0.06, 8);
    this.tube(base, p.pale, 0, 0.28 + h * 0.51, 0, 0.235, 0.205, 0.093, 8);
  }
  traveler(kind) {
    const p = this.palette,
      body = this.group(this.scene),
      model = this.group(body);
    const robe = kind === 1 ? p.echo : kind === 2 ? p.echo2 : p.cloth,
      dark = kind ? robe : p.clothShade,
      trim = kind ? this.palette.pale : p.gold;
    this.tube(model, dark, 0, 0.17, 0, 0.115, 0.225, 0.32, 9);
    this.tube(model, robe, 0, 0.33, 0, 0.15, 0.173, 0.26, 9);
    this.tube(model, trim, 0, 0.3, 0, 0.16, 0.165, 0.035, 9);
    const mantle = this.tube(model, robe, 0, 0.443, 0, 0.113, 0.219, 0.15, 8);
    mantle.scale.z = 0.86;
    this.orb(model, robe, 0, 0.565, 0, 0.14);
    const hood = this.tube(model, robe, 0, 0.686, -0.025, 0, 0.1, 0.15, 7);
    hood.rotation.x = -0.36;
    const face = this.orb(model, kind ? trim : p.dark, 0, 0.558, 0.097, 0.083);
    face.scale.x *= 0.88;
    face.scale.z *= 0.58;
    if (!kind) {
      this.rod(model, p.copper, 0.205, 0.02, 0.09, 0.205, 0.55, 0.11, 0.016);
      this.ring(model, p.shine, 0.205, 0.595, 0.11, 0.047, 0.011, false);
      this.box(model, p.copper, -0.142, 0.28, 0.015, 0.1, 0.12, 0.16);
    }
    const scarf = this.box(model, trim, -0.065, 0.31, -0.112, 0.055, 0.32, 0.025);
    scarf.rotation.z = -0.16;
    this.pack(model);
    body.visible = false;
    return body;
  }
  resize() {
    const w = this.canvas.clientWidth,
      h = this.canvas.clientHeight;
    if (!w || !h) return;
    if (w === this.w && h === this.h) return;
    this.w = w;
    this.h = h;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    this.renderer.setSize(w, h, false);
    const c = this.camera;
    let left = 100,
      right = -100,
      top = -100,
      bot = 100;
    for (const obj of this.visual) {
      const { x, z } = this.world(obj.id);
      for (const dx of [-0.54, 0.54])
        for (const dz of [-0.54, 0.54])
          for (const dy of [-1.35, 0.9]) {
            const v = new T.Vector3(x + dx, dy, z + dz).applyMatrix4(c.matrixWorldInverse);
            left = Math.min(left, v.x);
            right = Math.max(right, v.x);
            bot = Math.min(bot, v.y);
            top = Math.max(top, v.y);
          }
    }
    const ratio = w / h,
      half = Math.max((top - bot) / 2, (right - left) / ratio / 2) * 1.08;
    const cx = (left + right) / 2,
      cy = (top + bot) / 2;
    Object.assign(c, {
      left: cx - half * ratio,
      right: cx + half * ratio,
      top: cy + half,
      bottom: cy - half,
    });
    c.updateProjectionMatrix();
  }
  pick(px, py) {
    this.resize();
    const b = this.canvas.getBoundingClientRect();
    if (!b.width) return -1;
    this.ray.setFromCamera(
      new T.Vector2(((px - b.left) / b.width) * 2 - 1, 1 - ((py - b.top) / b.height) * 2),
      this.camera,
    );
    if (!this.ray.ray.intersectPlane(this.plane, this.pt)) return -1;
    const x = Math.round(this.pt.x + (this.l.w - 1) / 2),
      z = Math.round(this.pt.z + (this.l.h - 1) / 2);
    return x < 0 || z < 0 || x >= this.l.w || z >= this.l.h ? -1 : z * this.l.w + x;
  }
  trail(run, on) {
    const key = on ? run.tapes.map((a) => a.join('.')).join('|') : 'off';
    if (key === this.traceKey) return;
    this.traceKey = key;
    this.paths.clear();
    if (!on) return;
    run.tapes.forEach((tape, n) => {
      const edges = new Set();
      for (let i = 1; i < tape.length; i++) {
        const a = tape[i - 1],
          b = tape[i],
          id = Math.min(a, b) + '-' + Math.max(a, b);
        if (a === b || edges.has(id)) continue;
        edges.add(id);
        const start = this.world(a),
          end = this.world(b);
        this.rod(
          this.paths,
          n ? this.palette.echo2 : this.palette.echo,
          start.x,
          0.094 + n * 0.019,
          start.z,
          end.x,
          0.094 + n * 0.019,
          end.z,
          0.018,
        );
      }
    });
  }
  sync(run, { instant = false, trail = true } = {}) {
    const l = this.l,
      s = run.s,
      model = K();
    this.trail(run, trail);
    this.targets = [s.pos, ...run.tapes.map((a) => model.echoAt(a, s.t))];
    const actors = [this.hero, ...this.echoes];
    actors.forEach((a, i) => {
      a.visible = i < this.targets.length;
      if (!a.visible) return;
      const { x, z } = this.world(this.targets[i]);
      const overlap = this.targets.filter((v) => v === this.targets[i]).length > 1,
        off = overlap ? i * 0.15 : 0;
      const nx = x + off,
        nz = z - off;
      if (instant || this.first) {
        a.position.set(nx, 0.048, nz);
        a.rotation.y = 0.55;
      } else if (Math.abs(a.userData.x - nx) + Math.abs(a.userData.z - nz) > 0.08)
        a.rotation.y = Math.atan2(nx - a.userData.x, nz - a.userData.z);
      Object.assign(a.userData, { x: nx, z: nz });
    });
    const lit = model.beam(l, s.mirrors);
    for (const o of this.visual) {
      const c = o.c;
      if (o.base) {
        if (c === 'x') o.base.visible = !(s.broken & l.crackBits[o.id]);
        else o.base.position.y = (s.t + 1) % 3 === Number(c) ? 0 : -0.24;
      }
      if (o.plate) o.plate.position.y = model.pressed(l, s.pos, run.tapes, s.t, c) ? 0.074 : 0.12;
      if (o.door) o.door.scale.y = model.gateOpen(l, s, run.tapes, o.id) ? 0.13 : 1;
      if (o.prize) o.prize.visible = c === 'o' ? !s.moon : !(s.marks & l.markBits[o.id]);
      if (o.exit) o.inner.visible = s.marks === l.all;
      if (o.mirror)
        o.mirror.rotation.y =
          model.mirrorAt(l, o.id, s.mirrors) === '/' ? Math.PI / 4 : -Math.PI / 4;
      if (o.receiver) o.receiver.visible = lit.lit.has(o.id);
    }
    if (this.rayMask !== s.mirrors) {
      this.rayMask = s.mirrors;
      this.beams.clear();
      for (const [from, to] of lit.segments) {
        const a = this.world(from),
          b = this.world(to);
        this.rod(this.beams, this.palette.shine, a.x, 0.438, a.z, b.x, 0.438, b.z, 0.021);
      }
    }
    this.first = false;
  }
  hover(id) {
    if (id < 0 || K().at(this.l, id) === '-') {
      this.highlight.visible = false;
      return;
    }
    const p = this.world(id);
    this.highlight.position.set(p.x, 0.079, p.z);
    this.highlight.visible = true;
  }
  draw(dt, reduced) {
    if (!this.l) return;
    this.resize();
    this.time += reduced ? 0 : dt;
    const a = reduced ? 1 : 1 - Math.exp(-dt * 18);
    for (const actor of [this.hero, ...this.echoes]) {
      if (!actor.visible) continue;
      const d = actor.userData;
      actor.position.x += (d.x - actor.position.x) * a;
      actor.position.z += (d.z - actor.position.z) * a;
      actor.position.y =
        0.049 + Math.min(0.12, Math.hypot(d.x - actor.position.x, d.z - actor.position.z) * 0.23);
    }
    for (const o of this.visual) {
      if (o.prize?.visible) {
        o.prize.rotation.y = this.time * 0.65 + o.id * 0.7;
        o.prize.position.y = 0.36 + Math.sin(this.time * 2 + o.id) * 0.037;
      }
      if (o.inner?.visible) o.inner.rotation.y = this.time * 0.7;
    }
    this.renderer.render(this.scene, this.camera);
  }
}
