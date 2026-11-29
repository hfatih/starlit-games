import { catalog, envFor, priceFor, buyPrice, currentContracts, storyQuests, weightOf, capacity } from './simulation.js';

const PAGE_NAMES = {
  inventory: 'Envanter', farm: 'Tarlalar', journal: 'Görev defteri', map: 'Vadi haritası',
  research: 'Araştırma', finance: 'Mali kayıtlar', construction: 'İnşaat',
  home: 'Çiftlik evi', market: 'Köy pazarı', workshop: 'Üretim atölyesi', pen: 'Hayvan ağılı',
  water: 'Balıkçı kıyısı', mine: 'Maden ocağı', forest: 'Orman korusu', village: 'Köy meydanı',
};
const ICONS = {
  inventory: '<path d="M4 9h16l-1 11H5L4 9Zm4 0V7a4 4 0 0 1 8 0v2M4 13h16"/>',
  farm: '<path d="M12 21v-9M12 15C5 15 3 11 3 6c6 0 9 3 9 9Zm0-3c0-6 3-9 9-9 0 6-3 9-9 9Z"/>',
  journal: '<path d="M4 4h13a2 2 0 0 1 2 2v15H6a2 2 0 0 1-2-2V4Zm0 13h15M8 7h7M8 10h5"/>',
  map: '<path d="m3 5 6-2 6 3 6-2v15l-6 2-6-3-6 2V5Zm6-2v15m6-12v15"/>',
  research: '<path d="M8 4h8m-6 0v6l-6 9a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V4m-6 11h8"/>',
  finance: '<path d="M3 20h18M6 16v-4m5 4V8m5 8V5M3 8l6-4 4 1 7-3"/>',
  construction: '<path d="m3 10 9-7 9 7m-16-1v11h14V9m-9 11v-6h4v6"/>',
  market: '<path d="M4 10h16L18 4H6l-2 6Zm1 0v10h14V10m-11 10v-6h6v6M3 10c1 3 4 3 5 0 1 3 4 3 5 0 1 3 4 3 7 0"/>',
  workshop: '<path d="m4 15 8-8m-5 6 3 3-5 5-3-3 5-5Zm5-6a5 5 0 0 1 6-5l-3 3 3 3 3-3a5 5 0 0 1-6 6"/>',
  home: '<path d="M3 11 12 3l9 8M5 10v11h14V10m-9 11v-7h4v7"/>',
  pen: '<path d="M7 10c-2-1-4-4-3-6 3 0 5 1 6 3h4c1-2 3-3 6-3 1 2-1 5-3 6v5c0 4-2 6-5 6s-5-2-5-6v-5Zm0 6c2-2 8-2 10 0M9 12h.01M15 12h.01"/>',
  water: '<path d="M3 13c3-5 7-7 11-6l4 3 3-2-1 5 1 3-3-1c-5 4-10 3-15-2Zm6-1h.01m0 7-3 2"/>',
  mine: '<path d="m4 20 11-13m-7-3c6-2 11 2 13 8-4-4-9-6-13-8Z"/>',
  forest: '<path d="m10 18 5-7-3 1 3-6-1 0-3-5-4 7h2l-5 6h3l-4 4h7Zm0 0v4m7-8 2-3 3 5h-2l2 3h-8"/>',
  village: '<path d="m2 12 6-5 6 5m-10-1v9h8v-9m2-3 4-4 4 4m-7-1v13h6V7"/>',
  coin: '<circle cx="12" cy="12" r="8"/><path d="M14 8h-3a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-3m2-10v2m0 8v2"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  flag: '<path d="M5 21V4m0 0c5-4 7 4 14 0v9c-7 4-9-4-14 0"/>',
  leaf: '<path d="M4 18C-1 7 9 4 21 3c-1 13-5 19-15 15Zm0 3c4-7 8-10 13-14"/>',
  box: '<path d="m3 7 9-4 9 4v11l-9 4-9-4V7Zm0 0 9 4 9-4m-9 4v11m-5-17 10 4"/>',
};
const LOCATIONS = [
  { id: 'home', label: 'Çiftlik evi', x: 11, z: 11.4 },
  { id: 'pen', label: 'Hayvan ağılı', x: -21.5, z: 13.2 },
  { id: 'market', label: 'Köy pazarı', x: 12, z: -15.2 },
  { id: 'workshop', label: 'Atölye', x: -12, z: -17.2 },
  { id: 'village', label: 'Köy meydanı', x: 2, z: -24 },
  { id: 'water', label: 'Balıkçı kıyısı', x: 27, z: 3 },
  { id: 'mine', label: 'Maden ocağı', x: -34, z: -21.4 },
  { id: 'forest', label: 'Orman korusu', x: -32, z: 22 },
];
const NAV = ['inventory', 'farm', 'journal', 'map', 'construction', 'research', 'finance'];
const ALIASES = { animals: 'pen', livestock: 'pen', production: 'workshop', quests: 'journal', farming: 'farm', building: 'construction', build: 'construction', fishing: 'water', social: 'village', npc: 'village', animal: 'pen' };
const SEASONS = { spring: 'İlkbahar', summer: 'Yaz', autumn: 'Sonbahar', fall: 'Sonbahar', winter: 'Kış' };
const SKILLS = { farm: 'Tarım', animals: 'Hayvancılık', machinery: 'Makine', craft: 'Üretim', fish: 'Balıkçılık', business: 'Ticaret', explore: 'Keşif', social: 'İlişkiler' };
const CATEGORIES = { seed:'Tohum', seeds:'Tohum', crop:'Mahsul', crops:'Mahsul', produce:'Mahsul', product:'Ürün', goods:'Ürün', animal:'Hayvansal', fish:'Balık', material:'Malzeme', resource:'Kaynak', supply:'Malzeme', supplies:'Malzeme', crafted:'İşlenmiş ürün' };
const FORMAT = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 1 });
const num = value => FORMAT.format(Number.isFinite(Number(value)) ? Number(value) : 0);
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);
const ico = (id, size = 17) => '<svg aria-hidden="true" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[id] || ICONS.box) + '</svg>';
const itemName = id => catalog.items[id]?.name || catalog.crops[id]?.name || id;
const category = id => CATEGORIES[catalog.items[id]?.category] || catalog.items[id]?.category || 'Diğer';
const entries = obj => Object.entries(obj || {});
const inventory = (s, id) => s.inventory[id] || 0;
const owned = (s, id) => s.research.includes(id);
const materials = (bag, s) => entries(bag).map(([id, qty]) => esc(itemName(id)) + ' ' + (s ? num(inventory(s,id)) + '/' : '×') + num(qty)).join(' · ');
const hasMaterials = (s, bag) => entries(bag).every(([item,qty]) => inventory(s,item) >= qty);
const badge = (label, isGood = false) => '<span class="ev-badge' + (isGood ? ' good' : '') + '">' + esc(label) + '</span>';
const empty = msg => '<p class="ev-empty">' + esc(msg) + '</p>';
const note = msg => msg ? '<p class="ev-note">' + esc(msg) + '</p>' : '';
const meter = value => '<div class="ev-meter" aria-hidden="true"><span style="width:' + Math.max(0, Math.min(100, Number(value) || 0)) + '%"></span></div>';
const stats = items => '<div class="ev-stats">' + items.map(([value,label]) => '<div class="ev-stat"><strong>' + esc(value) + '</strong><small>' + esc(label) + '</small></div>').join('') + '</div>';
function button(label, cmd, id = '', options = {}) {
  return '<button type="button" class="ev-button ' + (options.primary ? 'primary' : options.selected ? 'selected' : '') + '" data-cmd="' + esc(cmd) + '" data-id="' + esc(id) + '"' + (options.disabled ? ' disabled' : '') + (options.title ? ' title="' + esc(options.title) + '"' : '') + '>' + (options.icon ? ico(options.icon,14) : '') + esc(label) + '</button>';
}
function row(name, description, actions, icon = 'box', warm = false) {
  return '<div class="ev-row"><div class="ev-row-main"><span class="ev-glyph' + (warm ? ' warm' : '') + '">' + ico(icon) + '</span><div><h4>' + esc(name) + '</h4>' + note(description) + '</div></div><div class="ev-row-actions">' + actions + '</div></div>';
}
function card(name, description, content, actions = '') {
  return '<article class="ev-card"><h4>' + esc(name) + '</h4>' + note(description) + content + (actions ? '<div class="ev-row-actions">' + actions + '</div>' : '') + '</article>';
}
const list = rows => '<div class="ev-list">' + rows.join('') + '</div>';
const grid = cards => '<div class="ev-grid">' + cards.join('') + '</div>';
function pageHead(title, description, money) {
  return '<div class="ev-page-head"><div><h2 id="ev-page-title">' + esc(title) + '</h2>' + (description ? '<p class="ev-lede">' + esc(description) + '</p>' : '') + '</div>' + (money != null ? '<span class="ev-wallet" title="Bakiye">' + ico('coin',16) + num(money) + ' ₺</span>' : '') + '</div>';
}
function segments(tabs, selected) {
  return '<div class="ev-segments" role="group" aria-label="Görünüm">' + tabs.map(([id,name]) => '<button type="button" data-cmd="tab" data-id="' + esc(id) + '" aria-pressed="' + (id === selected) + '">' + esc(name) + '</button>').join('') + '</div>';
}
const dateText = s => { const env=envFor(s); return env.dayOfSeason + ' ' + env.season + ' · ' + env.time; };
const norm = value => String(value).toLocaleLowerCase('tr-TR');
const sortByName = (a,b) => a[1].name.localeCompare(b[1].name,'tr');
const duration = n => n >= 60 ? num(Math.round(n/6)/10) + ' sa.' : num(Math.ceil(n)) + ' dk.';

export function createPanels({ root, getState, onAction, onClose, onTravel, onPlace }) {
  const shell = document.createElement('div');
  shell.className = 'ev-panel-shell';
  shell.hidden = true;
  shell.innerHTML = '<section class="ev-book" role="dialog" aria-modal="true" aria-labelledby="ev-page-title"><header class="ev-book-top"><div class="ev-book-brand">' + ico('farm',22) + ' Evergreen Valley</div><div class="ev-book-top-right"><span class="ev-book-date"></span><button type="button" class="ev-book-close" data-cmd="close" aria-label="Defteri kapat">' + ico('close',16) + '</button></div></header><div class="ev-book-body"><nav class="ev-book-nav" aria-label="Çiftlik defteri"></nav><main class="ev-book-page" tabindex="-1"></main></div><footer class="ev-book-foot"><span>Çiftlik defteri</span><span><kbd>Esc</kbd> Oyuna dön</span></footer></section>';
  root.append(shell);
  const nav = shell.querySelector('.ev-book-nav');
  const page = shell.querySelector('.ev-book-page');
  let pageId = 'journal';
  let context = '';
  let tab = '';
  let search = '';
  let filter = '';
  let qty = 1;
  let selectedSpot = 'home';
  let selectedAnimal = '';
  let selectedNpc = '';
  let selectedVehicle = '';
  let feedback = '';
  let feedbackOK = true;
  let lastFocus;

  function open(id = 'journal', details = {}) {
    const requested = ALIASES[id] || id;
    if (!(requested in PAGE_NAMES)) return;
    lastFocus = shell.hidden ? document.activeElement : lastFocus;
    pageId = requested;
    context = NAV.includes(pageId) ? '' : pageId;
    selectedAnimal = details?.id || '';
    selectedNpc = details?.id || '';
    root.hidden = false;
    shell.hidden = false;
    resetPage();
    if (pageId === 'inventory' && getState().buildings.some(b => b.type==='warehouse' && b.id===details?.id)) tab='storage';
    render(false);
    page.focus({preventScroll:true});
  }

  function close() {
    shell.hidden = true;
    root.hidden = true;
    if (lastFocus instanceof HTMLElement && lastFocus.isConnected) lastFocus.focus({preventScroll:true});
  }

  function resetPage() {
    tab = '';
    search = '';
    filter = '';
    qty = 1;
    feedback = '';
    page.scrollTop = 0;
  }

  function navigate(id) {
    if (!(id in PAGE_NAMES)) return;
    pageId = id;
    resetPage();
    render(false);
    page.focus({preventScroll:true});
  }

  function invPage(s) {
    const current=tab || 'bag';
    const vehicle = s.vehicles.find(v => v.id === selectedVehicle) || s.vehicles.find(v=>v.id===s.driving) || s.vehicles[0];
    const tabs=[['bag','Çanta'],['storage','Depo'],['cargo','Araç yükü']];
    const header=pageHead(PAGE_NAMES.inventory,'Çantandaki malzemeler, taşıma kapasitesi ve ekim için seçtiğin tohumlar.',s.money) + segments(tabs,current);
    if (current!=='bag') {
      const cargo=current==='cargo';
      const warehouses=s.buildings.filter(b=>b.type==='warehouse').length;
      if (!cargo && !warehouses) return header + empty('Eşya saklamak için çiftliğinde bir depo inşa et.') + '<div class="ev-tools">' + button('İnşaat defteri','nav','construction') + '</div>';
      if (cargo && !vehicle) return header + empty('Yük taşıyacak aracın yok.');
      const container = cargo ? vehicle.cargo : s.storage;
      const limit = cargo ? catalog.vehicles?.[vehicle.type]?.cargo || 45 : warehouses*150;
      const stored=entries(container).filter(([,n])=>n>0);
      const backpack=entries(s.inventory).filter(([,n])=>n>0);
      const selector=cargo && s.vehicles.length>1 ? '<div class="ev-tools"><label>Araç <select data-field="vehicle">' + s.vehicles.map((v,i)=>'<option value="'+esc(v.id)+'"'+(v.id===vehicle.id?' selected':'')+'>'+esc((catalog.vehicles?.[v.type]?.name || 'Traktör')+' '+(i+1))+'</option>').join('') + '</select></label></div>' : '';
      return header + selector + stats([[num(weightOf(container))+' / '+num(limit)+' kg',cargo?'Kasada':'Depoda'],[num(weightOf(s.inventory))+' / '+num(capacity(s))+' kg','Çantada']])
        + '<h3>'+(cargo?'Araç yükü':'Depo rafı')+'</h3>' + (stored.length ? list(stored.map(([id,n])=>row(itemName(id),'× '+num(n),button('Çantaya al',cargo?'unloadCargo':'withdraw',id),'box'))) : empty(cargo?'Araç kasası boş.':'Depo rafı boş.'))
        + '<h3>Çantadan aktar</h3>' + (backpack.length ? list(backpack.map(([id,n])=>row(itemName(id),'× '+num(n),button(cargo?'Kasaya yükle':'Depoya koy',cargo?'loadCargo':'deposit',id,{disabled:weightOf(container)+catalog.items[id].weight>limit}),'inventory'))) : empty('Çantan boş.'));
    }
    const all = entries(s.inventory).filter(([id,n]) => n > 0 && catalog.items[id]);
    const categories = [...new Set(all.map(([id]) => category(id)))].sort((a,b) => a.localeCompare(b,'tr'));
    const rows = all.filter(([id]) => (!filter || category(id) === filter) && norm(itemName(id)).includes(norm(search)))
      .sort((a,b) => itemName(a[0]).localeCompare(itemName(b[0]),'tr')).map(([id,count]) => {
        const isSeed = id.startsWith('seed_');
        const crop = id.slice(5);
        const use = isSeed ? button(s.selectedSeed === crop ? 'Seçili' : 'Ekim için seç', 'selectSeed', crop, { selected: s.selectedSeed === crop }) : '';
        return row(itemName(id), catalog.items[id].description || category(id), badge('× ' + num(count)) + use, isSeed ? 'farm' : 'box');
      });
    return header + stats([[num(weightOf(s.inventory))+' / '+num(capacity(s))+' kg','Çanta ağırlığı'],[catalog.crops[s.selectedSeed]?.name || '—','Seçili tohum']])
      + '<div class="ev-tools"><input type="search" data-field="search" aria-label="Çantada ara" placeholder="Çantada ara" value="' + esc(search) + '"><select data-field="filter" aria-label="Eşya kategorisi"><option value="">Tüm kategoriler</option>' + categories.map(id => '<option value="' + esc(id) + '"' + (id === filter ? ' selected' : '') + '>' + esc(id) + '</option>').join('') + '</select></div>'
      + (rows.length ? list(rows) : empty(all.length ? 'Aramanla eşleşen eşya yok.' : 'Çantan boş. Tohumları köy pazarından alabilirsin.'));
  }

  function farmPage(s) {
    const planted = s.plots.filter(p => p.crop);
    const ripe = planted.filter(p => p.growth >= 1);
    const cards = s.plots.map((p,i) => {
      const crop = catalog.crops[p.crop];
      const progress = Math.round((p.growth || 0)*100);
      const stateText = crop ? crop.name + ' · ' + (progress >= 100 ? 'Hasada hazır' : '%' + num(progress)) : (p.tilled ? 'Ekime hazır' : 'Sürülmemiş toprak');
      const near = Math.hypot(s.player.x-p.x,s.player.z-p.z)<4;
      const condition = 'Nem %' + num(p.moisture) + ' · Verim %' + num(p.fertility) + ' · ' + p.soil + ' toprak';
      const actions = near ? button('Toprağı incele','inspect',p.id) + button('Gübrele','fertilize',p.id,{disabled:!inventory(s,'fertilizer')}) + button('Otları temizle','weed',p.id,{disabled:p.weeds<.01 && p.pests<.01}) : button('Konumu işaretle','plot',p.id,{icon:'flag'});
      return card('Parsel ' + (i+1),stateText,(crop ? meter(progress) : '') + note(condition), actions);
    });
    return pageHead(PAGE_NAMES.farm, 'Toprağı, sulamayı ve hasat zamanını parsel parsel takip et.')
      + stats([[s.plots.length,'Parsel'],[planted.length,'Ekili'],[ripe.length,'Hasada hazır']]) + grid(cards);
  }

  function marketPage(s) {
    const current = tab || 'seed';
    const quantity = '<label>Adet <select data-field="qty">' + [1,5,10].map(n => '<option value="' + n + '"' + (n===qty ? ' selected' : '') + '>' + n + '</option>').join('') + '</select></label>';
    const toolbar = '<div class="ev-tools"><input type="search" data-field="search" aria-label="Pazarda ara" placeholder="Ürün ara" value="' + esc(search) + '">' + quantity + '</div>';
    const env = envFor(s);
    let rows = [];
    if (current === 'seed') {
      rows = entries(catalog.crops).filter(([id,c]) => norm(c.name).includes(norm(search))).sort((a,b) =>
        Number(b[1].seasons.includes(env.seasonId))-Number(a[1].seasons.includes(env.seasonId)) || sortByName(a,b)).map(([id,c]) => {
        const seedId = 'seed_' + id;
        const price = buyPrice(s,seedId);
        return row(c.name, num(c.days) + ' gün · ' + c.seasons.map(i => SEASONS[i] || i).join(', ') + ' · Çantada ' + num(inventory(s,seedId)), button(num(price*qty) + ' ₺ · Satın al','buy',seedId,{ disabled:s.money < price*qty }), 'farm');
      });
    } else {
      rows = entries(catalog.items).filter(([id,it]) => norm(it.name).includes(norm(search)) && (current === 'sell' ? inventory(s,id)>0 : it.buyable && !id.startsWith('seed_'))).sort(sortByName).map(([id,it]) => {
        const count = inventory(s,id);
        const sale = current === 'sell';
        const unit = sale ? priceFor(s,id) : buyPrice(s,id);
        const action = sale ? 'sell' : 'buy';
        return row(it.name, 'Çantada ' + num(count) + ' · Birim fiyat ' + num(unit) + ' ₺', button(num(unit*qty) + (sale ? ' ₺ · Sat' : ' ₺ · Satın al'),action,id,{ disabled:sale ? count<qty : s.money<unit*qty }),sale ? 'coin' : 'box',sale);
      });
    }
    return pageHead(PAGE_NAMES.market,'Günün fiyatları. Ürününü satabilir veya yeni bir ekim için alışveriş yapabilirsin.',s.money)
      + segments([['seed','Tohumlar'],['buy','Malzemeler'],['sell','Ürün sat']],current) + toolbar + (rows.length ? list(rows) : empty('Bu görünümde ürün bulunamadı.'));
  }

  function workshopPage(s) {
    const env = envFor(s);
    const current=tab || 'recipes';
    const header=pageHead(PAGE_NAMES.workshop,'Malzemeler üretim başladığında çantandan alınır. Çantana sığmayan ürünler atölyede bekler.',s.money) + segments([['recipes','Üretim'],['garage','Garaj']],current);
    if (current==='garage') return header + vehicleStatus(s) + (catalog.vehicles ? '<h3>Araç alımı</h3>' + list(entries(catalog.vehicles).map(([id,v])=>row(v.name,v.description,button(num(v.cost)+' ₺ · Satın al','buyVehicle',id,{disabled:s.money<v.cost}),'workshop'))) : '');
    const overflow = entries(s.output).filter(([,n])=>n>0).map(([id,n])=>row(itemName(id), num(n)+' hazır',button('Çantaya al','collectOutput',id),'box'));
    const queue = s.queue.map(job => {
      const recipe = catalog.recipes[job.recipe];
      return row(recipe?.name || job.recipe, duration(job.remaining) + ' kaldı', badge('Üretimde'), 'clock');
    });
    const level=s.workshopLevel || 0, upgradeCost=100+80*level;
    const upgrade=row('Atölye seviyesi '+level,'Her seviye üretimi %12 hızlandırır ve sıraya bir iş ekler.' + (level<6 ? ' · '+(2+level)+' taş gerekir.' : ''),level<6 ? button(num(upgradeCost)+' ₺ · Geliştir','upgradeWorkshop','',{disabled:s.money<upgradeCost || inventory(s,'stone')<2+level}) : badge('Tam gelişmiş',true),'workshop');
    const recipes = entries(catalog.recipes).map(([id,r]) => {
      const facility = !r.facility || s.buildings.some(b => b.type === r.facility);
      const can = facility && hasMaterials(s,r.input) && s.queue.length<4+s.buildings.length+(s.workshopLevel || 0);
      const from = materials(r.input,s);
      return row(r.name, (facility ? '' : (catalog.buildings[r.facility]?.name || r.facility) + ' gerekli · ') + 'Girdi: ' + from + ' · Çıktı: ' + materials(r.output) + ' · ' + duration(r.time), button('Sıraya al','craft',id,{ disabled:!can }), 'workshop');
    });
    return header
      + (overflow.length ? '<h3>Teslim alınacaklar</h3>'+list(overflow) : '') + (queue.length ? '<h3>Üretim sırası · ' + esc(env.time) + '</h3>' + list(queue) : '') + '<h3>Üretim kapasitesi</h3>' + list([upgrade]) + '<h3>Tarifler</h3>' + list(recipes);
  }

  function buildPage(s) {
    const built = s.buildings.map(b => catalog.buildings[b.type]?.name || b.type);
    const bRows = entries(catalog.buildings).map(([id,b]) => {
      const mats = materials(b.materials,s);
      const unlocked = !b.requires || owned(s,b.requires);
      const cost = num(b.cost) + ' ₺' + (mats ? ' · ' + mats : '') + (unlocked ? '' : ' · Gerekli araştırma: ' + catalog.research[b.requires].name);
      return row(b.name, (b.description ? b.description + ' ' : '') + cost, button('Yer seç','place',id,{ disabled:!onPlace || !unlocked || s.money<b.cost || !hasMaterials(s,b.materials), icon:'flag' }), 'construction');
    });
    return pageHead(PAGE_NAMES.construction,'Yapıyı çiftliğinde yerleştir. Konum seçerken R ile döndür, E ile kur, X ile vazgeç.',s.money)
      + (built.length ? '<p class="ev-block">Kurulu yapılar · ' + esc(built.join(', ')) + '</p>' : '') + list(bRows);
  }

  function penPage(s) {
    const current = tab || (s.animals.length ? 'care' : 'adopt');
    const h = pageHead(PAGE_NAMES.pen,'Hayvanlarının su, yem ve sağlık durumunu takip et.',s.money)
      + segments([['care','Sürü'],['adopt','Hayvan al']],current);
    if (current === 'adopt') {
      const rows = entries(catalog.animals).map(([id,a]) => row(a.name, (a.produce ? itemName(a.produce) : '') + ' · ' + num(a.days) + ' günlük üretim döngüsü',button(num(a.cost) + ' ₺ · Satın al','adopt',id,{disabled:s.money<a.cost}),'pen'));
      return h + list(rows);
    }
    const herd = [...s.animals].sort((a,b) => Number(b.id===selectedAnimal)-Number(a.id===selectedAnimal));
    return h + (herd.length ? grid(herd.map((a,i) => {
      const breed = catalog.animals[a.species];
      const name = (a.name || breed?.name || a.species) + ' · ' + (s.animals.indexOf(a)+1);
      const description = 'Sağlık %' + num(a.health) + ' · Mutluluk %' + num(a.happiness);
      const condition = note('Tokluk %' + num(a.hunger) + ' · Su %' + num(a.thirst)) + note('Yaş ' + Math.floor(a.age) + ' gün · Genetik ×' + num(a.genetics)) + (a.product ? badge(num(a.product) + ' ' + itemName(breed.produce),true) : '');
      const actions = button('Yemle','feed',a.id,{disabled:a.hunger>=99 || inventory(s,'feed')<1}) + button('Su ver','waterAnimal',a.id,{disabled:a.thirst>=99}) + button('Topla','collect',a.id,{disabled:!a.product}) + button('Muayene · 15 ₺','vet',a.id,{disabled:a.health>=99 || s.money<15}) + button('Eşleştir','breed',a.id,{disabled:!owned(s,'husbandry'),title:'Hayvan genetiği ve yetişkin bir eş gerekir.'});
      return card(name,description,condition,actions);
    })) : empty('Ağılın henüz boş. Hayvan al sekmesinden ilk hayvanını seçebilirsin.'));
  }

  function researchPage(s) {
    const cards = entries(catalog.research).map(([id,r]) => {
      const learned = owned(s,id);
      const prereq = !r.requires || owned(s,r.requires);
      const price = num(r.cost) + ' ₺';
      return card(r.name,r.description || '', learned ? badge('Öğrenildi',true) : note((prereq ? '' : 'Önce ' + (catalog.research[r.requires]?.name || r.requires) + ' · ') + price), learned ? '' : button('Araştır','research',id,{disabled:!prereq || s.money<r.cost}));
    });
    return pageHead(PAGE_NAMES.research,'Çiftliğinin üretim ve bakım olanaklarını geliştir.',s.money) + grid(cards);
  }

  function journalPage(s) {
    const current = tab || 'story';
    let content;
    if (current === 'story') {
      const next = storyQuests.find(q => !s.story.includes(q.id));
      content = list(storyQuests.map(q => {
        const done = s.story.includes(q.id), active = next?.id === q.id;
        const progress = Math.min(s.stats[q.stat] || 0,q.goal);
        return row(q.name, q.description + ' · ' + num(progress) + '/' + q.goal + ' · ' + num(q.reward) + ' ₺', done ? badge('Tamamlandı',true) : active ? button('Ödülü al','claimStory',q.id,{disabled:progress<q.goal,primary:progress>=q.goal}) : badge('Sıradaki görev'),'journal',active);
      }));
    } else if (current === 'skills') {
      content = grid(entries(SKILLS).map(([id,title]) => card(title, 'Seviye ' + Math.min(15,Math.floor(Math.sqrt((s.skills[id] || 0)/18))),note(num(s.skills[id] || 0) + ' deneyim puanı'))));
    } else {
      const contracts = currentContracts(s);
      content = list(contracts.map(c => {
        const have = inventory(s,c.item);
        const due = Math.max(0,c.expires-s.day);
        return row(c.name, num(Math.min(have,c.qty)) + '/' + num(c.qty) + ' ' + itemName(c.item) + ' · ' + (due ? num(due) + ' gün kaldı' : 'Son gün') + ' · Ödül ' + num(c.reward) + ' ₺', button('Teslim et','deliver',c.id,{disabled:have<c.qty,primary:have>=c.qty}),'journal');
      }));
      if (!contracts.length) content = empty('Bugünkü siparişleri tamamladın. Yeni işler için yarın defterine dön.');
    }
    return pageHead(PAGE_NAMES.journal,'Vadinin siparişleri ve çalışırken kazandığın beceriler.')
      + segments([['story','Çiftliğin hikâyesi'],['contracts','Siparişler'],['skills','Beceriler']],current) + content;
  }

  function financePage(s) {
    const records = s.stats;
    const workers=s.workers || 0, maximum=1+s.villageLevel;
    const insured=s.insured && s.policyUntil>=s.day;
    const insurance=row('Fırtına sigortası',insured ? 'Koruma dünya takviminde '+s.policyUntil+'. günün sonuna kadar sürer.' : '14 günlük teminat. Fırtınadan etkilenen açık parsel başına 8 ₺ tazminat.',insured ? badge('Poliçe etkin',true) : button('Poliçe al · 35 ₺','insure','',{disabled:s.money<35}),'farm');
    const staff=row('Çiftlik çalışanları',workers+'/'+maximum+' çalışan · Kişi başı günlük 8 ₺. Her sabah iki parseli sular, bir hayvana bakar.', button('İşe al · 35 ₺','hire','',{disabled:s.money<35 || workers>=maximum}) + (workers ? button('İşten çıkar','dismiss') : ''),'village');
    return pageHead(PAGE_NAMES.finance,'Çiftliğinin gelirleri, giderleri ve işletme seçenekleri.',s.money)
      + stats([[num(records.earned),'Toplam kazanç'],[num(records.spent),'Harcama'],[num(records.earned-records.spent),'Net hareket']])
      + list([insurance,staff,row('İşletme kredisi',s.debt ? 'Güncel borç ' + num(s.debt) + ' ₺ · Günlük faiz %0,5' : '250 ₺ · Günlük faiz %0,5', s.debt ? button('Borcu kapat','repay','',{disabled:s.money<s.debt}) : button('250 ₺ borç al','borrow'),'coin')]) + list([[records.harvested,'Toplanan mahsul'],[records.sold,'Satılan ürün'],[records.crafted,'Üretilen ürün'],[records.contracts,'Tamamlanan sipariş'],[records.fish,'Yakalanan balık']].map(([v,label]) => row(label,'',badge(num(v)),'finance')));
  }

  function homePage(s) {
    const env = envFor(s);
    return pageHead(PAGE_NAMES.home,'Çiftliğinin yeni gününe burada başlayabilirsin.')
      + stats([[env.time,'Saat'],[env.weather,'Hava'],['%' + num(s.stamina),'Dayanıklılık']])
      + list([row('Geceyi geçir','Sabaha kadar uyu. Mahsuller büyürken zaman ilerler.',button('Sabaha kadar uyu','sleep','',{primary:true}), 'home'),
        row('Arazi ve yapılar','Çiftliğine yeni tesisler ekle.',button('İnşaat defteri','nav','construction'),'construction'),
        row('Çiftlik araçları','Traktörün yakıt ve bakım durumunu kontrol et.',button('Aracı incele','tab','vehicle'),'workshop')])
      + ((tab === 'vehicle') ? vehicleStatus(s) : '');
  }
  function vehicleStatus(s) {
    if (!s.vehicles.length) return empty('Kayıtlı araç bulunmuyor.');
    const attachments={cultivator:'Kültivatör',seeder:'Ekim makinesi',harvester:'Hasat tablası',sprayer:'Sulayıcı'};
    return grid(s.vehicles.map((v,i)=>{
      const fill=Math.ceil((100-v.fuel)*.45), repair=Math.max(3,Math.ceil((100-v.condition)*.35/(owned(s,'engineering')?2:1))+3);
      const options=['tractor','heavyTractor'].includes(v.type) ? Object.keys(attachments) : [];
      const equipment=options.length ? '<div class="ev-tools"><label>Ekipman <select aria-label="Araç ekipmanı" data-field="attachment" data-id="'+esc(v.id)+'">' + options.map(id=>'<option value="'+esc(id)+'"'+(v.attachment===id?' selected':'')+(id!=='cultivator' && v.attachment!==id && !owned(s,'engineering')?' disabled':'')+'>'+esc(attachments[id] || id)+'</option>').join('')+'</select></label></div>' : '';
      const fuelCost=inventory(s,'fuel')>0?'1 biyoyakıt':num(fill)+' ₺';
      return card((catalog.vehicles?.[v.type]?.name || 'Traktör')+' '+(i+1),'Yakıt %'+num(v.fuel)+' · Kondisyon %'+num(v.condition),equipment,button('Yakıt · '+fuelCost,'refuel',v.id,{disabled:v.fuel>=99.9}) + button('Bakım · '+num(repair)+' ₺','repair',v.id,{disabled:s.money<repair}));
    }));
  }
  function villagePage(s) {
    const people = entries(catalog.npcs).sort((a,b) => Number(b[0]===selectedNpc)-Number(a[0]===selectedNpc));
    const level=s.villageLevel, cost=120+level*85, needs={wood:3+level,stone:2+level};
    return pageHead(PAGE_NAMES.village,'Komşularınla tanış, köyün gelişimine katkıda bulun.',s.money)
      + list([row('Köy gelişimi','Seviye ' + num(level) + ' · ' + num(cost) + ' ₺ · ' + materials(needs,s),button('Projeye katkı ver','village','',{disabled:s.money<cost || !hasMaterials(s,needs)}),'village')])
      + '<h3>Köy sakinleri</h3>' + list(people.map(([id,n]) => row(n.name,n.role + ' · Dostluk ' + num(s.relationships[id] || 0),button('Sohbet et','talk',id) + button('Hediye: '+itemName(n.likes),'gift',id,{disabled:s.giftDays[id]===s.day || !inventory(s,n.likes)}),'village')));
  }

  function outdoorPage(s,id) {
    const info = {
      water: ['Oltanı kıyıdan suya at. Mevsim ve hava, yakalayabileceğin balıkları etkiler.', 'Olta at', 'fish'],
      mine: ['Yapı ve üretim için madenden malzeme topla.', 'Madeni kaz', 'mine'],
      forest: ['Vadinin ormanında malzeme toplayabilirsin.', 'Ormanı araştır', 'forage'],
    }[id];
    return pageHead(PAGE_NAMES[id],info[0]) + stats([['%' + num(s.stamina),'Dayanıklılık'],[num(s.skills[id==='water'?'fish':'explore'] || 0),'Deneyim']])
      + button(info[1],info[2],'',{primary:true,icon:id});
  }

  function mapPage(s) {
    const spot = LOCATIONS.find(l => l.id === selectedSpot) || LOCATIONS[0];
    const player = s.player;
    const mapX = x => Math.min(486,Math.max(14,258 + x * 4.55));
    const mapY = z => Math.min(322,Math.max(13,167 + z * 4.55));
    const markers = LOCATIONS.map(loc => {
      const x = mapX(loc.x), y = mapY(loc.z);
      const labelLeft = loc.id === 'water';
      const above = ['market','pen'].includes(loc.id);
      const tx = labelLeft ? -8 : 8, ty = above ? -5 : 11;
      return '<g class="ev-map-pin" role="button" tabindex="0" aria-label="' + esc(loc.label) + '" aria-pressed="' + (loc.id === spot.id) + '" data-cmd="spot" data-id="' + loc.id + '" transform="translate(' + x + ' ' + y + ')"><circle r="11" fill="transparent"/><circle class="ev-map-point" r="' + (loc.id===spot.id ? '5.7' : '3.8') + '" fill="' + (loc.id===spot.id ? '#ae552a' : '#42634c') + '" stroke="#faf2d8" stroke-width="1.6"/><text x="' + tx + '" y="' + ty + '" text-anchor="' + (labelLeft ? 'end' : 'start') + '" style="font:600 8.5px Georgia,serif;fill:#314c39;paint-order:stroke;stroke:#e9ecd6;stroke-width:2.5px">' + esc(loc.label) + '</text></g>';
    }).join('');
    const rotation = -((player.yaw || 0) * 180 / Math.PI);
    const playerMark = '<g transform="translate(' + mapX(player.x) + ' ' + mapY(player.z) + ') rotate(' + rotation + ')"><circle r="6" fill="#e1ac63" fill-opacity=".45"/><path d="m0-6 4.6 10-4.6-2-4.6 2Z" fill="#b9522e" stroke="#fff4d3" stroke-width="1.2"/></g>';
    const dist = Math.round(Math.hypot(player.x-spot.x,player.z-spot.z));
    const atlas = '<div class="ev-atlas"><svg viewBox="0 0 500 335" role="group" aria-label="Etkileşimli vadi haritası"><defs><pattern id="ev-furrow" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><rect width="4" height="4" fill="#d4c896"/><path d="M1 0v4" stroke="#b5ae7b" stroke-width=".8"/></pattern><pattern id="ev-forest" width="13" height="12" patternUnits="userSpaceOnUse"><rect width="13" height="12" fill="#a9bc98"/><path d="m2 8 2-4 2 4m1-3 1.5-3 1.5 3" fill="none" stroke="#839a76" stroke-width=".9"/></pattern></defs><rect width="500" height="335" fill="#e2e6cc"/><path d="M0 5C79 55 56 106 114 129S131 182 92 225 91 296 57 335H0Z" fill="#c1cbb0"/><path d="M0 129c56 4 95 26 99 56s42 43 67 47-34 57-30 103H0Z" fill="url(#ev-forest)"/><path d="M255 0c-17 37-84 28-106 69S99 73 95 112C65 97 36 78 0 89V0Z" fill="#b2c09e"/><path d="M405 0c-52 52-29 67 11 96s10 86-14 123 10 84 41 116h57V0Z" fill="url(#ev-forest)"/><g fill="none" stroke="#8e9f7f" opacity=".55" stroke-width="1"><path d="M6 52c38 3 67 53 97 24s60-25 80-47S220 7 238 1M0 36c53 9 63 57 95 25s62-21 79-44M10 16c38 6 63 41 84 20s45-16 54-35M6 271c28 7 53 2 71-18s46-22 59-18M1 288c24 7 65 2 91-19s39-18 58-21M475 96c-18 41-22 64-31 94s-36 80-8 104m46-162c-10 20-12 52-23 80s-21 54-11 68"/></g><g fill="#84947b"><path d="m51 55 13-23 12 23-8-5-5 4-3-3Zm19 1 16-29 16 29-10-8-7 3-3-3Zm356-17 11-22 12 22-8-5-5 3-2-2Z"/></g><path d="M359-12c-22 37 5 56 3 80s-15 44-2 66c9 17 7 29 3 40s3 34 24 35 45-12 40-30-26-28-33-42c-9-20-4-30-12-44s-17-33-9-55L394-8Z" fill="#94b5b0" stroke="#789e97" stroke-width="1.3"/><path d="M391 201c-8 29-25 40-13 65s-8 49-17 76" fill="none" stroke="#94b5b0" stroke-width="10"/><g fill="url(#ev-furrow)" stroke="#c0b68c" stroke-width="1"><path d="m188 171 70-2 2 41-69 3Z"/><path d="m267 228 53-6 12 43-51 12Z"/><path d="m156 255 50-24 15 26-50 25Z"/><path d="m217 118 26 3-2 35-27-3Z"/></g><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M139 340c17-37 45-64 94-88s55-45 49-86-7-49-13-79-38-56-67-92M88 68l75 24 106-5 63 3 40 31M85 266l64-37 133-13 78-35m-90-75-8 43-89 63" stroke="#c6b58d" stroke-width="5"/><path d="M139 340c17-37 45-64 94-88s55-45 49-86-7-49-13-79-38-56-67-92M88 68l75 24 106-5 63 3 40 31M85 266l64-37 133-13 78-35m-90-75-8 43-89 63" stroke="#eee3bd" stroke-width="3.4"/></g><g fill="#ae9d7d" stroke="#958a70" stroke-width=".6"><path d="M246 47h10v9h-10Zm17 0h12v9h-12Zm-66 30h17v7h-17Zm112 4h10v8h-10Zm-4 125h10v11h-10Zm-151-9h15v8h-15Zm4-47h19v12h-19Z"/></g>' + markers + playerMark + '<g transform="translate(473 28)" fill="#52684e"><text y="-9" text-anchor="middle" style="font:8px Georgia,serif">K</text><path d="M0-5 4 8 0 5-4 8Z"/></g></svg></div>';
    return pageHead(PAGE_NAMES.map,'Bir konum seçerek mesafesini görebilir ve pusulana ekleyebilirsin.')
      + '<div class="ev-tools"><label>Hedef <select aria-label="Harita hedefi" data-field="spot">' + LOCATIONS.map(l => '<option value="' + l.id + '"' + (l.id===spot.id?' selected':'') + '>' + esc(l.label) + '</option>').join('') + '</select></label>' + badge(num(dist) + ' m') + (onTravel ? button('Yön işareti koy','waypoint',spot.id,{icon:'flag',primary:true}) : '') + '</div>' + atlas + '<div class="ev-map-key"><span class="ev-map-dot"></span> Konumun · ' + num(Math.round(player.x)) + ', ' + num(Math.round(player.z)) + '</div>';
  }

  function render(preserve = true) {
    if (shell.hidden) return;
    const s = getState();
    const scroll = preserve ? page.scrollTop : 0;
    const focus = shell.contains(document.activeElement) ? document.activeElement : null;
    const field = focus?.dataset.field;
    const cmd = focus?.dataset.cmd;
    const focusedId = focus?.dataset.id;
    const caret = field === 'search' ? [focus.selectionStart,focus.selectionEnd] : null;
    nav.innerHTML = (context ? [context,'divider',...NAV] : NAV).map(id => id==='divider' ? '<hr>' : '<button type="button" data-cmd="nav" data-id="' + id + '"' + (id===pageId?' aria-current="page"':'') + '>' + ico(id) + esc(PAGE_NAMES[id]) + '</button>').join('');
    shell.querySelector('.ev-book-date').innerHTML = ico('sun',14) + esc(dateText(s));
    const renderers = {
      inventory:invPage, farm:farmPage, journal:journalPage, map:mapPage, research:researchPage,
      finance:financePage, construction:buildPage, home:homePage, market:marketPage, workshop:workshopPage,
      pen:penPage, village:villagePage, water:outdoorPage, forest:outdoorPage, mine:outdoorPage,
    };
    page.innerHTML = renderers[pageId](s,pageId);
    const foot = shell.querySelector('.ev-book-foot');
    foot.firstElementChild.textContent = feedback || 'Çiftlik defteri';
    foot.firstElementChild.style.color = feedback && !feedbackOK ? 'var(--book-orange)' : '';
    foot.firstElementChild.setAttribute('aria-live','polite');
    if (preserve && (field || cmd)) {
      const controls = shell.querySelectorAll('[data-cmd],[data-field]');
      const replacement = Array.from(controls).find(el => field ? el.dataset.field === field : el.dataset.cmd===cmd && el.dataset.id===focusedId);
      if (replacement && !replacement.disabled) {
        replacement.focus({preventScroll:true});
        if (caret && replacement.setSelectionRange) replacement.setSelectionRange(...caret);
      }
    }
    page.scrollTop = scroll;
  }

  shell.addEventListener('click', event => {
    const el = event.target.closest('[data-cmd]');
    if (!el || el.disabled) return;
    const {cmd,id} = el.dataset;
    const state = getState();
    switch(cmd) {
      case 'close': close(); onClose?.(); break;
      case 'nav': navigate(id); break;
      case 'tab': tab=id; search=''; qty=1; filter=''; feedback=''; render(false); break;
      case 'spot': selectedSpot=id; render(); break;
      case 'waypoint': { const loc=LOCATIONS.find(l=>l.id===id); if(loc) onTravel?.({x:loc.x,z:loc.z,label:loc.label}); break; }
      case 'plot': { const index=state.plots.findIndex(p=>p.id===id); const p=state.plots[index]; if(p) onTravel?.({x:p.x,z:p.z,label:'Parsel '+(index+1)}); break; }
      case 'place': onPlace?.(id); break;
      default: {
        const vehicleId = (cmd==='refuel' || cmd==='repair') ? id : selectedVehicle || state.driving || state.vehicles[0]?.id;
        const result = onAction(cmd, {id, qty:cmd==='buy' || cmd==='sell' ? qty : 1, vehicleId});
        feedback = result?.message || '';
        feedbackOK = !!result?.ok;
        render();
      }
    }
  });
  shell.addEventListener('input', event => {
    if (event.target.dataset.field !== 'search') return;
    search=event.target.value;
    render();
  });
  shell.addEventListener('change', event => {
    const {value,dataset} = event.target;
    if (dataset.field === 'filter') filter=value;
    else if(dataset.field === 'qty') qty=Number(value);
    else if(dataset.field === 'spot') selectedSpot=value;
    else if(dataset.field === 'vehicle') selectedVehicle=value;
    else if(dataset.field === 'attachment') {
      const result=onAction('attachment',{vehicleId:dataset.id,attachment:value});
      feedback=result?.message || ''; feedbackOK=!!result?.ok;
    }
    else return;
    render();
  });
  shell.addEventListener('keydown', event => {
    const el=event.target;
    if(el.matches('.ev-map-pin') && (event.key==='Enter'||event.key===' ')) {
      event.preventDefault();
      selectedSpot=el.dataset.id;
      render();
      return;
    }
    if(event.key!=='Tab') return;
    const focusables = [...shell.querySelectorAll('button:not(:disabled),input,select,[tabindex="0"]')];
    const first=focusables[0], last=focusables.at(-1);
    if(event.shiftKey && (el===first || el===page)) { event.preventDefault(); last?.focus(); }
    else if(!event.shiftKey && el===last) { event.preventDefault(); first?.focus(); }
  });
  return {open, close, refresh:render, isOpen:()=>!shell.hidden};
}
