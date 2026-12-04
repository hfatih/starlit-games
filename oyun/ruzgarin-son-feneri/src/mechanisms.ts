import * as THREE from 'three';
import {
  BELL_IDS, BELL_NAMES, BELL_ORDER, DIRECTION_NAMES, DIRECTION_VECTOR, PRISM_DIRECTIONS, PRISM_IDS,
  PRISM_POINTS, WIND_MARKS, WIND_SOLUTION, WIND_SYMBOLS, traceLight, type PuzzleState,
} from './puzzles';
import {
  artwork, box, brass, bronze, cloth, compact, darkMetal, drawMotif, endGrain, frame,
  glow, mesh, patina, planarArt, plaque, plankedWood, stand, stone, stoneLight, tube, type Motif,
} from './mechanism-art';

export interface Target {
  id: string;
  position: THREE.Vector3;
  title: (state: PuzzleState) => string;
  kind: 'wind' | 'prism' | 'bell' | 'sign' | 'gate' | 'lever';
  index?: number;
  text?: string;
  available?: (state: PuzzleState) => boolean;
}

export interface Mechanisms {
  targets: readonly Target[];
  readonly windGateReady: boolean;
  readonly bridgeReady: boolean;
  readonly bellGateReady: boolean;
  sync: (state: PuzzleState, fresh?: boolean) => void;
  update: (dt: number, time: number, reducedMotion: boolean, detailPosition?: THREE.Vector3) => void;
  ring: (index: number) => void;
  setFinale: (progress: number) => void;
}

const FINAL_ORIGIN = new THREE.Vector3(0, 14.7, 63.5);
const OPTICAL_HEIGHT = 4;
const OPTICAL_ORIGIN_Z = 25;
const OPTICAL_FLOOR = 2.8;
const WIND_MOTIFS = ['blank', 'gull', 'wave', 'shell'] as const;
const UP = new THREE.Vector3(0, 1, 0);
const QUARTER_TURN = Math.PI / 2;
const eased = (n: number) => n * n * (3 - 2 * n);

function addTarget(
  list: Target[], id: string, kind: Target['kind'], x: number, y: number, z: number,
  title: string | Target['title'], options: Pick<Target, 'index' | 'text' | 'available'> = {},
) {
  list.push({ id, kind, position: new THREE.Vector3(x, y, z), title: typeof title === 'string' ? () => title : title, ...options });
}

function placeGroup(parent: THREE.Object3D, x: number, y: number, z: number) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  parent.add(group);
  return group;
}

function flatten(parent: THREE.Group, child: THREE.Group) {
  child.updateMatrix();
  for (const object of [...child.children]) {
    object.applyMatrix4(child.matrix);
    parent.add(object);
  }
  child.removeFromParent();
}

function motifBadge(motif: Motif, color = '#f3d698', fill = '#2c3733') {
  return artwork(128, 128, ctx => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(64, 64, 59, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
    drawMotif(ctx, motif, 64, 64, 86, color);
  }, true);
}

function makeTerrainSigns(dock: THREE.Group, lookout: THREE.Group, targets: Target[]) {
  stand(dock, -12, 0.65, -27.8, 1.08, 'Kırık İskele', 'Rüzgâr Terası ↑', undefined, -0.27);
  addTarget(targets, 'dock-sign', 'sign', -12, 1.7, -28, 'İskele tabelasını oku', {
    text: 'Kırık İskele\nAçık renk taş patika Rüzgâr Terası’na çıkar. Fırtınadan sonra ayakta kalan en eski yol bu.',
  });
  stand(lookout, -11, 2.8, 9.6, 1.12, 'Seyir Çıkıntısı', 'Bekçinin notu', 'light', Math.PI * 0.25);
  addTarget(targets, 'overlook-sign', 'sign', -11.2, 3.9, 9.3, 'Bekçinin notunu oku', {
    text: 'Bekçinin notu\nİskeleyi, feneri ve denizi burada tek bakışta görebilirsin. Sis indiğinde rüzgârı dinle, değirmen hâlâ yolu biliyor. — Eski bekçi',
  });
}

function makeGate(parent: THREE.Group, x: number, floor: number, z: number, width: number, height: number, iron: boolean) {
  const stationary = placeGroup(parent, x, floor, z);
  const moving = placeGroup(stationary, 0, 0, 0);
  const wood = new THREE.MeshStandardMaterial({ color: iron ? 0x385048 : 0x685745, roughness: 0.94 });
  const planks = iron ? 9 : 11;
  const plankWidth = width / planks;
  for (let i = 0; i < planks; i++) {
    box(moving, (i + 0.5) * plankWidth - width / 2, height * 0.5, 0, plankWidth - 0.032, height, 0.25, i % 3 === 1 ? plankedWood : wood);
  }
  for (const y of [0.22, height - 0.22]) {
    box(moving, 0, y, -0.145, width, 0.17, 0.11, darkMetal);
    for (let i = 0; i < planks; i++) frame(moving, (i + 0.5) * plankWidth - width / 2, y, -0.22, 0.027, 0.013, bronze, 8);
  }
  const brace = box(moving, 0, height * 0.5, -0.151, Math.hypot(width * 0.94, height * 0.78), 0.13, 0.11, darkMetal);
  brace.rotation.z = Math.atan2(height * 0.78, width * 0.94);
  frame(moving, 0, height * 0.46, -0.2, 0.27, 0.064, patina);
  frame(moving, 0, height * 0.46, -0.25, 0.16, 0.027, brass);
  tube(moving, 0, height * 0.46, -0.28, 0.044, 0.044, 0.09, bronze).rotation.x = QUARTER_TURN;
  const lantern = new THREE.MeshBasicMaterial({ color: 0xcf9258 });
  for (const side of [-1, 1]) {
    box(stationary, side * (width / 2 + 0.03), height * 0.53, -0.045, 0.18, height * 1.12, 0.39, darkMetal);
    frame(stationary, side * (width / 2 + 0.11), height * 0.44, -0.29, 0.117, 0.028, brass);
    tube(stationary, side * (width / 2 + 0.11), height * 0.44, -0.275, 0.09, 0.09, 0.027, lantern).rotation.x = QUARTER_TURN;
  }
  compact(stationary);
  compact(moving);
  let last = -1;
  return (amount: number) => {
    if (amount === last) return;
    last = amount;
    moving.position.y = eased(amount) * (height + 0.25);
    moving.visible = amount < 0.995;
    lantern.color.setHex(amount > 0 ? 0xffd795 : 0x996344);
  };
}

function makeWindmill(parent: THREE.Group) {
  const mill = placeGroup(parent, -6, 2.8, 9);
  const clinker = new THREE.MeshStandardMaterial({ color: 0x6b5443, roughness: 0.96 });
  const roof = new THREE.MeshStandardMaterial({ color: 0x74463a, roughness: 0.91 });
  const linen = new THREE.MeshStandardMaterial({ color: 0xd2b380, roughness: 0.98, side: THREE.DoubleSide });
  tube(mill, 0, 0.27, 0, 1.44, 1.61, 0.54, stone, 10);
  tube(mill, 0, 2.08, 0, 1.08, 1.45, 3.3, clinker, 10);
  tube(mill, 0, 3.78, 0, 1.32, 1.36, 0.28, plankedWood, 10);
  tube(mill, 0, 4.38, 0, 0.04, 1.47, 1.2, roof, 10);
  tube(mill, 0, 4.98, 0, 0.07, 0.115, 0.21, patina, 8);
  for (let i = 0; i < 10; i++) {
    const angle = Math.PI * 2 * i / 10;
    const x = Math.sin(angle);
    const z = Math.cos(angle);
    const timber = box(mill, x * 1.275, 2, z * 1.275, 0.122, 3.15, 0.164, endGrain);
    timber.rotation.set(z * 0.1, angle, -x * 0.1);
  }
  for (const height of [0.61, 1.64, 2.76, 3.18]) {
    const radius = 1.46 - (height - 0.45) * 0.114;
    tube(mill, 0, height, 0, radius, radius, 0.076, endGrain, 10);
  }
  box(mill, 0, 1.04, -1.33, 0.69, 1.19, 0.12, darkMetal);
  box(mill, 0, 1.59, -1.35, 0.9, 0.15, 0.18, endGrain);
  tube(mill, 0, 3.56, -1.14, 0.29, 0.29, 0.84, darkMetal).rotation.x = QUARTER_TURN;
  frame(mill, 0, 2.4, -1.13, 0.32, 0.064, endGrain);
  tube(mill, 0, 2.4, -1.143, 0.27, 0.27, 0.06, darkMetal, 14).rotation.x = QUARTER_TURN;
  box(mill, 0, 2.4, -1.208, 0.039, 0.48, 0.054, brass);
  box(mill, 0, 2.4, -1.209, 0.47, 0.035, 0.054, brass);
  const rotor = placeGroup(mill, 0, 3.56, -1.66);
  rotor.rotation.z = 0.28;
  for (let i = 0; i < 4; i++) {
    const wing = placeGroup(rotor, 0, 0, 0);
    wing.rotation.z = i * QUARTER_TURN;
    box(wing, 0, 1.42, 0, 0.13, 2.85, 0.11, endGrain);
    const canvas = new THREE.Shape().moveTo(0.08, 0.67).lineTo(0.12, 2.64).lineTo(0.9, 2.82).lineTo(0.83, 1.29).closePath();
    mesh(wing, new THREE.ShapeGeometry(canvas), linen, 0, 0, 0.028);
    for (let j = 0; j < 6; j++) {
      const arm = box(wing, 0.44, 1.06 + j * 0.349, -0.015, 0.86, 0.055, 0.064, plankedWood);
      arm.rotation.z = 0.15;
    }
    const hem = box(wing, 0.85, 2.062, -0.01, 0.044, 1.56, 0.065, plankedWood);
    hem.rotation.z = -0.048;
    flatten(rotor, wing);
  }
  tube(rotor, 0, 0, -0.058, 0.28, 0.37, 0.23, endGrain, 10).rotation.x = QUARTER_TURN;
  frame(rotor, 0, 0, -0.175, 0.17, 0.058, darkMetal);
  compact(rotor);
  compact(mill);
  let speed = 0;
  return {
    reset() {
      speed = 0;
      rotor.rotation.z = 0.28;
    },
    update(dt: number, solved: boolean, reduced: boolean) {
      speed = THREE.MathUtils.damp(speed, solved ? 0.51 : 0, 1.6, dt);
      if (!reduced) rotor.rotation.z += dt * speed;
    },
  };
}

function ribbonGeometry() {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(7 * 2 * 3);
  const indices: number[] = [];
  for (let i = 0; i < 6; i++) {
    const next = i * 2;
    indices.push(next, next + 1, next + 2, next + 1, next + 3, next + 2);
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
  geometry.setIndex(indices);
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 2.4);
  return geometry;
}

function makeWind(parent: THREE.Group, millParent: THREE.Group, targets: Target[]) {
  const badges = WIND_MOTIFS.map(motif => motifBadge(motif));
  const lockBadge = motifBadge('lock', '#fae0a1', '#855b34');
  const mill = makeWindmill(millParent);
  const windClueXs = [-5.3667, -1.16, 4.7067];
  const vanes = WIND_MARKS.map((mark, index) => {
    const x = -5 + 5 * index;
    const base = placeGroup(parent, x, 2.8, 4);
    tube(base, 0, 0.095, 0, 0.52, 0.59, 0.19, stone, 8);
    tube(base, 0, 0.44, 0, 0.34, 0.48, 0.64, stone, 8);
    tube(base, 0, 0.79, 0, 0.49, 0.42, 0.14, stoneLight, 8);
    tube(base, 0, 1.24, 0.11, 0.11, 0.18, 0.89, patina, 8);
    plaque(base, mark, '', 0.36, 0.28, 0, 0.41, -0.48);
    const lock = planarArt(base, lockBadge, 0.24, 0.24, 0.38, 0.48, -0.49);
    lock.visible = false;
    const y = 1.45;
    frame(base, 0, y, -0.14, 0.64, 0.04, darkMetal, 32);
    frame(base, 0, y, -0.236, 0.65, 0.024, brass, 32);
    tube(base, 0, y, -0.115, 0.603, 0.603, 0.2, plankedWood, 20).rotation.x = QUARTER_TURN;
    const marker = new THREE.Shape().moveTo(-0.102, 0).lineTo(0.102, 0).lineTo(0, -0.27).closePath();
    const pointerMaterial = brass.clone();
    mesh(base, new THREE.ShapeGeometry(marker), pointerMaterial, 0, y + 0.747, -0.32).rotation.y = Math.PI;
    const rotor = placeGroup(base, 0, y, -0.279);
    for (let i = 0; i < 4; i++) {
      const angle = i * QUARTER_TURN;
      const arm = placeGroup(rotor, 0, 0, 0);
      arm.rotation.z = -angle;
      const paddle = box(arm, 0, 0.317, -0.012, 0.264, 0.42, 0.072, patina);
      paddle.rotation.z = 0.034;
      planarArt(arm, badges[i], 0.29, 0.29, 0, 0.389, -0.067);
      flatten(rotor, arm);
    }
    tube(rotor, 0, 0, -0.04, 0.14, 0.14, 0.15, bronze, 14).rotation.x = QUARTER_TURN;
    frame(rotor, 0, 0, -0.127, 0.084, 0.021, darkMetal, 12);
    compact(rotor);
    const pennant = mesh(base, ribbonGeometry(), cloth, 0.21, 1.82, 0.15);
    const flagPositions = pennant.geometry.getAttribute('position');
    const heading = new THREE.Vector2(-6 - x, 5).normalize();
    const solution = WIND_SOLUTION[index];
    const clueX = windClueXs[index];
    const clueTitle = `${mark} · ${WIND_SYMBOLS[solution].name}`;
    const clue = placeGroup(parent, clueX, 2.8, -1.78);
    clue.rotation.y = Math.PI;
    plaque(clue, clueTitle, '', 1.4, 0.39, 0, 0.97, -0.15, WIND_MOTIFS[solution]);
    addTarget(targets, `wind-clue-${index}`, 'sign', clueX, 3.77, -1.48, 'Kabartmayı oku', {
      text: `${clueTitle}\nKorkuluk dikmesindeki simge, aynı Roma rakamını taşıyan taş kaideye ait.`,
    });
    addTarget(targets, `wind-${index}`, 'wind', x, 3.98, 3.36, state => {
      const symbol = WIND_SYMBOLS[state.wind[index]].name;
      return state.progress.wind ? `${mark} · ${symbol} · Kilitli` : `${mark} · ${symbol} · Kanadı çevir`;
    }, { index });
    compact(base);
    let rotation = 0;
    let desired = 0;
    let indexState = 0;
    let correct = false;
    let lastFlowTime = -1;
    let lastCorrect = false;
    return {
      sync(next: number, fresh: boolean) {
        if (fresh) {
          rotation = desired = next * QUARTER_TURN;
          rotor.rotation.z = rotation;
        } else if (next !== indexState) {
          desired += ((next - indexState + 4) % 4) * QUARTER_TURN;
        }
        indexState = next;
        correct = next === solution;
        lock.visible = correct;
        pointerMaterial.color.setHex(correct ? 0xffdf92 : 0xa08350);
      },
      update(dt: number, time: number, reduced: boolean) {
        rotation = reduced ? desired : THREE.MathUtils.damp(rotation, desired, 13, dt);
        rotor.rotation.z = rotation;
        const flowTime = reduced ? 0 : time;
        if (flowTime === lastFlowTime && correct === lastCorrect) return;
        lastFlowTime = flowTime;
        lastCorrect = correct;
        for (let i = 0; i <= 6; i++) {
          const t = i / 6;
          const length = t * (correct ? 1.34 : 0.77);
          const slack = Math.sin(flowTime * 4.6 - t * 4) * t * (correct ? 0.027 : 0.14);
          const spread = 0.128 * (1 - t * 0.61);
          const px = (correct ? heading.x : 0.31) * length + slack;
          const pz = (correct ? heading.y : 0.72) * length;
          const py = (correct ? -0.06 * t : -0.51 * t * t) + slack * 0.72;
          flagPositions.setXYZ(i * 2, px, py + spread, pz);
          flagPositions.setXYZ(i * 2 + 1, px, py - spread, pz);
        }
        flagPositions.needsUpdate = true;
        pennant.geometry.computeVertexNormals();
      },
    };
  });
  const gate = makeGate(parent, 0, 2.8, 12.5, 3.8, 3.05, false);
  addTarget(targets, 'wind-gate', 'gate', 0, 4.02, 11.98, 'Sarnıç kapısını incele', {
    text: 'Değirmen durdukça kapı açılmıyor.', available: state => !state.progress.wind,
  });
  return { mill, vanes, gate };
}

function makeCisternPlan(parent: THREE.Group, targets: Target[]) {
  const art = artwork(512, 448, ctx => {
    ctx.fillStyle = '#324640';
    ctx.fillRect(0, 0, 512, 448);
    ctx.strokeStyle = '#c0a673';
    ctx.lineWidth = 4;
    ctx.strokeRect(12, 12, 488, 424);
    ctx.strokeStyle = '#769084';
    ctx.lineWidth = 2;
    ctx.strokeRect(49, 99, 393, 280);
    ctx.clearRect(234, 371, 31, 16);
    ctx.fillStyle = '#f4dfad';
    ctx.textAlign = 'center';
    ctx.font = 'bold 33px Georgia, serif';
    ctx.fillText('CAM SARNIÇ', 255, 60);
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.fillText('↓  GİRİŞ', 255, 414);
    ctx.fillText('K ↑', 436, 76);
    for (const [id, [x, z]] of Object.entries(PRISM_POINTS)) {
      const px = 249 + x * 21;
      const py = 279 - z * 18;
      ctx.beginPath();
      ctx.arc(px, py, 7, 0, Math.PI * 2);
      ctx.fillStyle = id === 'receiver' ? '#fae0a1' : '#90d9c8';
      ctx.fill();
      ctx.fillStyle = '#f4dfad';
      ctx.fillText(id === 'source' ? 'Kaynak' : id === 'receiver' ? 'Alıcı' : id, px, py - 16);
    }
  });
  const displayX = 2.18;
  const displayZ = 21.65;
  box(parent, displayX, OPTICAL_FLOOR + 0.055, displayZ, 2.38, 0.12, 2.08, stoneLight);
  const map = mesh(parent, new THREE.PlaneGeometry(2.24, 1.96), art, displayX, OPTICAL_FLOOR + 0.117, displayZ);
  map.rotation.x = QUARTER_TURN;
  addTarget(targets, 'prism-plan', 'sign', displayX, OPTICAL_FLOOR + 0.4, displayZ - 0.53, 'Zemin planını oku', {
    text: 'Cam Sarnıç planı\nBatı gözü ışık kaynağıdır. A girişe yakındır, B sarnıcın kuzeybatısında, C kuzeydoğusundadır. Alıcı, C’nin güneyindeki bakır yuvadır. Oklar her prizmanın çıkış yönünü gösterir.',
  });
}

function makeBridge(parent: THREE.Group) {
  const stoneGeometry = new THREE.BoxGeometry(3.54, 0.34, 0.99);
  const stoneDeck = new THREE.InstancedMesh(stoneGeometry, stoneLight, 9);
  const channels = new THREE.InstancedMesh(new THREE.BoxGeometry(0.08, 0.024, 0.97), glow, 18);
  const bands = new THREE.InstancedMesh(new THREE.BoxGeometry(0.18, 0.17, 0.97), patina, 18);
  const leadingEdge = box(parent, 0, 2.67, 34, 3.61, 0.26, 0.14, bronze);
  const matrix = new THREE.Matrix4();
  const stoneColor = new THREE.Color();
  const shades = [0xdad7bf, 0xc4c4af, 0xe5d9bb];
  for (let i = 0; i < 9; i++) stoneDeck.setColorAt(i, stoneColor.setHex(shades[i % shades.length]));
  parent.add(stoneDeck, channels, bands);
  [stoneDeck, channels, bands].forEach(part => {
    part.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    part.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 2.7, 38.5), 5.1);
  });
  let last = -1;
  return (amount: number) => {
    if (last === amount) return;
    last = amount;
    const length = 9 * eased(amount);
    const count = Math.ceil(length);
    stoneDeck.count = count;
    channels.count = bands.count = count * 2;
    for (let i = 0; i < count; i++) {
      const portion = Math.min(1, length - i);
      const z = 34 + i + 0.5 * portion;
      matrix.makeScale(1, 1, portion).setPosition(0, 2.63, z);
      stoneDeck.setMatrixAt(i, matrix);
      for (let side = 0; side < 2; side++) {
        const direction = side * 2 - 1;
        matrix.makeScale(1, 1, portion).setPosition(1.64 * direction, 2.805, z);
        channels.setMatrixAt(i * 2 + side, matrix);
        matrix.setPosition(1.7 * direction, 2.59, z);
        bands.setMatrixAt(i * 2 + side, matrix);
      }
    }
    [stoneDeck, channels, bands].forEach(part => { part.instanceMatrix.needsUpdate = true; });
    leadingEdge.visible = count > 0;
    leadingEdge.position.z = 34 + length - 0.045;
  };
}

function makeLight(parent: THREE.Group, bridge: THREE.Group, targets: Target[]) {
  makeCisternPlan(parent, targets);
  const crystal = new THREE.MeshStandardMaterial({
    color: 0x8eb5a7, emissive: 0x39564c, emissiveIntensity: 0.53, metalness: 0.26, roughness: 0.22,
  });
  const prismLit = new THREE.MeshStandardMaterial({
    color: 0xbfeadd, emissive: 0x85dcc9, emissiveIntensity: 0.75, metalness: 0.15, roughness: 0.22,
  });
  const glassCut = new THREE.OctahedronGeometry(0.325, 0);
  const prismParts = PRISM_IDS.map((id, index) => {
    const [x, localZ] = PRISM_POINTS[id];
    const z = OPTICAL_ORIGIN_Z + localZ;
    const prism = placeGroup(parent, x, OPTICAL_FLOOR, z);
    tube(prism, 0, 0.11, 0, 0.45, 0.54, 0.22, stone, 6);
    tube(prism, 0, 0.48, 0, 0.29, 0.38, 0.54, patina, 6);
    tube(prism, 0, 0.73, 0, 0.44, 0.34, 0.09, bronze, 8);
    plaque(prism, id, '', 0.31, 0.265, 0, 0.4, -0.392);
    frame(prism, 0, 1.2, -0.04, 0.421, 0.036, patina).rotation.y = 0.3;
    frame(prism, 0, 1.2, -0.04, 0.439, 0.025, brass).rotation.y = 1.36;
    frame(prism, 0, 1.16, 0, 0.47, 0.026, bronze, 30).rotation.x = QUARTER_TURN;
    const glass = mesh(prism, glassCut, crystal, 0, 1.2, 0);
    glass.scale.y = 1.23;
    const arrow = placeGroup(prism, 0, 1.08, 0);
    box(arrow, 0, 0, 0.527, 0.08, 0.068, 0.33, brass);
    tube(arrow, 0, 0, 0.746, 0, 0.135, 0.26, brass, 3).rotation.x = QUARTER_TURN;
    frame(prism, 0, 0.97, 0, 0.56, 0.017, darkMetal, 26).rotation.x = QUARTER_TURN;
    compact(prism);
    compact(arrow);
    addTarget(targets, `prism-${index}`, 'prism', x, 3.82, z - 0.59, state => {
      const step = state.prism[index];
      const direction = DIRECTION_NAMES[PRISM_DIRECTIONS[id][step]];
      return `Prizma ${id} · ${step} · ${direction}${state.progress.light ? ' · Kilitli' : ' · Çevir'}`;
    }, { index });
    return {
      glass,
      set(step: number, lit: boolean, fresh: boolean) {
        const [dx, dz] = DIRECTION_VECTOR[PRISM_DIRECTIONS[id][step]];
        arrow.rotation.y = Math.atan2(dx, dz);
        glass.material = lit ? prismLit : crystal;
        if (fresh) glass.rotation.y = arrow.rotation.y + 0.35;
      },
      update(dt: number, reduced: boolean) {
        glass.rotation.y = reduced ? arrow.rotation.y + 0.35 : THREE.MathUtils.damp(glass.rotation.y, arrow.rotation.y + 0.35, 10, dt);
      },
    };
  });
  const [sourceX, sourceZ] = PRISM_POINTS.source;
  const source = placeGroup(parent, sourceX, OPTICAL_FLOOR, OPTICAL_ORIGIN_Z + sourceZ);
  tube(source, 0, 0.24, 0, 0.29, 0.51, 0.48, stone, 6);
  tube(source, 0, 0.775, 0, 0.25, 0.32, 0.65, patina, 6);
  tube(source, 0.033, 1.2, 0, 0.35, 0.22, 0.52, bronze, 10).rotation.z = -QUARTER_TURN;
  frame(source, 0.306, 1.2, 0, 0.277, 0.041, brass, 30).rotation.y = QUARTER_TURN;
  const lensColor = new THREE.MeshBasicMaterial({ color: 0xcaf5db });
  tube(source, 0.306, 1.2, 0, 0.24, 0.24, 0.059, lensColor, 16).rotation.z = QUARTER_TURN;
  compact(source);

  const [receiverX, receiverZ] = PRISM_POINTS.receiver;
  const receiver = placeGroup(parent, receiverX, OPTICAL_FLOOR, OPTICAL_ORIGIN_Z + receiverZ);
  tube(receiver, 0, 0.16, 0, 0.5, 0.55, 0.32, stone, 8);
  tube(receiver, 0, 0.58, 0, 0.3, 0.43, 0.59, patina, 8);
  box(receiver, 0, 1.1, 0, 0.73, 0.63, 0.53, darkMetal);
  frame(receiver, 0, 1.2, 0.29, 0.278, 0.063, brass);
  frame(receiver, 0, 1.2, -0.29, 0.24, 0.042, brass);
  const collectorColor = new THREE.MeshBasicMaterial({ color: 0x3c6b63 });
  tube(receiver, 0, 1.2, 0.307, 0.223, 0.223, 0.08, collectorColor, 12).rotation.x = QUARTER_TURN;
  tube(receiver, 0, 1.2, -0.3, 0.194, 0.194, 0.054, collectorColor, 12).rotation.x = QUARTER_TURN;
  for (const x of [-0.234, -0.12, 0, 0.12, 0.234]) {
    box(receiver, x, 0.62, -0.383, 0.034, 0.26, 0.025, collectorColor);
  }
  plaque(receiver, 'Alıcı', '', 0.45, 0.236, 0, 0.31, -0.418, 'light');
  compact(receiver);

  const steamMaterial = new THREE.MeshBasicMaterial({ color: 0xb7d8ca, transparent: true, opacity: 0.19, depthWrite: false });
  const steam = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.22, 0), steamMaterial, 9);
  steam.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1.7, 0), 2.5);
  steam.visible = false;
  receiver.add(steam);
  const steamMatrix = new THREE.Matrix4();

  const segments = placeGroup(parent, 0, 0, 0);
  const beamCore = new THREE.MeshBasicMaterial({ color: 0xdcfff0 });
  const beamGlow = new THREE.MeshBasicMaterial({
    color: 0x6bf1cc, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const endpointColor = new THREE.MeshBasicMaterial({ color: 0xc4fff0 });
  const direction = new THREE.Vector3();
  const beams = Array.from({ length: 4 }, () => {
    const segment = placeGroup(segments, 0, 0, 0);
    tube(segment, 0, 0, 0, 0.028, 0.028, 1, beamCore, 8);
    tube(segment, 0, 0, 0, 0.094, 0.094, 1, beamGlow, 10);
    const hit = mesh(segments, new THREE.SphereGeometry(0.095, 10, 7), endpointColor);
    return { segment, hit };
  });
  const drawBridge = makeBridge(bridge);
  addTarget(targets, 'light-gate', 'gate', 0, 3.64, 33.2, 'Köprü yatağını incele', {
    text: 'Alıcıya ışık ulaşınca taş köprü açılacak.', available: state => !state.progress.light,
  });
  let steamTime = 3;
  let receiverWasLit = false;
  return {
    sync(state: PuzzleState, fresh: boolean) {
      const path = traceLight(state.prism);
      const lit = new Set(path.segments.map(segment => segment.hit));
      prismParts.forEach((part, index) => part.set(state.prism[index], lit.has(PRISM_IDS[index]), fresh));
      beams.forEach(({ segment, hit }, index) => {
        const ray = path.segments[index];
        segment.visible = Boolean(ray);
        hit.visible = ray?.hit === 'wall';
        if (!ray) return;
        const [x1, z1] = ray.from;
        const [x2, z2] = ray.to;
        direction.set(x2 - x1, 0, z2 - z1);
        segment.scale.y = direction.length();
        segment.quaternion.setFromUnitVectors(UP, direction.normalize());
        segment.position.set((x1 + x2) / 2, OPTICAL_HEIGHT, OPTICAL_ORIGIN_Z + (z1 + z2) / 2);
        hit.position.set(x2 - direction.x * 0.026, OPTICAL_HEIGHT, OPTICAL_ORIGIN_Z + z2 - direction.z * 0.026);
      });
      collectorColor.color.setHex(path.reachedReceiver ? 0xc8ffd9 : 0x3c6b63);
      if (path.reachedReceiver && !receiverWasLit && !fresh) steamTime = 0;
      if (fresh) steamTime = 3;
      receiverWasLit = path.reachedReceiver;
    },
    update(dt: number, reduced: boolean, bridgeAmount: number) {
      prismParts.forEach(part => part.update(dt, reduced));
      drawBridge(bridgeAmount);
      steamTime = Math.min(3, steamTime + dt);
      steam.visible = !reduced && steamTime < 2.3;
      if (!steam.visible) return;
      steamMaterial.opacity = 0.22 * (1 - steamTime / 2.35);
      for (let i = 0; i < steam.count; i++) {
        const t = (steamTime + i / steam.count) % 1;
        const spread = 0.06 + t * 0.27;
        const scale = 0.24 + t;
        steamMatrix.makeScale(scale, scale * 1.14, scale).setPosition(
          Math.sin(t * 5 + i * 2) * spread, 1.37 + t * 1.15, Math.cos(t * 5 + i * 5) * spread,
        );
        steam.setMatrixAt(i, steamMatrix);
      }
      steam.instanceMatrix.needsUpdate = true;
    },
  };
}

function makeBells(parent: THREE.Group, targets: Target[]) {
  const bellMetal = new THREE.MeshStandardMaterial({ color: 0x9c6a46, metalness: 0.71, roughness: 0.45 });
  const bellEdge = new THREE.MeshStandardMaterial({ color: 0xc2945f, metalness: 0.57, roughness: 0.49 });
  const bells = BELL_IDS.map((id, index) => {
    const x = 5 - index * 5;
    const z = 49;
    const stand = placeGroup(parent, x, 2.8, z);
    const swing = placeGroup(stand, 0, 2.32, 0);
    const scale = [0.85, 1.23, 1.02][index];
    for (const side of [-1, 1]) {
      box(stand, side, 0.15, 0, 0.48, 0.3, 0.47, stone);
      const post = box(stand, side, 1.33, 0, 0.26, 2.31, 0.26, plankedWood);
      post.rotation.z = side * 0.027;
      const support = box(stand, side * 0.69, 2.11, -0.005, 0.18, 0.81, 0.19, endGrain);
      support.rotation.z = side * -0.58;
      box(stand, side, 0.41, 0, 0.28, 0.12, 0.31, darkMetal);
      box(stand, side, 2.3, -0.146, 0.31, 0.18, 0.06, darkMetal);
    }
    box(stand, 0, 2.49, 0, 2.33, 0.28, 0.35, endGrain);
    box(stand, 0, 2.63, 0, 2.43, 0.08, 0.38, plankedWood);
    tube(stand, 0, 2.34, 0, 0.081, 0.081, 2.14, darkMetal).rotation.z = QUARTER_TURN;
    tube(swing, 0, -0.14, 0, 0.102, 0.158, 0.29, patina, 10);

    const bell = placeGroup(swing, 0, -0.17, 0);
    const profile = [
      [0.00, -0.91], [0.57, -0.91], [0.635, -0.86], [0.618, -0.79], [0.54, -0.73], [0.44, -0.57],
      [0.365, -0.33], [0.30, -0.19], [0.215, -0.075], [0.119, -0.025], [0.0, -0.012],
    ].map(([radius, y]) => new THREE.Vector2(radius * scale, y * scale));
    mesh(bell, new THREE.LatheGeometry(profile, 16), bellMetal);
    for (const [radius, y, thickness] of [[0.60, -0.837, 0.042], [0.505, -0.70, 0.019], [0.274, -0.146, 0.017]]) {
      frame(bell, 0, y * scale, 0, radius * scale, thickness, bellEdge).rotation.x = QUARTER_TURN;
    }
    const crest = motifBadge(id, '#fce1a6', '#58432d');
    planarArt(bell, crest, 0.44 * scale, 0.44 * scale, 0, -0.52 * scale, -0.479 * scale);
    tube(bell, 0, -0.91 * scale, 0, 0.047, 0.047, 0.2, darkMetal, 8);
    mesh(bell, new THREE.SphereGeometry(0.109 * scale, 10, 7), bellEdge, 0, -0.993 * scale, 0);
    const ropeLength = 0.69 + (1.24 - scale) * 0.5;
    const tether = tube(stand, 0, 0.64, -0.42, 0.028, 0.028, ropeLength, endGrain, 8);
    tether.rotation.x = -0.12;
    frame(stand, 0, 0.29, -0.42, 0.106, 0.031, endGrain, 12);
    compact(stand);
    compact(swing);
    compact(bell);
    addTarget(targets, `bell-${index}`, 'bell', x, 3.93, z - 0.68,
      state => `${BELL_NAMES[id]} · ${state.progress.bells ? 'Sessiz' : 'Çanı çal'}`, { index });
    let elapsed = 2;
    return {
      ring() { elapsed = 0; },
      reset() { elapsed = 2; swing.rotation.x = 0; },
      update(dt: number, reduced: boolean) {
        elapsed = Math.min(2, elapsed + dt);
        swing.rotation.x = reduced || elapsed >= 1.5 ? 0 : Math.sin(elapsed * 13.3) * 0.43 * Math.exp(-elapsed * 2.8);
      },
    };
  });

  const steps = [[2.8, 2.92, 56.35], [2.92, 3.04, 57.5], [3.04, 3.15, 58.55]];
  BELL_ORDER.forEach((id, index) => {
    const [bottom, top, z] = steps[index];
    const y = (top + bottom) * 0.5;
    const art = artwork(384, 47, ctx => {
      ctx.fillStyle = '#3f463a';
      ctx.fillRect(0, 0, 384, 47);
      ctx.strokeStyle = '#ae9565';
      ctx.lineWidth = 2;
      ctx.strokeRect(3, 3, 378, 41);
      drawMotif(ctx, id, 88, 23, 38, '#eed7a6');
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = 'bold 31px Georgia, serif';
      ctx.fillStyle = '#f9e4bc';
      ctx.fillText(BELL_NAMES[id], 129, 24, 231);
    });
    planarArt(parent, art, 0.83, 0.102, 0, y, z - 0.033);
    addTarget(targets, `bell-step-${index}`, 'sign', 0, y + 0.45, z - 0.18, 'Basamaktaki kabartmayı oku', {
      text: `${BELL_NAMES[id]}\n${['En alt basamak', 'Orta basamak', 'En üst basamak'][index]}.`,
    });
  });
  stand(parent, -2.63, 2.8, 55.42, 0.83, 'Ses aşağıdan', 'yükselir.', undefined, 0.15);
  addTarget(targets, 'bell-clue', 'sign', -2.63, 3.63, 55.18, 'Merdivenin levhasını oku', {
    text: 'Ses aşağıdan yükselir.\nMerdivenin her basamağında çanlardan biri işlenmiş.',
  });

  const gate = makeGate(parent, 0, 3.15, 59.3, 3.1, 2.81, true);
  addTarget(targets, 'bell-gate', 'gate', 0, 4.22, 58.88, 'Fener kapısını incele', {
    text: 'Kapıyı açmak için üç çanı basamakların sırasına göre çal.', available: state => !state.progress.bells,
  });
  const progress = placeGroup(parent, 0, 5.52, 59.1);
  box(progress, 0, 0, 0.008, 1.65, 0.38, 0.22, stone);
  const plaques = BELL_ORDER.map((id, index) => {
    const x = (1 - index) * 0.47;
    frame(progress, x, 0, -0.125, 0.142, 0.028, brass);
    const marker = planarArt(progress, motifBadge(id, '#f5d9a1', '#a4713f'), 0.29, 0.29, x, 0, -0.161);
    tube(progress, x, 0, -0.11, 0.129, 0.129, 0.036, darkMetal).rotation.x = QUARTER_TURN;
    return marker;
  });
  compact(progress);
  return {
    gate,
    sync(count: number, fresh: boolean) {
      plaques.forEach((marker, index) => { marker.visible = index < count; });
      if (fresh) bells.forEach(bell => bell.reset());
    },
    update(dt: number, reduced: boolean) { bells.forEach(bell => bell.update(dt, reduced)); },
    ring(index: number) { bells[index]?.ring(); },
  };
}

function makeFresnel(parent: THREE.Group, radius: number, litMaterial: THREE.Material) {
  const lensSet = placeGroup(parent, 0, 0, 0);
  const glass = new THREE.MeshStandardMaterial({
    color: 0xd0ae73, metalness: 0.34, roughness: 0.31, transparent: true, opacity: 0.69, depthWrite: false,
  });
  const clearGlass = new THREE.MeshStandardMaterial({ color: 0xdbca90, metalness: 0.31, roughness: 0.21 });
  tube(lensSet, 0, 0, 0, radius * 0.76, radius * 0.76, radius * 1.15, glass, 12);
  for (const side of [-1, 1]) {
    frame(lensSet, 0, side * radius * 0.53, 0, radius * 0.79, radius * 0.077, bronze).rotation.x = QUARTER_TURN;
    for (const step of [0.24, 0.41, 0.58]) {
      frame(lensSet, 0, side * step * radius, 0, (0.84 + 0.06 * step) * radius, radius * 0.013, brass).rotation.x = QUARTER_TURN;
    }
    const front = placeGroup(lensSet, 0, 0, side * radius * 0.69);
    tube(front, 0, 0, 0, radius * 0.53, radius * 0.53, radius * 0.11, clearGlass, 16).rotation.x = QUARTER_TURN;
    for (const ridge of [0.1, 0.22, 0.37, 0.52]) {
      frame(front, 0, 0, side * radius * 0.065, radius * ridge, radius * 0.023, brass);
    }
    compact(front);
  }
  mesh(lensSet, new THREE.OctahedronGeometry(radius * 0.36), litMaterial).scale.y = 1.45;
  compact(lensSet);
  return lensSet;
}

function makeFinal(parent: THREE.Group, beaconParent: THREE.Group, lanternDetails: THREE.Group, targets: Target[]) {
  const lampCore = new THREE.MeshStandardMaterial({ color: 0x806b4b, emissive: 0xffae48, emissiveIntensity: 0 });
  const lamp = placeGroup(parent, -0.73, 3.15, 65.72);
  tube(lamp, 0, 0.1, 0, 0.69, 0.78, 0.2, stone, 12);
  tube(lamp, 0, 0.49, 0, 0.33, 0.54, 0.63, patina, 12);
  tube(lamp, 0, 0.8, 0, 0.68, 0.51, 0.15, bronze, 12);
  tube(lamp, 0, 0.89, 0, 0.59, 0.59, 0.12, darkMetal, 12);
  const gear = placeGroup(lamp, 0, 0.555, -0.372);
  frame(gear, 0, 0, 0, 0.25, 0.059, darkMetal);
  frame(gear, 0, 0, -0.061, 0.128, 0.029, brass);
  for (let i = 0; i < 12; i++) {
    const angle = Math.PI * i / 6;
    const spoke = box(gear, Math.sin(angle) * 0.29, Math.cos(angle) * 0.29, 0, 0.073, 0.11, 0.117, bronze);
    spoke.rotation.z = -angle;
  }
  for (let i = 0; i < 3; i++) {
    const spoke = box(gear, 0, 0, -0.046, 0.043, 0.47, 0.061, bronze);
    spoke.rotation.z = Math.PI * i / 3;
  }
  compact(gear);
  compact(lamp);
  const frameGroup = placeGroup(lamp, 0, 1.42, 0);
  const fresnel = makeFresnel(frameGroup, 0.67, lampCore);

  const leverStand = placeGroup(parent, 1.3, 3.15, 65);
  tube(leverStand, 0, 0.125, 0, 0.34, 0.43, 0.25, stone, 8);
  tube(leverStand, 0, 0.46, 0, 0.255, 0.36, 0.49, patina, 8);
  box(leverStand, 0, 0.72, 0, 0.49, 0.23, 0.49, darkMetal);
  frame(leverStand, -0.248, 0.76, 0, 0.108, 0.038, brass).rotation.y = QUARTER_TURN;
  frame(leverStand, 0.248, 0.76, 0, 0.108, 0.038, brass).rotation.y = QUARTER_TURN;
  const lever = placeGroup(leverStand, 0, 0.75, 0);
  tube(lever, 0, 0.27, 0, 0.041, 0.069, 0.55, bronze, 10);
  tube(lever, 0, 0.555, 0, 0.08, 0.074, 0.33, endGrain, 10).rotation.z = QUARTER_TURN;
  compact(lever);
  plaque(leverStand, 'Mercek', '', 0.39, 0.21, 0, 0.44, -0.354, 'light');
  compact(leverStand);
  addTarget(targets, 'lever', 'lever', 1.3, 4.15, 64.44, state => state.progress.lighthouse ? 'Fener yanıyor' : 'Feneri yak', {
    available: state => state.progress.bells,
  });

  const beaconColor = new THREE.MeshBasicMaterial({ color: 0xe7ac55, toneMapped: false });
  const beacon = placeGroup(beaconParent, FINAL_ORIGIN.x, FINAL_ORIGIN.y, FINAL_ORIGIN.z);
  const beaconLens = makeFresnel(lanternDetails, 0.81, lampCore);
  beaconLens.position.copy(FINAL_ORIGIN);
  const beaconOrb = mesh(beacon, new THREE.SphereGeometry(0.35, 12, 8), beaconColor);
  const point = new THREE.PointLight(0xffb057, 0, 8.5, 2);
  beacon.add(point);
  const glowPoint = new THREE.PointLight(0xffc47b, 0, 4.5, 2);
  glowPoint.position.y = 1.42;
  lamp.add(glowPoint);

  const beamPivot = placeGroup(beacon, 0, 0, 0);
  const beamShape = new THREE.CylinderGeometry(6.8, 0.18, 65, 24, 12, true);
  beamShape.translate(0, 32.5, 0);
  beamShape.rotateX(QUARTER_TURN);
  const beamMaterial = new THREE.ShaderMaterial({
    side: THREE.DoubleSide, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    uniforms: { strength: { value: 0 } },
    vertexShader: `varying float alongBeam;
      void main() {
        alongBeam = clamp(position.z / 65.0, 0.0, 1.0);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `uniform float strength;
      varying float alongBeam;
      void main() {
        float fade = pow(1.0 - alongBeam, 1.5) * smoothstep(0.0, 0.027, alongBeam);
        gl_FragColor = vec4(1.0, 0.75, 0.39, strength * fade);
      }`,
  });
  const beam = mesh(beamPivot, beamShape, beamMaterial);
  beam.rotation.x = 0.138;
  beam.renderOrder = 3;
  beaconOrb.visible = false;
  beam.visible = false;
  let active = false;
  let phase = 0;
  let leverAngle = -0.39;
  return {
    set(p: number) {
      const finale = THREE.MathUtils.clamp(p, 0, 1);
      const bright = THREE.MathUtils.smoothstep(finale, 0.02, 0.29);
      beaconOrb.visible = bright > 0;
      beam.visible = bright > 0;
      beamMaterial.uniforms.strength.value = bright * 0.19;
      lampCore.emissiveIntensity = bright * 1.66;
      point.intensity = bright * 37;
      glowPoint.intensity = bright * 7;
    },
    sync(state: PuzzleState, fresh: boolean) {
      active = state.progress.lighthouse;
      if (fresh) {
        phase = 0;
        leverAngle = active ? 0.73 : -0.39;
        lever.rotation.x = leverAngle;
        this.set(active ? 1 : 0);
      }
    },
    update(dt: number, reduced: boolean) {
      const desired = active ? 0.73 : -0.39;
      leverAngle = reduced ? desired : THREE.MathUtils.damp(leverAngle, desired, 10, dt);
      lever.rotation.x = leverAngle;
      if (active && !reduced) phase += dt * 0.48;
      const sweep = reduced ? -1.8 : -0.89 - phase;
      beamPivot.rotation.y = sweep;
      beaconLens.rotation.y = sweep;
      fresnel.rotation.y = sweep * 2;
      gear.rotation.z = phase * 1.85;
    },
  };
}

export function createMechanisms(scene: THREE.Scene): Mechanisms {
  const group = new THREE.Group();
  group.name = 'Mekanizmalar';
  scene.add(group);
  const targets: Target[] = [];
  const details: Array<{ layer: THREE.Group; x: number; z: number; rangeSquared: number }> = [];
  function nearby(x: number, z: number, range: number) {
    const layer = new THREE.Group();
    details.push({ layer, x, z, rangeSquared: range * range });
    group.add(layer);
    return layer;
  }
  makeTerrainSigns(nearby(-12, -28, 25), nearby(-11, 9.6, 17), targets);
  const wind = makeWind(nearby(0, 5.2, 25), group, targets);
  const light = makeLight(nearby(0, 26.5, 21), nearby(0, 38.5, 31), targets);
  const bells = makeBells(nearby(0, 52.5, 25), targets);
  const final = makeFinal(nearby(0, 65, 12), group, nearby(0, 63.5, 35), targets);
  let openedWind = false;
  let openedLight = false;
  let openedBells = false;
  let windAmount = 0;
  let bridgeAmount = 0;
  let bellAmount = 0;
  const advance = (value: number, open: boolean, dt: number, seconds: number, reduced: boolean) =>
    open ? (reduced ? 1 : Math.min(1, value + dt / seconds)) : 0;
  const access = () => {
    wind.gate(windAmount);
    bells.gate(bellAmount);
  };

  return {
    targets,
    get windGateReady() { return windAmount >= 1; },
    get bridgeReady() { return bridgeAmount >= 1; },
    get bellGateReady() { return bellAmount >= 1; },
    sync(state, fresh = false) {
      openedWind = state.progress.wind;
      openedLight = state.progress.light;
      openedBells = state.progress.bells;
      wind.vanes.forEach((vane, index) => vane.sync(state.wind[index], fresh));
      light.sync(state, fresh);
      bells.sync(state.bells, fresh);
      final.sync(state, fresh);
      if (!fresh) return;
      windAmount = Number(openedWind);
      bridgeAmount = Number(openedLight);
      bellAmount = Number(openedBells);
      access();
      wind.mill.reset();
      light.update(0, true, bridgeAmount);
      wind.vanes.forEach(vane => vane.update(0, 0, true));
      final.update(0, true);
    },
    update(dt, time, reducedMotion, detailPosition) {
      for (const { layer, x, z, rangeSquared } of details) {
        layer.visible = !detailPosition || (detailPosition.x - x) ** 2 + (detailPosition.z - z) ** 2 < rangeSquared;
      }
      windAmount = advance(windAmount, openedWind, dt, 1.3, reducedMotion);
      bridgeAmount = advance(bridgeAmount, openedLight, dt, 2.15, reducedMotion);
      bellAmount = advance(bellAmount, openedBells, dt, 1.3, reducedMotion);
      access();
      wind.mill.update(dt, openedWind, reducedMotion);
      wind.vanes.forEach(vane => vane.update(dt, time, reducedMotion));
      light.update(dt, reducedMotion, bridgeAmount);
      bells.update(dt, reducedMotion);
      final.update(dt, reducedMotion);
    },
    ring: bells.ring,
    setFinale: progress => final.set(progress),
  };
}
