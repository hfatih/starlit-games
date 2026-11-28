import * as T from 'three';
import { TILE, AREAS, cellAt, cells, missions, weaponSpecs } from './station.js';
import { World } from './world.js';
import { Sound } from './audio.js';
import { Swarm, ViewModel } from './actors.js';

const SAVE = 'starlit.echo-station.checkpoint.v1';
const PREFS = 'starlit.echo-station.settings.v1';
const CLIP = { pistol: 5, shotgun: 0, energy: 0 };
const FINAL_TIME = 45;
const byId = id => document.getElementById(id);
const ui = Object.fromEntries([
  'menu', 'view', 'hud', 'panel', 'new', 'continue', 'settings', 'panel-tag', 'panel-title', 'panel-body', 'panel-actions',
  'area', 'step', 'objective', 'hint', 'timer', 'crosshair', 'prompt', 'notice', 'hp', 'hp-bar', 'oxygen', 'oxygen-bar',
  'stamina', 'stamina-bar', 'weapon', 'ammo', 'battery', 'damage', 'locker-view',
].map(id => [id, byId(id)]));
const clamp = T.MathUtils.clamp;
const damp = T.MathUtils.damp;
const controls = 'WASD · Hareket   Fare · Bakış   Shift · Koş   Ctrl · Eğil   Boşluk · Zıpla\nE · Etkileşim   F · Fener   R · Doldur   Sol tık · Ateş   Sağ tık · Nişan\n1–4 / Tekerlek · Silah   H · İlk yardım   O · Oksijen   B · Pil\nTab · Envanter   M · Harita   Esc · Duraklat';
const itemNames = { med: 'İlk yardım kiti', oxygen: 'Oksijen tüpü', cell: 'Fener pili' };
const ammoLimit = { pistol: 54, shotgun: 25, energy: 105 };
const weaponOrder = ['pistol', 'shotgun', 'energy', 'tool'];
const storage = {
  get(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch { return false; }
  },
  clear(key) {
    try { localStorage.removeItem(key); } catch { /* File storage can be restricted by the browser. */ }
  },
};

function newState() {
  return {
    stage: 0, flags: {}, cards: [], taken: [], doors: [], dead: [], unlocked: ['pistol', 'tool'],
    clip: { ...CLIP }, reserve: { pistol: 19, shotgun: 0, energy: 0 },
    kit: { med: 1, oxygen: 0, cell: 1 }, weapon: 'pistol', elapsed: 0,
  };
}
function newPlayer() {
  return {
    x: 4, z: -.43, y: 0, yaw: Math.PI, pitch: -.017, look: Math.PI, tilt: -.017,
    vx: 0, vz: 0, vy: 0, grounded: true, head: 1.63, clock: 0, step: 0, aim: 0,
    hp: 100, oxygen: 100, stamina: 100, battery: 100, flash: true, crouch: false,
    sprinting: false, sprintLock: false, reload: 0, cooldown: 0, kick: 0, muzzle: 0,
    damage: 0, hit: 0, mercy: 0, hidden: null,
  };
}

class Game {
  constructor() {
    this.settings = { sensitivity: 1, volume: .65, quality: 'high', reduce: false, ...storage.get(PREFS) };
    this.canvas = ui.view;
    this.renderer = new T.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.outputColorSpace = T.SRGBColorSpace;
    this.renderer.toneMapping = T.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.21;
    this.renderer.autoClear = false;
    this.renderer.shadowMap.type = T.PCFSoftShadowMap;
    this.scene = new T.Scene();
    this.scene.background = new T.Color(0x090f15);
    this.scene.fog = new T.FogExp2(0x111921, .041);
    this.camera = new T.PerspectiveCamera(69, 1, .06, 58);
    this.camera.rotation.order = 'YXZ';
    this.scene.add(this.camera);
    this.flash = new T.SpotLight(0xe0eef3, 52, 25, .31, .67, 1.26);
    this.flash.position.set(.13, -.09, -.16);
    this.flash.target.position.set(0, -.08, -10);
    this.flash.castShadow = true;
    this.flash.shadow.bias = -.0004;
    this.flash.shadow.normalBias = .037;
    this.flash.shadow.mapSize.set(512, 512);
    this.flash.shadow.camera.near = .25;
    this.flash.shadow.camera.far = 20;
    this.camera.add(this.flash, this.flash.target);
    this.fill = new T.PointLight(0x8baac1, .8, 7, 1.3);
    this.camera.add(this.fill);
    this.weaponLight = new T.PointLight(0xffb074, 0, 9, 1.6);
    this.camera.add(this.weaponLight);
    this.sound = new Sound();
    this.world = new World(this.scene);
    this.swarm = new Swarm(this.scene, this.world, this.sound);
    this.viewModel = new ViewModel();
    this.makeImpacts();
    this.keys = new Set();
    this.buttons = new Set();
    this.sessionTime = 0;
    this.mode = 'menu';
    this.checkpoint = this.readSave();
    this.reset();
    this.bind();
    this.applySettings();
    this.menu();
    this.setCamera(1 / 30, 0, true);
    this.last = performance.now();
    this.renderer.setAnimationLoop(now => this.frame(now));
  }

  readSave() {
    const s = storage.get(SAVE);
    if (!s || !Number.isInteger(s.state?.stage) || s.state.stage < 0 || s.state.stage >= missions.length ||
        !Number.isFinite(s.player?.x) || !Number.isFinite(s.player?.z) || !cells.has(cellAt(s.player.x, s.player.z))) return null;
    return s;
  }

  reset(saved) {
    this.state = saved ? structuredClone(saved.state) : newState();
    this.player = { ...newPlayer(), ...saved?.player };
    this.player.look = this.player.yaw;
    this.player.tilt = this.player.pitch;
    this.elapsed = this.state.elapsed;
    this.sessionTime = 0;
    this.interaction = null;
    this.noticeUntil = 0;
    this.lastArea = '';
    this.hudClock = 0;
    this.targetDirection = new T.Vector3();
    this.shotEnd = new T.Vector3();
    this.lastHit = new T.Vector3();
    this.swarm.reset(this.state.dead);
    this.sound.nextAmbient = 5;
    this.sound.nextBreath = 0;
    for (const d of this.world.doors.values()) {
      d.open = this.state.doors.includes(d.id);
      d.amount = Number(d.open);
      d.doors.position.y = d.amount * 2.88;
    }
    for (const f of this.world.objects.values()) {
      f.taken = this.state.taken.includes(f.id);
      if (f.item) f.item.visible = !f.taken;
    }
    for (const v of this.impacts) {
      v.life = 0;
      v.mesh.visible = false;
    }
  }

  bind() {
    window.addEventListener('resize', () => this.resize());
    this.canvas.addEventListener('webglcontextlost', event => {
      event.preventDefault();
      this.mode = 'error';
      this.exitLock();
      this.sound.active(false);
      this.panel('GRAFİK HATASI', '3B bağlantısı kesildi', 'Oyunu yeniden yükleyerek son kontrol noktasına dönebilirsin.', [
        ['Yeniden yükle', () => location.reload(), true],
      ]);
    });
    document.addEventListener('pointerlockchange', () => {
      if (document.pointerLockElement === this.canvas && this.mode === 'locking') {
        this.mode = 'playing';
        ui.panel.hidden = true;
        this.sound.active(true);
        return;
      }
      if (!document.pointerLockElement && this.mode === 'playing') this.pause();
    });
    document.addEventListener('pointerlockerror', () => {
      if (this.mode === 'locking') this.pause('Tarayıcı fare kilidini açamadı. Oyunu doğrudan tarayıcı sekmesinde açıp tekrar dene.');
    });
    window.addEventListener('blur', () => { if (this.mode === 'playing') this.pause(); });
    document.addEventListener('keydown', event => this.keyDown(event));
    document.addEventListener('keyup', event => this.keys.delete(event.code));
    document.addEventListener('mousemove', event => {
      if (this.mode !== 'playing' || this.player.hidden) return;
      const sensitivity = .00205 * this.settings.sensitivity * (1 - this.player.aim * .43);
      this.player.look -= event.movementX * sensitivity;
      this.player.tilt = clamp(this.player.tilt - event.movementY * sensitivity, -1.48, 1.48);
    });
    document.addEventListener('mousedown', event => {
      if (this.mode !== 'playing') return;
      event.preventDefault();
      this.buttons.add(event.button);
      if (event.button === 0) this.fire();
    });
    document.addEventListener('mouseup', event => this.buttons.delete(event.button));
    document.addEventListener('contextmenu', event => { if (this.mode === 'playing') event.preventDefault(); });
    document.addEventListener('wheel', event => {
      if (this.mode !== 'playing') return;
      event.preventDefault();
      const available = weaponOrder.filter(id => this.state.unlocked.includes(id));
      this.equip(available[(available.indexOf(this.state.weapon) + Math.sign(event.deltaY) + available.length) % available.length]);
    }, { passive: false });
    ui.new.addEventListener('click', () => {
      if (!this.checkpoint) this.startNew();
      else this.panel('ECHO / KONTROL NOKTASI', 'Yeni oyun başlat?', 'Mevcut kontrol noktasının üzerine yazılacak.', [
        ['Yeni Oyun', () => this.startNew(), true], ['Geri', () => this.menu()],
      ]);
    });
    ui.continue.addEventListener('click', () => this.continue());
    ui.settings.addEventListener('click', () => this.preferences(() => this.menu()));
  }

  keyDown(event) {
    const code = event.code;
    if (this.mode === 'overlay') {
      if (code === 'Escape' && this.layerBack) this.layerBack();
      return;
    }
    if (this.mode !== 'playing') return;
    if (!['F5', 'F11', 'F12'].includes(code)) event.preventDefault();
    this.keys.add(code);
    if (event.repeat) return;
    const p = this.player;
    switch (code) {
      case 'Escape': this.pause(); break;
      case 'KeyE': this.interact(); break;
      case 'KeyF':
        if (p.battery > 0) p.flash = !p.flash;
        else this.tell('Fener pili bitti. Yedek pil için B.');
        break;
      case 'KeyR': this.reload(); break;
      case 'KeyH': this.useItem('med'); break;
      case 'KeyO': this.useItem('oxygen'); break;
      case 'KeyB': this.useItem('cell'); break;
      case 'Tab': this.inventory(); break;
      case 'KeyM': this.map(); break;
      case 'Digit1': case 'Digit2': case 'Digit3': case 'Digit4':
        this.equip(weaponOrder[Number(code.at(-1)) - 1]);
        break;
      case 'Space':
        if (p.grounded && !p.crouch && !p.hidden) {
          p.vy = 4.85;
          p.grounded = false;
        }
        break;
    }
  }

  startNew() {
    this.reset();
    this.storeCheckpoint();
    this.lock();
  }

  continue() {
    if (!this.checkpoint) return;
    this.reset(this.checkpoint);
    this.lock();
  }

  lock() {
    if (!this.canvas.requestPointerLock) {
      this.pause('Bu tarayıcı fare kilidini desteklemiyor. Oyunu masaüstü Chrome, Edge veya Firefox’ta aç.');
      return;
    }
    this.mode = 'locking';
    this.layerBack = null;
    ui.menu.hidden = true;
    ui.hud.hidden = false;
    ui.panel.hidden = true;
    this.updateHUD();
    this.keys.clear();
    this.buttons.clear();
    this.sound.start().then(() => this.sound.active(this.mode === 'playing')).catch(() => {});
    try {
      const result = this.canvas.requestPointerLock();
      result?.catch(() => {
        if (this.mode === 'locking') this.pause('Fare kilidi için Devam Et’e tıkla.');
      });
    } catch {
      this.pause('Fare kilidi için Devam Et’e tıkla.');
    }
  }

  exitLock() {
    if (document.pointerLockElement === this.canvas) document.exitPointerLock();
    this.keys.clear();
    this.buttons.clear();
  }

  menu() {
    this.mode = 'menu';
    this.exitLock();
    this.sound.active(false);
    this.layerBack = null;
    ui.continue.disabled = !this.checkpoint;
    ui.menu.hidden = false;
    ui.hud.hidden = true;
    ui.panel.hidden = true;
    ui['locker-view'].hidden = true;
    ui.damage.style.opacity = '0';
  }

  pause(message = 'Kontrol noktasından devam etmek için ana menüye dönebilirsin.') {
    this.mode = 'pause';
    this.exitLock();
    this.sound.active(false);
    this.layerBack = null;
    this.panel('ECHO / DURAKLATILDI', 'Oyun duraklatıldı', message, [
      ['Devam Et', () => this.lock(), true], ['Ayarlar', () => this.preferences(() => this.pause())], ['Ana Menü', () => this.menu()],
    ]);
  }

  panel(tag, title, body, actions) {
    ui['panel-tag'].textContent = tag;
    ui['panel-title'].textContent = title;
    if (typeof body === 'string') {
      const p = document.createElement('p');
      p.textContent = body;
      body = p;
    }
    ui['panel-body'].replaceChildren(body);
    ui['panel-actions'].replaceChildren();
    for (const [label, callback, primary] of actions) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.classList.toggle('primary', Boolean(primary));
      button.addEventListener('click', callback);
      ui['panel-actions'].append(button);
    }
    ui.panel.hidden = false;
    ui['panel-actions'].querySelector('button')?.focus();
  }

  overlay(back) {
    this.mode = 'overlay';
    this.exitLock();
    this.sound.active(false);
    this.layerBack = back;
  }

  preferences(back) {
    this.overlay(back);
    const form = document.createElement('div');
    const add = (title, value, input, getValue) => {
      const label = document.createElement('label');
      label.textContent = title;
      if (input.type === 'checkbox') input.checked = this.settings[value];
      else input.value = this.settings[value];
      label.append(input);
      form.append(label);
      input.addEventListener('input', () => {
        this.settings[value] = getValue(input);
        this.applySettings();
        storage.set(PREFS, this.settings);
      });
    };
    const range = (min, max, step) => Object.assign(document.createElement('input'), { type: 'range', min, max, step });
    add('Fare hassasiyeti', 'sensitivity', range(.3, 2, .05), input => Number(input.value));
    add('Ses düzeyi', 'volume', range(0, 1, .05), input => Number(input.value));
    const quality = document.createElement('select');
    quality.add(new Option('Yüksek', 'high'));
    quality.add(new Option('Düşük', 'low'));
    add('Grafik kalitesi', 'quality', quality, input => input.value);
    add('Kamera sallanmasını azalt', 'reduce', Object.assign(document.createElement('input'), { type: 'checkbox' }), input => input.checked);
    const help = document.createElement('p');
    help.className = 'controls';
    help.style.whiteSpace = 'pre-line';
    help.textContent = controls;
    form.append(help);
    this.panel('ECHO / AYARLAR', 'Ayarlar', form, [['Geri', back, true]]);
  }

  inventory() {
    this.overlay(() => this.pause());
    const body = document.createElement('div');
    const used = Object.values(this.state.kit).reduce((a, b) => a + b, 0);
    const count = document.createElement('p');
    count.textContent = 'Malzeme kapasitesi ' + used + ' / 6';
    body.append(count);
    for (const [id, label] of Object.entries(itemNames)) {
      const row = document.createElement('div');
      row.className = 'row';
      const name = document.createElement('span');
      name.textContent = label + ' × ' + this.state.kit[id];
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = 'Kullan';
      button.disabled = !this.state.kit[id] || this.player[{ med: 'hp', oxygen: 'oxygen', cell: 'battery' }[id]] >= 100;
      button.addEventListener('click', () => {
        this.useItem(id);
        this.inventory();
      });
      row.append(name, button);
      body.append(row);
    }
    const status = document.createElement('p');
    const cardNames = { medical: 'Tıbbi giriş kartı', isolation: 'İzolasyon izni' };
    status.textContent = this.state.cards.map(card => cardNames[card]).join(' · ') || 'Giriş kartı yok';
    body.append(status);
    this.panel('ECHO / MALZEMELER', 'Envanter', body, [['Oyuna Dön', () => this.lock(), true]]);
  }

  map() {
    this.overlay(() => this.pause());
    const map = document.createElement('canvas');
    map.className = 'map';
    map.width = 484;
    map.height = 345;
    map.setAttribute('aria-label', 'İstasyon haritası');
    const context = map.getContext('2d');
    const scale = 9.7, ox = 171, oz = 49;
    for (const { x, z, area } of cells.values()) {
      context.fillStyle = '#' + new T.Color(AREAS[area].color).getHexString() + '43';
      context.fillRect(ox + x * scale, oz + z * scale, scale - 1, scale - 1);
    }
    context.font = '10px monospace';
    for (const [label, x, z] of [
      ['İZOLASYON', -13, -3.5], ['REAKTÖR', -13, 2.6], ['MÜHENDİSLİK', -6, 2.7], ['HAVA KİLİDİ', 0, -1],
      ['KOĞUŞ', 10, 6], ['GÜVENLİK', 9, 11], ['TIBBİ LAB', -10.5, 11], ['BAKIM TÜNELİ', -10, 19],
      ['KARGO', 6, 22], ['MEKİK', 4, 28],
    ]) {
      context.fillStyle = '#adbfbe';
      context.fillText(label, ox + x * scale, oz + z * scale + 5);
    }
    const p = this.player;
    const x = ox + (p.x / TILE + .5) * scale, z = oz + (p.z / TILE + .5) * scale;
    context.fillStyle = '#eaa77a';
    context.beginPath();
    context.arc(x, z, 4.2, 0, Math.PI * 2);
    context.fill();
    const goal = this.goal();
    if (goal) {
      context.strokeStyle = '#82d6ce';
      context.lineWidth = 2;
      context.strokeRect(ox + (goal.x + .11) * scale, oz + (goal.z + .11) * scale, 7, 7);
    }
    const body = document.createElement('div');
    const legend = document.createElement('p');
    legend.textContent = 'Turuncu nokta konumunu, turkuaz kare hedefi gösterir.';
    body.append(map, legend);
    this.panel('ECHO / YERLEŞİM', 'İstasyon Haritası', body, [['Oyuna Dön', () => this.lock(), true]]);
  }

  goal() {
    const { flags, cards, stage } = this.state;
    const target = [
      'comms', !flags.fuse ? 'fuse' : !flags.repaired ? 'relay' : 'generator',
      !flags.crew ? 'crewLog' : !cards.includes('medical') ? 'medCard' : null, 'medical',
      'experiment', 'shuttleCall', flags.ready ? 'launch' : null,
    ][stage];
    return this.world.objects.get(target);
  }

  applySettings() {
    this.sound.setVolume(this.settings.volume);
    this.renderer.shadowMap.enabled = this.settings.quality === 'high';
    this.resize();
  }

  resize() {
    const aspect = Math.max(1, innerWidth) / Math.max(1, innerHeight);
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    this.viewModel.resize(aspect);
    this.renderer.setPixelRatio(this.settings.quality === 'high' ? Math.min(devicePixelRatio, 1.5) : Math.min(devicePixelRatio, .88));
    this.renderer.setSize(innerWidth, innerHeight, false);
  }

  storeCheckpoint() {
    const p = this.player;
    this.state.dead = this.swarm.enemies.filter(e => !e.hp).map(e => e.id);
    this.state.doors = [...this.world.doors.values()].filter(d => d.open).map(d => d.id);
    this.state.elapsed = this.elapsed;
    const { x, z, yaw, pitch, hp, oxygen, battery, flash } = p;
    this.checkpoint = { state: structuredClone(this.state), player: { x, z, yaw, pitch, hp, oxygen, battery, flash } };
    return storage.set(SAVE, this.checkpoint);
  }

  advance(stage, message) {
    this.state.stage = stage;
    if (stage === 6) this.elapsed = 0;
    const written = this.storeCheckpoint();
    this.tell(message + (written ? '  ·  Kontrol noktası' : '  ·  Kayıt bu sekmede geçerli'), 4.5);
    this.sound.fx('terminal');
    this.updateHUD();
  }

  getArea() {
    return cells.get(cellAt(this.player.x, this.player.z))?.area || 'spine';
  }

  tell(text, seconds = 2.65) {
    ui.notice.textContent = text;
    this.noticeUntil = this.sessionTime + seconds;
  }

  chooseInteraction() {
    const p = this.player;
    if (p.hidden) return { kind: 'exit', label: 'Dolaptan çık' };
    this.camera.getWorldDirection(this.targetDirection);
    let target = null, best = -Infinity;
    const tryAt = (object, y, kind) => {
      const dx = object.X - p.x, dz = object.Z - p.z, dy = y - this.camera.position.y;
      const d = Math.hypot(dx, dy, dz);
      if (d > (kind === 'door' ? 3.2 : 2.9) || d < .03) return;
      const dot = (dx * this.targetDirection.x + dy * this.targetDirection.y + dz * this.targetDirection.z) / d;
      if (dot < (d < 1.25 ? .31 : kind === 'door' ? .53 : .66)) return;
      const hit = this.world.trace(p.x, this.camera.position.y, p.z, object.X, y, object.Z, kind === 'door' ? object : null);
      if (hit < d - .47) return;
      const score = dot * 3 - d * .27 + (kind !== 'door' ? .08 : 0);
      if (score <= best) return;
      best = score;
      target = { kind, object, label: kind === 'door' ? (object.open ? 'Kapıyı kapat' : object.label + ' kapısı') :
        object.type === 'locker' ? 'Dolaba saklan' : object.label };
    };
    for (const f of this.world.objects.values()) if (!f.taken) tryAt(f, f.type === 'terminal' ? 1.36 : f.height, 'fixture');
    for (const d of this.world.doors.values()) tryAt(d, 1.46, 'door');
    return target;
  }

  interact() {
    const hit = this.chooseInteraction();
    if (!hit) return;
    const { object: f, kind } = hit;
    const p = this.player, s = this.state;
    if (kind === 'exit') {
      this.sound.fx('locker', p.x, p.z);
      p.hidden = null;
    } else if (kind === 'door') {
      if (s.stage < (f.stage || 0) || f.flag && !s.flags[f.flag] || f.card && !s.cards.includes(f.card)) {
        this.deny(f.denied || 'Kapı kilitli.');
        return;
      }
      if (f.open) {
        const near = (x, z) => (f.dx ? Math.abs(x - f.X) : Math.abs(z - f.Z)) < .89 &&
          (f.dx ? Math.abs(z - f.Z) : Math.abs(x - f.X)) < 1.92;
        if (near(p.x, p.z) || this.swarm.enemies.some(e => e.active && e.hp > 0 && near(e.x, e.z))) {
          this.deny('Kapı eşiği boş değil.');
          return;
        }
      }
      f.open = !f.open;
      this.sound.fx('door', f.X, f.Z);
      this.swarm.hear(f.X, f.Z, 9);
    } else if (f.type === 'locker') {
      const x = f.X - Math.sin(f.hiddenAngle) * .89;
      const z = f.Z - Math.cos(f.hiddenAngle) * .89;
      if (!this.world.blocked(x, z)) {
        p.x = x;
        p.z = z;
      }
      p.hidden = f;
      p.reload = 0;
      this.sound.fx('locker', f.X, f.Z);
      this.tell('Saklanıyorsun. Çıkmak için E.');
    } else if (f.type === 'air') {
      p.oxygen = 100;
      this.sound.fx('air');
      this.tell('Oksijen doldu.');
    } else if (f.type === 'terminal') this.operate(f);
    else if (f.type === 'document') {
      this.overlay(() => this.pause());
      this.panel('ECHO / ARŞİV', f.title, f.body, [['Kapat', () => this.lock(), true]]);
    } else this.collect(f);
    this.updateHUD();
  }

  deny(text) {
    this.sound.fx('deny');
    this.tell(text);
  }

  collect(f) {
    const s = this.state;
    if (f.type === 'ammo') {
      if (s.reserve[f.resource] >= ammoLimit[f.resource]) return this.deny('Bu mühimmat için taşıma sınırındasın.');
      s.reserve[f.resource] = Math.min(ammoLimit[f.resource], s.reserve[f.resource] + f.amount);
    } else if (f.type === 'item') {
      if (Object.values(s.kit).reduce((a, b) => a + b, 0) >= 6) return this.deny('Envanter dolu. Bir malzeme kullan.');
      s.kit[f.resource]++;
    } else if (f.type === 'weapon') {
      s.unlocked.push(f.id);
      s.clip[f.id] = weaponSpecs[f.id].ammo;
      s.reserve[f.id] += f.id === 'shotgun' ? 5 : 20;
      this.equip(f.id);
    } else if (f.id === 'fuse') s.flags.fuse = true;
    else if (f.id === 'medCard') {
      s.cards.push('medical');
      s.flags.securityAlert = true;
    }
    f.taken = true;
    f.item.visible = false;
    s.taken.push(f.id);
    this.sound.fx('pickup');
    if (s.stage === 2 && s.flags.crew && s.cards.includes('medical')) this.advance(3, 'Tıbbi laboratuvarın kilidi açıldı. Güvenlik lazeri etkin!');
    else this.tell(f.label + (f.id === 'medCard' ? ' alındı. Güvenlik lazeri etkin!' : ' alındı.'));
  }

  operate(f) {
    const s = this.state;
    switch (f.id) {
      case 'comms':
        if (s.stage === 0) this.advance(1, 'Giriş kaydı açıldı. Ana koridora geç.');
        else this.tell('Buradan alınan son sinyal 47 gün önce kaydedildi.');
        break;
      case 'relay':
        if (s.flags.repaired) this.tell('Röle çalışıyor. Reaktördeki jeneratöre geç.');
        else if (!s.flags.fuse) this.deny('Yedek sigorta kuzey tezgâhında.');
        else {
          s.flags.repaired = true;
          this.storeCheckpoint();
          this.sound.fx('spark', f.X, f.Z);
          this.tell('Röle onarıldı. Reaktör kapısı açılabilir.');
        }
        break;
      case 'generator':
        if (s.stage === 1 && s.flags.repaired) {
          this.player.oxygen = 100;
          this.advance(2, 'Acil güç geri geldi. Koğuşa ve güvenliğe erişim açıldı.');
        } else this.tell('Acil güç dağıtımı çalışıyor.');
        break;
      case 'crewLog':
        s.flags.crew = true;
        if (s.stage === 2 && s.cards.includes('medical')) this.advance(3, 'Son kayıt tıbbi laboratuvarı işaret ediyor.');
        else this.tell('Mürettebat tıbbi laboratuvara götürülmüş. Tıbbi kart güvenlikte.');
        break;
      case 'securityPanel':
        s.flags.gridOff = true;
        this.sound.fx('terminal');
        this.tell('Güvenlik lazeri devre dışı.');
        break;
      case 'medical':
        if (s.stage === 3) {
          s.cards.push('isolation');
          this.advance(4, 'Numuneye ECHO adını vermişler. Son kayıt biyolojik izolasyonda.');
        } else this.tell('İzolasyon izni elinde. Bölüm, reaktörün kuzeyinde.');
        break;
      case 'experiment':
        if (s.stage === 4) this.advance(5, 'ECHO, mürettebatın seslerini taklit ediyor. Kargo hangarı açıldı.');
        else this.tell('İzolasyon kırıldı. Fırlatma terminali kargo hangarında.');
        break;
      case 'shuttleCall':
        if (s.stage === 5) this.advance(6, 'Fırlatma hazırlığı başladı. Sesler yaklaşıyor.');
        else this.tell(s.flags.ready ? 'Mekik hazır. Güney hava kilidine git.' : 'Hazırlık sürüyor. Hangarda hayatta kal.');
        break;
      case 'launch':
        if (s.flags.ready) this.finish(true);
        else this.deny('Mekiğin hazırlığı tamamlanmadı.');
        break;
    }
  }

  useItem(id) {
    const prop = { med: 'hp', oxygen: 'oxygen', cell: 'battery' }[id];
    const p = this.player;
    if (!this.state.kit[id]) return this.deny(itemNames[id] + ' kalmadı.');
    if (p[prop] >= 100) return this.deny('Zaten dolu.');
    p[prop] = Math.min(100, p[prop] + (id === 'med' ? 45 : id === 'oxygen' ? 62 : 80));
    this.state.kit[id]--;
    this.sound.fx(id === 'oxygen' ? 'air' : 'pickup');
    this.tell(itemNames[id] + ' kullanıldı.');
    this.updateHUD();
  }

  equip(id) {
    if (!id || !this.state.unlocked.includes(id) || this.state.weapon === id) return;
    const p = this.player;
    this.state.weapon = id;
    p.reload = 0;
    p.kick = .10;
    p.cooldown = .20;
    this.sound.fx('reload', undefined, undefined, .43);
    this.updateHUD();
  }

  reload() {
    const id = this.state.weapon, spec = weaponSpecs[id], p = this.player;
    if (!spec.ammo || p.reload || p.hidden || this.state.clip[id] >= spec.ammo) return;
    if (!this.state.reserve[id]) return this.deny('Yedek mühimmat yok.');
    p.reload = spec.reload;
    this.sound.fx('reload');
    this.swarm.hear(p.x, p.z, 4);
  }

  finishReload() {
    const id = this.state.weapon;
    const rounds = Math.min(weaponSpecs[id].ammo - this.state.clip[id], this.state.reserve[id]);
    this.state.clip[id] += rounds;
    this.state.reserve[id] -= rounds;
    this.sound.fx('reload', undefined, undefined, .58);
  }

  makeImpacts() {
    const mat = new T.MeshBasicMaterial({ color: 0xffad70, transparent: true });
    const geo = new T.IcosahedronGeometry(.055);
    this.impacts = Array.from({ length: 14 }, () => {
      const mesh = new T.Mesh(geo, mat.clone());
      mesh.visible = false;
      this.scene.add(mesh);
      return { mesh, life: 0 };
    });
    this.impactIndex = 0;
  }

  impact(point, blood, energy) {
    const v = this.impacts[this.impactIndex++ % this.impacts.length];
    v.life = .24;
    v.mesh.position.copy(point);
    v.mesh.material.color.setHex(blood ? 0xa34f50 : energy ? 0x8cf4e5 : 0xffad70);
    v.mesh.visible = true;
  }

  fire() {
    const p = this.player, id = this.state.weapon, spec = weaponSpecs[id];
    if (p.hidden || p.reload || p.cooldown > 0 || p.sprinting || this.mode !== 'playing') return;
    if (spec.ammo && this.state.clip[id] <= 0) {
      p.cooldown = .28;
      this.deny('Şarjör boş. Doldurmak için R.');
      this.sound.fx('empty');
      return;
    }
    if (spec.ammo) this.state.clip[id]--;
    p.cooldown = spec.interval;
    p.kick = spec.kick;
    p.muzzle = spec.ammo ? .050 : 0;
    p.tilt = Math.min(1.45, p.tilt + spec.kick * .15);
    this.sound.fx(id);
    this.swarm.hear(p.x, p.z, id === 'tool' ? 5 : id === 'shotgun' ? 35 : 23);
    const origin = this.camera.position;
    const damage = new Map();
    for (let i = 0; i < (spec.pellets || 1); i++) {
      this.camera.getWorldDirection(this.targetDirection);
      const spread = spec.spread * (1 - p.aim * .56);
      this.targetDirection.x += (Math.random() - .5) * spread;
      this.targetDirection.y += (Math.random() - .5) * spread;
      this.targetDirection.z += (Math.random() - .5) * spread;
      this.targetDirection.normalize();
      this.shotEnd.copy(origin).addScaledVector(this.targetDirection, spec.range);
      const wall = this.world.trace(origin.x, origin.y, origin.z, this.shotEnd.x, this.shotEnd.y, this.shotEnd.z);
      const { enemy, distance } = this.swarm.ray(origin, this.targetDirection, Math.min(wall, spec.range));
      if (enemy) {
        damage.set(enemy, (damage.get(enemy) || 0) + spec.damage * (id === 'shotgun' && distance > 13 ? .67 : 1));
        this.impact(this.lastHit.copy(origin).addScaledVector(this.targetDirection, distance), true, id === 'energy');
      } else if (wall < spec.range && (spec.ammo || wall < 1.6)) {
        this.impact(this.lastHit.copy(origin).addScaledVector(this.targetDirection, Math.max(0, wall - .17)), false, id === 'energy');
        if (i === 0) this.sound.fx('impact', this.lastHit.x, this.lastHit.z, .7);
      }
    }
    for (const [enemy, amount] of damage) this.swarm.hit(enemy, amount, p);
    if (damage.size) p.hit = .19;
    this.updateHUD();
  }

  expose(e) {
    this.player.hidden = null;
    this.tell('Yaratık dolabı açtı!');
    this.hurt(e.spec.damage * .55);
  }

  hurt(amount) {
    const p = this.player;
    if (p.mercy > 0 || this.mode !== 'playing') return;
    p.hp = Math.max(0, p.hp - amount);
    p.damage = .87;
    p.mercy = .29;
    this.sound.fx('hurt');
    if (p.hp === 0) this.finish(false);
    this.updateHUD();
  }

  finish(won) {
    this.mode = won ? 'victory' : 'dead';
    this.exitLock();
    this.sound.active(false);
    if (won) {
      storage.clear(SAVE);
      this.checkpoint = null;
    }
    ui.hud.hidden = true;
    this.panel(won ? 'ECHO / TAHLİYE ONAYLANDI' : 'ECHO / SİNYAL KESİLDİ',
      won ? 'İstasyondan kaçtın.' : 'Görev sona erdi.',
      won ? 'Mekik istasyondan ayrıldı. Kayıt cihazı, ECHO’nun son yayınını da beraberinde götürdü.' : 'Son kontrol noktasından yeniden deneyebilirsin.',
      won ? [['Ana Menü', () => this.menu(), true]] :
        [['Kontrol Noktasına Dön', () => this.continue(), true], ['Ana Menü', () => this.menu()]]);
  }

  updatePlayer(dt) {
    const p = this.player;
    p.yaw = damp(p.yaw, p.look, 18, dt);
    p.pitch = damp(p.pitch, p.tilt, 20, dt);
    p.cooldown = Math.max(0, p.cooldown - dt);
    p.muzzle = Math.max(0, p.muzzle - dt);
    p.hit = Math.max(0, p.hit - dt);
    p.mercy = Math.max(0, p.mercy - dt);
    p.kick = damp(p.kick, 0, 9, dt);
    p.damage = damp(p.damage, 0, 4.4, dt);
    if (p.reload) {
      p.reload = Math.max(0, p.reload - dt);
      if (!p.reload) this.finishReload();
    }
    if (p.hidden) {
      p.vx = 0;
      p.vz = 0;
      p.sprinting = false;
      p.aim = damp(p.aim, 0, 12, dt);
      return;
    }
    p.crouch = this.keys.has('ControlLeft') || this.keys.has('ControlRight');
    const forward = Number(this.keys.has('KeyW')) - Number(this.keys.has('KeyS'));
    const side = Number(this.keys.has('KeyD')) - Number(this.keys.has('KeyA'));
    const aim = this.buttons.has(2) && !p.reload;
    if (p.stamina <= .15) p.sprintLock = true;
    if (p.stamina >= 24) p.sprintLock = false;
    p.sprinting = !p.crouch && !p.sprintLock && !aim && !p.reload && forward > 0 &&
      (this.keys.has('ShiftLeft') || this.keys.has('ShiftRight'));
    p.aim = damp(p.aim, Number(aim), 13, dt);
    const speed = p.sprinting ? 6.45 : p.crouch ? 1.82 : aim ? 2.25 : 3.68;
    const scale = speed / Math.max(1, Math.hypot(forward, side));
    const sin = Math.sin(p.yaw), cos = Math.cos(p.yaw);
    p.vx = damp(p.vx, (-sin * forward + cos * side) * scale, p.grounded ? 12 : 4, dt);
    p.vz = damp(p.vz, (-cos * forward - sin * side) * scale, p.grounded ? 12 : 4, dt);
    if (p.sprinting) p.stamina = Math.max(0, p.stamina - dt * 23.5);
    else p.stamina = Math.min(100, p.stamina + dt * (p.crouch ? 21 : 16));
    const ox = p.x, oz = p.z;
    const radius = p.crouch ? .26 : .31;
    if (!this.world.blocked(p.x + p.vx * dt, p.z, radius)) p.x += p.vx * dt;
    else p.vx = 0;
    if (!this.world.blocked(p.x, p.z + p.vz * dt, radius)) p.z += p.vz * dt;
    else p.vz = 0;
    if (!p.grounded) {
      p.y += p.vy * dt;
      p.vy -= 14 * dt;
      if (p.y <= 0) {
        p.y = 0;
        p.vy = 0;
        p.grounded = true;
        this.sound.fx('land');
        this.swarm.hear(p.x, p.z, 7);
      }
    }
    const dist = Math.hypot(p.x - ox, p.z - oz);
    if (p.grounded) {
      p.clock += dist * 4.05;
      p.step += dist;
      if (p.step >= (p.sprinting ? 1.37 : p.crouch ? .91 : 1.13)) {
        p.step = 0;
        this.sound.fx(p.crouch ? 'crouch' : 'step', undefined, undefined, p.sprinting ? 1.18 : .65);
        this.swarm.hear(p.x, p.z, p.sprinting ? 12.5 : p.crouch ? 2.35 : 6.2);
      }
    }
    p.head = damp(p.head, p.crouch ? .94 : 1.63, 11, dt);
  }

  setCamera(dt, time, menu) {
    const p = this.player, reduce = Number(!this.settings.reduce);
    const speed = Math.min(1, Math.hypot(p.vx, p.vz) / 2.6);
    const bob = p.hidden || menu ? 0 : Math.sin(p.clock) * .033 * reduce * speed * Number(p.grounded);
    const hit = p.damage * reduce * Math.sin(time * 68) * .012;
    this.camera.position.set(p.x, p.y + p.head + Math.abs(bob) + hit, p.z);
    if (p.hidden) {
      this.camera.position.set(p.hidden.X, 1.38, p.hidden.Z);
      this.camera.position.x -= Math.sin(p.hidden.hiddenAngle) * .385;
      this.camera.position.z -= Math.cos(p.hidden.hiddenAngle) * .385;
    }
    this.camera.rotation.set(p.hidden ? 0 : p.pitch + p.kick * .10 * reduce + hit,
      p.hidden ? p.hidden.hiddenAngle : p.yaw + (menu ? Math.sin(time * .14) * .069 : 0), bob * .25 + hit * 1.4);
    const fov = menu ? 65 : 69 + Number(p.sprinting) * 5 - p.aim * 16;
    const targetFov = damp(this.camera.fov, fov, 12, dt);
    if (Math.abs(this.camera.fov - targetFov) > .015) {
      this.camera.fov = targetFov;
      this.camera.updateProjectionMatrix();
    }
    this.camera.updateMatrixWorld();
    this.flash.visible = menu || !p.hidden && p.flash && p.battery > 0;
    const flicker = p.battery < 12 && Math.sin(time * 44) * Math.cos(time * 9) > .54 ? .24 : 1;
    this.flash.intensity = (menu ? 82 : 57) * flicker;
    this.weaponLight.intensity = p.muzzle > 0 ? 14 : 0;
    this.viewModel.update(p, this.state.weapon, dt, time, bob);
  }

  updateHUD() {
    const p = this.player, s = this.state, mission = missions[s.stage];
    const area = this.getArea();
    if (area !== this.lastArea) {
      ui.area.textContent = AREAS[area].name;
      this.lastArea = area;
    }
    ui.step.textContent = 'GÖREV 0' + (s.stage + 1) + ' / 07';
    ui.objective.textContent = mission.title;
    let hint = mission.hint;
    if (s.stage === 1 && s.flags.repaired) hint = 'Reaktör odasına geç ve acil güç jeneratörünü çalıştır.';
    else if (s.stage === 1 && s.flags.fuse) hint = 'Yedek sigortayı mühendislikteki güç rölesine tak.';
    else if (s.stage === 2 && s.flags.crew) hint = 'Tıbbi giriş kartı güvenlik odasında.';
    else if (s.stage === 2 && s.cards.includes('medical')) hint = 'Mürettebatın son kaydını koğuştaki terminalde aç.';
    else if (s.stage === 6 && s.flags.ready) hint = 'Hangarın güneyindeki hava kilidinden geç ve mekiği fırlat.';
    ui.hint.textContent = hint;
    ui.timer.hidden = s.stage !== 6 || s.flags.ready;
    if (!ui.timer.hidden) ui.timer.textContent = '00:' + String(Math.max(0, Math.ceil(FINAL_TIME - this.elapsed))).padStart(2, '0');
    for (const [id, value] of [['hp', p.hp], ['oxygen', p.oxygen], ['stamina', p.stamina]]) {
      ui[id].textContent = Math.ceil(value);
      ui[id + '-bar'].style.width = value + '%';
    }
    ui.weapon.textContent = weaponSpecs[s.weapon].name.toLocaleUpperCase('tr');
    ui.ammo.textContent = p.reload ? 'DOLDURULUYOR' : s.weapon === 'tool' ? '—' : s.clip[s.weapon] + ' / ' + s.reserve[s.weapon];
    ui.battery.textContent = 'FENER ' + (p.flash && p.battery ? 'AÇIK ' : 'KAPALI ') + Math.ceil(p.battery) + '%';
    ui.damage.style.opacity = String(p.damage * .78);
    ui['locker-view'].hidden = !p.hidden;
    ui.crosshair.classList.toggle('hit', p.hit > 0);
    ui.crosshair.classList.toggle('aim', p.aim > .7);
    ui.prompt.hidden = !this.interaction;
    if (this.interaction) ui.prompt.lastElementChild.textContent = this.interaction.label;
    if (this.noticeUntil <= this.sessionTime) ui.notice.textContent = '';
  }

  tick(dt) {
    const p = this.player, s = this.state, time = this.sessionTime += dt;
    this.updatePlayer(dt);
    this.setCamera(dt, time, false);
    if (this.buttons.has(0) && weaponSpecs[s.weapon].auto) this.fire();
    const area = this.getArea(), vacuum = AREAS[area].vacuum;
    p.oxygen = Math.max(0, p.oxygen - dt * ((vacuum ? .96 : .067) + Number(p.sprinting) * .39));
    if (p.oxygen <= 0 && p.mercy <= 0) this.hurt(2.5);
    const grid = s.flags.securityAlert && !s.flags.gridOff;
    if (grid && area === 'security' && p.x > 22.2 && p.x < 34.8 && Math.abs(p.z - 47.1) < .24 &&
        p.y + (p.crouch ? 1.13 : 1.68) > 1.26 && p.y < 1.26 && p.mercy <= 0) {
      this.hurt(11);
      this.tell('Güvenlik lazeri. Altından eğilerek geç veya panelden devre dışı bırak.');
      this.sound.fx('alarm', p.x, p.z);
    }
    if (p.flash && !p.hidden) {
      p.battery = Math.max(0, p.battery - dt * .125);
      if (!p.battery) {
        p.flash = false;
        this.tell('Fener pili bitti. Yedek pil için B.');
      }
    }
    if (s.stage === 6 && !s.flags.ready) {
      this.elapsed += dt;
      if (this.elapsed >= FINAL_TIME) {
        s.flags.ready = true;
        this.sound.fx('terminal');
        this.storeCheckpoint();
        this.tell('Mekik hazır. Güney kapısı açılabilir.', 5);
      }
    }
    if (this.mode !== 'playing') return;
    this.world.animate(time, dt, p, s, this.settings.quality === 'low');
    this.swarm.step(dt, time, this);
    this.sound.update(time, p, this.camera, vacuum, s.stage === 6);
    for (const v of this.impacts) {
      if (v.life <= 0) continue;
      v.life -= dt;
      v.mesh.visible = v.life > 0;
      v.mesh.material.opacity = Math.max(0, v.life * 4);
      v.mesh.position.y += dt * .26;
    }
    this.hudClock -= dt;
    if (this.hudClock <= 0) {
      this.hudClock = .072;
      this.interaction = this.chooseInteraction();
      this.updateHUD();
    }
  }

  frame(now) {
    const viewInterval = this.mode === 'menu' ? 30 : this.mode === 'playing' || this.mode === 'locking' ? 0 : 100;
    if (now - this.last < viewInterval) return;
    const dt = clamp((now - this.last) / 1000, .001, .11);
    this.last = now;
    if (this.mode === 'error') return;
    if (this.mode === 'playing') {
      const steps = Math.ceil(dt / .025);
      for (let i = 0; i < steps && this.mode === 'playing'; i++) this.tick(dt / steps);
    } else if (this.mode === 'menu' || this.mode === 'overlay' && !ui.menu.hidden) {
      const time = now / 1000;
      const pose = { x: 4.37, z: -.56, y: 0, head: 1.63, yaw: Math.PI - .30, pitch: -.018, vx: 0, vz: 0, aim: 0, kick: 0, damage: 0 };
      const player = this.player;
      this.player = pose;
      this.setCamera(dt, time, true);
      this.world.animate(time, dt, pose, { stage: 0, flags: {}, cards: [] }, this.settings.quality === 'low');
      this.player = player;
    }
    this.renderer.clear();
    this.renderer.render(this.scene, this.camera);
    if (ui.menu.hidden && !this.player.hidden && ['playing', 'pause', 'overlay', 'locking'].includes(this.mode)) {
      this.renderer.clearDepth();
      this.renderer.render(this.viewModel.scene, this.viewModel.camera);
    }
  }
}

try {
  new Game();
} catch (error) {
  console.error(error);
  ui.new.disabled = true;
  ui.settings.disabled = true;
  ui.menu.querySelector('.menu-content p').textContent =
    '3B oyun alanı başlatılamadı. Masaüstü tarayıcında donanım hızlandırmayı açıp sayfayı yeniden yükle.';
}
