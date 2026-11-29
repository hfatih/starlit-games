import {
  RESOURCES, CONTRACTS, PROJECT, TECH, SAVE_KEY, MAX_MACHINE, newGame, normalize, levelOf,
  hasTech, currentOrder, canPay, recipe, recipeOutput, manual, machinePrice, buyMachine, buyTech,
  rate, advance, deliver, tradeOrder, deliverTrade,
} from './model.js';
import { createVisual } from './visual.js';

const $ = id => document.getElementById(id);
const fmt = new Intl.NumberFormat('tr-TR');
const num = value => fmt.format(value);
const names = Object.fromEntries(RESOURCES.map(item => [item.id, item.label]));
const info = Object.fromEntries(RESOURCES.map(item => [item.id, item]));
const tabs = [...document.querySelectorAll('[role="tab"]')];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const visual = createVisual($('factoryCanvas'));
let state = load();
let selected = 'production';
let displayedOrder = null;
let displayedTrade = -1;
let dirty = false;
let toastTimer;
let activeParts = [];
let audio;
let mute = readSetting('starlit.yildiz-fabrikasi.mute') === '1';

function readSetting(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function load() {
  try { return normalize(JSON.parse(readSetting(SAVE_KEY))); } catch { return newGame(); }
}

function save() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    $('save-status').textContent = 'İlerleme bu tarayıcıda kaydedilir';
    dirty = false;
  } catch {
    $('save-status').textContent = 'Tarayıcı kaydı kapalı · Yedeği indir';
  }
}

function sound(name) {
  if (mute) return;
  try {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    audio ||= new Context();
    if (audio.state === 'suspended') audio.resume().catch(() => {});
    const notes = { mine: [160, 94], craft: [240, 355], machine: [196, 294, 392], deliver: [262, 330, 392, 523], complete: [196, 262, 330, 392, 523, 659] };
    const melody = notes[name] || notes.craft;
    melody.forEach((frequency, index) => {
      const release = name === 'mine' ? 0.08 : 0.29;
      const time = audio.currentTime + index * 0.07;
      const tone = audio.createOscillator();
      const envelope = audio.createGain();
      tone.type = name === 'mine' ? 'triangle' : 'sine';
      tone.frequency.setValueAtTime(frequency, time);
      envelope.gain.setValueAtTime(0.0001, time);
      envelope.gain.linearRampToValueAtTime(name === 'mine' ? 0.025 : 0.048, time + 0.008);
      envelope.gain.exponentialRampToValueAtTime(0.0001, time + release);
      tone.connect(envelope).connect(audio.destination);
      tone.start(time);
      tone.stop(time + release + 0.02);
      tone.onended = () => { tone.disconnect(); envelope.disconnect(); };
    });
  } catch {
    // Audio is optional if this browser has no usable output device.
  }
}

function updateSound() {
  const label = mute ? 'Sesi aç' : 'Sesi kapat';
  $('sound').textContent = mute ? '♪̸' : '♪';
  $('sound').setAttribute('aria-label', label);
  $('sound').setAttribute('aria-pressed', String(mute));
  $('sound').title = label;
}

function toast(message) {
  $('toast').hidden = false;
  $('toast').textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $('toast').hidden = true; }, 3500);
}

function timeLabel(seconds) {
  if (seconds < 60) return num(seconds) + ' sn';
  if (seconds < 3600) return num(Math.floor(seconds / 60)) + ' dk ' + num(seconds % 60) + ' sn';
  return num(Math.floor(seconds / 3600)) + ' sa ' + num(Math.floor(seconds / 60) % 60) + ' dk';
}

const costText = cost => Object.entries(cost).map(([id, amount]) => '' + num(amount) + ' ' + names[id]).join(' + ');
const symbol = item => '<span class="resource-symbol" style="--resource:' + item.color + '" aria-hidden="true">' + item.icon + '</span>';
const credit = '<span class="credit-icon" aria-hidden="true">◇</span>';
const button = (action, id, cls, label, attrs = '') => '<button type="button" data-action="' + action + '" data-id="' + id + '" class="' + cls + '" ' + attrs + '>' + label + '</button>';

function buildResources() {
  $('resources').innerHTML = RESOURCES.map(item =>
    '<article class="resource-card" data-resource="' + item.id + '">' + symbol(item) +
    '<div class="resource-main"><h2>' + item.label + '</h2><strong id="stock-' + item.id + '">0</strong>' +
    '<span class="resource-rate" id="rate-' + item.id + '"></span></div></article>'
  ).join('');
}

function renderResources() {
  const level = levelOf(state);
  const count = activeParts.length;
  $('credits').textContent = num(state.credits);
  $('station-status').textContent = count ? count + ' hat çevrimiçi' : 'El kumandası';
  $('station-status').classList.toggle('is-active', count > 0);
  $('scene-line-count').textContent = count + '/' + RESOURCES.length;
  $('gather-rate').textContent = hasTech(state, 'laser') ? '+6 cevher' : '+3 cevher';
  for (const item of RESOURCES) {
    const locked = level < item.unlock;
    $('stock-' + item.id).textContent = locked ? '—' : num(state.stock[item.id]);
    document.querySelector('[data-resource="' + item.id + '"]').classList.toggle('is-locked', locked);
    const throughput = rate(state, item.id) * (item.id === 'ore' ? 1 : recipeOutput(state, item.id));
    $('rate-' + item.id).textContent = locked ? item.unlock + '. seviyede açılır' :
      !state.machine[item.id] ? 'Elle üretim' : !state.active[item.id] ? 'Duraklatıldı' : 'Azami +' + throughput + ' / sn';
  }
}

function buildMission(order) {
  if (!order) {
    $('mission-content').innerHTML = '<div class="contract-success"><span aria-hidden="true">✦</span><h3>Sonsuz Fener yanıyor</h3><p>40 sözleşmenin ve Sonsuz Fener’in üç aşamasının tamamı teslim edildi.</p><p>Pazarda ticarete ve üretim hatlarını geliştirmeye devam edebilirsin.</p></div>';
    return;
  }
  const cost = Object.entries(order.cost).map(([id, amount]) =>
    '<li class="requirement" data-required="' + id + '">' + symbol(info[id]) +
    '<span>' + names[id] + '</span><strong id="need-' + id + '">0 / ' + num(amount) + '</strong></li>'
  ).join('');
  const endgame = state.completed === CONTRACTS.length;
  const introduction = state.completed === 0 ? 'İlk nakliye aracına yörünge cevheri yükle.' :
    endgame ? 'Sonsuz Fener projesi · Aşama ' + (state.project + 1) + ' / ' + PROJECT.length :
    'Depodaki ürünlerden sevkiyatı hazırla.';
  $('mission-content').innerHTML = '<div class="contract-body"><h3>' + order.name + '</h3><p class="caption">' + introduction + '</p>' +
    '<ul class="contract-requirements">' + cost + '</ul></div>' +
    '<div class="contract-footer"><label class="reserve-control"><input id="reserve" type="checkbox"> Sözleşme stoğunu koru</label>' +
    button('deliver', '', 'primary-button', '<span>Teslim et</span><strong>' + credit + ' +' + num(order.reward) + '</strong>', 'id="deliver-order"') + '</div>';
}

function renderMission() {
  const order = currentOrder(state);
  const endgame = state.completed === CONTRACTS.length;
  $('mission-label').textContent = endgame ? 'Sonsuz Fener' : 'Sözleşme';
  $('level-meta').innerHTML = endgame ? num(state.project) + ' <span>/ ' + PROJECT.length + '</span>' :
    String(levelOf(state)).padStart(2, '0') + ' <span>/ ' + CONTRACTS.length + '</span>';
  $('campaign-progress').style.width = state.completed / CONTRACTS.length * 100 + '%';
  $('campaign-progress').parentElement.setAttribute('aria-valuenow', state.completed);
  if (order !== displayedOrder) {
    buildMission(order);
    displayedOrder = order;
  }
  if (!order) return;
  $('reserve').checked = state.reserve;
  for (const [id, amount] of Object.entries(order.cost)) {
    const element = $('need-' + id);
    element.textContent = num(Math.min(state.stock[id], amount)) + ' / ' + num(amount);
    element.parentElement.classList.toggle('is-ready', state.stock[id] >= amount);
  }
  $('deliver-order').disabled = !canPay(state, order.cost);
}

function buildWorkshop() {
  const host = $('workshop-content');
  host.setAttribute('aria-labelledby', 'tab-' + selected);
  if (selected === 'production') {
    host.innerHTML = '<div class="station-grid">' + RESOURCES.map(item => (
      '<article class="station-card" id="card-' + item.id + '" style="--resource:' + item.color + '">' +
      '<div class="station-heading">' + symbol(item) + '<div><h3>' + item.blueprint + '</h3><span class="station-subtitle">' + item.label +
      '</span></div><span class="station-status" id="line-status-' + item.id + '"></span></div>' +
      '<p>' + item.desc + '</p><div class="station-cost" id="recipe-' + item.id + '"></div>' +
      '<div class="station-gauge" aria-hidden="true"><div id="gauge-' + item.id + '"></div></div>' +
      '<div class="station-actions">' +
      button('manual', item.id, 'button', item.id === 'ore' ? 'Topla' : 'Elle üret', 'id="manual-' + item.id + '"') +
      button('buy', item.id, 'button main-action', '', 'id="buy-' + item.id + '"') +
      button('pause', item.id, 'button line-pause', 'Ⅱ', 'aria-label="' + item.blueprint + ' hattını duraklat" id="pause-' + item.id + '"') +
      '</div></article>'
    )).join('') + '</div>';
  } else if (selected === 'tech') {
    host.innerHTML = '<div class="station-grid">' + TECH.map(tech =>
      '<article class="station-card tech-card" id="tech-card-' + tech.id + '"><div class="station-heading"><span class="resource-symbol" aria-hidden="true">✧</span>' +
      '<div><h3>' + tech.name + '</h3><span class="station-subtitle">' + tech.level + '. seviye</span></div></div><p>' + tech.desc + '</p>' +
      '<div class="station-actions">' + button('tech', tech.id, 'button main-action', '', 'id="tech-' + tech.id + '"') + '</div></article>'
    ).join('') + '</div>';
  } else if (selected === 'trade') {
    displayedTrade = -1;
    host.innerHTML = '<div class="trade-card" id="trade-host"></div>';
  } else {
    host.innerHTML = '<div class="stats-grid" aria-label="Sefer istatistikleri">' +
      [['contract', 'Sefer sözleşmesi'], ['project', 'Fener aşaması'], ['ore', 'Elle toplanan cevher'], ['lines', 'Tesis kademesi'],
        ['trade', 'Pazar sevkiyatı'], ['time', 'İşlenen vardiya']].map(([key, label]) => '<div><span>' + label + '</span><strong id="stat-' + key + '"></strong></div>').join('') +
      '</div>';
  }
}

function renderWorkshop() {
  const level = levelOf(state);
  if (selected === 'production') {
    for (const { id, blueprint, unlock, auto } of RESOURCES) {
      const count = state.machine[id];
      const card = $('card-' + id);
      const active = count && state.active[id];
      const isLocked = level < unlock;
      card.classList.toggle('is-locked', isLocked);
      card.classList.toggle('is-active', Boolean(active));
      card.classList.toggle('is-paused', count > 0 && !active);
      $('line-status-' + id).textContent = isLocked ? unlock + '. seviye' :
        count ? 'Kademe ' + count : level < auto ? 'El kumandası' : 'Kurulabilir';
      const inputs = recipe(state, id);
      $('recipe-' + id).textContent = id === 'ore' ? 'Sondaj: doğrudan cevher' :
        costText(inputs) + ' → ' + recipeOutput(state, id) + ' ' + names[id];
      $('gauge-' + id).style.width = count / MAX_MACHINE * 100 + '%';
      $('manual-' + id).disabled = isLocked || !canPay(state, inputs);
      const buy = $('buy-' + id);
      const price = machinePrice(state, id);
      buy.disabled = level < auto || count >= MAX_MACHINE || state.credits < price;
      const label = level < auto ? auto + '. seviyede otomatik' : count >= MAX_MACHINE ? 'Tam kapasite' :
        (count ? 'Yükselt ' : 'Kur ') + credit + ' ' + num(price);
      if (buy.dataset.label !== label) {
        buy.innerHTML = label;
        buy.dataset.label = label;
      }
      const pause = $('pause-' + id);
      pause.hidden = count === 0;
      pause.textContent = active ? 'Ⅱ' : '▶';
      const pauseLabel = blueprint + (active ? ' hattını duraklat' : ' hattını başlat');
      pause.setAttribute('aria-label', pauseLabel);
      pause.title = pauseLabel;
    }
  } else if (selected === 'tech') {
    for (const entry of TECH) {
      const button = $('tech-' + entry.id);
      const owned = hasTech(state, entry.id);
      $('tech-card-' + entry.id).classList.toggle('is-locked', level < entry.level);
      button.disabled = owned || level < entry.level || state.credits < entry.price;
      const label = owned ? 'Uygulandı' : level < entry.level ? entry.level + '. seviyede açılır' :
        'Araştır ' + credit + ' ' + num(entry.price);
      if (button.dataset.label !== label) {
        button.innerHTML = label;
        button.dataset.label = label;
      }
    }
  } else if (selected === 'trade') {
    const host = $('trade-host');
    if (level < 6) {
      if (displayedTrade !== -2) host.innerHTML = '<h3>Serbest Pazar</h3><p>Pazar 6. seviyede açılır.</p>';
      displayedTrade = -2;
    } else {
      const order = tradeOrder(state);
      const displayKey = state.trade + ':' + level;
      if (displayKey !== displayedTrade) {
        host.innerHTML = '<h3>Serbest Pazar</h3><p>Ek istasyon kredisi için yan sevkiyat yap.</p>' +
          '<div class="station-cost">' + costText(order.cost) + '</div>' +
          button('trade', '', 'primary-button', 'Sat ' + credit + ' +' + num(order.reward), 'id="trade-order"');
        displayedTrade = displayKey;
      }
      $('trade-order').disabled = !canPay(state, order.cost);
    }
  } else {
    $('stat-contract').textContent = state.completed + ' / ' + CONTRACTS.length;
    $('stat-project').textContent = state.project + ' / ' + PROJECT.length;
    $('stat-ore').textContent = num(state.collected);
    $('stat-lines').textContent = num(Object.values(state.machine).reduce((sum, count) => sum + count, 0));
    $('stat-trade').textContent = num(state.trade);
    $('stat-time').textContent = timeLabel(state.seconds);
  }
}

function render() {
  activeParts = RESOURCES.filter(({ id }) => state.machine[id] && state.active[id]);
  renderResources();
  renderMission();
  renderWorkshop();
  visual.update(state);
}

function selectTab(id) {
  if (id === selected) return;
  selected = id;
  for (const tab of tabs) {
    const active = selected === tab.dataset.tab;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  }
  buildWorkshop();
  renderWorkshop();
}

function pulse(id) {
  visual.pulse(id);
  if (!motion.matches && info[id]) {
    $('stock-' + id).animate([{ transform: 'translateY(-3px)', opacity: 0.58 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 230 });
  }
}

function act(action, id) {
  switch (action) {
    case 'manual': {
      const amount = manual(state, id);
      if (!amount) return;
      pulse(id);
      sound(id === 'ore' ? 'mine' : 'craft');
      break;
    }
    case 'buy':
      if (!buyMachine(state, id)) return;
      pulse(id);
      sound('machine');
      toast(info[id].blueprint + ' · Kademe ' + state.machine[id]);
      break;
    case 'pause':
      if (!state.machine[id]) return;
      state.active[id] = !state.active[id];
      toast(state.active[id] ? 'Üretim hattı çalışıyor' : 'Üretim hattı duraklatıldı');
      break;
    case 'deliver': {
      const order = deliver(state);
      if (!order) return;
      const finished = state.completed === CONTRACTS.length;
      const lit = state.project === PROJECT.length;
      for (const id of Object.keys(order.cost)) visual.pulse(id);
      sound(finished ? 'complete' : 'deliver');
      toast(lit ? 'Sonsuz Fener yandı!' : order.name + ' teslim edildi · +' + num(order.reward) + ' kredi');
      break;
    }
    case 'tech':
      if (!buyTech(state, id)) return;
      sound('machine');
      toast(TECH.find(tech => tech.id === id).name + ' uygulandı');
      break;
    case 'trade': {
      const order = deliverTrade(state);
      if (!order) return;
      sound('deliver');
      toast('Pazar sevkiyatı tamamlandı · +' + num(order.reward) + ' kredi');
      break;
    }
    default:
      return;
  }
  dirty = true;
  render();
  if (action !== 'manual') save();
}

document.addEventListener('click', event => {
  const action = event.target.closest('[data-action]');
  if (action) act(action.dataset.action, action.dataset.id);
  const tab = event.target.closest('[data-tab]');
  if (tab) selectTab(tab.dataset.tab);
});

document.addEventListener('keydown', event => {
  if (event.key.toLowerCase() !== 'm' || event.ctrlKey || event.altKey || event.metaKey ||
      event.target.closest('input, textarea, [contenteditable], dialog') || document.querySelector('dialog[open]')) return;
  event.preventDefault();
  act('manual', 'ore');
});

document.querySelector('[role="tablist"]').addEventListener('keydown', event => {
  const index = tabs.indexOf(event.target);
  if (index < 0) return;
  const shifts = { ArrowLeft: -1, ArrowRight: 1 };
  let next;
  if (event.key in shifts) next = (index + shifts[event.key] + tabs.length) % tabs.length;
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = tabs.length - 1;
  else return;
  event.preventDefault();
  selectTab(tabs[next].dataset.tab);
  tabs[next].focus();
});

$('mission-content').addEventListener('change', event => {
  if (event.target.id !== 'reserve') return;
  state.reserve = event.target.checked;
  save();
});

$('sound').addEventListener('click', () => {
  mute = !mute;
  try { localStorage.setItem('starlit.yildiz-fabrikasi.mute', mute ? '1' : '0'); } catch { /* Session setting still applies. */ }
  updateSound();
  sound('craft');
});
$('guide').addEventListener('click', () => $('guide-dialog').showModal());
$('settings').addEventListener('click', () => $('settings-dialog').showModal());
$('ask-reset').addEventListener('click', () => {
  $('settings-dialog').close();
  $('reset-dialog').returnValue = '';
  $('reset-dialog').showModal();
});
$('reset-dialog').addEventListener('close', () => {
  if ($('reset-dialog').returnValue !== 'reset') return;
  state = newGame();
  render();
  save();
  scrollTo({ top: 0, behavior: motion.matches ? 'instant' : 'smooth' });
  toast('Yeni sefer başlatıldı');
});

$('export-save').addEventListener('click', () => {
  const file = new Blob([JSON.stringify({ game: SAVE_KEY, state })], { type: 'application/json' });
  const url = URL.createObjectURL(file);
  const link = Object.assign(document.createElement('a'), { href: url, download: 'yildiz-fabrikasi-kayit.json' });
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
$('import-save').addEventListener('click', () => $('save-file').click());
$('save-file').addEventListener('change', async event => {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  try {
    if (file.size > 1_000_000) throw new Error('Size');
    const imported = JSON.parse(await file.text());
    if (imported.game !== SAVE_KEY || !imported.state?.stock) throw new Error('Format');
    if (!window.confirm('Mevcut sefer bu yedekle değiştirilsin mi?')) return;
    state = normalize(imported.state);
    advance(state);
    render();
    save();
    $('settings-dialog').close();
    toast('Yedek yüklendi');
  } catch {
    toast('Yıldız Fabrikası kayıt dosyası okunamadı');
  }
});

const awayTime = advance(state);
buildResources();
buildWorkshop();
updateSound();
render();
if (awayTime > 15 && activeParts.length) toast('Tesis ' + timeLabel(awayTime) + ' boyunca otomatik vardiya yürüttü');
if (awayTime) save();

function simulate() {
  if (advance(state)) {
    dirty = true;
    render();
  }
}
setInterval(() => {
  if (!document.hidden) simulate();
}, 250);
setInterval(() => {
  if (dirty) save();
}, 5000);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (dirty) save();
  } else {
    simulate();
  }
});
window.addEventListener('pagehide', () => {
  if (dirty) save();
});
