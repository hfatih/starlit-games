export const MAX_LEVEL = 60;
export const MAX_PRESTIGE = 99;

export const ZONES = [
  {
    id: 'ciy',
    name: 'Çiy Adası',
    description: 'Bulut eteklerindeki ilk ocak. Açık teraslarda Ay Taşı damarı bol.',
    unlockLevel: 1,
    ores: [
      { id: 'ay-tasi', name: 'Ay Taşı', color: '#c1e6eb', hp: 4, value: 6, xp: 9, rarity: 'common' },
      { id: 'gunes-bakiri', name: 'Güneş Bakırı', color: '#f5a565', hp: 8, value: 15, xp: 18, rarity: 'uncommon' },
      { id: 'ciy-kuvarsi', name: 'Çiy Kuvarsı', color: '#b98bff', hp: 15, value: 32, xp: 34, rarity: 'rare', rare: true },
    ],
  },
  {
    id: 'ruzgar',
    name: 'Rüzgâr Sırtı',
    description: 'Sırtın yamaçları esintide parlıyor. Sert cevher için kazmanı güçlendir.',
    unlockLevel: 11,
    ores: [
      { id: 'yel-demiri', name: 'Yel Demiri', color: '#a4b8f2', hp: 14, value: 24, xp: 30, rarity: 'common' },
      { id: 'gok-yesimi', name: 'Gök Yeşimi', color: '#6ef4ad', hp: 23, value: 50, xp: 52, rarity: 'uncommon' },
      { id: 'firtina-minesi', name: 'Fırtına Minesi', color: '#ffdc75', hp: 34, value: 104, xp: 90, rarity: 'rare', rare: true },
    ],
  },
  {
    id: 'kehribar',
    name: 'Kehribar Mağarası',
    description: 'İç teraslara sızan ışık, eski ağaçların taşlaşmış reçinesini aydınlatıyor.',
    unlockLevel: 21,
    ores: [
      { id: 'bal-kalsiti', name: 'Bal Kalsiti', color: '#ffc56f', hp: 29, value: 82, xp: 94, rarity: 'common' },
      { id: 'magara-safiri', name: 'Mağara Safiri', color: '#65b9ff', hp: 45, value: 170, xp: 158, rarity: 'uncommon' },
      { id: 'antik-kehribar', name: 'Antik Kehribar', color: '#ff9152', hp: 68, value: 340, xp: 280, rarity: 'rare', rare: true },
    ],
  },
  {
    id: 'buz',
    name: 'Kutup Buzluğu',
    description: 'Kutup ışıklarının altında yarı saydam damarlar buzun yüzeyine çıkıyor.',
    unlockLevel: 31,
    ores: [
      { id: 'ayaz-cami', name: 'Ayaz Camı', color: '#84f1f8', hp: 53, value: 245, xp: 270, rarity: 'common' },
      { id: 'mor-florit', name: 'Mor Florit', color: '#b097ff', hp: 83, value: 510, xp: 470, rarity: 'uncommon' },
      { id: 'kuzey-prizmasi', name: 'Kuzey Prizması', color: '#88ffe2', hp: 120, value: 960, xp: 750, rarity: 'rare', rare: true },
    ],
  },
  {
    id: 'volkan',
    name: 'Volkan Halkası',
    description: 'Kızgın damarlar volkanın yamaçlarından lav taşına doğru uzanıyor.',
    unlockLevel: 41,
    ores: [
      { id: 'kor-obsidyen', name: 'Kor Obsidyeni', color: '#b87798', hp: 93, value: 730, xp: 750, rarity: 'common' },
      { id: 'lav-opali', name: 'Lav Opali', color: '#ff793e', hp: 141, value: 1390, xp: 1260, rarity: 'uncommon' },
      { id: 'ates-yakutu', name: 'Ateş Yakutu', color: '#ff496d', hp: 210, value: 2620, xp: 1980, rarity: 'rare', rare: true },
    ],
  },
  {
    id: 'yildiz',
    name: 'Yıldız Tacı',
    description: 'En yüksek adada göktaşı damarları var. Çok nadiren bir Nova Parçası ortaya çıkar.',
    unlockLevel: 51,
    ores: [
      { id: 'gok-demiri', name: 'Gök Demiri', color: '#8499fb', hp: 158, value: 1960, xp: 1900, rarity: 'common' },
      { id: 'yildiz-zumrudu', name: 'Yıldız Zümrüdü', color: '#70ffe8', hp: 244, value: 3590, xp: 3150, rarity: 'uncommon' },
      { id: 'samanyolu-elmasi', name: 'Samanyolu Elması', color: '#d496ff', hp: 350, value: 6780, xp: 5050, rarity: 'rare', rare: true },
      { id: 'nova-parcasi', name: 'Nova Parçası', color: '#fff2aa', hp: 540, value: 12750, xp: 8800, rarity: 'legendary', rare: true },
    ],
  },
];

export const ORES = ZONES.flatMap((zone, zoneIndex) =>
  zone.ores.map(ore => ({ ...ore, zoneIndex })));
const oreById = new Map(ORES.map(ore => [ore.id, ore]));

export const UPGRADES = {
  pickaxe: { name: 'Kazma', description: 'Her darbede cevheri daha çok aşındırır.', max: 30, base: 45, growth: 1.43, step: 18 },
  bag: { name: 'Çanta', description: 'Satışa dönmeden önce daha çok cevher taşır.', max: 24, base: 36, growth: 1.58, step: 18 },
  speed: { name: 'Botlar', description: 'Adalarda ve teraslarda daha hızlı ilerlemeni sağlar.', max: 14, base: 58, growth: 1.73, step: 42 },
};

export const MILESTONES = [
  { level: 5, name: 'Çırak Madenci', coins: 68 },
  { level: 11, name: 'Rüzgâr Sırtı açıldı', coins: 185 },
  { level: 15, name: 'Damar Ustası', coins: 410 },
  { level: 21, name: 'Kehribar Mağarası açıldı', coins: 940 },
  { level: 25, name: 'Kehribar Koleksiyoncusu', coins: 1550 },
  { level: 31, name: 'Kutup Buzluğu açıldı', coins: 3100 },
  { level: 35, name: 'Ayaz Kâşifi', coins: 4700 },
  { level: 41, name: 'Volkan Halkası açıldı', coins: 9200 },
  { level: 45, name: 'Kor Kazması', coins: 14200 },
  { level: 51, name: 'Yıldız Tacı açıldı', coins: 25700 },
  { level: 55, name: 'Göktaşı Koleksiyoncusu', coins: 41500 },
  { level: 60, name: 'Bulut Madeni Ustası', coins: 78000 },
];

const contractTasks = [
  { ore: 0, count: 7, title: 'Atölyeye Teslimat' },
  { ore: 1, count: 5, title: 'Usta İşi' },
  { ore: 0, count: 10, title: 'Kargo Hazırlığı' },
  { ore: 2, count: 4, title: 'Nadir Numune' },
  { ore: 1, count: 7, title: 'Atölye Stoğu' },
  { ore: 0, count: 8, title: 'Terasta Toplama' },
  { ore: 2, count: 5, title: 'Koleksiyoncu Siparişi' },
  { ore: 1, count: 6, title: 'İskele Siparişi' },
];

const maxTotal = 1_000_000_000_000;
const upgradeKeys = Object.keys(UPGRADES);

function int(value, lo, hi) {
  const parsed = typeof value === 'number' || typeof value === 'string' ? Number(value) : NaN;
  return Number.isFinite(parsed) ? Math.min(hi, Math.max(lo, Math.floor(parsed))) : lo;
}

export function xpTarget(level) {
  if (level >= MAX_LEVEL) return 0;
  return Math.round((88 + level * 16) * 1.06 ** (level - 1));
}

export function freshSave() {
  return {
    version: 1,
    level: 1,
    xp: 0,
    coins: 0,
    prestige: 0,
    inventory: {},
    upgrades: { pickaxe: 0, bag: 0, speed: 0 },
    contracts: ZONES.map(() => ({ cycle: 0, progress: 0 })),
    stats: { mined: 0, sold: 0, earned: 0, contracts: 0 },
  };
}

export function normalizeSave(input) {
  const state = freshSave();
  if (!input || typeof input !== 'object') return state;
  state.level = int(input.level, 1, MAX_LEVEL);
  state.prestige = int(input.prestige, 0, MAX_PRESTIGE);
  state.coins = int(input.coins, 0, maxTotal);
  state.xp = int(input.xp, 0, Math.max(0, xpTarget(state.level) - 1));

  for (const kind of upgradeKeys) {
    state.upgrades[kind] = int(input.upgrades?.[kind], 0, UPGRADES[kind].max);
  }
  for (const key of Object.keys(state.stats)) {
    state.stats[key] = int(input.stats?.[key], 0, maxTotal);
  }

  let room = capacity(state);
  for (const ore of ORES) {
    if (!zoneUnlocked(state, ore.zoneIndex)) break;
    const quantity = int(input.inventory?.[ore.id], 0, room);
    if (quantity > 0) state.inventory[ore.id] = quantity;
    room -= quantity;
    if (!room) break;
  }

  for (const [zoneIndex, entry] of state.contracts.entries()) {
    if (!zoneUnlocked(state, zoneIndex)) break;
    const previous = input.contracts?.[zoneIndex];
    entry.cycle = int(previous?.cycle, 0, maxTotal);
    entry.progress = int(previous?.progress, 0, contractFor(state, zoneIndex).count);
  }

  return state;
}

export function prestigeBonuses(state) {
  const rank = state.prestige;
  return {
    coins: 1 + rank * 0.12,
    xp: 1 + rank * 0.10,
    power: 1 + rank * 0.12,
    speed: 1 + Math.min(12, rank) * 0.035,
    capacity: 2 * rank,
  };
}

export function capacity(state) {
  const rank = state.upgrades.bag;
  return 12 + Math.round(rank * 4 + rank ** 1.58 * 2.25) + prestigeBonuses(state).capacity;
}

export function minePower(state) {
  const rank = state.upgrades.pickaxe;
  return Math.round((2 * 1.175 ** rank + rank * 0.80) * prestigeBonuses(state).power);
}

export function moveSpeed(state) {
  return (7.5 + state.upgrades.speed * 0.58) * prestigeBonuses(state).speed;
}

export function zoneUnlocked(state, zone) {
  const region = Number.isInteger(zone) ? ZONES[zone] :
    ZONES.find(entry => entry === zone || entry.id === (zone?.id ?? zone));
  return Boolean(region && state.level >= region.unlockLevel);
}

function highestZone(state) {
  return ZONES.findLastIndex(zone => state.level >= zone.unlockLevel);
}

function bagContents(state) {
  let used = 0;
  let rawValue = 0;
  for (const [id, quantity] of Object.entries(state.inventory)) {
    const ore = oreById.get(id);
    if (!ore) continue;
    used += quantity;
    rawValue += ore.value * quantity;
  }
  return { used, sellValue: Math.round(rawValue * prestigeBonuses(state).coins) };
}

export function metrics(state) {
  return {
    ...bagContents(state),
    capacity: capacity(state),
    power: minePower(state),
    speed: moveSpeed(state),
    xpTarget: xpTarget(state.level),
    highestZone: highestZone(state),
    nextMilestone: MILESTONES.find(milestone => milestone.level > state.level) ?? null,
    bonuses: prestigeBonuses(state),
  };
}

export function contractFor(state, zoneIndex = highestZone(state)) {
  const zone = ZONES[zoneIndex];
  const entry = state.contracts[zoneIndex];
  if (!zone || !entry) return null;
  const task = contractTasks[entry.cycle % contractTasks.length];
  const ore = zone.ores[task.ore];
  const count = task.count + Math.floor(zoneIndex / 2);
  const bonus = prestigeBonuses(state);
  return {
    id: zone.id + '-' + entry.cycle,
    title: task.title,
    description: zone.name + ' bölgesinde ' + count + ' ' + ore.name + ' çıkar.',
    zoneIndex,
    oreId: ore.id,
    oreName: ore.name,
    count,
    progress: Math.min(entry.progress, count),
    coins: Math.round((ore.value * count * 0.52 + zoneIndex * 7 + 16) * bonus.coins),
    xp: Math.round(ore.xp * count * 0.46 * bonus.xp),
    ready: entry.progress >= count && zoneUnlocked(state, zoneIndex),
    cycle: entry.cycle,
  };
}

function earned(state, coins) {
  state.coins = Math.min(maxTotal, state.coins + coins);
  state.stats.earned = Math.min(maxTotal, state.stats.earned + coins);
}

function progress(state, reward) {
  const before = state.level;
  const milestones = [];
  let xp = state.level < MAX_LEVEL ? reward : 0;
  state.xp += xp;
  while (state.level < MAX_LEVEL && state.xp >= xpTarget(state.level)) {
    state.xp -= xpTarget(state.level);
    state.level++;
    const milestone = MILESTONES.find(entry => entry.level === state.level);
    if (milestone) {
      const coins = Math.round(milestone.coins * prestigeBonuses(state).coins);
      earned(state, coins);
      milestones.push({ ...milestone, coins });
    }
  }
  if (state.level >= MAX_LEVEL) {
    xp -= state.xp;
    state.xp = 0;
  }
  return { xp, level: state.level, levelsGained: state.level - before, milestones };
}

export function mine(state, oreId) {
  const ore = oreById.get(oreId);
  if (!ore) return { ok: false, reason: 'unknownOre' };
  if (!zoneUnlocked(state, ore.zoneIndex)) return { ok: false, reason: 'locked' };
  if (bagContents(state).used >= capacity(state)) return { ok: false, reason: 'bagFull' };

  state.inventory[ore.id] = (state.inventory[ore.id] ?? 0) + 1;
  state.stats.mined = Math.min(maxTotal, state.stats.mined + 1);
  const contract = contractFor(state, ore.zoneIndex);
  const entry = state.contracts[ore.zoneIndex];
  if (contract.oreId === ore.id) entry.progress = Math.min(contract.count, entry.progress + 1);
  return {
    ok: true,
    ore,
    quantity: 1,
    ...progress(state, Math.round(ore.xp * prestigeBonuses(state).xp)),
    contractProgress: entry.progress,
  };
}

export function sell(state) {
  const { used, sellValue } = bagContents(state);
  if (!used) return { ok: false, reason: 'emptyBag' };
  state.inventory = {};
  state.stats.sold = Math.min(maxTotal, state.stats.sold + used);
  earned(state, sellValue);
  return { ok: true, coins: sellValue, quantity: used };
}

export function upgradeCost(state, kind) {
  if (!Object.hasOwn(UPGRADES, kind)) return 0;
  const { max, base, growth, step } = UPGRADES[kind];
  const rank = state.upgrades[kind];
  return rank < max ? Math.round(base * growth ** rank + step * rank) : 0;
}

export function upgrade(state, kind) {
  if (!Object.hasOwn(UPGRADES, kind)) return { ok: false, reason: 'unknownUpgrade' };
  if (state.upgrades[kind] >= UPGRADES[kind].max) return { ok: false, reason: 'maxRank' };
  const cost = upgradeCost(state, kind);
  if (state.coins < cost) return { ok: false, reason: 'coins', cost };
  state.coins -= cost;
  state.upgrades[kind]++;
  return { ok: true, kind, rank: state.upgrades[kind], cost };
}

export function claimContract(state, zoneIndex = highestZone(state)) {
  if (!Number.isInteger(zoneIndex) || !zoneUnlocked(state, zoneIndex)) return { ok: false, reason: 'locked' };
  const contract = contractFor(state, zoneIndex);
  if (!contract.ready) return { ok: false, reason: 'incomplete' };
  const entry = state.contracts[zoneIndex];
  entry.cycle = (entry.cycle + 1) % maxTotal;
  entry.progress = 0;
  state.stats.contracts = Math.min(maxTotal, state.stats.contracts + 1);
  earned(state, contract.coins);
  return { ok: true, contract, coins: contract.coins, ...progress(state, contract.xp) };
}

export function prestige(state) {
  if (state.level < MAX_LEVEL) return { ok: false, reason: 'maxLevelRequired' };
  if (state.prestige >= MAX_PRESTIGE) return { ok: false, reason: 'maxPrestige' };
  const rank = state.prestige + 1;
  const stats = state.stats;
  Object.assign(state, freshSave(), { prestige: rank, stats });
  return { ok: true, prestige: rank, bonuses: prestigeBonuses(state) };
}
