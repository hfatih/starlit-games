import * as THREE from './vendor/three.module.js';

const themes = [
  {
    sky: '#559ac2', haze: '#c1e3ed', ground: '#78ae76', edge: '#4f8057',
    soil: '#ad8565', stone: '#976d62', bottom: '#6d5b62', path: '#d2ba8c',
    leaves: '#3da876', bloom: '#ffc86b', cloud: '#e8f6f3', sun: '#fff0d6',
  },
  {
    sky: '#dc9779', haze: '#f8d5a7', ground: '#c68759', edge: '#a8614a',
    soil: '#ae664c', stone: '#925348', bottom: '#664051', path: '#e4b684',
    leaves: '#9da979', bloom: '#fcbd61', cloud: '#ffeacb', sun: '#ffe1b5',
  },
  {
    sky: '#699bdd', haze: '#c3eaf0', ground: '#a7d9df', edge: '#69acbe',
    soil: '#6fa8c9', stone: '#5a89bd', bottom: '#465e9d', path: '#e0eaf4',
    leaves: '#83c8db', bloom: '#ddfff5', cloud: '#e4f9ff', sun: '#e6f6ff',
  },
  {
    sky: '#625589', haze: '#ada0d2', ground: '#9781bb', edge: '#68569c',
    soil: '#875d9b', stone: '#634c80', bottom: '#49365d', path: '#cfc0e5',
    leaves: '#a880ce', bloom: '#f8c092', cloud: '#e4cdee', sun: '#f6e0ff',
  },
  {
    sky: '#b96158', haze: '#e9ad81', ground: '#a77970', edge: '#82595d',
    soil: '#915252', stone: '#5f4756', bottom: '#4a3e53', path: '#dfaf89',
    leaves: '#c27a68', bloom: '#ffd37a', cloud: '#f9d5b8', sun: '#ffdab6',
  },
  {
    sky: '#526db9', haze: '#b8cce9', ground: '#a7becf', edge: '#718cac',
    soil: '#7f9cb6', stone: '#667eab', bottom: '#4a5d91', path: '#e8d6ac',
    leaves: '#81c2b9', bloom: '#ffe195', cloud: '#eaf4fa', sun: '#fff0c2',
  },
];
const box = new THREE.BoxGeometry();
const faceted = new THREE.IcosahedronGeometry(1, 0);
const softRock = new THREE.IcosahedronGeometry(1, 1);
const ball = new THREE.SphereGeometry(1, 10, 7);
const crystal = new THREE.CylinderGeometry(.145, .5, 1, 5);
const cap = new THREE.ConeGeometry(.5, 1, 5);
const tube = new THREE.CylinderGeometry(.5, .5, 1, 9);
const ring = new THREE.TorusGeometry(1, .026, 6, 40);
const scratch = new THREE.Object3D();
const tau = Math.PI * 2;

function randomFrom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function material(color, options = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: .78, ...options });
}

function setPose(x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
  scratch.position.set(x, y, z);
  scratch.scale.set(w, h, d);
  scratch.rotation.set(rx, ry, rz);
  scratch.updateMatrix();
  return scratch.matrix;
}

function mesh(parent, geometry, mat, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
  const object = new THREE.Mesh(geometry, mat);
  object.position.set(x, y, z);
  object.scale.set(w, h, d);
  object.rotation.set(rx, ry, rz);
  parent.add(object);
  return object;
}

function merge(forms) {
  const positions = [], normals = [];
  const vector = new THREE.Vector3();
  const normalMatrix = new THREE.Matrix3();
  for (const [geometry, ...pose] of forms) {
    const form = geometry.index ? geometry.toNonIndexed() : geometry;
    const pm = setPose(...pose);
    normalMatrix.getNormalMatrix(pm);
    const p = form.attributes.position, n = form.attributes.normal;
    for (let i = 0; i < p.count; i++) {
      vector.fromBufferAttribute(p, i).applyMatrix4(pm);
      positions.push(vector.x, vector.y, vector.z);
      vector.fromBufferAttribute(n, i).applyMatrix3(normalMatrix).normalize();
      normals.push(vector.x, vector.y, vector.z);
    }
    if (form !== geometry) form.dispose();
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  return geometry;
}

const oreRock = merge([
  [faceted, 0, .71, 0, 1.18, .91, 1.03, -.11, .27, .12],
  [faceted, -.76, .37, -.17, .59, .54, .63, .22, -.71, .38],
  [faceted, .72, .45, .22, .70, .58, .57, -.43, 1.01],
  [faceted, -.12, .33, .73, .68, .4, .56, .09, .72, -.2],
]);
const oreCrystals = merge([
  [crystal, -.27, 1.34, -.10, .93, 1.33, .93, .11, .13, .25],
  [cap, -.44, 2.11, -.04, .95, .59, .95, .11, .13, .25],
  [crystal, .56, .89, .17, .68, .86, .68, -.18, -.38, -.34],
  [cap, .74, 1.43, .10, .68, .45, .68, -.18, -.38, -.34],
  [crystal, -.36, .64, .64, .53, .70, .53, .55, .2, .28],
  [cap, -.49, 1.07, .83, .53, .37, .53, .55, .2, .28],
]);
const oreSpecks = merge([
  [faceted, .21, .79, .89, .14, .19, .13],
  [faceted, -.92, .46, .49, .14, .15, .13],
  [faceted, .59, .6, -.71, .16, .20, .14],
  [faceted, .04, 1.29, -.57, .15, .19, .15],
]);

function makeSky() {
  const uniforms = {
    uZenith: { value: new THREE.Color() },
    uHorizon: { value: new THREE.Color() },
    uSun: { value: new THREE.Color() },
    uStars: { value: 0 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: /* glsl */`
      varying vec3 vSky;
      void main() {
        vSky = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: /* glsl */`
      varying vec3 vSky;
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform vec3 uSun;
      uniform float uStars;
      float rand(vec2 p) {
        vec3 q = fract(vec3(p.xyx) * .1031);
        q += dot(q, q.yzx + 33.33);
        return fract((q.x + q.y) * q.z);
      }
      void main() {
        vec3 d = normalize(vSky);
        float beyond = smoothstep(-.33, .72, d.y);
        vec3 color = mix(uHorizon, uZenith, beyond);
        color += vec3(.08, .055, .034) * exp(-abs(d.y + .028) * 11.);
        vec3 sun = normalize(vec3(-.57, .27, -.91));
        float a = distance(sun, d);
        color += uSun * (exp(-a * 6.) * .31 + (1. - smoothstep(.042, .049, a)) * .53);
        vec2 cell = vec2(atan(d.x, -d.z) * 144., d.y * 112.);
        float chance = rand(floor(cell));
        float speck = (1. - smoothstep(.008, .19, length(fract(cell) - .5))) * step(.955, chance);
        color += vec3(.61, .73, 1.) * speck * uStars * smoothstep(.02, .40, d.y);
        gl_FragColor = vec4(color, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(270, 32, 16), material);
  sky.frustumCulled = false;
  sky.renderOrder = -100;
  return { sky, uniforms };
}

function makeShadow(parent, texture, x, z, size, opacity) {
  const material = new THREE.MeshBasicMaterial({
    color: '#25213d', map: texture, transparent: true, opacity, depthWrite: false,
  });
  const object = mesh(parent, shadowPlane, material, x, .027, z, size, size, 1, -Math.PI / 2);
  object.renderOrder = 1;
  return object;
}

const shadowPlane = new THREE.PlaneGeometry(1, 1);
function shadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 96;
  const ctx = canvas.getContext('2d');
  const shade = ctx.createRadialGradient(48, 48, 1, 48, 48, 47);
  shade.addColorStop(0, 'rgba(255,255,255,0.95)');
  shade.addColorStop(.54, 'rgba(255,255,255,0.60)');
  shade.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 96, 96);
  return new THREE.CanvasTexture(canvas);
}

function avatar(scene, shadow) {
  const root = new THREE.Group();
  scene.add(root);
  const skin = material('#f8c68f');
  const dark = material('#30384f', { roughness: .57 });
  const jacket = material('#3b7790');
  const accent = material('#62a79f');
  const cloth = material('#d78e55');
  const helmet = material('#ffcf7e', { roughness: .53 });
  const brass = material('#9d704f', { metalness: .25 });
  const enamel = material('#eee1cb', { roughness: .51 });
  const lens = material('#9ff7ed', { roughness: .25, emissive: '#498878', emissiveIntensity: .52 });
  mesh(root, box, jacket, 0, 1.57, 0, .96, .85, .60);
  mesh(root, box, dark, 0, 1.22, .01, .86, .18, .65);
  mesh(root, box, cloth, 0, 1.91, -.02, .80, .19, .67);
  mesh(root, box, enamel, -.28, 1.62, -.318, .094, .51, .052);
  mesh(root, box, enamel, .28, 1.62, -.318, .094, .51, .052);
  mesh(root, box, brass, 0, 1.23, -.348, .22, .13, .070);
  mesh(root, box, dark, 0, 1.62, .46, .73, .73, .36);
  mesh(root, box, accent, 0, 1.61, .66, .60, .61, .18);
  mesh(root, box, enamel, 0, 1.40, .765, .27, .057, .036);
  mesh(root, box, cloth, -.40, 1.53, .47, .15, .43, .24);
  mesh(root, box, brass, .40, 1.53, .47, .15, .43, .24);
  const head = new THREE.Group();
  head.position.y = 2.1;
  root.add(head);
  mesh(head, box, skin, 0, .16, 0, .60, .54, .58);
  mesh(head, box, dark, 0, .205, -.296, .49, .245, .064);
  for (const side of [-1, 1]) {
    mesh(head, box, lens, side * .125, .224, -.335, .084, .076, .019);
    mesh(head, tube, brass, side * .324, .245, .01, .16, .107, .16, 0, 0, Math.PI / 2);
  }
  mesh(head, box, helmet, 0, .446, -.015, .76, .13, .73);
  mesh(head, tube, helmet, 0, .57, .034, .68, .19, .66);
  mesh(head, box, brass, 0, .47, -.379, .20, .145, .108);
  mesh(head, box, lens, 0, .47, -.444, .124, .089, .042);
  const arms = [], legs = [];
  for (const side of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(side * .61, 1.80, -.015);
    root.add(arm);
    arm.rotation.z = side * .10;
    mesh(arm, box, jacket, 0, -.15, 0, .28, .40, .36);
    mesh(arm, box, cloth, 0, -.38, -.01, .30, .19, .34);
    mesh(arm, box, skin, 0, -.51, -.023, .255, .17, .279);
    arms.push(arm);
    const leg = new THREE.Group();
    leg.position.set(side * .237, 1.19, 0);
    root.add(leg);
    mesh(leg, box, dark, 0, -.21, .012, .38, .48, .48);
    mesh(leg, box, jacket, 0, -.47, -.013, .355, .252, .46);
    mesh(leg, box, brass, 0, -.635, -.033, .396, .13, .47);
    mesh(leg, box, dark, 0, -.785, -.118, .398, .215, .592);
    mesh(leg, box, enamel, 0, -.902, -.122, .411, .053, .604);
    legs.push(leg);
  }
  const pickaxe = new THREE.Group();
  pickaxe.position.set(.018, -.51, -.072);
  pickaxe.rotation.set(-.28, -.11, .14);
  arms[1].add(pickaxe);
  mesh(pickaxe, box, brass, 0, .18, .02, .105, 1.15, .105);
  mesh(pickaxe, box, dark, 0, -.21, .02, .132, .30, .132);
  mesh(pickaxe, box, accent, -.05, .72, .02, .76, .158, .16);
  mesh(pickaxe, box, accent, -.432, .64, .02, .32, .127, .13, 0, 0, .56);
  mesh(pickaxe, box, enamel, -.589, .49, .02, .118, .12, .099, 0, 0, .82);
  mesh(pickaxe, box, lens, .144, .80, .02, .16, .048, .129);
  const footprint = makeShadow(scene, shadow, 0, 0, 2.15, .39);
  return { root, head, legs, arms, footprint };
}

function batchBuilder(parent) {
  const batches = new Map();
  function add(geometry, mat, tint, ...pose) {
    const key = geometry.id + '/' + mat.id;
    if (!batches.has(key)) batches.set(key, { geometry, mat, poses: [], colors: [] });
    const batch = batches.get(key);
    batch.poses.push(setPose(...pose).clone());
    batch.colors.push(tint);
  }
  function build(shadow = false) {
    for (const { geometry, mat, poses, colors } of batches.values()) {
      const object = new THREE.InstancedMesh(geometry, mat, poses.length);
      for (let i = 0; i < poses.length; i++) {
        object.setMatrixAt(i, poses[i]);
        if (colors[i]) object.setColorAt(i, colors[i]);
      }
      object.castShadow = shadow;
      object.receiveShadow = shadow;
      object.computeBoundingSphere();
      parent.add(object);
    }
  }
  return { add, build };
}

const terrainMat = material('#ffffff', { flatShading: true, roughness: .96 });
const plantMat = material('#ffffff', { flatShading: true, roughness: .94 });
const glowMat = material('#ffffff', { roughness: .38, metalness: .20 });
const cloudMat = material('#ffffff', { roughness: 1, flatShading: true });
const trimMat = material('#ffffff', { roughness: .72 });
const labelTan = material('#dfb784');
const roofMat = material('#458e86');
const darkWood = material('#5c5361');
const shellWood = material('#b88e67');
const cream = material('#f1dcc5');
const saleGold = material('#ffda7d', { emissive: '#be7546', emissiveIntensity: .24, roughness: .39 });
const saleGlow = new THREE.MeshBasicMaterial({ color: '#ffc972' });

function makeIslands(root, theme, radius, random) {
  const terrain = batchBuilder(root);
  const base = new THREE.Color(theme.ground), edge = new THREE.Color(theme.edge);
  const soil = new THREE.Color(theme.soil), stone = new THREE.Color(theme.stone), bottom = new THREE.Color(theme.bottom);
  const path = new THREE.Color(theme.path);
  const tile = 2.15;
  const span = Math.ceil(radius / tile + 2);
  for (let u = -span; u <= span; u++) {
    for (let v = -span; v <= span; v++) {
      const x = u * tile, z = v * tile;
      const angle = Math.atan2(z, x);
      const distance = Math.hypot(x, z);
      const rim = radius + 1.7 + Math.sin(angle * 5) * .94 + Math.sin(angle * 9 + 1) * .59;
      if (distance > rim) continue;
      const worn = Math.abs(x - Math.sin(z * .14) * 3.2) < 1.3
        || (x > -.6 && x < 8.9 && Math.abs(z - (10.8 - x * .7)) < 1.45);
      const tint = base.clone().lerp(edge, THREE.MathUtils.smoothstep(distance, radius - 1.7, radius + 1.8) * .55);
      if (worn && distance < radius - 3) tint.lerp(path, .44 + random() * .23);
      tint.multiplyScalar(.87 + random() * .20);
      const lower = .92 + random() * .6;
      terrain.add(box, terrainMat, tint, x, -lower * .5, z, tile, lower, tile);
      if (distance > radius - 4.0) {
        const depth = 1.5 + random() * 1.7;
        terrain.add(box, terrainMat, soil.clone().multiplyScalar(.82 + random() * .28), x,
          -lower - depth * .5, z, tile * (.83 + random() * .18), depth + .08, tile * (.84 + random() * .18));
      }
    }
  }

  for (let layer = 0; layer < 5; layer++) {
    const pitch = 4.1 + layer * .24;
    const width = radius * (.93 - layer * .154);
    const sweep = Math.ceil(width / pitch);
    const level = -3.0 - layer * 3.2;
    for (let u = -sweep; u <= sweep; u++) {
      for (let v = -sweep; v <= sweep; v++) {
        const x = u * pitch + layer * .55, z = v * pitch + Math.sin(layer) * 1.65;
        const len = Math.hypot(x * .92, z * 1.02);
        if (len > width + Math.sin(u * 3 + v * 4.3) * 1.5) continue;
        if (len < width - pitch * 1.46 && layer !== 4) continue;
        const hue = soil.clone().lerp(stone, THREE.MathUtils.clamp((layer + random() * .73) / 3, 0, 1))
          .lerp(bottom, layer / 5).multiplyScalar(.78 + random() * .28);
        const height = 3.5 + random() * 2.3;
        terrain.add(box, terrainMat, hue, x, level - height * .5, z,
          pitch * (.80 + random() * .28), height, pitch * (.85 + random() * .26));
      }
    }
  }

  for (let i = 0; i < 16; i++) {
    const direction = i / 16 * tau + random() * .21;
    const distance = 56 + random() * 80;
    const x = Math.cos(direction) * distance, z = Math.sin(direction) * distance;
    const y = -8 - random() * 14 + Math.sin(i * 4) * 9;
    const width = 3.6 + random() * 8.4;
    const depth = width * (.61 + random() * .34);
    const rot = direction + random() * .5;
    terrain.add(box, terrainMat, base, x, y, z, width, 1.4, depth, 0, rot);
    terrain.add(box, terrainMat, soil, x, y - 2.0, z, width * .91, 2.8, depth * .90, 0, rot);
    terrain.add(box, terrainMat, stone, x, y - 4.4, z, width * .71, 2.65, depth * .75, 0, rot);
    terrain.add(box, terrainMat, bottom, x, y - 6.9, z, width * .48, 2.70, depth * .49, 0, rot);
    for (let j = 0; j < 3; j++) {
      const tall = 3.0 + random() * 6.7;
      const dx = x + (random() - .5) * width * .56, dz = z + (random() - .5) * depth * .54;
      terrain.add(box, terrainMat, soil, dx, y + tall * .16, dz, tall * .27, tall * .54, tall * .27, 0, rot);
      terrain.add(faceted, plantMat, edge, dx, y + tall * .57, dz, tall * .31, tall * .32, tall * .31, 0, rot);
    }
  }
  terrain.build();
}

function makeClouds(root, theme, random) {
  const field = new THREE.Group();
  root.add(field);
  const cloud = batchBuilder(field);
  const tint = new THREE.Color(theme.cloud);
  for (let i = 0; i < 55; i++) {
    const a = random() * tau;
    const spread = 36 + random() * 113;
    const cx = Math.cos(a) * spread, cz = Math.sin(a) * spread;
    const level = -2 - random() * 23 + Math.sin(i * 2.7) * 8;
    const size = 2.4 + random() * 7.1;
    const base = tint.clone().multiplyScalar(.88 + random() * .17);
    for (let j = 0; j < 5; j++) {
      const width = size * (.42 + random() * .63);
      const x = cx + (j - 2) * size * .75, y = level + random() * size * .58, z = cz + (random() - .5) * size * .65;
      cloud.add(softRock, cloudMat, base, x, y, z, width * 1.70, width * .59, width, 0, random() * tau);
    }
  }
  cloud.build();
  return field;
}

function decorate(root, theme, index, radius, spawn, sell, random, nodes) {
  const props = batchBuilder(root);
  const leaves = new THREE.Color(theme.leaves), dirt = new THREE.Color(theme.edge);
  const flower = new THREE.Color(theme.bloom), path = new THREE.Color(theme.path);
  const stone = new THREE.Color(theme.stone), bottom = new THREE.Color(theme.bottom);
  const timber = new THREE.Color(theme.soil).lerp(bottom, .43);
  function foliage(x, z, size, rotation) {
    if (index < 2) {
      props.add(box, trimMat, timber, x, size * .46, z, size * .31, size * .92, size * .31, 0, rotation);
      for (let layer = 0; layer < 3; layer++) {
        const s = size * (1 - layer * .21);
        props.add(box, plantMat, leaves.clone().multiplyScalar(.88 + layer * .13), x, size * (.95 + layer * .28),
          z, s * 1.28, size * .66, s * 1.16, -.04, rotation + layer * .24, .05 * layer);
      }
    } else {
      for (let i = 0; i < 4; i++) {
        const spread = i ? size * .38 : 0;
        const angle = rotation + i * 1.57;
        const tip = size * (i ? .47 + random() * .56 : 1.48);
        const dx = x + Math.cos(angle) * spread, dz = z + Math.sin(angle) * spread;
        props.add(crystal, glowMat, leaves, dx, tip * .42, dz, tip * .57, tip, tip * .57, .20, angle, i * .094);
        props.add(faceted, plantMat, flower, dx + .06, tip * .86, dz, tip * .15, tip * .21, tip * .15, 0, angle);
      }
    }
  }

  for (let i = 0; i < 136; i++) {
    const a = random() * tau;
    const r = Math.sqrt(random()) * (radius + .6);
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    const stop = Math.hypot(x - spawn.x, z - spawn.z) < 3
      || Math.hypot(x - sell.x, z - sell.z) < 5.2
      || nodes.some(node => Math.hypot(x - node.x, z - node.z) < 2.4);
    if (stop) continue;
    const size = .31 + random() * .75;
    if (r > radius * .78 && i % 3 === 0) {
      foliage(x, z, size * 2.3, a);
    } else if (i % 6 === 0) {
      props.add(faceted, plantMat, dirt, x, size * .10, z, size * .62, size * .34, size * .54, 0, a);
    } else {
      for (let j = 0; j < 3; j++) {
        const blade = size * (.16 + random() * .26);
        const shade = leaves.clone().multiplyScalar(.70 + random() * .43);
        props.add(box, plantMat, shade, x + (j - 1) * .13, blade * .39, z + random() * .16,
          blade * .22, blade, blade * .24, .21 * j, a, (j - 1) * .23);
      }
      if (i % 4 === 0) {
        props.add(box, plantMat, flower, x+.16, size * .26, z, .115, .104, .113, .3, a, .13);
      }
    }
  }

  for (let i = 0; i < 16; i++) {
    const p = i / 15;
    const x = Math.sin((p - .09) * 4.3) * 2.8;
    const z = spawn.z + 2.0 - p * (radius + 6);
    props.add(box, trimMat, path.clone().multiplyScalar(.83 + random() * .19), x,
      .026, z, .75 + random() * .61, .05, .57 + random() * .21, 0, (p - .5) * .65 + random() * .28);
  }
  for (let i = 0; i < 8; i++) {
    const p = i / 7;
    const x = THREE.MathUtils.lerp(spawn.x + 2, sell.x - .85, p);
    const z = THREE.MathUtils.lerp(spawn.z - .42, sell.z + .75, p);
    props.add(box, trimMat, path.clone().multiplyScalar(.9 + random() * .15), x, .046, z,
      .72, .087, .48, 0, -.57 + random() * .3);
  }

  const landmarkX = -radius * .58;
  const landmarkZ = -radius * .50;
  let rotor = null;
  if (index < 2) {
    for (let i = 0; i < 4; i++) {
      props.add(box, trimMat, timber, landmarkX, 1.27 + i * 1.47, landmarkZ,
        3.2 - i * .37, 1.55, 3.1 - i * .36);
    }
    props.add(box, trimMat, leaves, landmarkX, 7.04, landmarkZ, 2.6, 1.72, 2.5, 0, .05, .33);
    props.add(box, trimMat, flower, landmarkX, 4.13, landmarkZ + 1.20, .75, .80, .08);
    rotor = new THREE.Group();
    rotor.position.set(landmarkX, 6.32, landmarkZ + 1.48);
    root.add(rotor);
    const blades = index === 0 ? 4 : 3;
    for (let i = 0; i < blades; i++) {
      const arm = new THREE.Group();
      arm.rotation.z = i * tau / blades + .3;
      rotor.add(arm);
      mesh(arm, box, labelTan, 0, 1.45, 0, .22, 3.3, .18);
      mesh(arm, box, cream, .48, 2.26, 0, .88, 1.76, .14, 0, .12, -.07);
    }
    mesh(rotor, ball, darkWood, 0, 0, .10, .31, .31, .20);
  } else if (index === 2) {
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        props.add(box, trimMat, stone.clone().lerp(path, i * .14), landmarkX + s * (3.0 - i * .31),
          .68 + i * .99, landmarkZ, 1.88 - i * .11, 1.48, 2.1 - i * .12, .05 * s, .06, -.08 * s);
      }
    }
    props.add(box, trimMat, path, landmarkX, 5.65, landmarkZ, 4.9, 1.35, 2.00, .03, .02, .065);
  } else if (index === 3) {
    for (let i = 0; i < 8; i++) {
      const angle = i * tau / 8;
      const x = landmarkX + Math.cos(angle) * 2.9;
      const z = landmarkZ + Math.sin(angle) * 2.9;
      foliage(x, z, 2.1 + random() * 2.6, angle);
    }
    props.add(faceted, glowMat, flower, landmarkX, 5.6, landmarkZ, 1.20, 2.6, 1.35, -.04, .38, -.18);
  } else {
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        props.add(box, trimMat, bottom.clone().lerp(path, .25 + i * .10),
          landmarkX + s * (2.15 - i * .24), .65 + i * 1.05, landmarkZ,
          1.55 - i * .16, 1.33, 1.56 - i * .13, 0, .13 + i * .13, -.15 * s);
      }
    }
    rotor = new THREE.Group();
    rotor.position.set(landmarkX, 4.58, landmarkZ + .14);
    root.add(rotor);
    mesh(rotor, ring, saleGlow, 0, 0, 0, 2.31, 2.31, 2.31, .20, -.14, .34);
    mesh(rotor, ring, roofMat, 0, 0, 0, 1.92, 1.92, 1.92, -.28, .37, .09);
    mesh(rotor, faceted, saleGold, 0, 0, 0, .78, 1.18, .78, .22, -.18, .38);
    if (index >= 4) {
      for (let i = 0; i < 6; i++) foliage(landmarkX + (i - 2.5) * 1.69, landmarkZ - 3, 1.7, i);
    }
  }
  props.build();
  return rotor;
}

function market(root, point, shadow) {
  const stand = new THREE.Group();
  stand.position.set(point.x + .01, 0, point.z - 1.85);
  root.add(stand);
  const marketShadow = makeShadow(root, shadow, point.x, point.z - 1.3, 7.6, .35);
  mesh(stand, tube, shellWood, 0, .14, 0, 4.4, .28, 4.05);
  mesh(stand, box, darkWood, 0, 1.02, -.64, 2.86, 1.47, 1.59);
  mesh(stand, box, labelTan, 0, .96, .18, 2.61, .96, .21);
  mesh(stand, box, shellWood, 0, 1.59, .36, 3.02, .21, .81);
  for (const side of [-1, 1]) {
    mesh(stand, box, darkWood, side * 1.30, 1.77, .52, .16, 2.88, .16);
    mesh(stand, box, cream, side * 1.30, 1.8, .624, .091, .91, .042);
    mesh(stand, tube, roofMat, side * 1.1, .68, .45, .52, .36, .52);
    mesh(stand, faceted, saleGold, side * 1.1, .91, .45, .28, .5, .28, -.08, .92, .13);
  }
  mesh(stand, box, darkWood, 0, 2.24, -.64, 2.85, .63, .24);
  for (let i = 0; i < 7; i++) {
    const x = (i - 3) * .501;
    const tint = i % 2 ? cream : roofMat;
    mesh(stand, box, tint, x, 2.83, .11, .510, .19, 2.12, .29);
    mesh(stand, box, tint, x, 2.46, 1.10, .510, .32, .12);
  }
  mesh(stand, box, shellWood, 0, 3.28, -.12, 1.93, .55, .18);
  const label = document.createElement('canvas');
  label.width = 256;
  label.height = 80;
  const ctx = label.getContext('2d');
  ctx.fillStyle = '#3b4e52';
  ctx.fillRect(0, 0, label.width, label.height);
  ctx.fillStyle = '#fff2c6';
  ctx.font = 'bold 44px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SATIŞ', label.width / 2, label.height / 2 + 2);
  const texture = new THREE.CanvasTexture(label);
  texture.colorSpace = THREE.SRGBColorSpace;
  const labelMat = new THREE.MeshBasicMaterial({ map: texture });
  mesh(stand, shadowPlane, labelMat, 0, 3.28, -.017, 1.74, .45, 1);
  const marker = mesh(root, ring, saleGlow, point.x, .071, point.z + .10, 1.55, 1.55, 1.55, -Math.PI / 2);
  return { marker, texture, labelMat, marketShadow };
}

function buildOreNodes(zone, index, radius, random, spawn, sell) {
  const positions = [
    [-4.8, 5.1], [4.45, .4], [-8.7, .6], [0.75, -4.2],
    [-8.25, -8.4], [8.7, -6.6], [11.8, 7.3], [-12.7, 8.6],
  ];
  for (let i = 0; i < 28 && positions.length < 19 + index; i++) {
    const a = i * 2.39996 + .9;
    const dist = radius * (.65 + random() * .225);
    const x = Math.cos(a) * dist, z = Math.sin(a) * dist;
    if (Math.hypot(x - sell.x, z - sell.z) < 6 || Math.hypot(x - spawn.x, z - spawn.z) < 5) continue;
    if (Math.hypot(x + radius * .58, z + radius * .5) < 4.4) continue;
    if (positions.some(([ox, oz]) => Math.hypot(x - ox, z - oz) < 5.1)) continue;
    positions.push([x, z]);
  }
  const oreChoices = [0, 1, 0, 0, 1, 2, 1, 0, 0, 1, 0, 2, 0, 1, 0, 1, 2, 0, 1, 2, 0, 1, 2];
  return positions.map(([x,z], id) => {
    const slot = (id === 17 && zone.ores.length > 3) ? 3 : oreChoices[id % oreChoices.length];
    const ore = zone.ores[slot] ?? zone.ores[0];
    return { id: index + ':' + id, x, z, hp: ore.hp, ore };
  });
}

export function createMineWorld(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio || 1, 1.65));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.17;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(51, 1, .28, 420);
  const { sky, uniforms } = makeSky();
  const key = new THREE.DirectionalLight('#fff0d6', 2.25);
  key.position.set(-14, 29, 18);
  const fill = new THREE.HemisphereLight('#fafaee', '#93a1af', 1.59);
  const rim = new THREE.DirectionalLight('#cfebff', .54);
  rim.position.set(15, 9, -18);
  scene.add(sky, key, fill, rim);
  scene.fog = new THREE.FogExp2('#b9ddec', .0111);

  const shadow = shadowTexture();
  const explorer = avatar(scene, shadow);
  const waypoint = mesh(scene, ring, new THREE.MeshBasicMaterial({ color: '#ffe6a6' }),
    0, .067, 0, 1.45, 1.45, 1.45, -Math.PI / 2);
  waypoint.visible = false;
  const pickShape = new THREE.SphereGeometry(1, 8, 6);
  const debug = new THREE.MeshBasicMaterial();
  const fragmentMax = 110;
  const fragments = new THREE.InstancedMesh(faceted, material('#ffffff', {
    roughness: .48, emissive: '#ae7f5e', emissiveIntensity: .14, flatShading: true,
  }), fragmentMax);
  fragments.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  fragments.frustumCulled = false;
  fragments.count = 0;
  scene.add(fragments);
  const settings = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
  const raycaster = new THREE.Raycaster();
  const cursor = new THREE.Vector2();
  const camPosition = new THREE.Vector3();
  const lookAt = new THREE.Vector3();
  const camGoal = new THREE.Vector3();
  const lookGoal = new THREE.Vector3();
  const particles = [];
  let stage = null;
  let clouds = null;
  let landmark = null;
  let marketView = null;
  let nodeRockMat = null;
  let zoneNumber = 0;
  let nodeViews = new Map();
  let pickables = [];
  let snapCamera = true;
  let noise = randomFrom(12);

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.fov = camera.aspect < 1 ? 64 : 51;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  if (globalThis.ResizeObserver) new ResizeObserver(resize).observe(canvas);
  resize();

  function loadZone(zone, index) {
    if (stage) scene.remove(stage);
    if (marketView) {
      marketView.texture.dispose();
      marketView.labelMat.dispose();
      marketView.marketShadow.material.dispose();
    }
    nodeRockMat?.dispose();
    for (const entry of nodeViews.values()) {
      entry.glass.material.dispose();
      entry.shadow.material.dispose();
    }
    if (stage) stage.traverse(object => {
      if (object.isInstancedMesh) object.dispose();
    });
    nodeViews = new Map();
    pickables = [];
    particles.length = 0;
    fragments.count = 0;
    zoneNumber = index;
    stage = new THREE.Group();
    scene.add(stage);
    const theme = themes[[0, 3, 1, 2, 4, 5][index % themes.length]];
    const random = randomFrom(3187 + index * 27109);
    noise = randomFrom(3213 + index * 18771);
    uniforms.uZenith.value.set(theme.sky);
    uniforms.uHorizon.value.set(theme.haze);
    uniforms.uSun.value.set(theme.sun);
    uniforms.uStars.value = index >= 3 ? .47 : index === 1 ? .21 : 0;
    scene.fog.color.set(theme.haze);
    scene.fog.density = index === 2 ? .013 : .0111;
    key.color.set(theme.sun);
    fill.groundColor.set(theme.edge);
    const radius = 26 + index * 2.1;
    const spawn = { x: 0, z: 10.6 };
    const sell = { x: 6.7, z: 5.9 };
    const nodes = buildOreNodes(zone, index, radius, random, spawn, sell);
    makeIslands(stage, theme, radius, random);
    clouds = makeClouds(stage, theme, random);
    landmark = decorate(stage, theme, index, radius, spawn, sell, random, nodes);
    marketView = market(stage, sell, shadow);
    mesh(stage, ring, saleGlow, spawn.x, .082, spawn.z, 1.32, 1.32, 1.32, -Math.PI / 2);
    mesh(stage, tube, labelTan, spawn.x, .026, spawn.z, 3.1, .051, 3.1);

    const nodeTone = new THREE.Color(theme.stone).lerp(new THREE.Color(index === 3 ? '#5982a3' : '#535570'), .51);
    nodeRockMat = material(nodeTone, { flatShading: true, roughness: .93 });
    for (const [i, node] of nodes.entries()) {
      const root = new THREE.Group();
      root.position.set(node.x, 0, node.z);
      root.rotation.y = random() * tau;
      const scale = (node.ore.rare ? 1.19 : .91) + random() * .25;
      root.scale.setScalar(scale);
      stage.add(root);
      mesh(root, oreRock, nodeRockMat, 0, 0, 0, 1, 1, 1);
      const oreMat = material(node.ore.color, {
        emissive: node.ore.color, emissiveIntensity: node.ore.rare ? .24 : .127,
        roughness: .31, metalness: .15, flatShading: true,
      });
      const glass = mesh(root, oreCrystals, oreMat, 0, 0, 0, 1, 1, 1);
      mesh(root, oreSpecks, oreMat, 0, 0, 0, 1, 1, 1);
      const outline = makeShadow(stage, shadow, node.x, node.z, 3.75 * scale, .50);
      const pickBox = mesh(root, pickShape, debug, 0, 1.03, 0, 1.40, 1.48, 1.35);
      pickBox.visible = false;
      pickBox.userData.node = node;
      pickables.push(pickBox);
      nodeViews.set(node.id, { node, root, glass, shadow: outline, hit: 0, grow: 1, scale, seed: i * 3.271 });
    }

    waypoint.visible = false;
    snapCamera = true;
    resize();
    return { nodes, spawn, sell, radius };
  }

  function pick(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    cursor.set((clientX - rect.left) * 2 / rect.width - 1, 1 - (clientY - rect.top) * 2 / rect.height);
    raycaster.setFromCamera(cursor, camera);
    const intersections = raycaster.intersectObjects(pickables, false);
    for (const entry of intersections) {
      const node = entry.object.userData.node;
      if (node.hp > 0) return node.id;
    }
    return null;
  }

  function burst(node, amount, speed) {
    const ore = new THREE.Color(node.ore.color);
    const neutral = new THREE.Color('#f7e9ce');
    for (let i = 0; i < amount; i++) {
      const angle = noise() * tau;
      const reach = noise() * .64;
      const pop = speed * (.45 + noise() * .60);
      const life = .34 + noise() * .56;
      particles.push({
        x: node.x + Math.cos(angle) * reach, y: .81 + noise() * .84, z: node.z + Math.sin(angle) * reach,
        dx: Math.cos(angle) * pop, dy: pop * (.6 + noise() * .51), dz: Math.sin(angle) * pop,
        life, size: .068 + noise() * .14, phase: noise() * tau,
        color: ore.clone().lerp(neutral, noise() * .42),
      });
    }
    if (particles.length > fragmentMax) particles.splice(0, particles.length - fragmentMax);
  }

  function hit(node) {
    const entry = nodeViews.get(node.id);
    if (!entry) return;
    entry.hit = 1;
    burst(node, settings?.matches ? 2 : 5, 2.65);
  }

  function breakNode(node) {
    const entry = nodeViews.get(node.id);
    if (!entry) return;
    entry.hit = 1;
    burst(node, settings?.matches ? 5 : node.ore.rare ? 24 : 18, 5.14);
    entry.grow = 0;
  }

  function update(time, dt, player, cameraYaw, targetId) {
    if (!stage || !canvas.clientWidth || !canvas.clientHeight) return;
    const reduced = settings?.matches ?? false;
    const t = reduced ? 0 : time;
    const y = player.y || 0;
    const moving = typeof player.moving === 'number' ? Math.min(1, player.moving) : Number(Boolean(player.moving));
    const gait = Math.sin(time * 12) * moving;
    const body = explorer.root;
    body.position.set(player.x, y - .253 + Math.abs(gait) * .064, player.z);
    body.rotation.y = player.yaw || 0;
    explorer.head.rotation.x = gait * .032 - Math.min(y, 2) * .06;
    explorer.head.rotation.z = Math.sin(t * 1.5) * .021;
    explorer.legs[0].rotation.x = gait * .57 - Math.min(y, 1) * .19;
    explorer.legs[1].rotation.x = -gait * .57 - Math.min(y, 1) * .15;
    const swing = player.swing > 0 ? Math.sin(Math.PI * player.swing) : 0;
    explorer.arms[0].rotation.x = -gait * .28 - swing * .39;
    explorer.arms[1].rotation.x = gait * .23 + swing * 1.91;
    explorer.arms[1].rotation.z = .10 + swing * .49;
    explorer.footprint.position.set(player.x, .025, player.z);
    explorer.footprint.scale.set(2.31 + y * .28, 2.31 + y * .28, 1);
    explorer.footprint.material.opacity = .43 / (1 + y * .53);

    for (const entry of nodeViews.values()) {
      const live = entry.node.hp > 0;
      entry.root.visible = live;
      entry.shadow.material.opacity = live ? .53 : .19;
      if (!live) continue;
      entry.hit *= Math.exp(-dt * 10.5);
      entry.grow += (1 - entry.grow) * (1 - Math.exp(-dt * 8.1));
      const hp = entry.node.hp / entry.node.ore.hp;
      entry.glass.scale.y = .83 + hp * .17 + entry.hit * .07;
      entry.glass.material.emissiveIntensity = (entry.node.ore.rare ? .21 : .122)
        + .035 * Math.sin(t * 2.06 + entry.seed) + entry.hit * .68;
      entry.root.scale.setScalar(entry.scale * Math.max(.12, entry.grow));
      entry.root.rotation.x = Math.sin(t * 36 + entry.seed) * entry.hit * .11 * Number(!reduced);
      entry.root.rotation.z = Math.cos(t * 40 + entry.seed) * entry.hit * .16 * Number(!reduced);
    }

    const marked = nodeViews.get(targetId);
    waypoint.visible = Boolean(marked?.node.hp > 0);
    if (waypoint.visible) {
      waypoint.position.set(marked.node.x, .084, marked.node.z);
      waypoint.scale.setScalar(marked.scale * (1.51 + Math.sin(t * 4.4) * .09));
    }
    marketView.marker.scale.setScalar(1.55 + (targetId === 'sell' ? .29 + Math.sin(t * 6) * .19 : 0));

    clouds.position.x = Math.sin(t * .041) * 6.0;
    clouds.position.z = Math.cos(t * .032) * 4.7;
    if (landmark && zoneNumber < 2) landmark.rotation.z = t * (.30 + zoneNumber * .36);
    else if (landmark) landmark.rotation.y = t * .33;

    let active = 0;
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      p.x += p.dx * dt;
      p.y += p.dy * dt;
      p.z += p.dz * dt;
      p.dy -= 12.5 * dt;
      if (p.y < .09) { p.y = .09; p.dy = Math.abs(p.dy) * .27; p.dx *= .66; p.dz *= .67; }
      const size = p.size * Math.min(1, p.life / .22);
      fragments.setMatrixAt(active, setPose(p.x, p.y, p.z, size, size * .80, size,
        t * 5.7 + p.phase, t * 7.5 + p.phase, p.phase));
      fragments.setColorAt(active, p.color);
      active++;
    }
    fragments.count = active;
    if (active) {
      fragments.instanceMatrix.needsUpdate = true;
      fragments.instanceColor.needsUpdate = true;
    }

    const wide = camera.aspect >= 1;
    const orbit = Number.isFinite(cameraYaw) ? cameraYaw : 0;
    const dx = Math.sin(orbit), dz = Math.cos(orbit);
    const distance = wide ? 9.75 : 10.6;
    camGoal.set(player.x + dx * distance + dz * .82, 5.67 + y * .71, player.z + dz * distance - dx * .82);
    lookGoal.set(player.x - dx * 2.0 + dz * .48, 1.47 + y * .71, player.z - dz * 2.0 - dx * .48);
    const easing = snapCamera || reduced ? 1 : 1 - Math.exp(-dt * 13);
    camPosition.lerp(camGoal, easing);
    lookAt.lerp(lookGoal, easing);
    snapCamera = false;
    camera.position.copy(camPosition);
    camera.lookAt(lookAt);
    camera.updateMatrixWorld();
    sky.position.copy(camera.position);
    renderer.render(scene, camera);
  }

  return { loadZone, update, pick, hit, breakNode, resize };
}
