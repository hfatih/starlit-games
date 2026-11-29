import * as economy from './economy.js';
import { createMineWorld } from './mine-world.js';

const { ZONES, ORES, UPGRADES, MAX_LEVEL, freshSave, normalizeSave, mine, sell,
  upgrade, upgradeCost, capacity, minePower, moveSpeed, zoneUnlocked, contractFor,
  claimContract, prestige, xpTarget } = economy;

const lookup = id => document.getElementById(id);
const label = (id, value) => {
  const element = lookup(id);
  const content = String(value);
  if (element && element.textContent !== content) element.textContent = content;
};
const show = (id, visible) => {
  const element = lookup(id);
  if (!element) return;
  element.hidden = !visible;
  element.classList.toggle('hidden', !visible);
};
const format = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 });
const fmt = n => format.format(Number.isFinite(n) ? n : 0);
const clamp = (n, low, high) => Math.max(low, Math.min(high, n));
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const scale = (from, to, rate, dt) => from + (to - from) * (1 - Math.exp(-rate * dt));
const turnAngle = (from, to, rate, dt) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from)) * (1 - Math.exp(-rate * dt));

const SAVE_KEY = 'starlit.bulut-madeni.v1';
const RANGE = 4.35;
const MARKET_RANGE = 5.5;
const panels = ['sell', 'shop', 'contract', 'map', 'prestige', 'help'];
const player = { x: 0, y: 0, z: 0, yaw: 0, moving: 0, swing: 0 };
const input = { x: 0, z: 0, mine: false, pointerMine: false, jump: false };
const keys = new Set();
const canvas = lookup('game-canvas');
const state = {
  world: null, board: null, zone: 0, started: false, openPanel: null, returnFocus: null,
  manualTarget: null, target: null, walkTo: null, yaw: 0, velocityY: 0, cooldown: 0,
  respawns: new Map(), last: 0, time: 0, hudTime: 0, noticeVersion: 0,
  marketMarker: false, prestigeConfirmed: false
};
let storage = readSave();
let progress = normalizeSave(storage.progress ?? freshSave());
let muted = Boolean(storage.muted);
let soundContext;

function readSave() {
  try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; }
  catch { return {}; }
}

function save() {
  storage = { progress, zone: state.zone, muted, started: state.started };
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(storage)); }
  catch { /* Local storage may be unavailable in private browsers. */ }
}

function tone(frequency, length, volume, kind = 'sine', offset = 0, sweep = 1) {
  if (!soundContext || soundContext.state !== 'running' || muted) return;
  const when = soundContext.currentTime + offset;
  const oscillator = soundContext.createOscillator();
  const gain = soundContext.createGain();
  oscillator.type = kind;
  oscillator.frequency.setValueAtTime(frequency, when);
  oscillator.frequency.exponentialRampToValueAtTime(frequency * sweep, when + length);
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(volume, when + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + length);
  oscillator.connect(gain);
  gain.connect(soundContext.destination);
  oscillator.start(when);
  oscillator.stop(when + length + 0.01);
}

function sound(name) {
  if (muted) return;
  try {
    if (!soundContext) {
      const AudioContext = window.AudioContext ?? window.webkitAudioContext;
      if (!AudioContext) return;
      soundContext = new AudioContext();
    }
    if (soundContext.state === 'suspended') soundContext.resume().catch(() => {});
    if (name === 'tap') tone(145, 0.075, 0.092, 'triangle', 0, 0.62);
    if (name === 'ore') {
      tone(329.6, 0.16, 0.08, 'triangle');
      tone(493.9, 0.26, 0.06, 'sine', 0.045);
    }
    if (name === 'sale') [392, 523.25, 659.25].forEach((note, i) => tone(note, 0.24, 0.065, 'triangle', i * 0.065));
    if (name === 'level') [392, 493.88, 587.33, 783.99].forEach((note, i) => tone(note, 0.4, 0.075, 'triangle', i * 0.071));
    if (name === 'move') tone(311, 0.18, 0.05, 'sine', 0, 2.5);
  } catch { /* The entire game remains available without audio. */ }
}

function updateSoundLabel() {
  const button = lookup('sound-btn');
  button.setAttribute('aria-pressed', String(muted));
  button.setAttribute('aria-label', muted ? 'Sesi aç' : 'Sesi kapat');
  button.classList.toggle('muted', muted);
}

function toggleSound() {
  muted = !muted;
  updateSoundLabel();
  save();
  if (!muted) sound('ore');
}

function notify(message, duration = 2450) {
  label('toast', message);
  show('toast', true);
  const version = ++state.noticeVersion;
  window.setTimeout(() => { if (version === state.noticeVersion) show('toast', false); }, duration);
}

function inventoryCount() {
  return Object.values(progress.inventory).reduce((sum, item) => sum + item, 0);
}

function resale() {
  return ORES.reduce((total, ore) => total + (progress.inventory[ore.id] ?? 0) * ore.value, 0);
}

function currentZone() { return ZONES[state.zone]; }

function visit(index, announce = true) {
  if (!ZONES[index] || !zoneUnlocked(progress, index)) return;
  state.zone = index;
  state.board = state.world.loadZone(ZONES[index], index);
  state.respawns.clear();
  state.manualTarget = state.target = state.walkTo = null;
  state.marketMarker = false;
  state.yaw = 0;
  state.velocityY = 0;
  Object.assign(player, { x: state.board.spawn.x, y: 0, z: state.board.spawn.z, yaw: 0, moving: 0, swing: 0 });
  state.world.update(state.time, 0.016, player, state.yaw, null);
  renderHud();
  if (announce) {
    sound('move');
    notify(ZONES[index].name + ' adasına geldin.');
    closePanel();
  }
  save();
}

function start() {
  if (!state.world) return;
  state.started = true;
  show('start-menu', false);
  show('hud', true);
  save();
  canvas.focus({ preventScroll: true });
  sound('move');
  notify('İlk taşını bul. Kazmak için E’ye basılı tut.', 4800);
}

function nodeById(id) {
  return id == null ? null : state.board?.nodes.find(node => node.id === id) ?? null;
}

function nearestNode(maximum = 18) {
  let nearest = null;
  let best = maximum;
  for (const node of state.board.nodes) {
    if (node.hp <= 0) continue;
    const distanceToNode = distance(node, player);
    if (distanceToNode < best) {
      nearest = node;
      best = distanceToNode;
    }
  }
  return nearest;
}

function selectNode(node) {
  if (!node || node.hp <= 0) return;
  state.manualTarget = node;
  state.target = node;
  state.walkTo = node;
  canvas.focus({ preventScroll: true });
  if (distance(node, player) <= RANGE) {
    state.walkTo = null;
    swing(node);
  }
}

function swing(node) {
  if (!node || state.cooldown > 0 || node.hp <= 0 || distance(node, player) > RANGE) return;
  if (inventoryCount() >= capacity(progress)) {
    state.cooldown = 1.15;
    state.walkTo = null;
    state.marketMarker = true;
    notify('Çanta dolu. F ile satış tezgâhını aç.');
    return;
  }
  if (player.y > 2.9) return;

  state.cooldown = 0.34;
  player.swing = 0.99;
  player.yaw = Math.atan2(player.x - node.x, player.z - node.z);
  const nextHp = node.hp - minePower(progress);
  if (nextHp > 0) {
    node.hp = nextHp;
    state.world.hit(node);
    sound('tap');
    return;
  }

  const before = progress.level;
  const reward = mine(progress, node.ore.id);
  if (!reward.ok) {
    state.cooldown = 1;
    notify('Bu taşı çıkaramadın. Çantanı kontrol et.');
    return;
  }
  node.hp = 0;
  state.world.breakNode(node);
  state.respawns.set(node, state.time + (node.ore.rare ? 18 : 7 + state.zone * 0.85));
  state.manualTarget = null;
  state.walkTo = null;
  save();
  if (progress.level > before) {
    const unlocked = ZONES.find(zone => zone.unlockLevel > before && zone.unlockLevel <= progress.level);
    sound('level');
    notify(unlocked ? 'Seviye ' + progress.level + ' · ' + unlocked.name + ' açıldı!' :
      'Seviye ' + progress.level + ' · ' + node.ore.name + ' çıkarıldı!', 3900);
  } else {
    sound('ore');
    notify('+1 ' + node.ore.name + ' · +' + fmt(reward.xp ?? node.ore.xp) + ' TP', 1450);
  }
}

function jump() {
  if (player.y > 0.001 || state.velocityY > 0) return;
  state.velocityY = 9.2;
}

function movement(dt) {
  const camLeft = Number(keys.has('KeyQ'));
  const camRight = Number(keys.has('KeyR'));
  state.yaw += (camLeft - camRight) * dt * 2.45;
  let side = input.x + Number(keys.has('KeyD') || keys.has('ArrowRight')) - Number(keys.has('KeyA') || keys.has('ArrowLeft'));
  let depth = input.z + Number(keys.has('KeyS') || keys.has('ArrowDown')) - Number(keys.has('KeyW') || keys.has('ArrowUp'));
  const raw = Math.hypot(side, depth);
  if (raw > 1) { side /= raw; depth /= raw; }
  let dx = Math.cos(state.yaw) * side + Math.sin(state.yaw) * depth;
  let dz = -Math.sin(state.yaw) * side + Math.cos(state.yaw) * depth;
  const target = state.walkTo;
  if (raw > 0.10) state.walkTo = null;
  else if (target?.hp > 0) {
    const d = distance(target, player);
    if (d <= RANGE - 0.55) {
      state.walkTo = null;
      swing(target);
    } else {
      dx = (target.x - player.x) / d;
      dz = (target.z - player.z) / d;
    }
  }
  const walking = Math.hypot(dx, dz);
  const speed = moveSpeed(progress);
  if (walking > 0.08) {
    player.x += dx * speed * dt;
    player.z += dz * speed * dt;
    player.yaw = turnAngle(player.yaw, Math.atan2(-dx, -dz), 14, dt);
  }
  const radius = state.board.radius - 0.65;
  const edge = Math.hypot(player.x, player.z);
  if (edge > radius) {
    player.x *= radius / edge;
    player.z *= radius / edge;
  }
  player.moving = scale(player.moving, clamp(walking, 0, 1), 12, dt);

  if (input.jump) { input.jump = false; jump(); }
  if (player.y > 0.001 || state.velocityY > 0) {
    state.velocityY -= dt * 25;
    player.y = Math.max(0, player.y + state.velocityY * dt);
    if (player.y === 0) state.velocityY = 0;
  }
}

function renderHud() {
  if (!state.board) return;
  const cap = capacity(progress);
  const used = inventoryCount();
  const totalXp = xpTarget(progress.level);
  const top = progress.level >= MAX_LEVEL;
  label('level', progress.level);
  label('coins', fmt(progress.coins));
  label('bag', fmt(used) + ' / ' + fmt(cap));
  label('location', currentZone().name);
  label('xp-value', top ? 'Seviye sınırı' : fmt(progress.xp) + ' / ' + fmt(totalXp) + ' TP');
  lookup('xp-fill').style.width = (top ? 100 : clamp(progress.xp / totalXp * 100, 0, 100)) + '%';
  const contract = contractFor(progress, state.zone);
  const ready = contract?.ready || (contract?.progress >= contract?.count);
  const next = ZONES.find(zone => zone.unlockLevel > progress.level);
  label('quest-label', progress.stats.mined === 0 ? 'İlk madenini çıkar' :
    progress.stats.sold === 0 ? 'Çantandakileri tezgahta sat' :
    ready ? 'Sözleşme ödülünü al · J' :
    top ? 'Ustalık dereceni yükselt' :
    next ? 'Sonraki ada · Sv. ' + next.unlockLevel : 'Sv. ' + MAX_LEVEL + ' · Ustalık');
  const nearMarket = distance(player, state.board.sell) <= MARKET_RANGE;
  const node = state.target;
  const visible = node && node.hp > 0 && distance(node, player) <= 21;
  show('node-hud', Boolean(visible));
  if (visible) {
    const inRange = distance(player, node) <= RANGE;
    label('node-name', node.ore.name);
    label('node-health', fmt(node.hp) + ' / ' + fmt(node.ore.hp));
    lookup('node-health-fill').style.width = (node.hp / node.ore.hp * 100) + '%';
    label('interaction-hint', used >= cap ? 'Çanta dolu · Satışa dön' :
      inRange ? 'Kazmak için basılı tut' : 'Yaklaşmak için taşa tıkla');
  }
  label('board-marker', nearMarket ? 'SATIŞ TEZGÂHI · F' : 'SATIŞ · ' + Math.ceil(distance(player, state.board.sell)) + ' m');
  show('board-marker', nearMarket || state.marketMarker);
  lookup('prestige-btn')?.classList.toggle('ready', top);
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function card(parent, title, detail) {
  const section = element('article', null, 'entry-card');
  section.append(element('h3', title, 'entry-title'), element('p', detail, 'entry-description'));
  parent.append(section);
  return section;
}

function button(parent, text, action, disabled = false) {
  const item = element('button', text, 'button primary');
  item.type = 'button';
  item.disabled = disabled;
  item.addEventListener('click', action);
  parent.append(item);
  return item;
}

function meter(parent, percent) {
  const track = element('div', null, 'progress-track');
  const bar = element('span');
  bar.style.width = clamp(percent, 0, 100) + '%';
  track.append(bar);
  parent.append(track);
}

function renderSale(box) {
  const near = distance(player, state.board.sell) <= MARKET_RANGE;
  const used = inventoryCount();
  const rows = element('div', null, 'content-grid');
  for (const ore of ORES.filter(item => progress.inventory[item.id] > 0)) {
    const amount = progress.inventory[ore.id];
    const row = card(rows, ore.name, fmt(amount) + ' adet · ' + fmt(ore.value) + ' altın/adet');
    row.style.borderInlineStartColor = ore.color;
  }
  if (used) box.append(rows);
  const total = resale();
  const summary = card(box, used ? fmt(used) + ' maden' : 'Çantan boş',
    near ? (used ? 'Taban satış değeri ' + fmt(total) + ' altın. Ustalık bonusu varsa satışta eklenir.' :
      'Adadaki taşları kazıp buraya getir.') : 'Satış tezgâhı ' + Math.ceil(distance(player, state.board.sell)) + ' metre uzakta.');
  if (near) {
    button(summary, 'Hepsini sat', () => {
      const before = progress.coins;
      const result = sell(progress);
      if (!result.ok) return;
      sound('sale');
      notify('Satış tamamlandı · +' + fmt(progress.coins - before) + ' altın');
      save();
      renderHud();
      closePanel();
    }, !used);
  } else {
    button(summary, 'Tezgâha dön', () => {
      player.x = state.board.sell.x;
      player.z = state.board.sell.z + 2.6;
      player.y = state.velocityY = 0;
      state.walkTo = state.manualTarget = null;
      state.marketMarker = false;
      sound('move');
      renderPanel('sell');
      renderHud();
    });
  }
}

function renderShop(box) {
  const descriptions = {
    pickaxe: ['Kazma', 'Her vuruşta daha çok dayanıklılık düşürür.', () => fmt(minePower(progress)) + ' güç'],
    bag: ['Çanta', 'Satışa dönmeden daha fazla maden taşı.', () => fmt(capacity(progress)) + ' yer'],
    speed: ['Botlar', 'Adalarda daha hızlı hareket et.', () => moveSpeed(progress).toLocaleString('tr-TR', { maximumFractionDigits: 1 }) + ' hız']
  };
  const entries = element('div', null, 'content-grid');
  for (const [kind, [name, hint, value]] of Object.entries(descriptions)) {
    const rank = progress.upgrades[kind];
    const cost = upgradeCost(progress, kind);
    const meta = UPGRADES[kind] ?? {};
    const limited = !Number.isFinite(cost) || cost <= 0 || (Number.isFinite(meta.max) && rank >= meta.max);
    const entry = card(entries, name + ' · ' + rank, hint + ' Şu an ' + value() + '.');
    button(entry, limited ? 'En yüksek kademe' : fmt(cost) + ' altına yükselt', () => {
      const result = upgrade(progress, kind);
      if (!result.ok) return;
      sound('sale');
      notify(name + ' yükseltildi.');
      save();
      renderHud();
      renderPanel('shop');
    }, limited || progress.coins < cost);
  }
  box.append(entries);
}

function renderContracts(box) {
  const entries = element('div', null, 'content-grid');
  for (const [i, zone] of ZONES.entries()) {
    if (!zoneUnlocked(progress, i)) continue;
    const order = contractFor(progress, i);
    if (!order) continue;
    const target = order.count;
    const actual = Math.min(target, order.progress ?? 0);
    const reward = order.coins;
    const xp = order.xp;
    const title = order.title;
    const entry = card(entries, title, order.description + ' · ' + fmt(actual) + ' / ' + fmt(target));
    meter(entry, actual / target * 100);
    if (reward || xp) entry.append(element('p', fmt(reward) + ' altın · ' + fmt(xp) + ' TP', 'tag'));
    button(entry, 'Ödülü al', () => {
      const before = progress.level;
      const result = claimContract(progress, i);
      if (!result.ok) return;
      sound(progress.level > before ? 'level' : 'sale');
      notify('Sözleşme tamamlandı. Yeni sözleşme hazır.');
      save();
      renderHud();
      renderPanel('contract');
    }, !order.ready);
  }
  box.append(entries);
}

function renderMap(box) {
  const entries = element('div', null, 'content-grid');
  for (const [i, zone] of ZONES.entries()) {
    const open = zoneUnlocked(progress, i);
    const entry = card(entries, zone.name, zone.description);
    entry.append(element('p', 'Sv. ' + zone.unlockLevel + ' · ' + zone.ores.map(ore => ore.name).join(', '), 'tag'));
    button(entry, i === state.zone ? 'Şu an buradasın' : open ? 'Adaya git' : 'Sv. ' + zone.unlockLevel + ' gerekli',
      () => visit(i), i === state.zone || !open);
  }
  box.append(entries);
}

function renderPrestige(box) {
  const open = progress.level >= MAX_LEVEL && progress.prestige < economy.MAX_PRESTIGE;
  const rank = progress.prestige;
  const bonuses = economy.prestigeBonuses(progress);
  const entry = card(box, 'Ustalık derecesi ' + rank,
    'Seviye ' + MAX_LEVEL + '’ta yeni bir tura başlayabilirsin. Seviyen, altının, çantan ve yükseltmelerin sıfırlanır. Ustalık derecen ve ömür boyu istatistiklerin kalır. Yeni turda daha hızlı TP ve altın kazanırsın.');
  if (rank > 0) entry.append(element('p', '+' + fmt((bonuses.coins - 1) * 100) + '% altın · +' + fmt((bonuses.xp - 1) * 100) + '% TP', 'tag'));
  if (state.prestigeConfirmed) {
    button(entry, 'Sıfırla ve ustalık turuna başla', () => {
      const result = prestige(progress);
      if (!result.ok) return;
      state.prestigeConfirmed = false;
      sound('level');
      visit(0, false);
      closePanel();
      notify('Ustalık derecesi ' + progress.prestige + ' açıldı!', 4200);
    });
  } else {
    button(entry, open ? 'Ustalık turuna başla' : progress.prestige >= economy.MAX_PRESTIGE ? 'En yüksek ustalık derecesi' : 'Sv. ' + MAX_LEVEL + ' gerekli', () => {
      state.prestigeConfirmed = true;
      renderPanel('prestige');
    }, !open);
  }
  const stats = progress.stats;
  card(box, 'Madencilik günlüğü', fmt(stats.mined) + ' maden çıkarıldı · ' + fmt(stats.sold) +
    ' maden satıldı · ' + fmt(stats.contracts) + ' sözleşme tamamlandı.');
  const milestones = economy.MILESTONES;
  const next = milestones.find(item => item.level > progress.level);
  const earned = milestones.filter(item => item.level <= progress.level).reverse();
  if (next) card(box, 'Sıradaki dönüm noktası', 'Sv. ' + next.level + ' · ' + next.name + ' · ' + fmt(next.coins) + ' altın');
  if (earned.length) {
    const records = card(box, 'Bu turdaki başarılar', earned.length + ' / ' + milestones.length);
    const list = element('ul');
    for (const item of earned) list.append(element('li', 'Sv. ' + item.level + ' · ' + item.name));
    records.append(list);
  }
}

function renderPanel(name) {
  const box = lookup(name + '-content');
  if (!box) return;
  box.replaceChildren();
  ({ sell: renderSale, shop: renderShop, contract: renderContracts, map: renderMap,
    prestige: renderPrestige })[name]?.(box);
}

function clearControls() {
  keys.clear();
  Object.assign(input, { x: 0, z: 0, mine: false, pointerMine: false, jump: false });
  const knob = lookup('touch-knob');
  if (knob) knob.style.transform = '';
}

function openPanel(name) {
  if (!state.started && name !== 'help') return;
  if (state.openPanel === name) { closePanel(); return; }
  state.returnFocus = document.activeElement;
  for (const panel of panels) show(panel + '-menu', panel === name);
  state.openPanel = name;
  state.prestigeConfirmed = false;
  state.walkTo = null;
  clearControls();
  renderPanel(name);
  lookup(name + '-close')?.focus({ preventScroll: true });
}

function closePanel() {
  if (!state.openPanel) return;
  show(state.openPanel + '-menu', false);
  state.openPanel = null;
  clearControls();
  if (state.started) canvas.focus({ preventScroll: true });
  else state.returnFocus?.focus({ preventScroll: true });
  state.returnFocus = null;
}

function tick(now) {
  window.requestAnimationFrame(tick);
  const dt = state.last ? clamp((now - state.last) / 1000, 0, 0.05) : 0;
  state.last = now;
  if (!state.world || !state.board || document.hidden) return;
  state.time += dt;
  state.cooldown = Math.max(0, state.cooldown - dt);
  player.swing = Math.max(0, player.swing - dt * 4.1);

  if (state.started && !state.openPanel) {
    const heldMining = keys.has('KeyE') || input.mine || input.pointerMine;
    if (heldMining && inventoryCount() < capacity(progress) && !state.walkTo && state.target &&
        state.target.hp > 0 && distance(state.target, player) > RANGE) state.walkTo = state.target;
    movement(dt);
    const locked = state.manualTarget;
    state.target = locked?.hp > 0 && distance(locked, player) < 21 ? locked : nearestNode();
    if (heldMining) swing(state.target);
  } else {
    player.moving = scale(player.moving, 0, 14, dt);
  }
  for (const [node, at] of state.respawns) {
    if (state.time < at) continue;
    node.hp = node.ore.hp;
    state.respawns.delete(node);
  }

  state.world.update(state.time, dt, player, state.yaw, state.marketMarker ? 'sell' : state.target?.id);
  if (state.started && (state.hudTime -= dt) <= 0) {
    state.hudTime = 0.10;
    renderHud();
  }
}

const movementKeys = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowLeft', 'ArrowDown',
  'ArrowRight', 'KeyE', 'KeyQ', 'KeyR', 'Space']);
const shortcuts = { KeyF: 'sell', KeyU: 'shop', KeyJ: 'contract', KeyG: 'map' };

function keysDown(event) {
  if (event.ctrlKey || event.altKey || event.metaKey) return;
  if (event.code === 'Escape' && state.openPanel) {
    event.preventDefault();
    closePanel();
    return;
  }
  if (event.code === 'KeyM' && !event.repeat) toggleSound();
  if (state.openPanel) {
    if (event.code === 'Tab') {
      const controls = [...lookup(state.openPanel + '-menu').querySelectorAll('button:not([disabled]), a[href]')];
      const first = controls[0];
      const last = controls.at(-1);
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      }
    }
    return;
  }
  if (!state.started) return;
  const panel = shortcuts[event.code];
  if (panel && !event.repeat) {
    event.preventDefault();
    openPanel(panel);
    return;
  }
  if (movementKeys.has(event.code) && !(event.code === 'Space' && document.activeElement?.tagName === 'BUTTON')) {
    event.preventDefault();
    keys.add(event.code);
    if (event.code === 'Space' && !event.repeat) input.jump = true;
  }
}

function bindHeld(id, update, tap) {
  const button = lookup(id);
  if (!button) return;
  button.addEventListener('pointerdown', event => {
    if (!state.started || state.openPanel || event.button !== 0) return;
    event.preventDefault();
    button.setPointerCapture(event.pointerId);
    update(true);
    button.classList.add('held');
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    button.addEventListener(type, () => {
      update(false);
      button.classList.remove('held');
    });
  }
  button.addEventListener('click', event => { if (!event.detail) tap(); });
}

function wirePointer() {
  const stick = lookup('touch-stick');
  const knob = lookup('touch-knob');
  let movementPointer = null;
  function updateStick(event) {
    if (event.pointerId !== movementPointer || state.openPanel) return;
    const rectangle = stick.getBoundingClientRect();
    const reach = rectangle.width * 0.34;
    if (!reach) return;
    const dx = (event.clientX - rectangle.left - rectangle.width / 2) / reach;
    const dz = (event.clientY - rectangle.top - rectangle.height / 2) / reach;
    const length = Math.max(1, Math.hypot(dx, dz));
    input.x = Math.abs(dx) > 0.12 ? dx / length : 0;
    input.z = Math.abs(dz) > 0.12 ? dz / length : 0;
    knob.style.transform = 'translate(' + input.x * reach + 'px,' + input.z * reach + 'px)';
  }
  if (stick && knob) {
    stick.addEventListener('pointerdown', event => {
      if (state.openPanel || !state.started || movementPointer !== null) return;
      event.preventDefault();
      movementPointer = event.pointerId;
      stick.setPointerCapture(event.pointerId);
      updateStick(event);
    });
    stick.addEventListener('pointermove', updateStick);
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      stick.addEventListener(type, event => {
        if (movementPointer !== event.pointerId) return;
        movementPointer = null;
        input.x = input.z = 0;
        knob.style.transform = '';
      });
    }
  }

  let scenePointer = null;
  canvas.addEventListener('pointerdown', event => {
    if (!state.started || state.openPanel || scenePointer || (event.button !== 0 && event.button !== 2)) return;
    const node = event.button === 0 ? nodeById(state.world.pick(event.clientX, event.clientY)) : null;
    scenePointer = { id: event.pointerId, lastX: event.clientX, look: !node, node };
    canvas.setPointerCapture(event.pointerId);
    if (node && event.pointerType !== 'touch') {
      input.pointerMine = true;
      selectNode(node);
    }
  });
  canvas.addEventListener('pointermove', event => {
    if (!scenePointer || scenePointer.id !== event.pointerId || state.openPanel) return;
    const dx = event.clientX - scenePointer.lastX;
    scenePointer.lastX = event.clientX;
    if (scenePointer.look) state.yaw += dx * 0.0085;
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(type, event => {
      if (!scenePointer || scenePointer.id !== event.pointerId) return;
      if (type === 'pointerup' && event.pointerType === 'touch' && scenePointer.node) {
        selectNode(scenePointer.node);
      }
      scenePointer = null;
      input.pointerMine = false;
    });
  }
  canvas.addEventListener('contextmenu', event => event.preventDefault());

  for (const id of ['action-btn', 'touch-action']) {
    bindHeld(id, down => {
      input.mine = down;
      if (down) {
        const target = state.target ?? nearestNode();
        if (target) selectNode(target);
      }
    }, () => selectNode(state.target ?? nearestNode()));
  }
  bindHeld('touch-jump', down => { if (down) input.jump = true; }, () => { input.jump = true; });
}

function init() {
  show('portal-back', /\/oyun\/bulut-madeni(?:\/|$)/.test(location.pathname));
  const existingPlayer = Boolean(storage.started);
  const requestedZone = Number.isInteger(storage.zone) && zoneUnlocked(progress, storage.zone) ? storage.zone : 0;
  updateSoundLabel();
  lookup('sound-btn').addEventListener('click', toggleSound);
  lookup('start-btn').addEventListener('click', start);
  for (const panel of panels) {
    lookup(panel + '-btn')?.addEventListener('click', () => openPanel(panel));
    lookup(panel + '-close')?.addEventListener('click', closePanel);
    lookup(panel + '-menu')?.addEventListener('click', event => {
      if (event.target === event.currentTarget) closePanel();
    });
  }
  lookup('intro-help-btn')?.addEventListener('click', () => openPanel('help'));
  try {
    state.world = createMineWorld(canvas);
    state.started = existingPlayer;
    visit(requestedZone, false);
  } catch (error) {
    console.error('Bulut Madeni 3B sahnesi yüklenemedi.', error);
    show('start-menu', false);
    show('hud', false);
    show('webgl-error', true);
    return;
  }
  show('start-menu', !existingPlayer);
  show('hud', existingPlayer);
  wirePointer();
  window.addEventListener('keydown', keysDown);
  window.addEventListener('keyup', event => keys.delete(event.code));
  window.addEventListener('blur', clearControls);
  window.addEventListener('resize', () => state.world?.resize());
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearControls(); });
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    state.world = null;
    show('start-menu', false);
    for (const panel of panels) show(panel + '-menu', false);
    show('hud', false);
    show('webgl-error', true);
  });
  canvas.addEventListener('webglcontextrestored', () => location.reload());
  window.requestAnimationFrame(tick);
}

init();
