import { LEVELS, evaluate, maskFor, getHint } from './puzzles.js';
import { createGarden } from './garden-scene.js';
import audio from './garden-audio.js';

const byId = id => document.getElementById(id);
const setText = (id, value) => {
  const element = byId(id);
  if (element && element.textContent !== String(value)) element.textContent = value;
};
const show = (id, visible) => {
  const element = byId(id);
  if (!element) return;
  element.hidden = !visible;
  element.classList.toggle('hidden', !visible);
};

const KEY = 'starlit.yagmur-bahcesi.v1';
const TURNS = ['kuzey', 'doğu', 'güney', 'batı'];
const TYPES = {
  straight: 'Düz kanal', bend: 'Dirsek kanal', tee: 'Üç kollu kanal', cross: 'Dört kollu kanal',
  spring: 'Su kaynağı', flower: 'Çiçek', rock: 'Kaya', empty: 'Toprak'
};
const SPRITES = { flower: '✿', spring: '≈', rock: '◆' };
const state = {
  index: 0, level: null, rotations: [], history: [], result: null, moves: 0, selected: 0,
  hint: null, complete: false, modal: null, modalReturn: null, timer: null, view: '3d'
};
const canvas = byId('game-canvas');
const grid = byId('fallback-grid');
let progress = readProgress();
let garden = null;
let gridTiles = [];
let levelButtons = [];

function readProgress() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY));
    return {
      best: parsed?.best && typeof parsed.best === 'object' ? parsed.best : {},
      boards: parsed?.boards && typeof parsed.boards === 'object' ? parsed.boards : {},
      active: Number.isInteger(parsed?.active) ? parsed.active : 0,
      view: parsed?.view === '2d' ? '2d' : '3d'
    };
  } catch {
    return { best: {}, boards: {}, active: 0, view: '3d' };
  }
}

function saveProgress() {
  try { localStorage.setItem(KEY, JSON.stringify(progress)); }
  catch { /* A disabled browser store still allows the campaign to be played. */ }
}

function bestFor(index) {
  const best = progress.best[index];
  return Number.isInteger(best) && best >= 0 ? best : null;
}

function unlocked(index) {
  return index === 0 || bestFor(index) !== null || bestFor(index - 1) !== null;
}

function medal(index, moves) {
  const par = LEVELS[index].par;
  if (moves <= par) return 3;
  return moves <= par + Math.max(3, Math.ceil(par / 3)) ? 2 : 1;
}

function medalText(index, moves) {
  return '★'.repeat(medal(index, moves)) + '☆'.repeat(3 - medal(index, moves));
}

function isChannel(tile) {
  return ['straight', 'bend', 'tee', 'cross'].includes(tile.type);
}

function turnable(tile) {
  return isChannel(tile) && tile.type !== 'cross' && !tile.fixed;
}

function initialRotations(level) {
  return level.tiles.map(tile => tile.rotation);
}

function firstChannel(level) {
  return Math.max(0, level.tiles.findIndex(turnable));
}

function restoredBoard(level, index) {
  const stored = progress.boards[index];
  if (!stored || !Array.isArray(stored.rotations) || stored.rotations.length !== level.tiles.length) return null;
  const rotations = level.tiles.map((tile, i) => {
    const n = stored.rotations[i];
    return turnable(tile) && Number.isInteger(n) && n >= 0 && n < 4 ? n : tile.rotation;
  });
  if (evaluate(level, rotations).solved) return null;
  const validHistory = Array.isArray(stored.history) ? stored.history.filter(entry =>
    entry && Number.isInteger(entry.index) && level.tiles[entry.index] && turnable(level.tiles[entry.index]) &&
    Number.isInteger(entry.from) && entry.from >= 0 && entry.from < 4).slice(-500) : [];
  return {
    rotations,
    moves: Number.isInteger(stored.moves) && stored.moves >= validHistory.length ? stored.moves : validHistory.length,
    history: validHistory
  };
}

function saveBoard() {
  if (state.complete) {
    delete progress.boards[state.index];
  } else {
    progress.boards[state.index] = {
      rotations: state.rotations,
      moves: state.moves,
      history: state.history.slice(-500)
    };
  }
  saveProgress();
}

function makeLevelButtons() {
  const list = byId('level-list');
  levelButtons = LEVELS.map((level, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'level-button';
    const number = document.createElement('span');
    number.className = 'level-index';
    number.textContent = String(i + 1).padStart(2, '0');
    const title = document.createElement('span');
    title.className = 'level-name-short';
    title.textContent = level.name;
    const badge = document.createElement('span');
    badge.className = 'level-medal';
    badge.setAttribute('aria-hidden', 'true');
    button.append(number, title, badge);
    button.addEventListener('click', () => {
      if (i === state.index || !unlocked(i)) return;
      audio.start();
      audio.play('level');
      loadLevel(i);
      focusBoard();
    });
    list.append(button);
    return { button, badge };
  });
}

function renderLevelButtons() {
  for (const [index, item] of levelButtons.entries()) {
    const best = bestFor(index);
    const open = unlocked(index);
    const current = index === state.index;
    item.button.disabled = !open;
    item.button.classList.toggle('locked', !open);
    item.button.classList.toggle('cleared', best !== null);
    item.button.classList.toggle('current', current);
    if (current) item.button.setAttribute('aria-current', 'step');
    else item.button.removeAttribute('aria-current');
    item.badge.textContent = best !== null ? medalText(index, best) : open ? '' : '·';
    const label = String(index + 1) + '. ' + LEVELS[index].name;
    item.button.setAttribute('aria-label', label + (best !== null ?
      ', ' + medal(index, best) + ' yıldız' : open ? '' : ', kilitli'));
  }
  const finished = LEVELS.filter((_, i) => bestFor(i) !== null).length;
  setText('chapter-progress', finished + ' / ' + LEVELS.length);
}

function loadLevel(index, fresh = false) {
  if (!LEVELS[index] || !unlocked(index)) return;
  clearTimeout(state.timer);
  closeModal(false);
  const level = LEVELS[index];
  const stored = fresh ? null : restoredBoard(level, index);
  Object.assign(state, {
    index, level, rotations: stored?.rotations ?? initialRotations(level),
    moves: stored?.moves ?? 0, history: stored?.history ?? [],
    selected: firstChannel(level), hint: null, complete: false, timer: null
  });
  progress.active = index;
  setText('level-number', String(index + 1).padStart(2, '0') + ' / ' + LEVELS.length);
  setText('level-name', level.name);
  setText('level-description', level.description);
  renderLevelButtons();
  makeGrid();
  garden?.load(level, state.rotations);
  refresh(null, false);
  setText('status', stored ? 'Bahçene kaldığın yerden devam edebilirsin.' : level.description);
  saveBoard();
}

function makeGrid() {
  grid.replaceChildren();
  grid.style.setProperty('--grid-size', state.level.size);
  gridTiles = state.level.tiles.map((tile, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'fallback-tile';
    button.dataset.type = tile.type;
    const lines = TURNS.map((_, side) => {
      const line = document.createElement('i');
      line.className = 'pipe-segment pipe-' + side;
      button.append(line);
      return line;
    });
    const symbol = document.createElement('b');
    symbol.className = 'tile-symbol';
    symbol.textContent = SPRITES[tile.type] ?? '';
    symbol.setAttribute('aria-hidden', 'true');
    button.append(symbol);
    button.tabIndex = index === state.selected ? 0 : -1;
    button.addEventListener('click', event => turn(index, event.shiftKey ? -1 : 1));
    button.addEventListener('contextmenu', event => {
      event.preventDefault();
      turn(index, -1);
    });
    button.addEventListener('focus', () => selectTile(index));
    grid.append(button);
    return { button, lines };
  });
}

function tileLabel(index, includeState = true) {
  const tile = state.level.tiles[index];
  const col = index % state.level.size + 1;
  const row = Math.floor(index / state.level.size) + 1;
  const directions = TURNS.filter((_, i) => maskFor(tile.type, state.rotations[index]) & (1 << i));
  const address = row + '. sıra, ' + col + '. sütun';
  const name = TYPES[tile.type] + (turnable(tile) ? '' : isChannel(tile) ? ', sabit' : '');
  const condition = state.result?.wet.has(index) ? ', su var' : '';
  return [address, name, directions.join(' ve ')].filter(Boolean).join(', ') + (includeState ? condition : '');
}

function drawGrid() {
  const leakByIndex = new Map();
  for (const { index, dir } of state.result.leaks) {
    leakByIndex.set(index, (leakByIndex.get(index) ?? 0) | dir);
  }

  for (const [index, entry] of gridTiles.entries()) {
    const tile = state.level.tiles[index];
    const mask = maskFor(tile.type, state.rotations[index]);
    const leak = leakByIndex.get(index) ?? 0;
    const selected = index === state.selected;
    entry.button.tabIndex = selected ? 0 : -1;
    entry.button.classList.toggle('wet', state.result.wet.has(index));
    entry.button.classList.toggle('fixed', !turnable(tile));
    entry.button.classList.toggle('selected', selected);
    entry.button.classList.toggle('hinted', state.hint?.index === index);
    entry.button.setAttribute('aria-label', tileLabel(index));
    entry.lines.forEach((line, i) => {
      line.classList.toggle('connected', Boolean(mask & (1 << i)));
      line.classList.toggle('leaking', Boolean(leak & (1 << i)));
    });
  }
}

function refresh(previousResult = state.result, checkComplete = true) {
  state.result = evaluate(state.level, state.rotations);
  const { flowers, total, leaks, wet, solved } = state.result;
  setText('moves', state.moves);
  setText('flowers', flowers + ' / ' + total);
  setText('leaks', leaks.length);
  setText('best', bestFor(state.index) ?? '—');
  byId('undo-btn').disabled = state.history.length === 0 || state.complete;
  byId('hint-btn').disabled = state.complete;
  garden?.update(state.rotations, state.result, state.selected);
  drawGrid();
  audio.setWater(Math.min(1, wet.size / Math.max(4, state.level.size * 1.3)));
  if (checkComplete && previousResult && flowers > previousResult.flowers && !solved) {
    audio.play('bloom');
    setText('status', flowers + ' çiçeğe su ulaştı.');
  }
  if (checkComplete && solved && !state.complete) completeLevel();
}

function selectTile(index) {
  if (index === state.selected || index < 0 || index >= state.level.tiles.length) return;
  state.selected = index;
  garden?.update(state.rotations, state.result, state.selected);
  drawGrid();
}

function turn(index, direction = 1) {
  if (state.complete || state.modal) return;
  const tile = state.level.tiles[index];
  if (!tile) return;
  const prior = state.result;
  selectTile(index);
  if (!turnable(tile)) {
    setText('status', tile.type === 'spring' ? 'Su kaynağının yönü sabit.' :
      tile.type === 'flower' ? 'Bu çiçeğe su bağla.' :
      tile.type === 'cross' ? 'Dört kollu kanal her yöne açıktır.' :
      isChannel(tile) ? 'Bu taş kanal sabit.' : tile.type === 'rock' ? 'Kayanın çevresinden bir yol kur.' : 'Bu toprakta kanal yok.');
    return;
  }
  audio.start();
  audio.play('turn');
  state.hint = null;
  state.history.push({ index, from: state.rotations[index] });
  state.rotations[index] = (state.rotations[index] + (direction < 0 ? 3 : 1)) % 4;
  state.moves++;
  setText('status', direction < 0 ? 'Kanal sola döndü.' : 'Kanal sağa döndü.');
  refresh(prior);
  saveBoard();
}

function undo() {
  if (!state.history.length || state.complete || state.modal) return;
  audio.start();
  audio.play('undo');
  const { index, from } = state.history.pop();
  state.rotations[index] = from;
  state.moves = Math.max(0, state.moves - 1);
  state.hint = null;
  selectTile(index);
  refresh(state.result, false);
  saveBoard();
  focusBoard();
  setText('status', 'Son hamle geri alındı.');
}

function reset() {
  audio.start();
  audio.play('level');
  loadLevel(state.index, true);
  focusBoard();
  setText('status', 'Bahçe başlangıç düzenine döndü.');
}

function hint() {
  if (state.complete || state.modal) return;
  const recommendation = getHint(state.level, state.rotations);
  if (!recommendation) return;
  audio.start();
  audio.play('hint');
  state.hint = recommendation;
  selectTile(recommendation.index);
  drawGrid();
  const row = Math.floor(recommendation.index / state.level.size) + 1;
  const col = recommendation.index % state.level.size + 1;
  const dir = recommendation.direction < 0 ? 'sola' : 'sağa';
  focusBoard();
  setText('status', 'İpucu · ' + row + '. sıradaki ' + col + '. kanalı ' + dir + ' çevir.');
}

function completeLevel() {
  state.complete = true;
  byId('undo-btn').disabled = true;
  byId('hint-btn').disabled = true;
  const previous = bestFor(state.index);
  const isBest = previous === null || state.moves < previous;
  if (isBest) progress.best[state.index] = state.moves;
  saveBoard();
  audio.play('win');
  garden?.celebrate();
  renderLevelButtons();
  setText('best', bestFor(state.index));
  setText('status', 'Bahçedeki bütün çiçekler açtı.');
  const final = state.index === LEVELS.length - 1;
  setText('complete-title', final ? 'Yağmur Bahçesi çiçek açtı' : 'Bahçe çiçek açtı');
  setText('complete-summary', final ?
    'On iki bahçeyi suyla buluşturdun. Açtığın bahçelere dönüp daha az hamleyle yeniden çözebilirsin.' :
    'Bütün çiçeklere su ulaştı ve kanallarda sızıntı kalmadı. Sıradaki bahçe açıldı.');
  setText('complete-moves', state.moves);
  setText('complete-best', bestFor(state.index));
  setText('complete-stars', medalText(state.index, state.moves));
  byId('complete-stars')?.setAttribute('aria-label', medal(state.index, state.moves) + ' yıldız');
  setText('next-btn', final ? 'Bahçelere dön' : 'Sonraki bahçe');
  state.timer = setTimeout(() => openModal('complete-menu', 'next-btn'), 850);
}

function focusBoard() {
  if (state.view === '2d') gridTiles[state.selected]?.button.focus({ preventScroll: true });
  else canvas.focus({ preventScroll: true });
}

function openModal(id, focusId) {
  if (state.modal) closeModal(false);
  state.modalReturn = document.activeElement;
  state.modal = id;
  show(id, true);
  byId(focusId)?.focus();
}

function closeModal(restoreFocus = true) {
  if (!state.modal) return;
  show(state.modal, false);
  state.modal = null;
  if (restoreFocus) state.modalReturn?.focus({ preventScroll: true });
  state.modalReturn = null;
}

function setView(view, focus = false) {
  state.view = garden && view === '3d' ? '3d' : '2d';
  if (garden) progress.view = state.view;
  show('game-canvas', state.view === '3d');
  show('fallback-grid', state.view === '2d');
  show('fallback-note', !garden);
  byId('scene').classList.add('ready');
  const button = byId('view-btn');
  if (button) {
    button.disabled = !garden;
    button.setAttribute('aria-pressed', String(state.view === '2d'));
    const label = state.view === '3d' ? '2B görünüm' : '3B görünüm';
    button.setAttribute('aria-label', label + 'e geç');
    setText('view-btn', label);
  }
  if (state.view === '3d') garden?.resize();
  if (garden) saveProgress();
  if (focus) focusBoard();
}

function updateSound() {
  const control = byId('sound-btn');
  control.setAttribute('aria-label', audio.muted ? 'Sesi aç' : 'Sesi kapat');
  control.setAttribute('aria-pressed', String(audio.muted));
  control.classList.toggle('muted', audio.muted);
}

function handleKey(event) {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (state.modal) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal();
    }
    if (event.key === 'Tab') {
      const buttons = [...byId(state.modal).querySelectorAll('button:not([disabled])')];
      const edge = event.shiftKey ? buttons[0] : buttons.at(-1);
      if (document.activeElement === edge) {
        event.preventDefault();
        (event.shiftKey ? buttons.at(-1) : buttons[0])?.focus();
      }
    }
    return;
  }
  const key = event.key.toLowerCase();
  const boardFocused = document.activeElement === canvas || grid.contains(document.activeElement);
  const arrows = { arrowup: [0, -1], arrowright: [1, 0], arrowdown: [0, 1], arrowleft: [-1, 0] };
  if (boardFocused && arrows[key]) {
    event.preventDefault();
    const size = state.level.size;
    const [dx, dy] = arrows[key];
    const x = Math.max(0, Math.min(size - 1, state.selected % size + dx));
    const y = Math.max(0, Math.min(size - 1, Math.floor(state.selected / size) + dy));
    selectTile(y * size + x);
    focusBoard();
    setText('status', tileLabel(state.selected));
  } else if (boardFocused && (key === 'enter' || key === ' ')) {
    event.preventDefault();
    if (!event.repeat) turn(state.selected, event.shiftKey ? -1 : 1);
  } else if (!event.repeat && ['z', 'r', 'h', 'm'].includes(key)) {
    event.preventDefault();
    ({ z: undo, r: reset, h: hint, m: () => byId('sound-btn').click() })[key]();
  }
}

function init() {
  const savedView = progress.view;
  try {
    garden = createGarden(canvas, (index, direction) => {
      canvas.focus({ preventScroll: true });
      turn(index, direction);
    });
    canvas.addEventListener('webglcontextlost', event => {
      event.preventDefault();
      garden = null;
      setView('2d');
      setText('status', '3B bağlantısı kesildi. Bu bahçeye 2B görünümde devam edebilirsin.');
    });
  } catch (error) {
    console.info('Yağmur Bahçesi 2B görünümde açıldı.', error);
  }

  makeLevelButtons();
  const active = LEVELS[progress.active] && unlocked(progress.active) ? progress.active : 0;
  loadLevel(active);
  setView(savedView);
  updateSound();
  const actions = {
    'undo-btn': undo, 'reset-btn': reset, 'hint-btn': hint,
    'help-btn': () => openModal('help-menu', 'help-close'),
    'help-close': () => closeModal(),
    'sound-btn': () => { audio.start(); audio.toggleMute(); updateSound(); },
    'view-btn': () => setView(state.view === '3d' ? '2d' : '3d', true),
    'retry-btn': reset,
    'next-btn': () => {
      audio.start();
      audio.play('level');
      if (state.index < LEVELS.length - 1) { loadLevel(state.index + 1); focusBoard(); }
      else { closeModal(false); levelButtons[0].button.focus(); }
    }
  };
  for (const [id, action] of Object.entries(actions)) byId(id)?.addEventListener('click', action);
  canvas.addEventListener('focus', () => setText('status', tileLabel(state.selected)));
  document.addEventListener('keydown', handleKey);
  window.addEventListener('resize', () => garden?.resize());
  show('portal-back', /\/oyun\/yagmur-bahcesi(?:\/|$)/.test(location.pathname));
}

init();
