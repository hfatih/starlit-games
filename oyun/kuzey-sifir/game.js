import * as THREE from './vendor/three.module.js';
import { createWorld } from './aurora-world.js';
import { createShip, createDrone, createCore } from './aurora-models.js';
import audio from './aurora-audio.js';

const byId = id => document.getElementById(id);
const setText = (id, value) => { byId(id).textContent = value; };
const show = (id, visible) => {
  const node = byId(id);
  node.hidden = !visible;
  node.classList.toggle('hidden', !visible);
};
const meter = (id, value) => {
  const label = Math.round(value) + '%';
  byId(id + '-fill').style.width = label;
  setText(id + '-value', label);
};
const clamp = THREE.MathUtils.clamp;
const lerp = THREE.MathUtils.lerp;
const damp = THREE.MathUtils.damp;
const seconds = n => String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(Math.floor(n % 60)).padStart(2, '0');
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const filesKey = 'starlit.kuzey-sifir.v1.';
const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(filesKey + key)) ?? fallback; }
  catch { return fallback; }
};
const save = (key, value) => {
  try { localStorage.setItem(filesKey + key, JSON.stringify(value)); }
  catch { /* Browser storage can be disabled. */ }
};

const levels = {
  story: { damage: 0.52, storm: 170, drone: 0.72, repair: 28, hold: 3 },
  normal: { damage: 1, storm: 120, drone: 1, repair: 21, hold: 4 },
  hard: { damage: 1.55, storm: 82, drone: 1.25, repair: 13, hold: 5 }
};

const canvas = byId('game-canvas');
const difficulty = byId('difficulty');
const quality = byId('quality');
const pressed = new Set();
const touch = { x: 0, y: 0, boost: false, brake: false };
const game = {
  mode: 'menu', difficulty: 'normal', elapsed: 0, hull: 100, boost: 100, storm: 0,
  yaw: 0, speed: 0, steer: 0, count: 0, extract: 0, scan: 0, scanCooldown: 0,
  hit: 0, iFrames: 0, boosting: false, toast: 0
};
const position = new THREE.Vector3();
const previous = new THREE.Vector3();
const forward = new THREE.Vector3();
const camGoal = new THREE.Vector3();
const camLook = new THREE.Vector3();
const wayPoint = new THREE.Vector3();
const compassPoint = new THREE.Vector3();
const panels = ['menu', 'help-menu', 'settings-menu', 'pause-menu', 'end-menu', 'webgl-error'];
const perimeter = { x: 289, minZ: -481, maxZ: 112 };
const controls = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space', 'ShiftLeft', 'ShiftRight', 'KeyE', 'Escape']);
const flags = { hudTimer: 0, lastFrame: 0, visualTime: 0, backdropStart: 0, modalRoot: 'menu', glReady: false };
let renderer, scene, camera, world, ship, goals, extraction, sentries, scanRing, minimap, mapBase;

function configureQuality() {
  if (!renderer) return;
  const high = quality.value === 'high';
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, high ? 1.65 : 1));
  resize();
}

function resize() {
  if (!renderer) return;
  const w = Math.max(1, canvas.clientWidth);
  const h = Math.max(1, canvas.clientHeight);
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = camera.aspect < 0.9 ? 68 : 56;
  camera.updateProjectionMatrix();
}

function ring(radius, width, color, opacity) {
  const mesh = new THREE.Mesh(new THREE.RingGeometry(radius - width, radius, 64),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false,
      blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

function makeBeacon(x, z, color, size) {
  const anchor = new THREE.Group();
  anchor.position.set(x, world.heightAt(x, z) + 0.55, z);
  const outer = ring(size, 0.36, color, 0.76);
  const inner = ring(size * 0.78, 0.14, color, 0.38);
  inner.position.y = 0.035;
  const beamGeometry = new THREE.CylinderGeometry(0.52, 2.15, 36, 16, 1, true);
  const beam = new THREE.Mesh(beamGeometry, new THREE.ShaderMaterial({
    uniforms: { shade: { value: new THREE.Color(color) }, power: { value: 0.35 } },
    vertexShader: 'varying vec2 vUV; void main(){vUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec2 vUV;uniform vec3 shade;uniform float power;void main(){float edge=smoothstep(0.,.07,vUV.y)*(1.-pow(vUV.y,.54));gl_FragColor=vec4(shade,edge*power);}',
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide
  }));
  beam.position.y = 18;
  anchor.add(outer, inner, beam);
  scene.add(anchor);
  return { anchor, outer, inner, beam };
}

function makeSentry(site, index) {
  const drone = createDrone();
  const warning = ring(1, 0.075, 0xff6337, 0);
  const blast = ring(1, 0.04, 0xffaa73, 0);
  scene.add(drone.group, warning, blast);
  return {
    ...drone, site, warning, blast, index, state: 'idle', countdown: 0, cooldown: 5,
    tx: 0, tz: 0, blastTime: 1
  };
}

function buildScene() {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.27;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(56, 1, 0.35, 2200);
  world = createWorld(scene, { quality: quality.value });
  ship = createShip();
  scene.add(ship.group);
  goals = world.sites.map((site, index) => {
    const core = createCore();
    const beacon = makeBeacon(site.x, site.z, 0x74faff, 8);
    beacon.anchor.add(core.group);
    core.group.position.y = 0.4;
    return { ...site, core, beacon, collected: false, index };
  });
  extraction = { ...world.extraction, ...makeBeacon(world.extraction.x, world.extraction.z, 0x9dffab, 13.5) };
  sentries = world.sites.slice(1).map(makeSentry);
  scanRing = ring(1, 0.022, 0x88f9ff, 0);
  scanRing.visible = false;
  scene.add(scanRing);
  minimap = byId('minimap').getContext('2d');
  mapBase = makeMap();
  configureQuality();
  reset();

  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    flags.glReady = false;
    audio.setState({ active: false });
    openPanel('webgl-error');
  });
  canvas.addEventListener('webglcontextrestored', () => location.reload());
  flags.glReady = true;
}

function openPanel(id) {
  for (const panel of panels) show(panel, panel === id);
  const first = {
    menu: 'start-btn', 'help-menu': 'help-close', 'settings-menu': 'difficulty',
    'pause-menu': 'resume-btn', 'end-menu': 'retry-btn'
  }[id];
  if (first) byId(first).focus({ preventScroll: true });
}

function menuRecord() {
  const record = load('best.' + difficulty.value, null);
  if (byId('menu-record')) setText('menu-record', record ? seconds(record.time) : '—');
}

function reset() {
  Object.assign(game, {
    difficulty: difficulty.value, elapsed: 0, hull: 100, boost: 100, storm: 0,
    yaw: -0.14, speed: 0, steer: 0, count: 0, extract: 0, scan: 0, scanCooldown: 0,
    hit: 0, iFrames: 0, boosting: false, toast: 0
  });
  position.set(world.spawn.x, world.heightAt(world.spawn.x, world.spawn.z) + 3.15, world.spawn.z);
  previous.copy(position);
  ship.group.position.copy(position);
  ship.group.rotation.y = game.yaw;
  for (const goal of goals) {
    goal.collected = false;
    goal.beacon.anchor.visible = true;
  }
  for (const enemy of sentries) {
    Object.assign(enemy, { state: 'idle', countdown: 0, cooldown: 4 + enemy.index * 1.6,
      blastTime: 1 });
    enemy.warning.visible = enemy.blast.visible = false;
  }
  extraction.anchor.visible = false;
  scanRing.visible = false;
  show('toast', false);
  flags.hudTimer = 0;
  clearInput();
  updateCamera(0.016, true);
}

function clearInput() {
  pressed.clear();
  Object.assign(touch, { x: 0, y: 0, boost: false, brake: false });
  const knob = byId('touch-knob');
  if (knob) knob.style.transform = '';
  for (const id of ['touch-boost', 'touch-brake']) byId(id)?.classList.remove('pressed');
}

function start() {
  if (!flags.glReady) return;
  audio.start();
  audio.play('start');
  reset();
  game.mode = 'play';
  updateCamera(0, true);
  openPanel(null);
  show('hud', true);
  canvas.focus({ preventScroll: true });
  updateHud();
  notice('İlk çekirdek Kırık İstasyon’da.', 4.5);
}

function pause() {
  if (game.mode !== 'play') return;
  game.mode = 'pause';
  audio.play('pause');
  audio.setState({ speed: 0, boost: false, threat: 0, active: false });
  clearInput();
  openPanel('pause-menu');
}

function resume() {
  if (game.mode !== 'pause') return;
  game.mode = 'play';
  audio.start();
  audio.play('resume');
  openPanel(null);
  canvas.focus({ preventScroll: true });
}

function toMenu() {
  game.mode = 'menu';
  flags.backdropStart = flags.visualTime;
  reset();
  openPanel('menu');
  show('hud', false);
  menuRecord();
}

function finish(won) {
  if (game.mode !== 'play') return;
  game.mode = 'end';
  audio.setState({ speed: 0, boost: false, threat: 0, active: false });
  audio.play(won ? 'win' : 'lose');
  clearInput();
  const key = 'best.' + game.difficulty;
  let record = load(key, null);
  const isBest = won && (!record || game.elapsed < record.time);
  if (isBest) {
    record = { time: game.elapsed, hull: Math.ceil(game.hull) };
    save(key, record);
  }
  setText('end-title', won ? 'Nivalis geride kaldı.' : 'Sefer yarıda kaldı.');
  setText('end-summary', won ?
    'Dört enerji çekirdeği yörüngeye ulaştı. Nivalis’teki araştırma istasyonları yeniden çalışabilecek.' :
    'Aracın gövdesi dayanamadı. Nöbetçi atışlarının turuncu işaretlerinden çık ve buz kütlelerine yaklaşırken fren yap.');
  setText('end-time', seconds(game.elapsed));
  setText('end-cores', game.count + ' / ' + goals.length);
  setText('end-hull', Math.ceil(game.hull) + '%');
  setText('end-best', record ? (isBest ? 'Yeni rekor · ' : '') + seconds(record.time) : '—');
  show('hud', false);
  openPanel('end-menu');
  menuRecord();
}

function notice(message, hold = 2.6) {
  setText('toast', message);
  show('toast', true);
  game.toast = hold;
}

function scan() {
  if (game.mode !== 'play') return;
  if (game.scanCooldown > 0) {
    notice('Tarayıcı şarj oluyor · ' + Math.ceil(game.scanCooldown) + ' sn', 1.4);
    return;
  }
  game.scan = 2.25;
  game.scanCooldown = 8;
  scanRing.position.set(position.x, 0, position.z);
  audio.play('scan');
  const goal = currentGoal();
  notice(game.count === goals.length ? 'Tahliye platformu işaretlendi.' : 'Tarandı · ' + goal.name +
    ' · ' + Math.round(distance(goal, position)) + ' m', 3.2);
}

function hit(amount, text) {
  if (game.iFrames > 0) return;
  game.hull = Math.max(0, game.hull - amount * levels[game.difficulty].damage);
  game.iFrames = 0.68;
  game.hit = 1;
  audio.play('hit');
  notice(text);
}

function resolveCollisions() {
  const edgeX = clamp(position.x, -perimeter.x, perimeter.x);
  const edgeZ = clamp(position.z, perimeter.minZ, perimeter.maxZ);
  if (edgeX !== position.x || edgeZ !== position.z) {
    position.x = edgeX;
    position.z = edgeZ;
    if (Math.abs(game.speed) > 14) hit(7, 'Güvenli uçuş sınırı');
    game.speed *= 0.35;
  }

  for (const obstacle of world.obstacles) {
    const dx = position.x - obstacle.x;
    const dz = position.z - obstacle.z;
    const radius = obstacle.r + 2.0;
    const squared = dx * dx + dz * dz;
    if (squared >= radius * radius) continue;
    const d = Math.sqrt(squared);
    if (d < 0.01) {
      position.x = previous.x;
      position.z = previous.z;
    } else {
      position.x = obstacle.x + dx * (radius + 0.08) / d;
      position.z = obstacle.z + dz * (radius + 0.08) / d;
    }
    if (Math.abs(game.speed) > 9) {
      hit(clamp(4 + Math.abs(game.speed) * 0.24, 6, 22), 'Gövde darbe aldı');
    }
    game.speed *= 0.30;
    break;
  }
}

function inputAxis(positiveA, positiveB, negativeA, negativeB) {
  return Number(pressed.has(positiveA) || pressed.has(positiveB)) -
    Number(pressed.has(negativeA) || pressed.has(negativeB));
}

function simulate(dt) {
  const level = levels[game.difficulty];
  game.elapsed += dt;
  game.storm = clamp(0.09 + game.elapsed / level.storm * 0.84 + game.count * 0.035, 0, 1);
  game.iFrames = Math.max(0, game.iFrames - dt);
  game.hit = Math.max(0, game.hit - dt * 2.4);
  game.scanCooldown = Math.max(0, game.scanCooldown - dt);
  game.scan = Math.max(0, game.scan - dt);
  if (game.toast > 0) {
    game.toast -= dt;
    if (game.toast <= 0) show('toast', false);
  }

  const throttle = clamp(inputAxis('KeyW', 'ArrowUp', 'KeyS', 'ArrowDown') - touch.y, -1, 1);
  const steering = clamp(inputAxis('KeyD', 'ArrowRight', 'KeyA', 'ArrowLeft') + touch.x, -1, 1);
  const braking = pressed.has('Space') || touch.brake;
  const boostRequested = pressed.has('ShiftLeft') || pressed.has('ShiftRight') || touch.boost;
  const wasBoosting = game.boosting;
  game.boosting = !braking && boostRequested && throttle > 0.24 && game.boost > (wasBoosting ? 0 : 12);
  if (game.boosting && !wasBoosting) audio.play('boost');
  game.boost = clamp(game.boost + (game.boosting ? -29 : 13) * dt, 0, 100);
  const velocity = throttle < 0 ? throttle * 15 : throttle * (game.boosting ? 63 : 36);
  game.speed = damp(game.speed, braking ? 0 : velocity, braking ? 7.8 : throttle ? 2.25 : 1.7, dt);
  game.steer = damp(game.steer, steering, 9, dt);
  const turnRate = (1.88 - Math.min(1, Math.abs(game.speed) / 63) * 0.90) * (braking ? 1.25 : 1);
  game.yaw -= game.steer * turnRate * dt * (game.speed < -2 ? -1 : 1);
  forward.set(-Math.sin(game.yaw), 0, -Math.cos(game.yaw));
  previous.copy(position);
  position.addScaledVector(forward, game.speed * dt);
  if (game.storm > 0.62) {
    const gust = (game.storm - 0.62) * 3.2 * Math.sin(game.elapsed * 0.83 + position.z * 0.017);
    position.x += gust * dt;
  }
  resolveCollisions();
  const floor = world.heightAt(position.x, position.z);
  const ahead = world.heightAt(position.x + forward.x * 4, position.z + forward.z * 4);
  const lowAltitude = floor + 2.55;
  position.y = Math.max(lowAltitude, damp(position.y, Math.max(floor, lerp(floor, ahead, 0.48)) + 3.12, 9, dt));

  updateMission(dt);
  const threat = updateSentries(dt, flags.visualTime, true);
  if (game.storm > 0.88) {
    const exposure = (game.storm - 0.88) / 0.12;
    const sheltered = goals.some(goal => distance(goal, position) < 13) || distance(extraction, position) < 14;
    if (!sheltered) game.hull = Math.max(0, game.hull - exposure * 0.83 * level.damage * dt);
  }
  if (game.hull <= 0) finish(false);
  audio.setState({ speed: Math.abs(game.speed) / 63, boost: game.boosting, threat: Math.max(threat, game.storm * 0.23), active: game.mode === 'play' });
  ship.update(flags.visualTime, dt, {
    boost: game.boosting, throttle: Math.max(0.12, Math.abs(game.speed) / 63),
    steer: game.steer, damage: game.hit
  });
}

function currentGoal() {
  let closest = extraction;
  let range = Infinity;
  for (const goal of goals) {
    if (goal.collected) continue;
    const d = distance(goal, position);
    if (d < range) { closest = goal; range = d; }
  }
  return closest;
}

function updateMission(dt) {
  for (const goal of goals) {
    if (goal.collected || distance(goal, position) > 7.3) continue;
    goal.collected = true;
    goal.beacon.anchor.visible = false;
    game.count++;
    game.hull = Math.min(100, game.hull + levels[game.difficulty].repair);
    game.boost = Math.min(100, game.boost + 40);
    if (game.count === goals.length) {
      extraction.anchor.visible = true;
      audio.play('unlock');
      notice('Tahliye platformu açık. Alanın içinde dur.', 4.5);
    } else {
      audio.play('core');
      notice('Çekirdek alındı · Gövde onarıldı');
    }
  }

  if (game.count < goals.length) return;
  const range = distance(extraction, position);
  const hold = levels[game.difficulty].hold;
  if (range < 12 && Math.abs(game.speed) < 6.5) game.extract = Math.min(hold, game.extract + dt);
  else game.extract = Math.max(0, game.extract - dt * 1.15);
  if (game.extract >= hold) finish(true);
}

function updateSentries(dt, time, active) {
  let threat = 0;
  const settings = levels[game.difficulty];
  for (const enemy of sentries) {
    const { site, index } = enemy;
    const phase = (active ? game.elapsed : time) * (0.27 + index * 0.018) + index * 2.12;
    const x = site.x + Math.cos(phase) * (21 + index * 3);
    const z = site.z + Math.sin(phase) * (24 + index * 3);
    enemy.group.position.set(x, world.heightAt(x, z) + 10 + Math.sin(time * 1.4 + index), z);
    enemy.group.rotation.y = Math.atan2(x - position.x, z - position.z);
    const d = distance(enemy.group.position, position);
    const alert = active ? clamp(1 - d / 78, 0, 1) : 0;
    enemy.update(time, enemy.state === 'aim' ? 1 : alert);
    if (!active) continue;

    enemy.cooldown = Math.max(0, enemy.cooldown - dt);
    enemy.blastTime += dt;
    enemy.blast.visible = enemy.blastTime < 0.55;
    if (enemy.blast.visible) {
      const p = enemy.blastTime / 0.55;
      enemy.blast.scale.setScalar(2 + p * 13);
      enemy.blast.material.opacity = 0.92 * (1 - p);
    }

    if (enemy.state === 'idle' && d < 59 && enemy.cooldown === 0) {
      enemy.state = 'aim';
      enemy.countdown = 1.55 / settings.drone;
      const anticipation = 0.32 * Math.max(0, game.speed);
      enemy.tx = position.x + forward.x * anticipation;
      enemy.tz = position.z + forward.z * anticipation;
      const y = world.heightAt(enemy.tx, enemy.tz) + 0.75;
      enemy.warning.position.set(enemy.tx, y, enemy.tz);
      enemy.blast.position.set(enemy.tx, y + 0.12, enemy.tz);
      enemy.warning.visible = true;
      notice('Nöbetçi kilidi · Turuncu çemberden çık!', 1.65);
    }
    if (enemy.state === 'aim') {
      enemy.countdown -= dt;
      enemy.warning.scale.setScalar(10.7 + 0.45 * Math.sin(time * 21));
      enemy.warning.material.opacity = 0.59 + 0.39 * Math.sin(time * 22) ** 2;
      if (enemy.countdown <= 0) {
        enemy.state = 'idle';
        enemy.warning.visible = false;
        enemy.blastTime = 0;
        enemy.cooldown = 5.0 / settings.drone;
        if (Math.hypot(enemy.tx - position.x, enemy.tz - position.z) < 11) {
          hit(22, 'Elektromanyetik darbe · Gövde hasarı');
          game.boost = Math.max(0, game.boost - 21);
        }
      }
    }
    threat = Math.max(threat, enemy.state === 'aim' ? 0.94 : alert * 0.75);
  }
  return threat;
}

function updateCamera(dt, snap = false) {
  if (game.mode === 'menu') {
    const t = (flags.visualTime - flags.backdropStart) * 0.22;
    camGoal.set(position.x - 19 - Math.sin(t) * 6, position.y + 9.5 + Math.sin(t * 0.6) * 2.5, position.z + 15 + Math.cos(t) * 6);
    camLook.set(position.x - 12, position.y + 5.2, position.z - 28);
    if (camera.aspect < 0.9) camLook.set(position.x - 3, position.y + 6, position.z - 19);
  } else {
    const tight = camera.aspect < 0.9 ? 1.14 : 1;
    forward.set(-Math.sin(game.yaw), 0, -Math.cos(game.yaw));
    camGoal.copy(position).addScaledVector(forward, -(15.5 + Math.abs(game.speed) * 0.072) * tight);
    camGoal.y = Math.max(position.y + 6.7 + Math.abs(game.speed) * 0.023,
      world.heightAt(camGoal.x, camGoal.z) + 6.2);
    camLook.copy(position).addScaledVector(forward, (14 + Math.abs(game.speed) * 0.15));
    camLook.y += 1.85;
    if (game.hit > 0) {
      camGoal.x += Math.sin(flags.visualTime * 43) * game.hit * 0.64;
      camGoal.y += Math.cos(flags.visualTime * 52) * game.hit * 0.38;
    }
  }
  camera.position.lerp(camGoal, snap ? 1 : 1 - Math.exp(-dt * (game.mode === 'menu' ? 2.1 : 8.0)));
  camera.lookAt(camLook);
}

function updateVisuals(t, dt) {
  ship.group.position.copy(position);
  if (game.mode === 'menu') {
    ship.group.position.y += Math.sin(t * 1.6) * 0.27;
    ship.group.rotation.y = -0.65 + Math.sin(t * 0.34) * 0.13;
    ship.update(t, dt, { boost: false, throttle: 0.33, steer: 0, damage: 0 });
    updateSentries(0, t, false);
  } else {
    ship.group.rotation.y = game.yaw;
  }

  world.update(t, dt, position, game.mode === 'menu' ? 0.26 : game.storm);
  for (const goal of goals) {
    if (goal.collected) continue;
    const pulsing = 0.5 + 0.5 * Math.sin(t * 2.3 + goal.index);
    goal.core.update(t, true);
    goal.beacon.outer.material.opacity = 0.49 + pulsing * 0.37;
    goal.beacon.beam.material.uniforms.power.value = (game.scan > 0 ? 0.85 : 0.40) + 0.1 * pulsing;
  }
  if (extraction.anchor.visible) {
    extraction.beam.material.uniforms.power.value = 0.46 + 0.2 * Math.sin(t * 2.9) ** 2;
    extraction.outer.scale.setScalar(1 + 0.03 * Math.sin(t * 5));
  }
  scanRing.visible = game.scan > 0;
  if (scanRing.visible) {
    const p = 1 - game.scan / 2.25;
    const size = 6 + p * 138;
    scanRing.scale.setScalar(size);
    scanRing.position.y = Math.max(world.heightAt(scanRing.position.x, scanRing.position.z) + 3.8, position.y + 1.2);
    scanRing.material.opacity = 0.76 * (1 - p);
  }
  updateCamera(dt);
}

function makeMap() {
  const surface = document.createElement('canvas');
  surface.width = surface.height = 230;
  const map = surface.getContext('2d');
  const picture = map.createImageData(230, 230);
  for (let y = 0; y < 230; y++) {
    for (let x = 0; x < 230; x++) {
      const gx = (x - 115) / 0.35;
      const gz = (y - 115) / 0.35 - 184;
      const h = world.heightAt(gx, gz);
      const elevation = clamp((h + 4) / 42, 0, 1);
      const contour = Math.abs((h + 60) % 6 - 3) < 0.37 ? 1 : 0;
      const cell = (x + y * 230) * 4;
      picture.data.set([8 + 21 * elevation + 12 * contour, 20 + 43 * elevation + 15 * contour,
        35 + 54 * elevation + 19 * contour, 255], cell);
    }
  }
  map.putImageData(picture, 0, 0);
  return surface;
}

function drawMinimap(target) {
  if (!minimap) return;
  const mapCanvas = minimap.canvas;
  const width = mapCanvas.width;
  const height = mapCanvas.height;
  const scale = Math.min(width, height) * 0.00142;
  const mx = x => width * 0.5 + x * scale;
  const mz = z => height * 0.5 + (z + 184) * scale;
  const dot = (x, z, radius, color) => {
    minimap.fillStyle = color;
    minimap.beginPath();
    minimap.arc(mx(x), mz(z), radius, 0, Math.PI * 2);
    minimap.fill();
  };
  minimap.drawImage(mapBase, 0, 0, width, height);
  minimap.strokeStyle = 'rgba(126, 210, 244, .14)';
  minimap.lineWidth = 1;
  for (let i = 1; i < 6; i++) {
    minimap.beginPath();
    minimap.moveTo(width * i / 6, 0);
    minimap.lineTo(width * i / 6, height);
    minimap.moveTo(0, height * i / 6);
    minimap.lineTo(width, height * i / 6);
    minimap.stroke();
  }
  minimap.strokeStyle = 'rgba(166, 245, 255, .61)';
  minimap.setLineDash([3, 5]);
  minimap.beginPath();
  minimap.moveTo(mx(position.x), mz(position.z));
  minimap.lineTo(mx(target.x), mz(target.z));
  minimap.stroke();
  minimap.setLineDash([]);
  for (const goal of goals) {
    dot(goal.x, goal.z, goal === target ? 4.6 : 3.3, goal.collected ? '#526677' : '#8bf7ff');
  }
  dot(extraction.x, extraction.z, 4.2, extraction.anchor.visible ? '#a2ffa7' : '#66768b');
  for (const enemy of sentries) {
    if (distance(enemy.group.position, position) < 80 || game.scan > 0) {
      dot(enemy.group.position.x, enemy.group.position.z, 2.6, '#ff976c');
    }
  }
  minimap.save();
  minimap.translate(mx(position.x), mz(position.z));
  minimap.rotate(-game.yaw);
  minimap.fillStyle = '#fff';
  minimap.beginPath();
  minimap.moveTo(0, -6.5);
  minimap.lineTo(4.1, 5);
  minimap.lineTo(0, 2.9);
  minimap.lineTo(-4.1, 5);
  minimap.fill();
  minimap.restore();
}

function updateHud() {
  const goal = currentGoal();
  const d = distance(goal, position);
  const final = goal === extraction;
  const threatNearby = sentries.some(enemy => enemy.state === 'aim');
  const inZone = final && d < 12;
  meter('hull', game.hull);
  meter('boost', game.boost);
  meter('storm', game.storm * 100);
  setText('core-count', game.count + ' / ' + goals.length);
  setText('timer', seconds(game.elapsed));
  setText('objective', final ? 'Tahliye Platformu' : goal.name);
  setText('target-distance', Math.round(d) + ' m');
  setText('status', threatNearby ? 'Nöbetçi kilidi' :
    inZone && Math.abs(game.speed) >= 6.5 ? 'Tahliye için frenle' :
    game.storm > 0.88 ? 'Kritik fırtına' :
    game.scanCooldown > 0 ? 'Tarayıcı · ' + Math.ceil(game.scanCooldown) + ' sn' : 'Tarayıcı hazır');
  setText('speed', Math.round(Math.abs(game.speed) * 3.6) + ' km/sa');
  byId('hud').classList.toggle('danger', threatNearby || game.hull <= 25);
  byId('hud').classList.toggle('scan-active', game.scan > 0);
  show('extraction', Boolean(inZone || game.extract > 0));
  byId('extraction-fill').style.width = (game.extract / levels[game.difficulty].hold * 100) + '%';
  drawMinimap(goal);
  updateWaypoint(goal, d);
}

function updateWaypoint(goal, d) {
  const marker = byId('target-marker');
  if (!marker) return;
  wayPoint.set(goal.x, world.heightAt(goal.x, goal.z) + 13, goal.z);
  compassPoint.copy(wayPoint).applyMatrix4(camera.matrixWorldInverse);
  wayPoint.project(camera);
  const behind = compassPoint.z >= 0;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const markerX = behind ? Math.sign(compassPoint.x || 1) : wayPoint.x;
  const markerY = behind ? 0 : wayPoint.y;
  marker.style.left = clamp((markerX * 0.5 + 0.5) * width, 25, width - 25) + 'px';
  marker.style.top = clamp((-markerY * 0.5 + 0.5) * height, width <= 740 ? 124 : 94, height * 0.72) + 'px';
  marker.classList.toggle('offscreen', behind || Math.abs(wayPoint.x) > 0.91 || Math.abs(wayPoint.y) > 0.76);
  marker.classList.toggle('evacuation', goal === extraction);
  setText('target-marker-label', d > 8 ? Math.round(d) + ' m' : '◆');
}

function frame(now) {
  requestAnimationFrame(frame);
  const t = now / 1000;
  const dt = Math.min(0.05, Math.max(0, t - (flags.lastFrame || t)));
  flags.lastFrame = t;
  flags.visualTime = t;
  if (!flags.backdropStart) flags.backdropStart = t;
  if (!flags.glReady) return;
  if (game.mode === 'play') simulate(dt);
  if (game.mode === 'menu' || game.mode === 'play') updateVisuals(t, dt);
  if (game.mode === 'play') {
    flags.hudTimer -= dt;
    if (flags.hudTimer <= 0) {
      updateHud();
      flags.hudTimer = 0.075;
    }
  }
  renderer.render(scene, camera);
}

function soundLabel() {
  const button = byId('sound-btn');
  const label = audio.muted ? 'Sesi aç' : 'Sesi kapat';
  button.setAttribute('aria-label', label);
  button.setAttribute('aria-pressed', String(audio.muted));
  button.title = label;
  button.classList.toggle('muted', audio.muted);
}

function toggleSound() {
  audio.start();
  audio.toggleMute();
  soundLabel();
  if (!audio.muted) audio.play('menu');
}

function subpanel(id) {
  flags.modalRoot = game.mode === 'pause' ? 'pause-menu' : 'menu';
  audio.start();
  audio.play('menu');
  openPanel(id);
}

function closeSubpanel() {
  audio.play('menu');
  openPanel(flags.modalRoot);
}

function handleEscape() {
  if (!byId('help-menu').hidden || !byId('settings-menu').hidden) closeSubpanel();
  else if (game.mode === 'play') pause();
  else if (game.mode === 'pause') resume();
}

function wireTouch() {
  const stick = byId('touch-stick');
  const knob = byId('touch-knob');
  let pointer = -1;
  function move(event) {
    if (event.pointerId !== pointer || game.mode !== 'play') return;
    const box = stick.getBoundingClientRect();
    const radius = box.width * 0.36;
    const dx = (event.clientX - box.x - box.width * 0.5) / radius;
    const dy = (event.clientY - box.y - box.height * 0.5) / radius;
    const length = Math.max(1, Math.hypot(dx, dy));
    touch.x = Math.abs(dx) > 0.12 ? dx / length : 0;
    touch.y = Math.abs(dy) > 0.12 ? dy / length : 0;
    knob.style.transform = 'translate(' + touch.x * radius + 'px, ' + touch.y * radius + 'px)';
  }
  function release(event) {
    if (event.pointerId !== pointer) return;
    pointer = -1;
    touch.x = touch.y = 0;
    knob.style.transform = '';
  }
  stick.addEventListener('pointerdown', event => {
    if (game.mode !== 'play' || pointer !== -1) return;
    event.preventDefault();
    pointer = event.pointerId;
    stick.setPointerCapture(pointer);
    move(event);
  });
  stick.addEventListener('pointermove', move);
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) stick.addEventListener(type, release);

  for (const key of ['boost', 'brake']) {
    const button = byId('touch-' + key);
    button.addEventListener('pointerdown', event => {
      if (game.mode !== 'play') return;
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      touch[key] = true;
      button.classList.add('pressed');
    });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      button.addEventListener(type, () => {
        touch[key] = false;
        button.classList.remove('pressed');
      });
    }
  }
  byId('touch-scan').addEventListener('click', scan);
}

function init() {
  const settings = load('settings', {});
  difficulty.value = Object.hasOwn(levels, settings.difficulty) ? settings.difficulty : 'normal';
  quality.value = ['high', 'low'].includes(settings.quality) ? settings.quality :
    (matchMedia('(pointer: coarse)').matches ? 'low' : 'high');
  function saveSettings() {
    save('settings', { difficulty: difficulty.value, quality: quality.value });
    menuRecord();
    configureQuality();

  }
  difficulty.addEventListener('change', saveSettings);
  quality.addEventListener('change', saveSettings);
  const actions = {
    'start-btn': start, 'resume-btn': resume, 'restart-btn': start, 'retry-btn': start,
    'quit-btn': toMenu, 'end-menu-btn': toMenu, 'pause-btn': pause,
    'help-btn': () => subpanel('help-menu'), 'settings-btn': () => subpanel('settings-menu'),
    'help-close': closeSubpanel, 'settings-close': closeSubpanel, 'sound-btn': toggleSound,
    'pause-help-btn': () => subpanel('help-menu'), 'pause-settings-btn': () => subpanel('settings-menu')
  };
  for (const [id, action] of Object.entries(actions)) byId(id)?.addEventListener('click', action);
  window.addEventListener('resize', resize);
  window.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.code === 'Escape' && !event.repeat) {
      event.preventDefault();
      handleEscape();
      return;
    }
    if (event.code === 'KeyM' && !event.repeat) toggleSound();
    if (game.mode !== 'play' || !controls.has(event.code)) return;
    event.preventDefault();
    pressed.add(event.code);
    if (event.code === 'KeyE' && !event.repeat) scan();
  });
  window.addEventListener('keyup', event => pressed.delete(event.code));
  window.addEventListener('blur', pause);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });

  soundLabel();
  menuRecord();
  wireTouch();
  try {
    buildScene();
  } catch (error) {
    console.error('Kuzey / Sıfır: WebGL sahnesi başlatılamadı.', error);
    openPanel('webgl-error');
    return;
  }
  openPanel('menu');
  show('hud', false);
  requestAnimationFrame(frame);
}

init();
