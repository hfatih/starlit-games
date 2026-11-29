export const RESOURCES = [
  { id: 'ore', label: 'Cevher', short: 'CV', icon: '⬡', color: '#b5a5ff', blueprint: 'Maden Sondası', unlock: 1, auto: 2, base: 35, output: 3, inputs: {}, desc: 'Asteroit yüzeyinden yıldız cevheri toplar.' },
  { id: 'alloy', label: 'Alaşım', short: 'AL', icon: '◈', color: '#ffc667', blueprint: 'Plazma Fırını', unlock: 3, auto: 4, base: 58, output: 2, inputs: { ore: 3 }, desc: 'Cevheri dayanıklı, hafif bir alaşıma dönüştürür.' },
  { id: 'cell', label: 'Enerji Hücresi', short: 'EH', icon: 'ϟ', color: '#72efbf', blueprint: 'Hücre Reaktörü', unlock: 7, auto: 8, base: 95, output: 2, inputs: { alloy: 2 }, desc: 'Alaşım kabuklarına sıkıştırılmış enerji depolar.' },
  { id: 'chip', label: 'Foton Çipi', short: 'FÇ', icon: '▧', color: '#81c4ff', blueprint: 'Foton Yazıcısı', unlock: 13, auto: 14, base: 148, output: 2, inputs: { alloy: 2, cell: 2 }, desc: 'Enerjiyle beslenen hassas optik devreler üretir.' },
  { id: 'star', label: 'Yıldız Çekirdeği', short: 'YÇ', icon: '✦', color: '#ff9fc4', blueprint: 'Yıldız Ocağı', unlock: 21, auto: 22, base: 230, output: 1, inputs: { cell: 2, chip: 2 }, desc: 'Foton çipleri ve hücrelerden yapay yıldızlar ateşler.' },
];
export const MAX_MACHINE = 12;
export const OFFLINE_CAP = 2 * 60 * 60;
export const SAVE_KEY = 'starlit.yildiz-fabrikasi.v1';
const STOCK_LIMIT = 1e9;
const GOODS = Object.fromEntries(RESOURCES.map(resource => [resource.id, resource]));
const EMPTY = Object.fromEntries(RESOURCES.map(resource => [resource.id, 0]));

const orders = [
  ['İlk Temas', 6], ['Saha Ekibi', 14], ['Ateşleme', 0, 4], ['Yörünge İskelesi', 18, 8], ['Dış Halkaya Açıl', 30, 12],
  ['İkmal Aracı', 44, 18], ['Enerji Hasadı', 0, 8, 4], ['Gece Vardiyası', 36, 14, 8], ['Kutup İstasyonu', 54, 20, 12], ['Yeni Kuşak', 76, 25, 16],
  ['Derin Saha', 90, 33, 20], ['Kapasite Sınaması', 110, 40, 26], ['Foton Atölyesi', 0, 18, 8, 4], ['Sinyal Ağı', 78, 33, 18, 8], ['Şafak Kuryesi', 100, 39, 26, 12],
  ['Yıldız Haritası', 128, 45, 34, 14], ['Dış Sistem', 135, 56, 42, 17], ['Dalgakıran', 156, 60, 48, 20], ['Halka Laboratuvarı', 175, 70, 52, 24], ['Karanlıkta İşaret', 182, 75, 60, 30],
  ['İlk Yıldız', 0, 32, 26, 12, 3], ['Kor Işığı', 99, 40, 28, 16, 5], ['Yapay Gündüz', 130, 45, 33, 20, 7], ['Işık Köprüsü', 152, 50, 38, 24, 9], ['Pulsar Düğümü', 180, 55, 43, 28, 11],
  ['Ay Limanı', 207, 62, 49, 33, 13], ['Kızıl Rota', 216, 68, 54, 36, 14], ['Sessiz Filo', 224, 74, 60, 40, 16], ['Gravite Halkası', 232, 79, 64, 44, 18], ['Güneş Atlası', 248, 86, 67, 48, 20],
  ['Horizon İskelesi', 275, 88, 72, 50, 23], ['Cüce Yıldız', 298, 98, 76, 53, 26], ['Altın Yörünge', 340, 102, 81, 56, 29], ['Eşik Geçişi', 362, 111, 85, 60, 32], ['Genişleme Probu', 400, 116, 90, 64, 35],
  ['Nebula Çekirdeği', 426, 123, 98, 70, 38], ['Kayıp Takımyıldız', 460, 132, 104, 74, 43], ['Yörünge Ağı', 510, 143, 111, 80, 48], ['Son Eşik', 540, 156, 119, 87, 54], ['Yıldız Fabrikası', 620, 180, 140, 100, 65],
];
const fromAmounts = numbers => Object.fromEntries(RESOURCES.flatMap(({ id }, i) => numbers[i] ? [[id, numbers[i]]] : []));
export const CONTRACTS = orders.map(([name, ...numbers], i) => ({ name, cost: fromAmounts(numbers), reward: 35 + i * 19 + Math.floor(i * i / 3) }));
export const PROJECT = [
  { name: 'İstasyon İskeleti', cost: { ore: 1200, alloy: 700, cell: 325, chip: 160, star: 100 }, reward: 2100 },
  { name: 'Yaşam Halkası', cost: { ore: 1500, alloy: 900, cell: 500, chip: 380, star: 185 }, reward: 4200 },
  { name: 'Sonsuz Fener', cost: { ore: 2200, alloy: 1200, cell: 790, chip: 520, star: 360 }, reward: 8000 },
];
export const TECH = [
  { id: 'laser', name: 'Çift Işın', level: 5, price: 150, desc: 'Her elle cevher toplamada 3 ek cevher.' },
  { id: 'batch', name: 'Hızlı El İşçiliği', level: 11, price: 375, desc: 'Elle üretirken bir işlem yerine iki işlem yapar.' },
  { id: 'overclock', name: 'Faz Sürücüsü', level: 18, price: 650, desc: 'Kurulu maden sondasının saniyelik üretimini %50 artırır.' },
  { id: 'recycling', name: 'Isı Geri Kazanımı', level: 25, price: 1100, desc: 'Fırında her işlem için 3 yerine 2 cevher kullanır.' },
  { id: 'parallel', name: 'Eş Zamanlı Kalıplar', level: 32, price: 1700, desc: 'Tüm kurulu işleme hatlarına saniyede 1 ek işlem kazandırır.' },
  { id: 'fusion', name: 'Çift Odak', level: 38, price: 2450, desc: 'Yıldız ocağı her işlemde 1 yerine 2 çekirdek üretir.' },
];

export function newGame(now = Date.now()) {
  return { stock: { ...EMPTY }, machine: { ...EMPTY }, active: Object.fromEntries(RESOURCES.map(({ id }) => [id, true])),
    completed: 0, credits: 0, trade: 0, project: 0, tech: [], reserve: true, collected: 0, seconds: 0, updated: now };
}

const int = (value, min, max) => Math.max(min, Math.min(max, Math.floor(Number(value) || 0)));

export function normalize(data, now = Date.now()) {
  const state = newGame(now);
  if (!data || typeof data !== 'object') return state;
  for (const { id } of RESOURCES) {
    state.stock[id] = int(data.stock?.[id], 0, STOCK_LIMIT);
    state.machine[id] = int(data.machine?.[id], 0, MAX_MACHINE);
    state.active[id] = data.active?.[id] !== false;
  }
  state.completed = int(data.completed, 0, CONTRACTS.length);
  state.credits = int(data.credits, 0, STOCK_LIMIT);
  state.collected = int(data.collected, 0, STOCK_LIMIT);
  state.seconds = int(data.seconds, 0, STOCK_LIMIT);
  state.trade = int(data.trade, 0, STOCK_LIMIT);
  state.project = state.completed === CONTRACTS.length ? int(data.project, 0, PROJECT.length) : 0;
  state.reserve = data.reserve !== false;
  state.updated = Number.isFinite(data.updated) ? int(data.updated, 0, now) : now;
  if (Array.isArray(data.tech)) state.tech = TECH.filter(tech => data.tech.includes(tech.id) && tech.level <= levelOf(state)).map(tech => tech.id);
  for (const item of RESOURCES) if (item.auto > levelOf(state)) state.machine[item.id] = 0;
  return state;
}

export const levelOf = state => Math.min(CONTRACTS.length, state.completed + 1);
export const hasTech = (state, id) => state.tech.includes(id);
export const currentOrder = state => CONTRACTS[state.completed] || PROJECT[state.project];
export const canPay = (state, cost) => Object.entries(cost).every(([id, amount]) => state.stock[id] >= amount);
const deduct = (state, cost) => Object.entries(cost).forEach(([id, amount]) => { state.stock[id] -= amount; });
function give(state, id, amount) { state.stock[id] = Math.min(STOCK_LIMIT, state.stock[id] + amount); }

export function recipe(state, id) {
  const item = GOODS[id];
  if (id === 'alloy' && hasTech(state, 'recycling')) return { ...item.inputs, ore: 2 };
  return item.inputs;
}
export function recipeOutput(state, id) {
  return GOODS[id].output + Number(id === 'star' && hasTech(state, 'fusion'));
}

export function manual(state, id) {
  const item = GOODS[id];
  if (!item || levelOf(state) < item.unlock) return 0;
  if (id === 'ore') {
    const amount = item.output + (hasTech(state, 'laser') ? 3 : 0);
    give(state, id, amount);
    state.collected = Math.min(STOCK_LIMIT, state.collected + amount);
    return amount;
  }
  const cost = recipe(state, id);
  const requested = hasTech(state, 'batch') ? 2 : 1;
  const runs = Math.min(requested, ...Object.entries(cost).map(([resource, qty]) => Math.floor(state.stock[resource] / qty)));
  if (!runs) return 0;
  for (const [resource, qty] of Object.entries(cost)) state.stock[resource] -= qty * runs;
  const amount = recipeOutput(state, id) * runs;
  give(state, id, amount);
  return amount;
}

export function machinePrice(state, id) {
  const line = GOODS[id];
  const current = state.machine[id];
  return Math.round(line.base * 1.53 ** current);
}
export function buyMachine(state, id) {
  const line = GOODS[id];
  if (!line || levelOf(state) < line.auto || state.machine[id] >= MAX_MACHINE) return false;
  const price = machinePrice(state, id);
  if (state.credits < price) return false;
  state.credits -= price;
  state.machine[id]++;
  return true;
}
export function buyTech(state, id) {
  const tech = TECH.find(entry => entry.id === id);
  if (!tech || hasTech(state, id) || levelOf(state) < tech.level || state.credits < tech.price) return false;
  state.credits -= tech.price;
  state.tech.push(id);
  return true;
}

export function rate(state, id) {
  const current = state.machine[id];
  if (!current) return 0;
  if (id === 'ore') {
    const base = 5 * current + 2 * (current - 1);
    return hasTech(state, 'overclock') ? Math.floor(base * 1.5) : base;
  }
  return current + Number(hasTech(state, 'parallel'));
}

export function runTick(state) {
  const protectedStock = state.reserve ? currentOrder(state)?.cost : null;
  for (const { id } of RESOURCES) {
    if (!state.active[id]) continue;
    const maximum = rate(state, id);
    if (!maximum) continue;
    if (id === 'ore') {
      give(state, id, maximum);
      continue;
    }
    const cost = recipe(state, id);
    const runs = Math.min(maximum, ...Object.entries(cost).map(([key, count]) => {
      const reserve = protectedStock?.[key] || 0;
      return Math.floor(Math.max(0, state.stock[key] - reserve) / count);
    }));
    if (!runs) continue;
    for (const [key, count] of Object.entries(cost)) state.stock[key] -= count * runs;
    give(state, id, recipeOutput(state, id) * runs);
  }
  state.seconds = Math.min(STOCK_LIMIT, state.seconds + 1);
}

export function advance(state, now = Date.now()) {
  const elapsed = Math.min(OFFLINE_CAP, Math.floor((now - state.updated) / 1000));
  if (elapsed < 1) return 0;
  for (let i = 0; i < elapsed; i++) runTick(state);
  state.updated = now - ((now - state.updated) % 1000);
  return elapsed;
}

export function deliver(state) {
  const order = currentOrder(state);
  if (!order || !canPay(state, order.cost)) return null;
  deduct(state, order.cost);
  state.credits = Math.min(STOCK_LIMIT, state.credits + order.reward);
  if (state.completed < CONTRACTS.length) state.completed++;
  else state.project++;
  return order;
}

export function tradeOrder(state) {
  const unlocked = RESOURCES.filter(item => item.unlock <= levelOf(state));
  const index = state.trade % unlocked.length;
  const item = unlocked[index];
  const amount = (state.completed + (index + 1) * 4 + 8) * (index === 0 ? 2 : 1);
  const reward = Math.ceil(amount * (index + 1) ** 1.68 * 1.7);
  return { name: 'Serbest Pazar', cost: { [item.id]: amount }, reward };
}
export function deliverTrade(state) {
  if (levelOf(state) < 6) return null;
  const order = tradeOrder(state);
  if (!canPay(state, order.cost)) return null;
  deduct(state, order.cost);
  state.credits = Math.min(STOCK_LIMIT, state.credits + order.reward);
  state.trade++;
  return order;
}
