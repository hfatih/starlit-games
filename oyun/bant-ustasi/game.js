(() => {
  'use strict';

  const shapes = [
    { id: 'circle', label: 'Daire', key: '1' },
    { id: 'triangle', label: 'Üçgen', key: '2' },
    { id: 'square', label: 'Kare', key: '3' }
  ];
  const phases = [
    { label: 'Yavaş', count: 5, interval: 2400, margin: 470 },
    { label: 'Orta', count: 6, interval: 1860, margin: 375 },
    { label: 'Hızlı', count: 7, interval: 1510, margin: 300 }
  ];
  const orderCount = phases.reduce((total, phase) => total + phase.count, 0);
  const target = 33;
  const leadTime = 2100;
  const exitTime = 820;
  const bestKey = 'starlit-bant-ustasi-best';
  const stage = document.getElementById('stage');
  const gate = stage.querySelector('.window');
  const rollers = stage.querySelector('.rollers');
  const cards = document.getElementById('cards');
  const startButton = document.getElementById('start');
  const pauseButton = document.getElementById('pause');
  const stampButtons = [...document.querySelectorAll('.stamp')];
  const feedback = document.getElementById('feedback');
  const scoreText = document.getElementById('score');
  const printedText = document.getElementById('printed');
  const tempoText = document.getElementById('tempo');
  const bestText = document.getElementById('best');

  let mode = 'idle';
  let orders = [];
  let next = 0;
  let score = 0;
  let printed = 0;
  let streak = 0;
  let best = readBest();
  let startedAt = 0;
  let elapsed = 0;
  let frame = 0;
  let gateHalf = 0;
  let flash = null;

  function readBest() {
    try {
      return Math.max(0, Number(localStorage.getItem(bestKey)) || 0);
    } catch {
      return 0;
    }
  }

  function message(text, tone = '') {
    if (feedback.textContent !== text) feedback.textContent = text;
    if (tone) feedback.dataset.tone = tone;
    else delete feedback.dataset.tone;
  }

  function ticket(shape) {
    const node = document.createElement('div');
    const icon = document.createElement('span');
    const label = document.createElement('span');
    node.className = 'ticket';
    node.dataset.shape = shape.id;
    icon.className = 'shape';
    label.textContent = shape.label;
    node.append(icon, label);
    return node;
  }

  function createOrders() {
    const list = [];
    let arrivesAt = leadTime;
    for (const phase of phases) {
      for (let index = 0; index < phase.count; index++) {
        const previous = list.at(-1)?.shape;
        const choices = previous && previous === list.at(-2)?.shape
          ? shapes.filter(shape => shape !== previous)
          : shapes;
        const shape = choices[Math.floor(Math.random() * choices.length)];
        list.push({ shape, arrivesAt, phase, node: ticket(shape) });
        arrivesAt += phase.interval;
      }
    }
    return list;
  }

  function preview() {
    const positions = [46, 66, 86];
    cards.replaceChildren(...shapes.map((shape, index) => {
      const node = ticket(shape);
      node.style.left = `${positions[index]}%`;
      return node;
    }));
  }

  function updateGateWidth() {
    gateHalf = gate.offsetWidth / stage.clientWidth * 50;
  }

  function updateReadout() {
    scoreText.textContent = score;
    printedText.textContent = `${printed} / ${orderCount}`;
    bestText.textContent = best;
    tempoText.textContent = (orders[next] || orders.at(-1))?.phase.label || phases[0].label;
  }

  function setMode(newMode) {
    mode = newMode;
    startButton.hidden = newMode === 'playing' || newMode === 'paused';
    pauseButton.disabled = newMode === 'idle' || newMode === 'finished';
    pauseButton.textContent = newMode === 'paused' ? 'Devam et' : 'Duraklat';
    for (const button of stampButtons) button.disabled = newMode !== 'playing';
  }

  function render() {
    const current = orders[next];
    const ready = current && Math.abs(current.arrivesAt - elapsed) <= current.phase.margin;
    const press = flash && elapsed < flash.until ? flash.tone : ready ? 'ready' : 'idle';
    if (stage.dataset.press !== press) stage.dataset.press = press;
    rollers.style.backgroundPositionX = `${-(elapsed * .08) % 25}px`;

    for (const order of orders) {
      const remaining = order.arrivesAt - elapsed;
      const outside = remaining > leadTime || remaining <= -exitTime;
      if (order.node.hidden !== outside) order.node.hidden = outside;
      if (outside) continue;
      const margin = order.phase.margin;
      let position = target + remaining / margin * gateHalf;
      if (remaining > margin) {
        position = target + gateHalf + (107 - target - gateHalf) * (remaining - margin) / (leadTime - margin);
      } else if (remaining < -margin) {
        position = target - gateHalf - (target - gateHalf + 12) * (-remaining - margin) / (exitTime - margin);
      }
      order.node.style.left = `${position}%`;
    }
  }

  function mark(order, result, note) {
    order.node.dataset.result = result;
    flash = { tone: result, until: elapsed + 230 };
    next++;
    message(note, result);
    updateReadout();
  }

  function finish() {
    const personalBest = score > best;
    if (personalBest) {
      best = score;
      try {
        localStorage.setItem(bestKey, String(best));
      } catch {
        // The score is still shown in this tab when storage is unavailable.
      }
    }
    setMode('finished');
    stage.dataset.press = 'idle';
    updateReadout();
    const record = personalBest ? ' Yeni rekor!' : '';
    message(`Vardiya bitti. ${printed} sağlam baskı, ${score} puan.${record}`, personalBest ? 'good' : '');
    startButton.textContent = 'Yeniden oyna';
    startButton.focus({ preventScroll: true });
  }

  function advance(now) {
    elapsed = now - startedAt;
    while (orders[next] && elapsed > orders[next].arrivesAt + orders[next].phase.margin) {
      streak = 0;
      mark(orders[next], 'bad', 'Etiket kaçtı. Sıradaki etikete hazırlan.');
    }
    render();
    if (elapsed >= orders.at(-1).arrivesAt + exitTime) finish();
  }

  function tick(now) {
    advance(now);
    if (mode === 'playing') frame = requestAnimationFrame(tick);
  }

  function start() {
    orders = createOrders();
    cards.replaceChildren(...orders.map(order => order.node));
    next = 0;
    score = 0;
    printed = 0;
    streak = 0;
    flash = null;
    elapsed = 0;
    startedAt = performance.now();
    setMode('playing');
    updateGateWidth();
    updateReadout();
    render();
    message('İlk etiket sağdan geliyor.');
    pauseButton.focus({ preventScroll: true });
    frame = requestAnimationFrame(tick);
  }

  function pause() {
    cancelAnimationFrame(frame);
    advance(performance.now());
    if (mode !== 'playing') return;
    setMode('paused');
    message('Bant durdu. Hazır olduğunda devam et.');
    pauseButton.focus({ preventScroll: true });
  }

  function resume() {
    startedAt = performance.now() - elapsed;
    setMode('playing');
    message('Bant yeniden hareket ediyor.');
    frame = requestAnimationFrame(tick);
  }

  function stamp(shape) {
    if (mode !== 'playing') return;
    advance(performance.now());
    if (mode !== 'playing') return;
    const order = orders[next];
    if (!order) return;
    const difference = Math.abs(order.arrivesAt - elapsed);
    if (difference > order.phase.margin) {
      message('Etiket baskı çerçevesine girince damgala.');
      return;
    }
    if (order.shape !== shape) {
      streak = 0;
      mark(order, 'bad', `Yanlış damga. Bu etikete ${order.shape.label.toLocaleLowerCase('tr')} gerekiyordu.`);
    } else {
      const perfect = difference <= order.phase.margin * .26;
      printed++;
      streak++;
      const points = (perfect ? 150 : 100) + Math.min(streak - 1, 9) * 10;
      score += points;
      const series = streak > 1 ? ` Seri ×${streak}.` : '';
      mark(order, 'good', `${perfect ? 'Tam zamanında!' : 'Baskı tamam.'} +${points} puan.${series}`);
    }
    render();
  }

  startButton.addEventListener('click', start);
  pauseButton.addEventListener('click', () => {
    if (mode === 'playing') pause();
    else if (mode === 'paused') resume();
  });
  for (const shape of shapes) {
    const button = stampButtons.find(item => item.dataset.shape === shape.id);
    button.addEventListener('click', () => stamp(shape));
  }
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
    if (event.key === 'Escape' && (mode === 'playing' || mode === 'paused')) {
      event.preventDefault();
      if (mode === 'playing') pause();
      else resume();
      return;
    }
    const shape = shapes.find(item => item.key === event.key);
    if (shape && mode === 'playing') {
      event.preventDefault();
      stamp(shape);
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && mode === 'playing') pause();
  });
  new ResizeObserver(() => {
    updateGateWidth();
    if (orders.length) render();
  }).observe(stage);
  preview();
  updateReadout();
})();
