import * as THREE from './vendor/three.module.js';
import { maskFor } from './puzzles.js';

const step = 1;
const half = .475;
const trench = .157;
const bankY = .155;
const floorY = .028;
const waterY = .074;
const quarter = Math.PI / 2;
const directions = [
  { bit: 1, x: 0, z: -1 },
  { bit: 2, x: 1, z: 0 },
  { bit: 4, x: 0, z: 1 },
  { bit: 8, x: -1, z: 0 },
];
const wood = ['#bb795d', '#c48669', '#b7765d', '#cb8c6e'];
const grass = ['#657d4a', '#7a8a4d', '#73834d', '#697e53'];
const petals = ['#f9b978', '#efd391', '#ee8d7f', '#c3a1cb'];
const tempObject = new THREE.Object3D();

const linear = color => new THREE.Color(color);
const blend = (from, to, alpha) => from + (to - from) * alpha;
const approach = (from, to, rate, dt) => blend(from, to, 1 - Math.exp(-rate * dt));

function rng(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function roundShape(width, depth, radius) {
  const x = width / 2;
  const z = depth / 2;
  const s = new THREE.Shape();
  s.moveTo(-x + radius, -z);
  s.lineTo(x - radius, -z);
  s.quadraticCurveTo(x, -z, x, -z + radius);
  s.lineTo(x, z - radius);
  s.quadraticCurveTo(x, z, x - radius, z);
  s.lineTo(-x + radius, z);
  s.quadraticCurveTo(-x, z, -x, z - radius);
  s.lineTo(-x, -z + radius);
  s.quadraticCurveTo(-x, -z, -x + radius, -z);
  return s;
}

function slab(width, depth, radius, thickness, bevel = .025) {
  const geometry = new THREE.ExtrudeGeometry(roundShape(width, depth, radius), {
    depth: thickness,
    bevelEnabled: bevel > 0,
    bevelSize: bevel,
    bevelThickness: bevel * .64,
    bevelSegments: 2,
    curveSegments: 4,
  });
  geometry.rotateX(-quarter);
  geometry.translate(0, -thickness, 0);
  return geometry;
}

function paintedTiles(mask, baseColor) {
  const coordinates = [-half, -trench, trench, half];
  const holes = mask ? new Set([4]) : new Set();
  if (mask & 1) holes.add(1);
  if (mask & 2) holes.add(5);
  if (mask & 4) holes.add(7);
  if (mask & 8) holes.add(3);
  const roof = linear(baseColor);
  const grout = linear('#5f5647');
  const lip = roof.clone().lerp(linear('#f7d8a9'), .13);
  const positions = [];
  const colors = [];
  const normals = [];
  const indices = [];
  const bevel = .026;
  const groutY = .012;

  function quad(points, surface, normal) {
    const index = positions.length / 3;
    for (const point of points) {
      positions.push(...point);
      colors.push(surface.r, surface.g, surface.b);
      normals.push(...normal);
    }
    indices.push(index, index + 1, index + 2, index, index + 2, index + 3);
  }

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const index = row * 3 + col;
      const x0 = coordinates[col], x1 = coordinates[col + 1];
      const z0 = coordinates[row], z1 = coordinates[row + 1];
      if (holes.has(index)) {
        quad([[x0, floorY, z0], [x0, floorY, z1], [x1, floorY, z1], [x1, floorY, z0]],
          grout, [0, 1, 0]);
        continue;
      }
      const north = row === 0 || holes.has(index - 3);
      const south = row === 2 || holes.has(index + 3);
      const west = col === 0 || holes.has(index - 1);
      const east = col === 2 || holes.has(index + 1);
      const a = x0 + (west ? bevel : 0), b = x1 - (east ? bevel : 0);
      const c = z0 + (north ? bevel : 0), d = z1 - (south ? bevel : 0);
      quad([[a, bankY, c], [a, bankY, d], [b, bankY, d], [b, bankY, c]], roof, [0, 1, 0]);
      const y = bankY - bevel;
      if (north) {
        quad([[x0, y, z0], [a, bankY, c], [b, bankY, c], [x1, y, z0]], lip, [0, .707, -.707]);
        quad([[x0, groutY, z0], [x0, y, z0], [x1, y, z0], [x1, groutY, z0]], roof, [0, 0, -1]);
      }
      if (south) {
        quad([[x0, y, z1], [x1, y, z1], [b, bankY, d], [a, bankY, d]], lip, [0, .707, .707]);
        quad([[x0, groutY, z1], [x1, groutY, z1], [x1, y, z1], [x0, y, z1]], roof, [0, 0, 1]);
      }
      if (west) {
        quad([[x0, y, z0], [x0, y, z1], [a, bankY, d], [a, bankY, c]], lip, [-.707, .707, 0]);
        quad([[x0, groutY, z0], [x0, groutY, z1], [x0, y, z1], [x0, y, z0]], roof, [-1, 0, 0]);
      }
      if (east) {
        quad([[x1, y, z0], [b, bankY, c], [b, bankY, d], [x1, y, z1]], lip, [.707, .707, 0]);
        quad([[x1, groutY, z0], [x1, y, z0], [x1, y, z1], [x1, groutY, z1]], roof, [1, 0, 0]);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setIndex(indices);
  return geometry;
}

function waterSurface(mask) {
  const positions = [];
  const normals = [];
  const indices = [];
  const width = trench - .014;
  function section(a, b, c, d) {
    const i = positions.length / 3;
    positions.push(a, waterY, c, a, waterY, d, b, waterY, d, b, waterY, c);
    normals.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0);
    indices.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  section(-width, width, -width, width);
  if (mask & 1) section(-width, width, -.501, -width);
  if (mask & 2) section(width, .501, -width, width);
  if (mask & 4) section(-width, width, width, .501);
  if (mask & 8) section(-.501, -width, -width, width);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setIndex(indices);
  return geometry;
}

function mesh(geometry, material, parent, x, y, z, sx = 1, sy = 1, sz = 1, shadow = true) {
  const object = new THREE.Mesh(geometry, material);
  object.position.set(x, y, z);
  object.scale.set(sx, sy, sz);
  object.castShadow = shadow;
  object.receiveShadow = true;
  parent.add(object);
  return object;
}

export function createGarden(canvas, onTile) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio || 1, 1.7));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-6, 6, 4, -4, .1, 64);
  camera.position.set(11.4, 18, 14.3);
  camera.lookAt(0, .02, 0);

  const sun = new THREE.DirectionalLight('#fff1cf', 2.6);
  sun.position.set(-6.2, 12, -7.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = sun.shadow.camera.bottom = -9;
  sun.shadow.camera.right = sun.shadow.camera.top = 9;
  sun.shadow.camera.near = .4;
  sun.shadow.camera.far = 33;
  sun.shadow.normalBias = .026;
  sun.shadow.bias = -.00016;
  const bounce = new THREE.DirectionalLight('#fff8e8', .56);
  bounce.position.set(7, 4, 9);
  scene.add(sun, bounce, new THREE.HemisphereLight('#fff9df', '#adcaa0', 1.79));

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: .23 }));
  floor.rotation.x = -quarter;
  floor.position.y = -.77;
  floor.receiveShadow = true;
  scene.add(floor);

  const std = (color, options = {}) => new THREE.MeshStandardMaterial({ color, roughness: .75, ...options });
  const mat = {
    clay: std('#ab6b53'),
    soil: std('#816b4f'),
    rim: std('#e6b68a'),
    mortar: std('#957960'),
    trough: std('#6e7662'),
    tiles: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .82 }),
    sage: std('#689365'),
    moss: std('#859b5d'),
    leaf: std('#568151'),
    paleLeaf: std('#9eb16b'),
    stone: std('#a3a08b'),
    darkStone: std('#848b7a'),
    paleStone: std('#d5d0b8'),
    brass: std('#c68c57', { roughness: .52, metalness: .33 }),
    pot: std('#bf735c'),
    cream: std('#f3e6c9'),
    cobalt: std('#447f79', { roughness: .36 }),
    spring: std('#69bbae', { roughness: .3 }),
    water: std('#3bbcae', {
      emissive: '#073b3e', emissiveIntensity: .37, roughness: .27, metalness: .10,
    }),
    white: new THREE.MeshBasicMaterial({ color: '#dbfff7' }),
    selected: new THREE.MeshBasicMaterial({ color: '#ebbc5f', transparent: true, opacity: .95 }),
    hovered: new THREE.MeshBasicMaterial({ color: '#fff6d8', transparent: true, opacity: .82 }),
  };
  const waterTime = { value: 0 };
  mat.water.onBeforeCompile = shader => {
    shader.uniforms.uFlowTime = waterTime;
    shader.vertexShader = 'varying vec2 vWater;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\nvWater = position.xz;',
    );
    shader.fragmentShader = 'varying vec2 vWater; uniform float uFlowTime;\n'
      + shader.fragmentShader.replace('#include <color_fragment>', /* glsl */`
        #include <color_fragment>
        vec2 p = vWater;
        float direction = abs(p.x) > abs(p.y) ? 1. : 0.;
        float along = mix(p.y, p.x, direction);
        float crosswise = mix(p.x, p.y, direction);
        float ripple = pow(.5 + .5 * sin(along * 30. - uFlowTime * 5.3
          + sin(crosswise * 24. + uFlowTime * 1.4) * .94), 7.);
        float shimmer = pow(.5 + .5 * cos(along * 16. + crosswise * 30.
          + uFlowTime * 3.8), 10.);
        diffuseColor.rgb *= .84 + .28 * ripple;
        diffuseColor.rgb += vec3(.032, .20, .19) * (ripple * .7 + shimmer * .42);
      `);
  };
  const ball = new THREE.SphereGeometry(1, 12, 8);
  const petalBall = new THREE.SphereGeometry(1, 10, 6);
  const stone = new THREE.IcosahedronGeometry(1, 0);
  const stem = new THREE.CylinderGeometry(1, 1, 1, 7);
  const potBody = new THREE.CylinderGeometry(1, .7, 1, 10);
  const bowl = new THREE.CylinderGeometry(1, .85, 1, 18);
  const torus = new THREE.TorusGeometry(1, .085, 8, 32);
  const tileBase = slab(.929, .929, .074, .13, .015);
  const ribbon = slab(.9, .027, .009, .026, .007);
  const tileGeometries = new Map();
  const waterGeometries = new Map();
  const plinthGeometries = new Map();
  const flowerMats = petals.map(color => std(color, { roughness: .58 }));
  const clayAccent = std('#9f5b46');
  let stage = new THREE.Group();
  scene.add(stage);
  let records = [];
  let leakCloud = null;
  let confetti = null;
  let fireflies = null;
  let levelSize = 0;
  let selected = -1;
  let hovered = -1;
  let pointer = null;
  let celebration = 0;
  let leaks = [];
  let currentRotations = [];
  let last = 0;
  let elapsed = 0;

  function placedTile(mask, tint, record) {
    const key = mask + ':' + tint;
    if (!tileGeometries.has(key)) tileGeometries.set(key, paintedTiles(mask, tint));
    mesh(tileBase, mat.mortar, record.rotor, 0, .016, 0, 1, 1, 1, false);
    mesh(tileGeometries.get(key), mat.tiles, record.rotor, 0, 0, 0, 1, 1, 1, false);
    if (mask) {
      if (!waterGeometries.has(mask)) waterGeometries.set(mask, waterSurface(mask));
      record.water = mesh(waterGeometries.get(mask), mat.water, record.rotor, 0, 0, 0, 1, 1, 1, false);
      record.water.visible = false;
    }
  }

  function addLeaf(parent, x, y, z, sx, sy, sz, angle, material) {
    const leaf = mesh(petalBall, material, parent, x, y, z, sx, sy, sz);
    leaf.rotation.set(Math.sin(angle) * .62, angle, Math.cos(angle) * .72);
    return leaf;
  }

  function succulent(parent, x, y, z, size, seed) {
    const material = seed % 3 === 0 ? mat.sage : mat.moss;
    for (let i = 0; i < 6; i++) {
      const angle = i * Math.PI / 3 + seed;
      addLeaf(parent, x + Math.cos(angle) * size * .28, y + size * .40,
        z + Math.sin(angle) * size * .28, size * .23, size * .69, size * .20, -angle, material);
    }
    addLeaf(parent, x, y + size * .78, z, size * .19, size * .58, size * .16, seed, mat.paleLeaf);
  }

  function pebble(parent, x, y, z, size, tint, yaw) {
    const solid = mesh(stone, tint, parent, x, y, z, size, size * .65, size * .83);
    solid.rotation.y = yaw;
    return solid;
  }

  function plantedBed(parent, x, y, z, size, variant) {
    mesh(potBody, mat.pot, parent, x, y + size * .3, z, size, size * .61, size);
    mesh(bowl, mat.rim, parent, x, y + size * .61, z, size * 1.04, size * .12, size * 1.04);
    mesh(bowl, mat.soil, parent, x, y + size * .68, z, size * .83, size * .05, size * .83);
    succulent(parent, x, y + size * .71, z, size * .68, variant);
  }

  function flower(parent, variant) {
    const flower = new THREE.Group();
    flower.position.y = bankY;
    parent.add(flower);
    mesh(bowl, mat.pot, flower, 0, .012, 0, .163, .16, .163);
    mesh(bowl, mat.rim, flower, 0, .093, 0, .187, .042, .187);
    mesh(bowl, mat.soil, flower, 0, .119, 0, .145, .014, .145);
    mesh(stem, mat.leaf, flower, 0, .29, 0, .027, .37, .027);
    addLeaf(flower, -.079, .24, -.024, .108, .032, .065, .35, mat.sage);
    addLeaf(flower, .085, .30, .014, .095, .033, .056, 2.3, mat.leaf);
    const crown = new THREE.Group();
    crown.position.set(0, .486, 0);
    crown.rotation.z = -.12;
    flower.add(crown);
    for (let i = 0; i < 7; i++) {
      const angle = i * Math.PI * 2 / 7;
      const part = mesh(petalBall, flowerMats[variant], crown,
        Math.cos(angle) * .136, .023, Math.sin(angle) * .136, .112, .063, .073);
      part.rotation.y = -angle;
      part.rotation.z = .16;
    }
    mesh(petalBall, mat.brass, crown, 0, .057, 0, .094, .065, .094);
    mesh(petalBall, mat.cream, crown, 0, .107, 0, .04, .018, .04, false);
    crown.scale.setScalar(.34);
    return crown;
  }

  function spring(parent) {
    mesh(bowl, mat.cobalt, parent, 0, .12, 0, .226, .17, .226);
    const edging = mesh(torus, mat.brass, parent, 0, .226, 0, .206, .206, .206);
    edging.rotation.x = -quarter;
    mesh(bowl, mat.spring, parent, 0, .204, 0, .188, .023, .188);
    mesh(stem, mat.cobalt, parent, 0, .26, 0, .035, .17, .035);
    mesh(petalBall, mat.brass, parent, 0, .356, 0, .064, .049, .064);
    const shine = mesh(ball, mat.white, parent, 0, .37, 0, .029, .042, .029, false);
    return shine;
  }

  function outlines(parent, y, material, gap) {
    const group = new THREE.Group();
    const pos = .465 - gap;
    for (const sign of [-1, 1]) {
      mesh(ribbon, material, group, 0, y, pos * sign, .63, 1, 1, false);
      const bar = mesh(ribbon, material, group, pos * sign, y, 0, .63, 1, 1, false);
      bar.rotation.y = quarter;
    }
    parent.add(group);
    group.visible = false;
    group.renderOrder = 2;
    return group;
  }

  function makePlinth(size) {
    if (!plinthGeometries.has(size)) {
      plinthGeometries.set(size, [
        slab(size + .85, size + .85, .29, .18, .065),
        slab(size + .75, size + .75, .25, .36, .040),
        slab(size + .83, size + .83, .27, .14, .055),
        slab(size + .42, size + .42, .19, .052, .020),
      ]);
    }
    const [base, body, rim, top] = plinthGeometries.get(size);
    mesh(base, mat.clay, stage, 0, -.535, 0);
    mesh(body, mat.soil, stage, 0, -.215, 0);
    mesh(rim, mat.rim, stage, 0, -.10, 0);
    mesh(top, mat.trough, stage, 0, -.088, 0);

    const distance = size / 2 + .24;
    const seed = rng(size * 1302 + 18);
    for (const [x, z] of [[-distance, -distance], [distance, -distance], [distance, distance], [-distance, distance]]) {
      const outsideX = x > 0 ? 1 : -1;
      const outsideZ = z > 0 ? 1 : -1;
      const centerX = x + outsideX * .04;
      const centerZ = z + outsideZ * .14;
      const scale = .235 + seed() * .085;
      plantedBed(stage, centerX, -.104, centerZ, scale, Math.floor(seed() * 20));
      pebble(stage, centerX - outsideX * .46, -.05, centerZ + outsideZ * .02,
        .104, mat.stone, seed() * 4);
      pebble(stage, centerX + outsideX * .34, -.046, centerZ - outsideZ * .40,
        .081, mat.paleStone, seed() * 4);
    }
    for (let i = 0; i < size; i++) {
      const loc = (i - (size - 1) / 2) * step;
      for (const sign of [-1, 1]) {
        const z = sign * (size / 2 + .423);
        const x = sign * (size / 2 + .423);
        mesh(ball, mat.brass, stage, loc, -.184, z, .027, .027, .018, false);
        mesh(ball, mat.brass, stage, x, -.184, loc, .018, .027, .027, false);
      }
      const front = size / 2 + .39;
      mesh(ribbon, clayAccent, stage, loc, -.372, front, .56, 1.8, 2.9, false);
    }
  }

  function makeRecord(tile, index, rotations, size) {
    const row = Math.floor(index / size);
    const col = index % size;
    const root = new THREE.Group();
    root.position.set((col - (size - 1) / 2) * step, 0, (row - (size - 1) / 2) * step);
    stage.add(root);
    const rotor = new THREE.Group();
    root.add(rotor);
    const angle = -(rotations[index] || 0) * quarter;
    const record = {
      root, rotor, angle, target: angle, growth: .34, crown: null, springShine: null,
      water: null, wet: false,
      focus: outlines(root, bankY + .032, mat.selected, 0),
      hover: outlines(root, bankY + .026, mat.hovered, .009),
    };
    const variant = (row * 3 + col * 5 + size) % 4;
    const natural = tile.type === 'rock' || tile.type === 'empty';
    const tint = natural ? grass[variant] : tile.fixed ? '#c9a278' : wood[variant];
    placedTile(maskFor(tile.type, 0), tint, record);
    if (tile.type === 'flower') record.crown = flower(rotor, variant);
    if (tile.type === 'spring') record.springShine = spring(rotor);
    if (tile.type === 'rock') {
      pebble(rotor, -.08, .305, -.03, .283, mat.stone, index * 2.35);
      pebble(rotor, .19, .229, .12, .17, mat.darkStone, index * 1.54);
      succulent(rotor, .20, .137, -.19, .079, index % 7);
    } else if (tile.type === 'empty') {
      succulent(rotor, -.10, .151, .065, .112, index % 7);
      pebble(rotor, .214, .166, -.148, .115, mat.paleStone, index * 1.3);
      if (index % 3 === 1) pebble(rotor, .16, .168, .19, .069, mat.stone, index);
    } else if (tile.fixed && tile.type !== 'flower' && tile.type !== 'spring') {
      for (const side of [-1, 1]) {
        mesh(ball, mat.brass, rotor, .335 * side, .166, .335 * side, .042, .026, .042, false);
      }
    }
    rotor.rotation.y = angle;
    return record;
  }

  const leakMat = std('#62cfba', { roughness: .34, emissive: '#216b64', emissiveIntensity: .25 });
  const confettiMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const pollenMat = new THREE.MeshBasicMaterial({
    color: '#f7da92', transparent: true, opacity: .60, depthWrite: false,
  });
  const pollenPositions = [];
  const confettiPositions = [];
  const confettiColors = ['#f9c879', '#ff977b', '#63ae90', '#91d4cc', '#d4a0c9'];
  const leakers = 5;
  const raycaster = new THREE.Raycaster();
  const intersectPoint = new THREE.Vector3();
  const cursor = new THREE.Vector2();
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -.19);
  renderer.shadowMap.autoUpdate = false;

  function matrixAt(instances, index, x, y, z, sx, sy, sz, yaw = 0, pitch = 0, roll = 0) {
    tempObject.position.set(x, y, z);
    tempObject.scale.set(sx, sy, sz);
    tempObject.rotation.set(pitch, yaw, roll);
    tempObject.updateMatrix();
    instances.setMatrixAt(index, tempObject.matrix);
  }

  function dynamicMeshes(size) {
    leakCloud = new THREE.InstancedMesh(petalBall, leakMat, size * size * 4 * leakers);
    leakCloud.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    leakCloud.frustumCulled = false;
    leakCloud.count = 0;
    stage.add(leakCloud);

    const random = rng(size * 931 + 382);
    pollenPositions.length = 0;
    confettiPositions.length = 0;
    fireflies = new THREE.InstancedMesh(stone, pollenMat, 24);
    fireflies.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    fireflies.frustumCulled = false;
    fireflies.visible = !reduced;
    stage.add(fireflies);
    for (let i = 0; i < fireflies.count; i++) {
      const edge = random() < .5 ? -1 : 1;
      pollenPositions.push({
        x: (random() - .5) * (size + 1.4),
        z: edge * (size / 2 + .18 + random() * .40),
        y: .14 + random() * .8,
        phase: random() * 9,
      });
    }

    confetti = new THREE.InstancedMesh(stone, confettiMat, 38);
    confetti.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    confetti.frustumCulled = false;
    confetti.count = 0;
    stage.add(confetti);
    for (let i = 0; i < 38; i++) {
      const angle = random() * 2 * Math.PI;
      confettiPositions.push({
        x: Math.cos(angle) * (1.4 + random() * 2.6),
        z: Math.sin(angle) * (1.4 + random() * 2.6),
        y: 2.2 + random() * 2.7,
        twist: 2 + random() * 6,
      });
      confetti.setColorAt(i, linear(confettiColors[i % confettiColors.length]));
    }
    confetti.instanceColor.needsUpdate = true;
  }

  function load(level, rotations) {
    scene.remove(stage);
    leakCloud?.dispose();
    confetti?.dispose();
    fireflies?.dispose();
    stage = new THREE.Group();
    scene.add(stage);
    levelSize = level.size;
    records = level.tiles.map((tile, index) => makeRecord(tile, index, rotations, levelSize));
    currentRotations = Array.from(rotations);
    leaks = [];
    celebration = 0;
    hovered = -1;
    selected = -1;
    pointer = null;
    makePlinth(levelSize);
    dynamicMeshes(levelSize);
    renderer.shadowMap.needsUpdate = true;
    resize();
  }

  function update(rotations, result, focusIndex) {
    selected = Number.isInteger(focusIndex) ? focusIndex : -1;
    for (let index = 0; index < records.length; index++) {
      const r = records[index];
      const rotation = rotations[index] || 0;
      const delta = (rotation - currentRotations[index] + 6) % 4 - 2;
      r.target -= delta * quarter;
      currentRotations[index] = rotation;
      r.wet = result.wet.has(index);
      r.focus.visible = index === selected;
    }
    leaks = result.leaks.flatMap(({ index, dir }) => {
      const direction = directions.find(candidate => candidate.bit === dir);
      if (!direction || !records[index]) return [];
      return [{ anchor: records[index].root.position, ...direction }];
    });
  }

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    const aspect = w / h;
    const radius = (levelSize || 4) / 2 + .70;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    camera.updateMatrixWorld();
    for (const x of [-radius, radius]) {
      for (const z of [-radius, radius]) {
        for (const y of [-.77, .53]) {
          intersectPoint.set(x, y, z).applyMatrix4(camera.matrixWorldInverse);
          minX = Math.min(minX, intersectPoint.x);
          maxX = Math.max(maxX, intersectPoint.x);
          minY = Math.min(minY, intersectPoint.y);
          maxY = Math.max(maxY, intersectPoint.y);
        }
      }
    }
    const span = Math.max((maxY - minY) / .93, (maxX - minX) / (.95 * aspect));
    const centerX = (maxX + minX) / 2;
    const centerY = (maxY + minY) / 2;
    camera.left = centerX - span * aspect / 2;
    camera.right = centerX + span * aspect / 2;
    camera.top = centerY + span / 2;
    camera.bottom = centerY - span / 2;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }

  function pick(event) {
    if (!levelSize) return -1;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return -1;
    cursor.set((event.clientX - rect.left) / rect.width * 2 - 1,
      -(event.clientY - rect.top) / rect.height * 2 + 1);
    raycaster.setFromCamera(cursor, camera);
    if (!raycaster.ray.intersectPlane(plane, intersectPoint)) return -1;
    const col = Math.floor(intersectPoint.x / step + levelSize / 2);
    const row = Math.floor(intersectPoint.z / step + levelSize / 2);
    if (col < 0 || row < 0 || col >= levelSize || row >= levelSize) return -1;
    return row * levelSize + col;
  }

  canvas.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    hovered = pick(event);
    canvas.style.cursor = hovered >= 0 ? 'pointer' : '';
  });
  canvas.addEventListener('pointerleave', () => { hovered = -1; });
  canvas.addEventListener('pointerdown', event => {
    if (!event.isPrimary || (event.button !== 0 && event.button !== 2)) return;
    pointer = {
      id: event.pointerId, index: pick(event), x: event.clientX, y: event.clientY,
      direction: (event.button === 2 || event.shiftKey) ? -1 : 1,
    };
  });
  canvas.addEventListener('pointerup', event => {
    if (!pointer || pointer.id !== event.pointerId) return;
    const start = pointer;
    pointer = null;
    if (Math.hypot(start.x - event.clientX, start.y - event.clientY) > 11) return;
    if (start.index >= 0 && pick(event) === start.index) onTile(start.index, start.direction);
  });
  canvas.addEventListener('pointercancel', () => { pointer = null; });
  canvas.addEventListener('contextmenu', event => event.preventDefault());
  if (globalThis.ResizeObserver) new ResizeObserver(resize).observe(canvas);
  else globalThis.addEventListener('resize', resize);

  function draw(now) {
    globalThis.requestAnimationFrame(draw);
    const dt = last ? Math.min(.05, (now - last) * .001) : 0;
    last = now;
    if (!canvas.clientWidth || !canvas.clientHeight || !records.length) return;
    elapsed += dt;
    const t = reduced ? 0 : elapsed;
    waterTime.value = t;
    for (const [index, record] of records.entries()) {
      let difference = record.target - record.angle;
      record.angle = Math.abs(difference) < .002 || reduced
        ? record.target : approach(record.angle, record.target, 16, dt);
      difference = Math.min(1, Math.abs(record.target - record.angle) / quarter);
      record.rotor.rotation.y = record.angle;
      const turn = 4 * difference * (1 - difference);
      record.rotor.scale.set(1 - turn * .25, 1, 1 - turn * .25);
      record.rotor.position.y = turn * .048;
      if (record.water) record.water.visible = record.wet;
      if (record.crown) {
        record.growth = reduced ? (record.wet ? 1 : .34)
          : approach(record.growth, record.wet ? 1 : .34, 6, dt);
        record.crown.scale.setScalar(record.growth * (1 + (record.wet ? Math.sin(t * 3 + index) * .023 : 0)));
        record.crown.rotation.z = -.12 + Math.sin(t * 2.2 + index) * .10 * record.growth;
      }
      if (record.springShine) {
        record.springShine.position.y = .38 + Math.sin(t * 4) * .064;
        record.springShine.scale.y = .025 + Math.sin(t * 4) ** 2 * .029;
      }
      record.hover.visible = index === hovered && index !== selected;
    }

    let instances = 0;
    for (const [index, leak] of leaks.entries()) {
      for (let i = 0; i < leakers; i++) {
        const p = (t * 1.63 + i / leakers + index * .38) % 1;
        const reach = .425 + p * .35;
        const side = Math.sin(i * 1.73) * .082 * p;
        const x = leak.anchor.x + leak.x * reach + leak.z * side;
        const z = leak.anchor.z + leak.z * reach - leak.x * side;
        const y = .116 + Math.sin(p * Math.PI) * .16 - .025 * p;
        const radius = .030 * (1 - p * .6);
        matrixAt(leakCloud, instances++, x, y, z, radius, radius * (.75 + p * 1.45), radius);
      }
    }
    leakCloud.count = instances;
    leakCloud.instanceMatrix.needsUpdate = true;

    if (!reduced) {
      for (const [index, mote] of pollenPositions.entries()) {
        const phase = t * .86 + mote.phase;
        const scale = .011 + Math.max(0, Math.sin(phase * 1.8)) * .013;
        matrixAt(fireflies, index, mote.x + Math.sin(phase) * .23, mote.y + Math.cos(phase) * .13,
          mote.z + Math.cos(phase * .7) * .20, scale, scale, scale);
      }
      fireflies.instanceMatrix.needsUpdate = true;
    }

    if (celebration > 0) {
      const age = 1.9 - celebration;
      celebration = Math.max(0, celebration - dt);
      confetti.count = confettiPositions.length;
      for (const [i, particle] of confettiPositions.entries()) {
        const wind = particle.x * age * .68;
        const height = .27 + Math.max(0, particle.y * age - age * age * 3.1);
        const width = .040 * Math.min(1, celebration / .35);
        matrixAt(confetti, i, wind, height, particle.z * age * .68,
          width * 1.55, width * .44, width, age * particle.twist, i + age * 4.2, age * 6.4);
      }
      confetti.instanceMatrix.needsUpdate = true;
    } else {
      confetti.count = 0;
    }
    renderer.render(scene, camera);
  }

  globalThis.requestAnimationFrame(draw);
  return {
    load, update, resize,
    celebrate() { if (!reduced) celebration = 1.9; },
  };
}
