// Board rows run north to south. A port is one of four bits, clockwise from north.
const directions = [
  { bit: 1, opposite: 4, row: -1, column: 0 },
  { bit: 2, opposite: 8, row: 0, column: 1 },
  { bit: 4, opposite: 1, row: 1, column: 0 },
  { bit: 8, opposite: 2, row: 0, column: -1 },
];

const baseMasks = {
  empty: 0, straight: 5, bend: 3, tee: 11, cross: 15,
  spring: 2, flower: 2, rock: 0,
};

export function maskFor(type, rotation = 0) {
  const mask = baseMasks[type] ?? 0;
  const turns = rotation & 3;
  return ((mask << turns) | (mask >> (4 - turns))) & 15;
}

function adjacent(index, direction, size) {
  const row = Math.floor(index / size) + direction.row;
  const column = (index % size) + direction.column;
  return row >= 0 && row < size && column >= 0 && column < size ? row * size + column : -1;
}

export function evaluate(level, rotations) {
  const { tiles, size } = level;
  const masks = tiles.map((tile, index) =>
    maskFor(tile.type, tile.fixed ? tile.rotation : (rotations?.[index] ?? tile.rotation)));
  const wet = new Set();
  const pending = [];
  const leaks = [];
  let flowers = 0;
  let total = 0;

  for (let index = 0; index < tiles.length; index++) {
    if (tiles[index].type === 'flower') total++;
    if (tiles[index].type === 'spring') {
      wet.add(index);
      pending.push(index);
    }
  }

  for (let cursor = 0; cursor < pending.length; cursor++) {
    const index = pending[cursor];
    if (tiles[index].type === 'flower') flowers++;
    for (const direction of directions) {
      if (!(masks[index] & direction.bit)) continue;
      const next = adjacent(index, direction, size);
      if (next < 0 || !(masks[next] & direction.opposite)) {
        leaks.push({ index, dir: direction.bit });
      } else if (!wet.has(next)) {
        wet.add(next);
        pending.push(next);
      }
    }
  }

  return { wet, flowers, total, leaks, solved: total > 0 && flowers === total && leaks.length === 0 };
}

const campaign = [
  {
    name: 'İlk Damla',
    description: 'Küçük bir pınar ve tek bir tomurcuk. Suyu iki köşeden geçir.',
    size: 3, seed: 31, par: 2,
    paths: [[[1, 0], [1, 1], [0, 1], [0, 2]]],
    springs: [[1, 0]], flowers: [[0, 2]], rocks: [[2, 2]],
  },
  {
    name: 'Taşlı Kıyı',
    description: 'Düz kanalları kıyı boyunca hizala, taşın ardından bahçeye dön.',
    size: 4, seed: 109, par: 4,
    paths: [[[2, 0], [2, 2], [0, 2], [0, 3]]],
    springs: [[2, 0]], flowers: [[0, 3]],
    rocks: [[1, 1], [3, 2], [3, 3]],
  },
  {
    name: 'Çifte Tomurcuk',
    description: 'Üç kollu kavşak bir pınarın suyunu iki tomurcuğa paylaştırıyor.',
    size: 4, seed: 45, par: 6,
    paths: [
      [[3, 1], [0, 1]],
      [[1, 1], [1, 2], [2, 2], [2, 3]],
    ],
    springs: [[3, 1]], flowers: [[0, 1], [2, 3]],
    rocks: [[0, 3], [2, 0], [3, 3]],
  },
  {
    name: 'Yosun Halkası',
    description: 'Yosunlu avlunun çevresindeki halkayı tamamla. Su açık bir uç bulmasın.',
    size: 5, seed: 19, par: 9,
    paths: [
      [[1, 1], [1, 3], [3, 3], [3, 1], [1, 1]],
      [[2, 0], [2, 1]], [[2, 3], [2, 4]], [[1, 2], [0, 2]],
    ],
    springs: [[2, 0]], flowers: [[2, 4], [0, 2]],
    rocks: [[0, 0], [0, 4], [2, 2], [4, 1], [4, 4]],
  },
  {
    name: 'Dört Yol Ağzı',
    description: 'Ortadaki dört yönlü taş, bahçenin üç köşesine uzanan kanalları birleştiriyor.',
    size: 5, seed: 203, par: 12,
    paths: [
      [[4, 2], [0, 2], [0, 4]],
      [[2, 2], [2, 1], [1, 1], [1, 0]],
      [[2, 2], [2, 3], [3, 3], [3, 4]],
    ],
    springs: [[4, 2]], flowers: [[0, 4], [1, 0], [3, 4]],
    rocks: [[0, 0], [3, 1], [4, 0], [4, 4]],
  },
  {
    name: 'İkiz Pınarlar',
    description: 'Alt taraftaki iki pınar aynı kanal ağına karışıyor. Her iki kaynağı da izle.',
    size: 5, seed: 13, par: 13,
    paths: [
      [[3, 0], [3, 2], [0, 2], [0, 0], [1, 0]], [[3, 2], [3, 4]],
      [[4, 4], [4, 3], [2, 3], [2, 4]], [[2, 3], [2, 2]],
    ],
    springs: [[3, 0], [4, 4]], flowers: [[1, 0], [3, 4], [2, 4]],
    rocks: [[0, 4], [1, 3], [4, 0]],
  },
  {
    name: 'İki Teras',
    description: 'İki ayrı teras kendi pınarından su alıyor. Her terasın iki tomurcuğunu açtır.',
    size: 6, seed: 34, par: 16,
    paths: [
      [[5, 0], [3, 0], [3, 2], [1, 2], [1, 0], [0, 0]],
      [[1, 1], [0, 1]],
      [[5, 5], [5, 3], [3, 3], [3, 5], [1, 5], [1, 4], [0, 4]],
      [[3, 4], [2, 4]],
    ],
    springs: [[5, 0], [5, 5]], flowers: [[0, 0], [0, 1], [0, 4], [2, 4]],
    rocks: [[0, 2], [0, 5], [2, 0], [2, 3], [4, 1], [4, 4], [5, 2]],
    locked: [[3, 1], [3, 5]],
  },
  {
    name: 'Yankılı Avlu',
    description: 'Avlunun ortasından geçen kanallar dış halkaya bağlanıyor. Dört çıkışı da takip et.',
    size: 6, seed: 188, par: 21,
    paths: [
      [[1, 1], [1, 4], [4, 4], [4, 1], [1, 1]],
      [[3, 1], [3, 4]], [[3, 2], [0, 2]], [[5, 1], [4, 1]],
      [[2, 4], [2, 5]], [[4, 3], [5, 3]], [[2, 1], [2, 0]],
    ],
    springs: [[5, 1]], flowers: [[0, 2], [2, 5], [5, 3], [2, 0]],
    rocks: [[0, 0], [0, 5], [5, 5], [2, 3], [4, 0]],
    locked: [[3, 3], [4, 1]],
  },
  {
    name: 'Çan Çiçeği Meydanı',
    description: 'İki pınar meydanın karşı köşelerinde. İç geçitler beş tomurcuğa su taşıyor.',
    size: 7, seed: 906, par: 24,
    paths: [
      [[1, 1], [1, 5], [5, 5], [5, 1], [1, 1]],
      [[3, 1], [3, 5]], [[1, 3], [5, 3]],
      [[6, 1], [5, 1]], [[0, 5], [1, 5]], [[0, 2], [1, 2]],
      [[4, 0], [4, 1]], [[5, 4], [6, 4]], [[3, 5], [3, 6]], [[2, 3], [2, 4]],
    ],
    springs: [[6, 1], [0, 5]], flowers: [[0, 2], [4, 0], [6, 4], [3, 6], [2, 4]],
    rocks: [[0, 0], [0, 6], [2, 2], [4, 4], [5, 0], [6, 6]],
    locked: [[1, 3], [5, 3], [4, 5]],
  },
  {
    name: 'Üç Avlu',
    description: 'Yan yana dizilen avlular bazı kanalları ortak kullanıyor. Ortadaki kavşaklara dikkat et.',
    size: 7, seed: 642, par: 27,
    paths: [
      [[1, 1], [1, 3], [4, 3], [4, 1], [1, 1]],
      [[2, 3], [2, 5], [5, 5], [5, 3], [2, 3]],
      [[0, 3], [0, 5], [2, 5], [2, 3], [0, 3]],
      [[4, 3], [4, 5]], [[2, 1], [2, 3]],
      [[6, 1], [4, 1]], [[1, 1], [1, 0]], [[4, 1], [4, 0]],
      [[0, 5], [0, 6]], [[3, 5], [3, 6]], [[5, 4], [6, 4]],
    ],
    springs: [[6, 1]], flowers: [[1, 0], [4, 0], [0, 6], [3, 6], [6, 4]],
    rocks: [[0, 0], [0, 2], [1, 4], [3, 0], [5, 0], [6, 6]],
    locked: [[4, 2], [5, 5], [2, 4]],
  },
  {
    name: 'Ay Taşı Havuzu',
    description: 'Havuzun çevresindeki terasları birbirine bağla. Güneydeki pınar da ağın bir parçası.',
    size: 8, seed: 810, par: 33,
    paths: [
      [[1, 1], [1, 4], [4, 4], [4, 1], [1, 1]],
      [[2, 4], [2, 6], [6, 6], [6, 4], [2, 4]],
      [[4, 1], [6, 1], [6, 4]], [[1, 2], [6, 2]], [[4, 4], [4, 6]],
      [[0, 1], [1, 1]], [[7, 6], [6, 6]], [[2, 1], [2, 0]], [[6, 1], [7, 1]],
      [[5, 2], [5, 3]], [[2, 6], [2, 7]], [[4, 6], [4, 7]], [[1, 4], [0, 4]],
    ],
    springs: [[0, 1], [7, 6]], flowers: [[2, 0], [7, 1], [5, 3], [2, 7], [4, 7], [0, 4]],
    rocks: [[0, 0], [0, 2], [0, 7], [3, 3], [3, 7], [5, 7], [7, 0], [7, 3]],
    locked: [[1, 4], [5, 4], [4, 5], [3, 1]],
  },
  {
    name: 'Yağmur Bahçesi',
    description: 'Bahçenin tamamı uyandı. Birbirini kesen yolları yedi tomurcuğa ulaştır.',
    size: 8, seed: 1024, par: 43,
    paths: [
      [[1, 1], [1, 6], [6, 6], [6, 1], [1, 1]],
      [[2, 1], [2, 4], [3, 4], [3, 6]], [[5, 1], [5, 3], [4, 3], [4, 6]],
      [[1, 2], [6, 2]], [[1, 5], [6, 5]], [[3, 2], [3, 4]], [[5, 3], [5, 5]],
      [[0, 1], [1, 1]], [[7, 6], [6, 6]], [[1, 4], [0, 4]], [[2, 6], [2, 7]],
      [[4, 1], [4, 0]], [[4, 6], [4, 7]], [[6, 4], [7, 4]], [[6, 2], [7, 2]], [[1, 1], [1, 0]],
    ],
    springs: [[0, 1], [7, 6]], flowers: [[0, 4], [2, 7], [4, 0], [4, 7], [7, 4], [7, 2], [1, 0]],
    rocks: [[0, 0], [0, 6], [0, 7], [2, 0], [3, 7], [5, 0], [6, 7], [7, 0], [7, 7]],
    locked: [[2, 5], [5, 4], [3, 1], [6, 5]],
  },
];

const solutions = new WeakMap();

function boardFromRoutes({ name, description, size, seed, par, paths, springs, flowers, rocks, locked = [] }) {
  const indexOf = ([row, column]) => row * size + column;
  const springIndices = new Set(springs.map(indexOf));
  const flowerIndices = new Set(flowers.map(indexOf));
  const rockIndices = new Set(rocks.map(indexOf));
  const lockedIndices = new Set(locked.map(indexOf));
  const ports = Array(size * size).fill(0);

  for (const path of paths) {
    for (let step = 1; step < path.length; step++) {
      let [row, column] = path[step - 1];
      const [endRow, endColumn] = path[step];
      if (row !== endRow && column !== endColumn) throw new Error('Diagonal route in ' + name);
      const direction = directions.find(d => d.row === Math.sign(endRow - row) &&
        d.column === Math.sign(endColumn - column));
      while (row !== endRow || column !== endColumn) {
        ports[indexOf([row, column])] |= direction.bit;
        row += direction.row;
        column += direction.column;
        ports[indexOf([row, column])] |= direction.opposite;
      }
    }
  }

  const tiles = ports.map((portMask, i) => {
    let type = 'empty';
    const degree = directions.filter(direction => portMask & direction.bit).length;
    if (springIndices.has(i)) type = 'spring';
    else if (flowerIndices.has(i)) type = 'flower';
    else if (rockIndices.has(i)) type = 'rock';
    else if (degree === 4) type = 'cross';
    else if (degree === 3) type = 'tee';
    else if (degree === 2) type = portMask === 5 || portMask === 10 ? 'straight' : 'bend';

    const rotation = [0, 1, 2, 3].find(turns => maskFor(type, turns) === portMask);
    if (rotation === undefined) throw new Error('Invalid port mask in ' + name + ' at ' + i);

    const variable = type === 'straight' || type === 'bend' || type === 'tee';
    return { type, rotation, fixed: !variable || lockedIndices.has(i) };
  });
  const level = { name, description, size, tiles, par };
  const targetRotations = tiles.map(tile => tile.rotation);
  const authored = evaluate(level, targetRotations);
  if (!authored.solved) throw new Error('Unsolved authored route in ' + name);
  solutions.set(level, { targetRotations, order: [...authored.wet] });

  const changeable = tiles.map((tile, index) => tile.fixed ? -1 : index).filter(i => i !== -1);
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  for (let i = changeable.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [changeable[i], changeable[j]] = [changeable[j], changeable[i]];
  }

  let turnsLeft = par;
  for (const index of changeable) {
    if (!turnsLeft) break;
    const tile = tiles[index];
    const choices = tile.type === 'straight' ? 1 : Math.min(2, turnsLeft);
    const steps = Math.floor(random() * choices) + 1;
    const direction = random() < 0.5 ? -1 : 1;
    tile.rotation = (tile.rotation + direction * steps) & 3;
    turnsLeft -= steps;
  }
  if (turnsLeft > 0) {
    for (const index of changeable) {
      if (!turnsLeft) break;
      const tile = tiles[index];
      const delta = (tile.rotation - targetRotations[index]) & 3;
      if (tile.type === 'straight' || delta === 2) continue;
      tile.rotation = (targetRotations[index] + 2) & 3;
      turnsLeft--;
    }
  }
  if (turnsLeft > 0) throw new Error('Impossible par in ' + name);
  if (evaluate(level).solved) throw new Error('Scramble starts solved in ' + name);
  return level;
}

export const LEVELS = campaign.map(boardFromRoutes);

export function getHint(level, rotations) {
  const solution = solutions.get(level);
  if (!solution || evaluate(level, rotations).solved) return null;

  for (const index of solution.order) {
    const tile = level.tiles[index];
    if (tile.fixed) continue;
    const current = (rotations?.[index] ?? tile.rotation) & 3;
    const target = solution.targetRotations[index];
    if (maskFor(tile.type, current) === maskFor(tile.type, target)) continue;
    const turn = (target - current) & 3;
    return { index, rotation: target, direction: turn === 3 ? -1 : 1 };
  }
  return null;
}
