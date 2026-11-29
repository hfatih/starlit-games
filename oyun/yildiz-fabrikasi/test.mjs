import assert from 'node:assert/strict';
import {
  RESOURCES, CONTRACTS, PROJECT, TECH, OFFLINE_CAP, newGame, normalize, levelOf, hasTech, currentOrder,
  canPay, recipe, recipeOutput, manual, buyMachine, buyTech, rate, runTick, advance, deliver, tradeOrder, deliverTrade,
} from './model.js';

const first = newGame(0);
assert.equal(buyMachine(first, 'ore'), false);
assert.equal(manual(first, 'alloy'), 0);
assert.equal(deliver(first), null);
assert.equal(manual(first, 'ore'), 3);
assert.equal(manual(first, 'ore'), 3);
assert.equal(deliver(first).name, 'İlk Temas');
assert.equal(first.stock.ore, 0);
assert.equal(first.credits, 35);
assert.equal(buyMachine(first, 'ore'), true);
assert.equal(advance(first, 1500), 1);
assert.equal(advance(first, 1999), 0);
assert.equal(advance(first, 2000), 1);
assert.equal(first.stock.ore, 10);
first.active.ore = false;
runTick(first);
assert.equal(first.stock.ore, 10);

const balance = normalize({ completed: 7, machine: { ore: 1, alloy: 1, cell: 1 },
  stock: { ore: 36, alloy: 14, cell: 0 }, credits: 150, updated: 0 }, 0);
assert.equal(currentOrder(balance).name, 'Gece Vardiyası');
runTick(balance);
assert.deepEqual(balance.stock, { ore: 38, alloy: 14, cell: 2, chip: 0, star: 0 });
balance.reserve = false;
balance.stock.ore = 0;
balance.machine.alloy = 0;
runTick(balance);
assert.equal(balance.stock.alloy, 12);
assert.equal(balance.stock.cell, 4);
assert.equal(buyTech(balance, 'laser'), true);
assert.equal(buyTech(balance, 'laser'), false);
assert.equal(manual(balance, 'ore'), 6);

const offline = normalize({ completed: 2, machine: { ore: 1 }, updated: 0 }, 0);
assert.equal(advance(offline, (OFFLINE_CAP + 24) * 1000 + 260), OFFLINE_CAP);
assert.equal(advance(offline, (OFFLINE_CAP + 24) * 1000 + 700), 0);
assert.equal(offline.stock.ore, OFFLINE_CAP * rate(offline, 'ore'));
const malformed = normalize({ completed: -10, stock: { ore: -8, star: 1e20 }, machine: { ore: 800 },
  tech: ['laser', 'unknown'], updated: 1e15, project: 8 }, 5000);
assert.deepEqual(malformed.machine, newGame().machine);
assert.deepEqual(malformed.tech, []);
assert.equal(malformed.stock.star, 1e9);
assert.equal(malformed.updated, 5000);
assert.equal(malformed.project, 0);

const market = normalize({ completed: 5, stock: { ore: 10000, alloy: 10000 } });
const marketOrder = tradeOrder(market);
assert.equal(deliverTrade(market).reward, marketOrder.reward);
assert.equal(market.credits, marketOrder.reward);
assert.equal(market.trade, 1);
assert.deepEqual(Object.keys(tradeOrder(market).cost), ['alloy']);

assert.equal(CONTRACTS.length, 40);
assert.equal(new Set(CONTRACTS.map(order => order.name)).size, 40);
for (const [index, order] of CONTRACTS.entries()) {
  for (const id of Object.keys(order.cost)) {
    assert(RESOURCES.find(item => item.id === id).unlock <= index + 1, order.name + ' demands a locked resource');
  }
}

function prepareManual(state, id, amount) {
  while (state.stock[id] < amount) {
    if (id !== 'ore') {
      for (const [input, units] of Object.entries(recipe(state, id))) prepareManual(state, input, units);
    }
    assert(manual(state, id) > 0, id);
  }
}

const run = newGame(0);
const thresholds = [
  [2, 0, 0, 0, 0], [3, 2, 0, 0, 0], [4, 3, 2, 0, 0], [5, 4, 3, 2, 0],
  [6, 5, 4, 3, 1], [7, 6, 5, 4, 2], [8, 7, 6, 5, 3], [9, 8, 7, 6, 4],
];
const timings = [];
while (currentOrder(run)) {
  const level = levelOf(run);
  const order = currentOrder(run);
  const available = RESOURCES.filter(item => item.auto <= level);
  for (const item of available) if (!run.machine[item.id]) buyMachine(run, item.id);
  for (const item of TECH) if (!hasTech(run, item.id)) buyTech(run, item.id);
  const plan = thresholds[Math.floor((level - 1) / 5)];
  RESOURCES.forEach((item, index) => {
    while (run.machine[item.id] < plan[index] && buyMachine(run, item.id)) { /* Each upgrade consumes credits. */ }
  });

  const started = run.seconds;
  for (const [id, qty] of Object.entries(order.cost)) {
    if (!run.machine[id]) prepareManual(run, id, qty);
  }
  while (!canPay(run, order.cost) && run.seconds < started + 1000) runTick(run);
  assert(canPay(run, order.cost), order.name + ' stalled with machines ' + JSON.stringify(run.machine));
  timings.push({ name: order.name, seconds: run.seconds - started });
  assert(deliver(run));
}
assert.equal(run.completed, 40);
assert.equal(run.project, PROJECT.length);
assert(run.seconds >= 120, 'Progression is too short');
assert(RESOURCES.every(item => run.stock[item.id] >= 0), 'Inventory went negative');
assert.equal(recipeOutput(run, 'star'), hasTech(run, 'fusion') ? 2 : 1);
assert.deepEqual(normalize(JSON.parse(JSON.stringify(run)), run.updated), run);
console.log('Model doğrulandı · 40 sözleşme, 3 Fener aşaması, üretim ve kayıt sınamaları');
console.log('Otomatik simülasyon · ' + run.seconds + ' sn · en uzun ' + Math.max(...timings.map(order => order.seconds)) +
  ' sn · ' + JSON.stringify(run.machine));
