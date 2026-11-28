import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { TILE, cellAt, enemySpecs, creatures, weaponSpecs } from './station.js';

const sphere = new T.SphereGeometry(1, 12, 8);
const block = new RoundedBoxGeometry(1, 1, 1, 1, .105);
const tube = new T.CylinderGeometry(.5, .5, 1, 9);
const clamp = T.MathUtils.clamp;
const damp = T.MathUtils.damp;

function piece(parent, mat, geometry, xyz, size, rotation = [0, 0, 0]) {
  const mesh = new T.Mesh(geometry, mat);
  mesh.position.set(...xyz);
  mesh.scale.set(...size);
  mesh.rotation.set(...rotation);
  parent.add(mesh);
  return mesh;
}
const finish = (color, metalness, roughness) => new T.MeshStandardMaterial({ color, metalness, roughness });

function creatureModel(kind, spec) {
  const root = new T.Group();
  const torso = new T.Group();
  root.add(torso);
  const heavy = kind === 'heavy';
  const skin = finish(spec.color, .13, .43);
  const shell = finish(heavy ? 0x27272a : 0x333834, .24, .44);
  const thorn = new T.ConeGeometry(1, 1, 5);
  const rib = finish(heavy ? 0x746268 : 0x5f6055, .12, .51);
  const tooth = finish(0x9e9b86, .18, .57);
  const eye = new T.MeshBasicMaterial({ color: heavy ? 0xf68c69 : 0xdeb37b });
  const chest = heavy ? 1.11 : .49;
  const lump = piece(torso, skin, sphere, [0, chest, -.08], [heavy ? .47 : .33, heavy ? .68 : .29, heavy ? .43 : .75]);
  lump.castShadow = true;
  for (let i = 0; i < 5; i++) {
    piece(torso, shell, sphere, [0, chest + .23 + Math.sin(i * .8) * .1, -.59 + i * .22],
      [heavy ? .37 : .29, heavy ? .25 : .115, .14], [.28 + i * -.06, 0, 0]);
    for (const side of [-1, 1]) {
      piece(torso, rib, sphere, [side * .22, chest + i * .025, -.51 + i * .22], [.13, .11, .044], [.3, .36 * side, i * .16]);
      if (heavy) piece(torso, shell, thorn, [side * .29, chest + .47, -.68 + i * .17], [.093, .30 - i * .023, .078], [-.5, 0, -.48 * side]);
    }
  }
  const head = new T.Group();
  head.position.set(0, chest + (heavy ? .42 : .17), heavy ? .27 : .46);
  torso.add(head);
  piece(head, shell, sphere, [0, 0, .085], [.29, .22, .36], [-.22, 0, 0]);
  piece(head, skin, sphere, [0, -.115, .225], [.23, .125, .25], [.15, 0, 0]);
  const jaw = new T.Group();
  jaw.position.set(0, -.145, .16);
  head.add(jaw);
  piece(jaw, rib, sphere, [0, -.06, .14], [.19, .060, .20]);
  for (const side of [-1, 1]) {
    piece(head, shell, thorn, [side * .218, -.14, .27], [.073, .28, .065], [1.84, 0, -side * .20]);
    for (let i = 0; i < 3; i++) {
      piece(head, eye, sphere, [side * (.101 + i * .051), .103 + i * .024, .386 - i * .051], [.027, .020, .018]);
      piece(jaw, tooth, new T.ConeGeometry(.025, .088, 5), [side * (.047 + i * .048), -.007, .305 - i * .032], [1, 1, 1]);
    }
  }
  const limbs = [];
  for (const side of [-1, 1]) {
    for (let pair = 0; pair < (heavy ? 2 : 3); pair++) {
      const pivot = new T.Group();
      pivot.position.set(side * (heavy ? .35 : .235), heavy ? pair === 0 ? 1.35 : .71 : .41, heavy ? pair === 0 ? .16 : -.04 : .38 - pair * .37);
      torso.add(pivot);
      const extent = heavy ? .72 : .49;
      piece(pivot, skin, sphere, [side * extent * .43, -.18, 0], [extent * .62, heavy ? .17 : .083, heavy ? .16 : .068], [0, 0, side * -.32]);
      piece(pivot, shell, sphere, [side * extent * .77, -.23, .024], [.14, .12, .15]);
      piece(pivot, rib, sphere, [side * extent * .89, heavy ? -.60 : -.34, .092], [heavy ? .13 : .058, heavy ? .44 : .19, heavy ? .12 : .057], [.19, 0, side * .17]);
      piece(pivot, tooth, sphere, [side * extent * .98, heavy ? -.94 : -.455, .168], [.054, .059, .132], [.21, side * .31, 0]);
      limbs.push({ pivot, side, pair });
    }
  }
  root.scale.setScalar(spec.scale);
  root.visible = false;
  return { root, torso, head, jaw, limbs };
}

export class Swarm {
  constructor(scene, world, sound) {
    this.world = world;
    this.sound = sound;
    this.enemies = creatures.map(def => {
      const spec = enemySpecs[def.kind];
      const model = creatureModel(def.kind, spec);
      scene.add(model.root);
      return { ...def, ...model, spec };
    });
    this.reset();
  }

  reset(dead = []) {
    for (const e of this.enemies) {
      const [x, z] = e.route[0];
      Object.assign(e, {
        x: x * TILE, z: z * TILE, hp: dead.includes(e.id) ? 0 : e.spec.hp, active: false,
        mode: 'patrol', waypoint: 1, path: [], pathDelay: 0, target: null, memory: 0, angle: 0,
        cooldown: 0, soundDelay: Math.random() * 2 + .6, strike: 0, stagger: 0, death: 0,
        speed: 0, seen: false, searched: null, blockedTime: 0, turn: 1,
      });
      e.root.visible = false;
      e.root.rotation.set(0, 0, 0);
      e.root.position.set(e.x, 0, e.z);
    }
  }

  hear(x, z, range) {
    for (const e of this.enemies) {
      if (!e.active || e.hp <= 0 || e.seen || e.mode === 'retreat') continue;
      const dist = Math.hypot(x - e.x, z - e.z);
      if (dist > range) continue;
      const path = this.world.route(e.x, e.z, x, z);
      if (path === null || path.length * TILE > range * 1.22) continue;
      e.mode = 'investigate';
      e.memory = 4.7;
      e.target = { x, z };
      e.pathDelay = 0;
    }
  }

  hit(e, damage, player) {
    if (e.hp <= 0) return;
    e.hp = Math.max(0, e.hp - damage);
    e.stagger = e.kind === 'heavy' ? .11 : .23;
    e.strike = 0;
    this.sound.fx(e.hp ? 'pain' : 'death', e.x, e.z);
    if (!e.hp) {
      e.death = .01;
      e.speed = 0;
      return;
    }
    e.memory = e.hp < e.spec.hp * .42 && e.kind !== 'heavy' ? 1.8 : 5.3;
    e.mode = e.memory === 1.8 ? 'retreat' : 'chase';
    e.target = { x: player.x, z: player.z };
    e.pathDelay = 0;
  }

  finds(e, p, dist) {
    if (p.hidden || dist > (p.crouch ? p.flash ? 13 : 6.4 : p.flash ? 24 : 15)) return false;
    if (dist > 2.8 && e.mode !== 'chase') {
      const dot = ((p.x - e.x) * Math.sin(e.angle) + (p.z - e.z) * Math.cos(e.angle)) / dist;
      if (dot < -.14) return false;
    }
    return this.world.trace(e.x, e.spec.eye, e.z, p.x, p.y + (p.crouch ? .84 : 1.39), p.z) === Infinity;
  }

  step(dt, time, game) {
    const p = game.player;
    for (const e of this.enemies) {
      if (!e.active && e.hp && game.state.stage >= e.stage && (!e.delay || game.state.stage === 6 && game.elapsed >= e.delay)) {
        e.active = true;
        e.root.visible = true;
      }
      if (!e.active) continue;
      if (!e.hp) {
        e.death += dt;
        e.root.rotation.z = Math.min(1.49, e.death * 3.1);
        e.root.position.y = -Math.min(.26, e.death * .36);
        continue;
      }
      e.cooldown = Math.max(0, e.cooldown - dt);
      e.stagger = Math.max(0, e.stagger - dt);
      const dist = Math.hypot(p.x - e.x, p.z - e.z);
      e.seen = this.finds(e, p, dist);
      e.memory -= dt;
      if (e.seen && (e.mode !== 'retreat' || e.memory <= 0)) {
        if (e.mode !== 'chase') this.sound.fx('alert', e.x, e.z);
        e.mode = 'chase';
        e.memory = 5.0;
        e.target = { x: p.x, z: p.z };
        if (e.pack) for (const mate of this.enemies) {
          if (mate === e || !mate.active || !mate.hp || mate.pack !== e.pack || mate.mode !== 'patrol') continue;
          mate.mode = 'investigate';
          mate.memory = 5;
          mate.target = e.target;
          mate.pathDelay = 0;
        }
      }
      if (e.memory <= 0 && e.mode !== 'patrol') {
        e.mode = 'patrol';
        e.target = null;
        e.pathDelay = 0;
      }
      if (p.hidden && e.target && e.searched !== p.hidden.id && e.mode !== 'retreat' &&
          Math.hypot(e.target.x - p.x, e.target.z - p.z) < 3.2 && dist < 4.5) {
        const remembered = e.mode === 'chase';
        e.mode = 'search';
        e.memory = Math.max(2, e.memory);
        e.target = { x: p.x, z: p.z };
        if (dist < 1.15) {
          e.searched = p.hidden.id;
          this.sound.fx('locker', p.hidden.X, p.hidden.Z);
          if (remembered || e.seenLocker) game.expose(e);
          e.memory = .9;
        }
        e.seenLocker = remembered || e.seenLocker;
      }
      if (!p.hidden) {
        e.searched = null;
        e.seenLocker = false;
      }
      const near = e.seen && dist < e.spec.reach && p.y < e.spec.eye + .25;
      if (e.strike > 0) {
        e.strike -= dt;
        if (e.strike <= 0) {
          if (near) game.hurt(e.spec.damage);
          e.cooldown = .83 + e.spec.windup;
        }
      } else if (near && e.cooldown <= 0 && e.stagger <= 0 && e.mode !== 'retreat') {
        e.strike = e.spec.windup;
        this.sound.fx('strike', e.x, e.z);
      }
      if ((!near || e.mode === 'retreat') && e.strike <= 0 && e.stagger <= 0) this.move(e, p, dt);
      else {
        e.speed = 0;
        if (e.seen) this.face(e, p.x - e.x, p.z - e.z, dt);
      }
      e.soundDelay -= dt;
      if (e.soundDelay <= 0) {
        e.soundDelay = e.mode === 'chase' ? .68 + Math.random() * .47 : 2.8 + Math.random() * 3;
        if (dist < 24) this.sound.fx(e.mode === 'chase' ? 'scuttle' : 'creature', e.x, e.z, e.kind === 'heavy' ? 1.3 : .75);
      }
      e.torso.position.y = Math.sin(time * (6 + e.speed * 2.8) + e.x) * (e.speed ? .052 : .018);
      e.torso.rotation.x = damp(e.torso.rotation.x, e.strike ? -.29 : e.stagger ? .22 : 0, 11, dt);
      e.jaw.rotation.x = damp(e.jaw.rotation.x, e.strike ? .59 : .05 + Math.sin(time * 4.1) * .055, 9, dt);
      for (const limb of e.limbs) {
        const phase = time * (6 + e.speed * 2.25) + limb.pair * 2.1 + (limb.side > 0 ? Math.PI : 0);
        const weight = e.speed ? 1 : .18;
        limb.pivot.rotation.y = Math.sin(phase) * .24 * weight;
        limb.pivot.rotation.z = Math.cos(phase) * .21 * limb.side * weight;
      }
    }
  }

  face(e, dx, dz, dt) {
    const angle = Math.atan2(dx, dz);
    const difference = Math.atan2(Math.sin(angle - e.angle), Math.cos(angle - e.angle));
    e.angle += difference * Math.min(dt * 11, 1);
    e.root.rotation.y = e.angle;
  }

  move(e, player, dt) {
    if (e.mode === 'patrol') {
      const [tx, tz] = e.route[e.waypoint];
      e.target = { x: tx * TILE, z: tz * TILE };
      if (Math.hypot(e.x - e.target.x, e.z - e.target.z) < 1.05 || e.blockedTime > 1.7) {
        e.waypoint = (e.waypoint + 1) % e.route.length;
        e.pathDelay = 0;
        e.blockedTime = 0;
      }
    }
    if (!e.target) return;
    let dx = e.target.x - e.x, dz = e.target.z - e.z;
    if (e.mode === 'retreat') {
      dx = e.x - player.x;
      dz = e.z - player.z;
    } else {
      e.pathDelay -= dt;
      const direct = this.world.trace(e.x, .47, e.z, e.target.x, .47, e.target.z) === Infinity;
      if (direct && e.blockedTime < .21) e.path = [];
      else if (e.pathDelay <= 0) {
        e.pathDelay = .45 + Math.random() * .24;
        e.path = this.world.route(e.x, e.z, e.target.x, e.target.z) || [];
      }
      while (e.path.length && Math.hypot(e.x - e.path[0][0], e.z - e.path[0][1]) < .49) e.path.shift();
      if (e.path.length) {
        dx = e.path[0][0] - e.x;
        dz = e.path[0][1] - e.z;
      }
    }
    const distance = Math.hypot(dx, dz);
    if (distance < (e.mode === 'search' ? .65 : .43)) {
      e.speed = 0;
      return;
    }
    const speed = e.spec.speed * (e.mode === 'patrol' ? .37 : e.mode === 'retreat' ? .86 : e.mode === 'chase' ? 1 : .60);
    const stride = dt * speed;
    const angle = Math.atan2(dx, dz);
    const r = e.kind === 'heavy' ? .63 : e.kind === 'small' ? .25 : .43;
    let moved = false;
    const choices = e.blockedTime > .23 ? [0, e.turn * .65, e.turn * 1.28, -e.turn * .65, -e.turn * 1.28, e.turn * 1.72] : [0, .57, -.57, 1.12, -1.12];
    for (const offset of choices) {
      const nx = e.x + Math.sin(angle + offset) * stride;
      const nz = e.z + Math.cos(angle + offset) * stride;
      if (this.world.blocked(nx, nz, r)) continue;
      if (Math.hypot(nx - player.x, nz - player.z) < r + .28 && !player.hidden) continue;
      if (this.enemies.some(other => other !== e && other.active && other.hp && Math.hypot(nx - other.x, nz - other.z) < (r + other.spec.radius) * .69 &&
          Math.hypot(nx - other.x, nz - other.z) < Math.hypot(e.x - other.x, e.z - other.z))) continue;
      e.x = nx;
      e.z = nz;
      this.face(e, Math.sin(angle + offset), Math.cos(angle + offset), dt);
      moved = true;
      if (offset) e.turn = Math.sign(offset);
      e.blockedTime = offset ? e.blockedTime + dt * .45 : Math.max(0, e.blockedTime - dt * 2);
      break;
    }
    if (!moved) e.blockedTime += dt;
    e.speed = moved ? speed : 0;
    e.root.position.set(e.x, 0, e.z);
  }

  ray(origin, dir, range) {
    let best = null;
    let distance = range;
    for (const e of this.enemies) {
      if (!e.active || e.hp <= 0) continue;
      const middle = e.spec.eye * .87;
      for (const y of [middle * .55, middle, e.spec.eye * 1.15]) {
        const dx = e.x - origin.x, dy = y - origin.y, dz = e.z - origin.z;
        const depth = dx * dir.x + dy * dir.y + dz * dir.z;
        const separation = dx * dx + dy * dy + dz * dz - depth * depth;
        const radius = e.spec.radius * (y > middle ? .74 : .91);
        if (depth <= 0 || separation >= radius * radius) continue;
        const entry = Math.max(0, depth - Math.sqrt(radius * radius - separation));
        if (entry >= distance) continue;
        distance = entry;
        best = e;
      }
    }
    return { enemy: best, distance };
  }
}

export class ViewModel {
  constructor() {
    this.scene = new T.Scene();
    this.camera = new T.PerspectiveCamera(52, 1, .035, 8);
    this.root = new T.Group();
    this.scene.add(this.root);
    this.scene.add(new T.HemisphereLight(0xaacbd8, 0x695345, 2.02));
    const light = new T.DirectionalLight(0xafd1de, 2.0);
    light.position.set(-.4, 1, .8);
    this.scene.add(light);
    this.models = new Map();
    const gun = finish(0x46535d, .46, .47);
    const metal = finish(0x687579, .53, .43);
    const grip = finish(0x252b2e, .22, .70);
    const glove = finish(0x3d4442, .15, .81);
    const sleeve = finish(0x645344, .08, .81);
    const warm = finish(0x8f593d, .25, .60);
    const glow = new T.MeshBasicMaterial({ color: 0x8bedda });
    const hand = (parent, x, y, z, long) => {
      piece(parent, sleeve, block, [x + .044, y - .062, z + .17], [.117, .11, .31], [.41, .04, .31]);
      piece(parent, warm, block, [x + .031, y - .042, z + .075], [.128, .118, .063], [.38, 0, .25]);
      piece(parent, glove, sphere, [x, y, z], [.070, .054, long ? .115 : .084], [.24, 0, .28]);
      for (let i = 0; i < 4; i++) piece(parent, glove, sphere, [x - .037, y + i * .015 - .018, z - .042], [.047, .016, .045], [0, -.53, 0]);
    };
    for (const id of Object.keys(weaponSpecs)) {
      const model = new T.Group();
      this.root.add(model);
      const long = id === 'shotgun' || id === 'energy';
      hand(model, .012, -.11, .022, long);
      if (long) hand(model, -.035, -.057, -.28, true);
      const cycling = new T.Group();
      model.add(cycling);
      const length = id === 'pistol' ? .32 : id === 'shotgun' ? .73 : .65;
      if (id === 'tool') {
        piece(model, metal, block, [0, .04, -.10], [.065, .071, .43], [0, .10, .14]);
        piece(model, warm, block, [0, .04, -.06], [.076, .08, .22], [0, .10, .14]);
        piece(model, metal, tube, [0, .04, -.32], [.155, .052, .125], [Math.PI / 2, 0, .16]);
        piece(model, grip, block, [.018, .05, -.36], [.067, .078, .061], [0, 0, .14]);
        piece(model, metal, block, [.063, .04, -.35], [.035, .043, .083]);
      } else {
        piece(model, grip, block, [0, -.089, -.022], [.105, .21, .127], [-.19, 0, 0]);
        piece(model, gun, block, [0, -.018, -length * .42], [long ? .143 : .112, .087, length * .82]);
        piece(cycling, gun, block, [0, .049, -length * .46], [long ? .129 : .107, .083, length * .84]);
        piece(cycling, metal, block, [0, .091, -length * .53], [.073, .018, length * .72]);
        const end = -length * .95;
        piece(model, metal, tube, [0, .047, end], [long ? .097 : .079, .095, long ? .097 : .079], [Math.PI / 2, 0, 0]);
        piece(model, grip, tube, [0, .047, end - .050], [.061, .012, .061], [Math.PI / 2, 0, 0]);
        piece(model, metal, block, [0, .113, end + .063], [.029, .033, .034]);
        piece(model, glow, block, [0, .131, end + .067], [.014, .006, .012]);
        for (const side of [-1, 1]) piece(model, grip, block, [side * .041, .105, -.067], [.023, .038, .054]);
        for (let i = 0; i < 5; i++) for (const side of [-1, 1]) {
          piece(cycling, grip, block, [side * (long ? .065 : .055), .047, -.073 - i * .026], [.006, .059, .009], [-.22, 0, 0]);
        }
        if (id === 'shotgun') {
          piece(cycling, warm, block, [0, -.047, -.36], [.156, .086, .286]);
          for (let i = 0; i < 6; i++) piece(cycling, grip, block, [0, -.074, -.26 - i * .036], [.159, .042, .011]);
        }
        if (id === 'energy') for (const side of [-1, 1]) {
          piece(model, glow, block, [side * .071, .05, -.36], [.008, .021, .33]);
          piece(model, metal, block, [side * .076, .083, -.33], [.016, .022, .42]);
        }
      }
      const muzzle = piece(model, new T.MeshBasicMaterial({ color: id === 'energy' ? 0x95ffee : 0xf9c27e, blending: T.AdditiveBlending, transparent: true, opacity: .85 }),
        sphere, [0, .047, -length - .10], [.13, .13, .25]);
      this.models.set(id, { model, cycling, muzzle });
    }
  }

  resize(aspect) {
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }

  update(player, id, dt, time, bob) {
    for (const [name, model] of this.models) model.model.visible = name === id;
    const { cycling, muzzle } = this.models.get(id);
    const a = player.aim, kick = player.kick;
    const reload = player.reload ? Math.sin(Math.PI * player.reload / weaponSpecs[id].reload) : 0;
    const swing = id === 'tool' ? kick : 0;
    const sprint = player.sprinting ? 1 : 0;
    this.root.position.x = damp(this.root.position.x, .275 * (1 - a) + bob * .24 + swing * .47, 14, dt);
    this.root.position.y = damp(this.root.position.y, -.224 + a * .077 - sprint * .10 - reload * .28 + Math.sin(time * 1.5) * .007, 14, dt);
    this.root.position.z = -.53 + kick * .4;
    this.root.rotation.set(-.025 + kick * .51 - reload * .59 - sprint * .19, bob * .28 - swing * 2.7 + sprint * .34, reload * .47 + sprint * .27);
    cycling.position.z = id === 'shotgun' ? kick * .63 : -reload * .055 + kick * .24;
    muzzle.visible = id !== 'tool' && player.muzzle > 0;
  }
}
