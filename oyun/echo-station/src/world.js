import * as T from 'three';
import { AREAS, TILE, cells, key, cellAt, gates, fixtures } from './station.js';

const H = 3.35;
const box = new T.BoxGeometry(1, 1, 1);
const cylinder = new T.CylinderGeometry(.5, .5, 1, 12);
const sphere = new T.SphereGeometry(.5, 10, 7);
const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const dummy = new T.Object3D();
const tint = new T.Color();
const hash = (x, y = 0) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
const material = (color, metalness = .3, roughness = .69, extra = {}) =>
  new T.MeshStandardMaterial({ color, metalness, roughness, ...extra });

function canvasTexture(draw, w = 256, h = w) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext('2d'), w, h);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function plate(floor) {
  return canvasTexture((c, w) => {
    const gradient = c.createLinearGradient(0, 0, w, w);
    gradient.addColorStop(0, floor ? '#7a8189' : '#a4aeb2');
    gradient.addColorStop(.55, floor ? '#505b64' : '#79898e');
    gradient.addColorStop(1, floor ? '#596270' : '#5d6c73');
    c.fillStyle = gradient;
    c.fillRect(0, 0, w, w);
    c.strokeStyle = '#202931';
    c.lineWidth = 6;
    c.strokeRect(2, 2, w - 4, w - 4);
    c.strokeStyle = '#c0c9cc77';
    c.lineWidth = 2;
    c.strokeRect(7, 7, w - 14, w - 14);
    if (floor) {
      c.strokeStyle = '#30383f';
      c.lineWidth = 4;
      c.strokeRect(27, 28, w - 54, w - 56);
      for (let x = 34; x < 222; x += 12) {
        c.fillStyle = '#9aa3ab70';
        c.fillRect(x, 20, 5, 3);
        c.fillRect(x, 232, 5, 3);
      }
    } else {
      c.fillStyle = '#2831398a';
      c.fillRect(20, 143, w - 40, 56);
      c.fillStyle = '#c0c7cd36';
      c.fillRect(20, 140, w - 40, 3);
      c.fillRect(20, 198, w - 40, 2);
      for (let x = 36; x < 221; x += 10) c.fillRect(x, 150, 1, 12);
    }
    for (let i = 0; i < 1600; i++) {
      c.fillStyle = i % 3 ? '#1a1d2324' : '#cdd2d02d';
      c.fillRect(hash(i, 4) * w, hash(i, 9) * w, hash(i, 5) * 12 + 1, hash(i, 2) * 2 + .4);
    }
    for (const x of [13, w - 13]) for (const y of [15, w - 15]) {
      c.fillStyle = '#30383e';
      c.fillRect(x - 3, y - 3, 6, 6);
      c.fillStyle = '#bec2bc';
      c.fillRect(x - 1, y - 2, 3, 2);
    }
  });
}

function stripes() {
  return canvasTexture((c, w, h) => {
    c.fillStyle = '#ae7641';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#25282b';
    for (let i = -22; i < w; i += 24) {
      c.beginPath();
      c.moveTo(i, h);
      c.lineTo(i + 18, 0);
      c.lineTo(i + 30, 0);
      c.lineTo(i + 12, h);
      c.fill();
    }
    for (let i = 0; i < 200; i++) {
      c.fillStyle = '#20232b65';
      c.fillRect(hash(i, 6) * w, hash(i, 5) * h, hash(i, 4) * 5, 1);
    }
  }, 128, 24);
}

function stain() {
  return canvasTexture((c, w) => {
    c.translate(w / 2, w / 2);
    for (let i = 0; i < 85; i++) {
      const r = Math.pow(hash(i, 5), 2.8) * 109;
      c.fillStyle = 'rgba(69, 10, 12,' + (.14 + hash(i, 7) * .55) + ')';
      c.beginPath();
      c.ellipse(Math.cos(i * 2.4) * r, Math.sin(i * 2.4) * r * .63, 2 + hash(i, 2) * (16 - r * .12), 1 + hash(i, 3) * 6, i, 0, Math.PI * 2);
      c.fill();
    }
  });
}

function vaporTexture() {
  return canvasTexture((c, w) => {
    const g = c.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    g.addColorStop(0, '#ffffffae');
    g.addColorStop(.37, '#ffffff57');
    g.addColorStop(.77, '#ffffff1c');
    g.addColorStop(1, '#ffffff00');
    c.fillStyle = g;
    c.fillRect(0, 0, w, w);
  }, 80);
}

function addMesh(parent, geo, mat, x, y, z, sx, sy, sz) {
  const mesh = new T.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.scale.set(sx, sy, sz);
  parent.add(mesh);
  return mesh;
}
function meshBox(parent, mat, x, y, z, sx, sy, sz) {
  return addMesh(parent, box, mat, x, y, z, sx, sy, sz);
}
function edgeKey(a, b) { return a < b ? a + '|' + b : b + '|' + a; }

export class World {
  constructor(scene) {
    this.scene = scene;
    this.batch = new Map();
    this.props = new Map();
    this.doors = new Map();
    this.doorEdges = new Map();
    this.objects = new Map();
    this.lamps = [];
    this.steam = [];
    this.sparking = [];
    this.navVersion = 0;
    const floor = plate(true);
    const wall = plate(false);
    this.m = {
      floor: material(0x72818c, .43, .69, { map: floor, bumpMap: floor, bumpScale: .048 }),
      wall: material(0x85949b, .49, .67, { map: wall, bumpMap: wall, bumpScale: .05 }),
      roof: material(0x414e58, .47, .76, { map: wall }),
      frame: material(0x313d49, .62, .63),
      edge: material(0x52606a, .67, .53),
      ink: material(0x1a2229, .22, .88),
      safety: material(0xc18750, .39, .71, { map: stripes() }),
      paint: material(0xa56c48, .47, .69),
      cloth: material(0x4a6067, .025, .91),
      glass: material(0x294947, .2, .33, { emissive: 0x163a39, emissiveIntensity: .46 }),
      organic: material(0x413532, .045, .45),
      organicVein: material(0x503339, .13, .43),
    };
    this.glow = new T.MeshBasicMaterial({ color: 0xffffff });
    const laserMat = new T.MeshBasicMaterial({ color: 0xff6854, transparent: true, opacity: .74, depthWrite: false, blending: T.AdditiveBlending });
    this.laser = meshBox(scene, laserMat, 28.55, 1.26, 47.1, 12.7, .018, .023);
    this.laser.visible = false;
    this.vapor = vaporTexture();
    this.blood = new T.MeshBasicMaterial({ map: stain(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
    this.decorate();
    this.flush();
    for (const gate of gates) this.makeDoor(gate);
    for (const fixture of fixtures) this.makeFixture(fixture);

    this.ambient = new T.HemisphereLight(0xa2b6ce, 0x382821, 1.13);
    scene.add(this.ambient);
    this.lights = Array.from({ length: 5 }, () => {
      const light = new T.PointLight(0xffffff, 0, 15, 1.68);
      scene.add(light);
      return light;
    });
    this.lampOrder = this.lamps.slice();
    for (const [x, z] of [[1, 4], [-4, 4], [8.8, 6], [-12, 4], [-11, 0], [-5, 11], [-8, 17], [2, 20], [4, 22], [0, 24]]) {
      for (let i = 0; i < 3; i++) {
        const sprite = new T.Sprite(new T.SpriteMaterial({ map: this.vapor, color: 0xa6b6c0, opacity: .13, depthWrite: false }));
        scene.add(sprite);
        this.steam.push({ sprite, x: x * TILE, z: z * TILE, seed: hash(x + i, z), index: i });
      }
    }
    const sparkPositions = new Float32Array(36 * 3);
    this.sparkGeometry = new T.BufferGeometry();
    this.sparkGeometry.setAttribute('position', new T.BufferAttribute(sparkPositions, 3));
    this.sparks = new T.Points(this.sparkGeometry, new T.PointsMaterial({
      color: 0xffbb75, size: .096, map: this.vapor, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    }));
    this.sparks.frustumCulled = false;
    scene.add(this.sparks);
  }

  add(mat, x, y, z, sx, sy, sz, angle = 0, color = 0xffffff, geo = box) {
    const id = mat.id + ':' + geo.id;
    if (!this.batch.has(id)) this.batch.set(id, { mat, geo, values: [] });
    this.batch.get(id).values.push([x, y, z, sx, sy, sz, angle, color]);
  }

  flush() {
    for (const { mat, geo, values } of this.batch.values()) {
      const mesh = new T.InstancedMesh(geo, mat, values.length);
      for (const [i, [x, y, z, sx, sy, sz, angle, color]] of values.entries()) {
        dummy.position.set(x, y, z);
        dummy.rotation.set(0, angle, 0);
        dummy.scale.set(sx, sy, sz);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        mesh.setColorAt(i, tint.setHex(color));
      }
      mesh.receiveShadow = mat !== this.glow;
      mesh.castShadow = mat === this.m.wall || mat === this.m.paint || mat === this.m.frame || mat === this.m.edge;
      this.scene.add(mesh);
    }
    this.batch.clear();
  }

  sign(label, x, y, z, angle, color, width = 2.36) {
    const map = canvasTexture((c, w, h) => {
      c.fillStyle = '#11191f';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#2c3a43';
      c.fillRect(3, 3, w - 6, h - 6);
      c.fillStyle = '#101a22';
      c.fillRect(6, 6, w - 12, h - 12);
      c.fillStyle = '#' + new T.Color(color).getHexString();
      c.fillRect(14, 16, 4, h - 32);
      c.font = 'bold 23px monospace';
      c.textBaseline = 'middle';
      c.fillText(label, 31, h / 2 + 2, w - 44);
    }, 384, 54);
    const sign = new T.Mesh(new T.PlaneGeometry(width, width * .141), new T.MeshBasicMaterial({ map }));
    sign.rotation.y = angle;
    sign.position.set(x, y, z);
    this.scene.add(sign);
  }

  block(x, z, w, d, height) {
    const prop = { x, z, w: w / 2, d: d / 2, height };
    for (let gx = Math.round((x - w / 2) / TILE); gx <= Math.round((x + w / 2) / TILE); gx++) {
      for (let gz = Math.round((z - d / 2) / TILE); gz <= Math.round((z + d / 2) / TILE); gz++) {
        const k = key(gx, gz);
        if (!this.props.has(k)) this.props.set(k, []);
        this.props.get(k).push(prop);
      }
    }
  }

  crate(gx, gz, w, d, h, color = 0xffffff) {
    const x = gx * TILE, z = gz * TILE, m = this.m;
    this.add(m.paint, x, h / 2, z, w, h, d, 0, color);
    for (const end of [-1, 1]) {
      this.add(m.frame, x + end * w * .39, h / 2, z, .15, h + .05, d + .07);
      this.add(m.edge, x, h * .86, z + end * d / 2, w + .04, .13, .09);
      this.add(m.safety, x, h * .31, z + end * (d / 2 + .012), w * .38, .13, .023);
    }
    this.block(x, z, w, d, h);
  }

  machine(gx, gz, size, color, height = 2.42) {
    const x = gx * TILE, z = gz * TILE, m = this.m;
    this.add(m.frame, x, height / 2, z, size, height, size);
    this.add(m.edge, x, height - .23, z, size + .22, .24, size + .22);
    this.add(m.ink, x, height * .52, z + size * .505, size * .7, height * .67, .05);
    for (let i = -1; i <= 1; i++) {
      this.add(m.edge, x + i * size * .18, height * .46, z + size * .54, .083, height * .47, .099);
      this.add(this.glow, x + i * size * .14, height * .77, z + size * .543, .09, .042, .05, 0, color);
    }
    this.block(x, z, size, size, height);
  }

  decorate() {
    const m = this.m;
    const gateCells = new Set(gates.flatMap(g => [key(g.x, g.z), key(g.x + g.dx, g.z + g.dz)]));
    for (const [k, { x, z, area }] of cells) {
      const X = x * TILE, Z = z * TILE;
      const zone = AREAS[area];
      const shade = hash(x, z) < .22 ? 0xbdc3c8 : 0xffffff;
      this.add(m.floor, X, -.108, Z, TILE, .2, TILE, 0, shade);
      this.add(m.roof, X, H + .10, Z, TILE, .22, TILE);
      for (const [dx, dz] of dirs) {
        if (cells.has(key(x + dx, z + dz))) continue;
        const angle = dx ? Math.PI / 2 : 0;
        const bx = X + dx * 1.98, bz = Z + dz * 1.98;
        this.add(m.wall, bx, 1.69, bz, TILE, H, .145, angle, shade);
        this.add(m.ink, bx - dx * .085, .28, bz - dz * .085, TILE, .39, .12, angle);
        this.add(m.edge, bx - dx * .09, .54, bz - dz * .09, TILE, .105, .13, angle);
        this.add(m.frame, bx - dx * .12, 2.98, bz - dz * .12, TILE, .35, .23, angle);
        this.add(m.edge, bx - dx * .25, 2.69, bz - dz * .25, TILE, .12, .12, angle, 0x949799, cylinder);
        this.add(m.frame, bx - dx * .11, 1.69, bz - dz * .11, .17, H, .20, angle);
        if (hash(x * 3 + dx, z + dz) > .81) {
          this.add(m.ink, bx - dx * .14, 1.89, bz - dz * .14, .92, .52, .10, angle);
          this.add(this.glow, bx - dx * .19, 2.02, bz - dz * .19, .50, .022, .055, angle, zone.color);
        }
      }
      if (area === 'spine' && z % 2 === 0 && x === 1 || area === 'airlock' && x === 1) {
        this.add(m.frame, X, 3.13, Z + 1.95, 3.8, .36, .23);
        this.add(m.edge, X, 2.96, Z + 1.95, 3.71, .105, .14);
      }
      if (hash(x, z + 71) > .73 || gateCells.has(k) || area === 'airlock' && x === 1) {
        const color = area === 'spine' && z > 13 ? 0xdc634d : zone.color;
        this.add(m.ink, X, 3.23, Z, .38, .14, 1.65);
        this.add(this.glow, X, 3.141, Z, .17, .024, 1.21, 0, color);
        for (const side of [-1, 1]) this.add(m.edge, X + side * .15, 3.12, Z, .034, .072, 1.57);
        this.lamps.push({ x: X, y: 2.92, z: Z, color, seed: hash(x, z + 303), area });
      }
      if (gateCells.has(k)) this.add(m.safety, X, .003, Z + .83, 2.13, .014, .18);
      if ((area === 'medical' || area === 'isolation' || area === 'cargo' || area === 'tunnels') && hash(x + 83, z) > .57) {
        const mark = new T.Mesh(new T.PlaneGeometry(2.9, 2.9), this.blood);
        mark.rotation.set(-Math.PI / 2, 0, hash(x, z) * 5);
        mark.position.set(X + .3, .019, Z);
        this.scene.add(mark);
        if (area === 'isolation' || area === 'tunnels') {
          for (let i = 0; i < 8; i++) {
            this.add(i % 3 ? m.organic : m.organicVein, X + (hash(x + i, z) - .5) * 1.7, .05,
              Z + (hash(z + i, x) - .5) * 2.2, .23 + hash(i, z) * .4, .19 + hash(i, x) * .5, .48, i, 0xffffff, sphere);
          }
        }
      }
      if (hash(x + 7, z - 30) > .966 && area !== 'airlock') this.sparking.push([X + 1.48, 2.25, Z - 1.5]);
    }
    for (const [x, z, w, d, h] of [
      [2.34, .45, .87, 1.2, 1.09], [-.11, 1.65, .92, 1.1, .84],
      [-5.12, 4.45, 1.4, 1.4, .82], [-3.3, 5.9, 1.5, 1.1, 1.1],
      [7.2, 11.45, 1.1, 1.25, .75], [5.1, 10.2, .98, .87, 1.02],
      [-2.5, 20.1, 1.6, 1.57, 1.48], [-1.8, 19.6, 1.94, 1.6, 2.32],
      [-.76, 21.55, 2.05, 1.6, 1.29], [2.6, 20.65, 2.1, 1.5, 2.43],
      [3.85, 20.7, 2.3, 1.8, 1.56], [4.69, 19.6, 2.5, 1.8, 2.49],
      [3.95, 23.65, 1.1, 1.64, 1.34], [-1.35, 24.1, 2, 1.8, 2.19],
      [-10.25, 15.35, 1.02, 1.25, 1.22], [-8.62, 16.72, 1.32, 1.2, 1],
    ]) this.crate(x, z, w, d, h, z > 18 ? 0xd4b491 : 0xb5b4b2);
    for (const [x, z, size, color] of [
      [-4.93, 5.4, 1.23, 0xca9666], [-4.1, 4.1, 1.32, 0x82bad1], [-2.04, 4.15, 1.04, 0xb38f68],
      [7, 10.06, 1.36, 0x78aeee], [8.36, 11.4, 1.45, 0x7cb0bd],
      [-12.0, 4.6, 1.52, 0x8ebfe3], [-11.92, 6.5, 1.33, 0x6e9ed4], [-8.15, 4.3, 1.2, 0x6e9ed4],
      [-6.34, 11, .95, 0x80d1c5], [-5.76, 10.74, 1.16, 0x80d1c5],
      [-12.5, -1.7, 1.3, 0xc38772], [-10.28, -1.2, 1.05, 0xc38772],
      [3.0, 27.2, 1.25, 0x7ee6ca], [.18, 27.7, .89, 0x7ee6ca],
    ]) this.machine(x, z, size, color);
    for (const x of [5.6, 6.45, 7.35, 8.2]) {
      for (const z of [4.56, 8.08]) {
        this.add(m.frame, x * 4, .40, z * 4, 1.34, .8, 2.05);
        this.add(m.cloth, x * 4, .84, z * 4, 1.23, .18, 1.97);
        this.add(m.edge, x * 4, 1.14, z * 4 - .9, 1.36, .65, .12);
        this.add(m.cloth, x * 4 + .10, .98, z * 4 - .63, .65, .16, .36, .08, 0xaebabe);
        this.block(x * 4, z * 4, 1.36, 2.05, .96);
      }
    }
    for (const [x, z] of [[-5, 10.48], [-4.05, 12.5], [-3, 10.35], [-11.45, -.93], [-12.3, -2.45]]) {
      this.add(m.frame, x * 4, .42, z * 4, 1.5, .81, 1.9);
      this.add(m.glass, x * 4, 1.35, z * 4, 1.08, 1.05, 1.53, 0, 0xffffff, cylinder);
      this.add(m.edge, x * 4, 1.88, z * 4, 1.19, .12, 1.7, 0, 0xffffff, cylinder);
      this.add(this.glow, x * 4, 1.69, z * 4 + .73, .075, .22, .04, 0, 0x8fcab5);
      this.block(x * 4, z * 4, 1.52, 1.9, 1.9);
    }
    for (const [x, z] of [[-10.1, 4.65], [-10.1, 6.63]]) {
      const X = x * 4, Z = z * 4;
      this.add(m.frame, X, 1.25, Z, 2.24, 2.5, 2.24, 0, 0xffffff, cylinder);
      this.add(m.edge, X, 2.50, Z, 2.47, .22, 2.47, 0, 0xffffff, cylinder);
      this.add(m.safety, X, .22, Z, 2.41, .23, 2.41, 0, 0xffffff, cylinder);
      for (let i = 0; i < 8; i++) {
        const angle = i * Math.PI / 4;
        this.add(this.glow, X + Math.cos(angle) * 1.04, 1.83, Z + Math.sin(angle) * 1.04, .105, .87, .105, 0, 0x5cbce1);
      }
      this.block(X, Z, 2.25, 2.25, 2.6);
    }
    this.sign('ECHO / 47 GÜNDÜR ÇEVRİMDIŞI', 9.905, 2.36, 3.4, -Math.PI / 2, 0x9dc1ce, 3.33);
    this.add(m.frame, -1.865, 1.64, 4, 3.36, 1.62, .15, Math.PI / 2);
    this.add(m.edge, -1.765, 2.44, 4, 3.47, .12, .22, Math.PI / 2);
    this.add(m.edge, -1.765, .81, 4, 3.47, .12, .22, Math.PI / 2);
    this.viewport();
    this.sign('E-01   BASINÇ KONTROLÜ', -1.86, 2.73, 4, Math.PI / 2, 0xa5bfce, 3.23);
    this.sign('47', 1.3, 2.07, -1.90, 0, 0xca9d83, 1.62);
    for (const [x, z, text, angle, color] of [
      [1.52, 4, '↑ KOĞUŞ   /   ← MÜHENDİSLİK', Math.PI, 0xbbcedc],
      [.52, 12.3, '← TIBBİ LAB   /   GÜVENLİK →', Math.PI / 2, 0x9ed8d9],
      [-10.4, 7.98, 'BAKIM TÜNELİ  ↓', Math.PI, 0xd8aa72],
    ]) this.sign(text, x * 4, 2.67, z * 4, angle, color, 3.66);
  }

  viewport() {
    const texture = canvasTexture((c, w, h) => {
      c.fillStyle = '#04080e';
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 170; i++) {
        c.fillStyle = i % 5 === 0 ? '#b8d7dd' : '#3d586b';
        const size = i % 11 === 0 ? 1.45 : .65;
        c.fillRect(hash(i, 22) * w, hash(i, 17) * h, size, size);
      }
      const x = 306, y = 221, radius = 149;
      const atmosphere = c.createRadialGradient(x, y, radius - 9, x, y, radius + 15);
      atmosphere.addColorStop(0, '#66a9c7');
      atmosphere.addColorStop(.55, '#2d6f91ad');
      atmosphere.addColorStop(1, '#1a436700');
      c.fillStyle = atmosphere;
      c.beginPath();
      c.arc(x, y, radius + 15, 0, Math.PI * 2);
      c.fill();
      c.save();
      c.beginPath();
      c.arc(x, y, radius, 0, Math.PI * 2);
      c.clip();
      const surface = c.createRadialGradient(x - 77, y - 110, 4, x + 51, y - 17, radius * 1.08);
      surface.addColorStop(0, '#83adb2');
      surface.addColorStop(.32, '#506e80');
      surface.addColorStop(.68, '#242d48');
      surface.addColorStop(1, '#0b1020');
      c.fillStyle = surface;
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 150; i++) {
        c.strokeStyle = i % 3 ? '#a0bdbe14' : '#16233b29';
        c.beginPath();
        c.ellipse(x + hash(i, 8) * 92 - 50, y - 124 + hash(i, 16) * 230,
          35 + hash(i, 19) * 133, 4 + hash(i, 31) * 11, -.26, 3.4, 6.2);
        c.stroke();
      }
      c.restore();
      c.fillStyle = '#b4d9e82a';
      for (let i = 0; i < 25; i++) {
        c.fillRect(hash(i, 121) * w, hash(i, 33) * h, 4 + hash(i, 112) * 62, .5);
      }
      c.fillStyle = '#26333d';
      c.fillRect(w * .49, 0, 8, h);
    }, 512, 256);
    const view = new T.Mesh(new T.PlaneGeometry(3.12, 1.52), new T.MeshBasicMaterial({ map: texture, toneMapped: false }));
    view.position.set(-1.77, 1.62, 4);
    view.rotation.y = Math.PI / 2;
    this.scene.add(view);
  }

  makeDoor(gate) {
    const { x, z, dx, dz } = gate;
    const X = (x + dx * .5) * TILE, Z = (z + dz * .5) * TILE;
    const angle = dx ? Math.PI / 2 : 0;
    const group = new T.Group();
    group.position.set(X, 0, Z);
    group.rotation.y = angle;
    this.scene.add(group);
    const m = this.m;
    for (const side of [-1, 1]) {
      meshBox(group, m.frame, side * 1.81, 1.61, 0, .40, 3.30, .43);
      meshBox(group, m.edge, side * 1.60, 1.59, 0, .085, 3.13, .48);
    }
    meshBox(group, m.frame, 0, 3.02, 0, 3.76, .55, .65);
    meshBox(group, m.safety, 0, .017, 0, 3.24, .035, .57);
    const doors = new T.Group();
    group.add(doors);
    const status = new T.MeshBasicMaterial({ color: 0x9b493d });
    for (const side of [-1, 1]) {
      const leaf = new T.Group();
      leaf.position.x = side * .82;
      doors.add(leaf);
      const shell = meshBox(leaf, m.wall, 0, 1.40, 0, 1.63, 2.81, .26);
      shell.castShadow = true;
      shell.receiveShadow = true;
      meshBox(leaf, m.frame, 0, .31, 0, 1.61, .39, .31);
      for (const front of [-1, 1]) {
        meshBox(leaf, m.ink, -side * .17, 1.69, front * .148, .72, .27, .052);
        meshBox(leaf, m.glass, -side * .17, 1.69, front * .177, .60, .11, .018);
        meshBox(group, status, side * 1.81, 1.37, front * .27, .098, .30, .04);
      }
    }
    for (const side of [-1, 1]) {
      this.sign(gate.label, X + Math.sin(angle) * .34 * side, 3.02, Z + Math.cos(angle) * .34 * side,
        angle + (side < 0 ? Math.PI : 0), 0xc4cbd0, 2.53);
    }
    const door = { ...gate, X, Z, doors, status, amount: 0, open: false };
    this.doors.set(gate.id, door);
    this.doorEdges.set(edgeKey(key(x, z), key(x + dx, z + dz)), door);
  }

  makeFixture(f) {
    const m = this.m;
    const group = new T.Group();
    const x = f.x * TILE, z = f.z * TILE;
    group.position.set(x, 0, z);
    if (f.rotation) group.rotation.y = f.rotation;
    this.scene.add(group);
    const object = { ...f, X: x, Z: z, group, taken: false, height: 1.07 };
    this.objects.set(f.id, object);
    if (f.type === 'terminal') {
      meshBox(group, m.frame, 0, .47, .10, .68, .94, .69);
      meshBox(group, m.edge, 0, 1.06, 0, .92, .18, .69);
      const screen = meshBox(group, m.ink, 0, 1.33, .25, .88, .44, .105);
      screen.rotation.x = -.18;
      const tex = canvasTexture((c, w, h) => {
        c.fillStyle = '#102b31';
        c.fillRect(0, 0, w, h);
        c.fillStyle = '#83c9ca';
        c.font = 'bold 16px monospace';
        c.fillText('ECHO // OPERATÖR', 12, 24);
        c.fillStyle = '#426f74';
        for (let i = 0; i < 4; i++) c.fillRect(12, 35 + i * 10, 38 + hash(i, x) * 102, 2);
        c.fillStyle = '#8bb990';
        c.fillRect(155, 58, 24, 9);
      }, 192, 80);
      const monitor = new T.Mesh(new T.PlaneGeometry(.76, .316), new T.MeshBasicMaterial({ map: tex, side: T.DoubleSide }));
      monitor.rotation.set(-.18, Math.PI, 0);
      monitor.position.set(0, 1.34, .19);
      group.add(monitor);
      const back = monitor.clone();
      back.rotation.y = 0;
      back.position.z = .309;
      group.add(back);
      this.block(x, z, .91, .72, 1.17);
    } else if (f.type === 'locker') {
      meshBox(group, m.frame, 0, 1.05, 0, .94, 2.1, .66);
      const door = meshBox(group, m.wall, 0, 1.09, -.352, .85, 2.0, .06);
      door.receiveShadow = true;
      for (let i = 0; i < 4; i++) meshBox(group, m.ink, 0, 1.62 + i * .065, -.386, .53, .031, .019);
      meshBox(group, m.edge, -.26, 1.07, -.4, .059, .21, .045);
      meshBox(group, m.glass, .22, 1.25, -.391, .11, .075, .03);
      this.block(x, z, f.rotation ? .66 : .94, f.rotation ? .94 : .66, 2.1);
      object.hiddenAngle = group.rotation.y;
    } else if (f.type === 'air') {
      addMesh(group, cylinder, m.edge, 0, .67, 0, .52, 1.31, .52);
      meshBox(group, m.frame, 0, 1.01, 0, .58, .37, .64);
      meshBox(group, new T.MeshBasicMaterial({ color: 0x83e5ce }), 0, 1.08, -.329, .31, .081, .02);
      meshBox(group, new T.MeshBasicMaterial({ color: 0x83e5ce }), 0, 1.08, .329, .31, .081, .02);
      this.block(x, z, .58, .61, 1.24);
    } else {
      meshBox(group, m.frame, 0, .32, 0, .84, .64, .65);
      meshBox(group, m.edge, 0, .66, 0, .89, .10, .68);
      const item = new T.Group();
      item.position.y = .82;
      group.add(item);
      const color = f.type === 'key' ? 0xf9c26f : f.type === 'document' ? 0xc6c4b4 : f.type === 'item' ? 0xb87968 : 0x72949d;
      meshBox(item, material(color, .38, .59), 0, 0, 0, f.type === 'weapon' ? .76 : .38, .11, .29);
      meshBox(item, new T.MeshBasicMaterial({ color: f.type === 'key' ? 0xffcc74 : 0x96c9be }), 0, .064, 0, f.type === 'weapon' ? .44 : .24, .017, .045);
      if (f.type === 'weapon') meshBox(item, m.frame, .20, -.03, -.15, .24, .085, .25);
      if (f.resource === 'med') meshBox(item, new T.MeshBasicMaterial({ color: 0xeee5c8 }), 0, .07, 0, .044, .017, .17);
      this.block(x, z, .84, .67, .7);
      object.item = item;
      object.height = .83;
    }
  }

  obstacles(x, z, r) {
    const props = new Set();
    const gx = Math.round(x / TILE), gz = Math.round(z / TILE);
    for (let ix = gx - 1; ix <= gx + 1; ix++) {
      for (let iz = gz - 1; iz <= gz + 1; iz++) {
        for (const prop of this.props.get(key(ix, iz)) || []) props.add(prop);
      }
    }
    return props;
  }

  blocked(x, z, r = .31, height = 0) {
    const margin = r + .065;
    for (const dx of [-margin, margin]) {
      for (const dz of [-margin, margin]) {
        if (!cells.has(cellAt(x + dx, z + dz))) return true;
      }
    }
    for (const d of this.doors.values()) {
      const along = d.dx ? Math.abs(z - d.Z) : Math.abs(x - d.X);
      const across = d.dx ? Math.abs(x - d.X) : Math.abs(z - d.Z);
      if (across < r + .20 && along < 2.09 + r && (along > 1.55 - r || d.amount < .88 && height + .13 < 2.8)) return true;
    }
    for (const prop of this.obstacles(x, z, margin)) {
      if (height < prop.height && Math.abs(x - prop.x) < prop.w + r && Math.abs(z - prop.z) < prop.d + r) return true;
    }
    return false;
  }

  trace(ax, ay, az, bx, by, bz, ignoreDoor = null) {
    const distance = Math.hypot(bx - ax, by - ay, bz - az);
    const steps = Math.ceil(distance / .22);
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const x = T.MathUtils.lerp(ax, bx, t), y = T.MathUtils.lerp(ay, by, t), z = T.MathUtils.lerp(az, bz, t);
      if (y < 0 || y > H || !cells.has(cellAt(x, z))) return distance * t;
      for (const d of this.doors.values()) {
        if (d === ignoreDoor) continue;
        const along = d.dx ? Math.abs(z - d.Z) : Math.abs(x - d.X);
        const across = d.dx ? Math.abs(x - d.X) : Math.abs(z - d.Z);
        if (across < .17 && along < 2.09 && (along > 1.56 || d.amount < .88)) return distance * t;
      }
      for (const p of this.props.get(cellAt(x, z)) || []) {
        if (y < p.height && Math.abs(x - p.x) < p.w && Math.abs(z - p.z) < p.d) return distance * t;
      }
    }
    return Infinity;
  }

  route(ax, az, bx, bz) {
    const start = cellAt(ax, az), target = cellAt(bx, bz);
    if (start === target || !cells.has(target)) return [];
    const queue = [start], from = new Map([[start, null]]);
    for (let i = 0; i < queue.length && !from.has(target); i++) {
      const current = queue[i], c = cells.get(current);
      if (!c) continue;
      for (const [dx, dz] of dirs) {
        const next = key(c.x + dx, c.z + dz);
        if (!cells.has(next) || from.has(next)) continue;
        const door = this.doorEdges.get(edgeKey(current, next));
        if (door && !door.open) continue;
        from.set(next, current);
        queue.push(next);
      }
    }
    if (!from.has(target)) return null;
    const path = [];
    for (let current = target; current !== start; current = from.get(current)) {
      const c = cells.get(current);
      path.unshift([c.x * TILE, c.z * TILE]);
    }
    return path;
  }

  animate(t, dt, player, state, low) {
    this.laser.visible = Boolean(state.flags.securityAlert && !state.flags.gridOff);
    this.laser.material.opacity = .70 + .13 * Math.sin(t * 17);
    for (const d of this.doors.values()) {
      d.amount = T.MathUtils.damp(d.amount, Number(d.open), 6.6, dt);
      d.doors.position.y = d.amount * 2.88;
      const unlocked = state.stage >= (d.stage || 0) && (!d.flag || state.flags[d.flag]) && (!d.card || state.cards.includes(d.card));
      d.status.color.setHex(d.open ? 0x68afac : unlocked ? 0xedaa62 : 0xa64239);
    }
    for (const f of this.objects.values()) {
      if (f.item) {
        f.item.position.y = .85 + Math.sin(t * 1.9 + f.X) * .045;
        f.item.rotation.y = t * .64;
      }
    }
    this.lampOrder.sort((a, b) => Math.hypot(a.x - player.x, a.z - player.z) - Math.hypot(b.x - player.x, b.z - player.z));
    for (const [i, light] of this.lights.entries()) {
      const source = this.lampOrder[i];
      light.position.set(source.x, source.y, source.z);
      const powered = state.stage >= 2;
      light.color.setHex(!powered && source.area !== 'airlock' && source.seed > .39 ? 0xe65e44 : source.color);
      const flicker = source.seed > .69 && Math.sin(t * 24.5 + source.seed * 41) * Math.sin(t * 3.7) > .55 ? .15 : 1;
      light.visible = !low || i < 3;
      light.intensity = (powered || source.area === 'airlock' ? 67 : 35) * flicker;
    }
    for (const v of this.steam) {
      v.sprite.visible = !low && Math.hypot(player.x - v.x, player.z - v.z) < 19;
      if (!v.sprite.visible) continue;
      const cycle = (t * (.14 + v.seed * .08) + v.index / 3) % 1;
      v.sprite.position.set(v.x + Math.sin(t * .43 + v.index) * cycle * 2, .30 + cycle * 1.35, v.z + v.index * .45);
      const size = 1.5 + cycle * 3.1;
      v.sprite.scale.set(size, size * .68, 1);
      v.sprite.material.opacity = Math.sin(cycle * Math.PI) * .18;
    }
    this.sparks.visible = !low;
    if (low) return;
    const attr = this.sparkGeometry.attributes.position;
    for (let i = 0; i < attr.count; i++) {
      const source = this.sparking[Math.floor(i / 6) % this.sparking.length];
      if (!source) break;
      const phase = (t * 3.4 + Math.floor(i / 6) * 1.77 + hash(i, 8) * .67) % 6;
      const visible = phase < .80 && Math.hypot(player.x - source[0], player.z - source[2]) < 19;
      attr.setXYZ(i, source[0] + (hash(i, 9) - .5) * phase, visible ? source[1] - phase * phase * 2.5 : -50,
        source[2] + (hash(i, 6) - .5) * phase * 1.65);
    }
    attr.needsUpdate = true;
  }
}
