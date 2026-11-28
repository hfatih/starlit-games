(() => {
  const directions = [
    { name: 'üst', key: 'ArrowUp', bit: 1, opposite: 4, x: 0, y: -1 },
    { name: 'sağ', key: 'ArrowRight', bit: 2, opposite: 8, x: 1, y: 0 },
    { name: 'alt', key: 'ArrowDown', bit: 4, opposite: 1, x: 0, y: 1 },
    { name: 'sol', key: 'ArrowLeft', bit: 8, opposite: 2, x: -1, y: 0 }
  ];
  const pipeMasks = { '│': 5, '─': 10, '┌': 6, '┐': 12, '└': 3, '┘': 9,
    '├': 7, '┤': 13, '┬': 14, '┴': 11, '┼': 15 };
  const tapMasks = { '^': 1, '>': 2, v: 4, '<': 8 };
  const flowerMasks = { N: 1, E: 2, S: 4, W: 8 };
  const storageKey = 'starlit-bahce-nobeti-best';
  const best = gardens.map(() => null);
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved)) {
      best.forEach((_, index) => {
        if (Number.isInteger(saved[index]) && saved[index] > 0) best[index] = saved[index];
      });
    }
  } catch {
    // Storage can be unavailable when the game is opened as a local file.
  }

  const board = document.getElementById('board');
  const status = document.getElementById('status');
  const undo = document.getElementById('undo');
  const next = document.getElementById('next');
  const reset = document.getElementById('reset');
  const flowers = document.getElementById('flowers');
  const leaks = document.getElementById('leaks');
  const moves = document.getElementById('moves');
  const levelTitle = document.getElementById('level-title');
  const levels = document.getElementById('levels');
  const levelButtons = gardens.map(({ name }, index) => {
    const button = document.createElement('button');
    const number = document.createElement('span');
    const marker = document.createElement('span');
    number.className = 'level-number';
    number.textContent = index + 1;
    marker.className = 'level-marker';
    marker.setAttribute('aria-hidden', 'true');
    button.type = 'button';
    button.append(number, name, marker);
    button.addEventListener('click', () => loadGarden(index));
    levels.append(button);
    return { button, marker };
  });

  let gardenIndex = 0;
  let size = 0;
  let cells = [];
  let history = [];
  let activePipe;
  let completed = false;

  function rotate(mask) {
    return ((mask << 1) & 15) | (mask >> 3);
  }

  function neighbor(cell, direction, steps = 1) {
    const row = cell.row + direction.y * steps;
    const col = cell.col + direction.x * steps;
    if (row >= 0 && row < size && col >= 0 && col < size) return cells[row * size + col];
  }

  function focusPipe(cell, focus = false) {
    if (activePipe) activePipe.element.tabIndex = -1;
    activePipe = cell;
    cell.element.tabIndex = 0;
    if (focus) cell.element.focus();
  }

  function makeCell(symbol, row, col, turns) {
    const kind = symbol === '.' ? 'soil' : tapMasks[symbol] ? 'tap' : flowerMasks[symbol] ? 'flower' : 'pipe';
    const rotatable = kind === 'pipe' && pipeMasks[symbol] !== 15;
    const element = document.createElement(rotatable ? 'button' : 'div');
    const cell = { kind, element, row, col, rotatable, lines: [], mask: pipeMasks[symbol] || tapMasks[symbol] || flowerMasks[symbol] || 0 };
    element.className = `cell ${kind}`;
    for (let turn = 0; turn < turns; turn++) cell.mask = rotate(cell.mask);
    if (kind === 'soil') {
      element.setAttribute('aria-hidden', 'true');
      return cell;
    }
    if (rotatable) {
      element.type = 'button';
      element.tabIndex = -1;
      element.addEventListener('focus', () => focusPipe(cell));
      element.addEventListener('click', () => {
        if (completed) return;
        focusPipe(cell);
        history.push({ cell, mask: cell.mask });
        cell.mask = rotate(cell.mask);
        render();
      });
    } else {
      element.setAttribute('role', 'img');
    }
    for (const direction of directions) {
      const line = document.createElement('span');
      line.className = `line ${direction.key.slice(5).toLowerCase()}`;
      line.setAttribute('aria-hidden', 'true');
      element.append(line);
      cell.lines.push(line);
    }
    const center = document.createElement('span');
    center.className = 'center';
    center.setAttribute('aria-hidden', 'true');
    element.append(center);
    if (kind === 'flower') {
      for (let petal = 0; petal < 5; petal++) {
        const shape = document.createElement('i');
        shape.style.setProperty('--angle', `${petal * 72}deg`);
        center.append(shape);
      }
      if ((row + col) % 2 === 0) element.classList.add('pale');
    }
    return cell;
  }

  function loadGarden(index, focus = false) {
    gardenIndex = index;
    const { layout, name, turns } = gardens[index];
    size = layout.length;
    history = [];
    activePipe = undefined;
    completed = false;
    cells = layout.flatMap((line, row) => Array.from(line, (symbol, col) => makeCell(symbol, row, col, Number(turns[row][col]))));
    levelTitle.textContent = name;
    board.style.setProperty('--size', size);
    board.replaceChildren(...cells.map(cell => cell.element));
    focusPipe(cells.find(cell => cell.rotatable), focus);
    render();
  }

  function traceWater() {
    const tap = cells.find(cell => cell.kind === 'tap');
    const wet = new Set([tap]);
    const leaking = new Map();
    let leakCount = 0;
    for (const cell of wet) {
      for (const direction of directions) {
        if (!(cell.mask & direction.bit)) continue;
        const other = neighbor(cell, direction);
        if (other && (other.mask & direction.opposite)) {
          wet.add(other);
        } else {
          leaking.set(cell, (leaking.get(cell) || 0) | direction.bit);
          leakCount++;
        }
      }
    }
    return { wet, leaking, leakCount };
  }

  function render() {
    const { wet, leaking, leakCount } = traceWater();
    const plants = cells.filter(cell => cell.kind === 'flower');
    const watered = plants.filter(cell => wet.has(cell)).length;
    completed = watered === plants.length && leakCount === 0;
    if (completed && (best[gardenIndex] === null || history.length < best[gardenIndex])) {
      best[gardenIndex] = history.length;
      try {
        localStorage.setItem(storageKey, JSON.stringify(best));
      } catch {
        // The current session still keeps the result.
      }
    }
    for (const cell of cells) {
      if (cell.kind === 'soil') continue;
      const isWet = wet.has(cell);
      const leakingMask = leaking.get(cell) || 0;
      cell.element.classList.toggle('wet', isWet);
      cell.element.classList.toggle('leaking', Boolean(leakingMask));
      const outlets = directions.filter(direction => cell.mask & direction.bit).map(direction => direction.name).join(', ');
      const labels = { pipe: cell.rotatable ? 'Boru' : 'Sabit kavşak', tap: 'Musluk', flower: 'Çiçek' };
      const condition = leakingMask ? 'sızıntı var' : isWet ? 'su ulaştı' : 'kuru';
      cell.element.setAttribute('aria-label', `${cell.row + 1}. sıra, ${cell.col + 1}. sütun. ${labels[cell.kind]}. ${outlets}. ${condition}.`);
      if (cell.rotatable) cell.element.setAttribute('aria-disabled', String(completed));
      cell.lines.forEach((line, index) => {
        const { bit } = directions[index];
        line.hidden = !(cell.mask & bit);
        line.classList.toggle('spill', Boolean(leakingMask & bit));
      });
    }
    for (const [index, { button, marker }] of levelButtons.entries()) {
      button.setAttribute('aria-pressed', String(index === gardenIndex));
      marker.textContent = best[index] === null ? '' : '✓';
      button.setAttribute('aria-label', best[index] === null ? gardens[index].name : `${gardens[index].name}, en iyi ${best[index]} hamle`);
    }
    flowers.textContent = `${watered} / ${plants.length}`;
    leaks.textContent = String(leakCount);
    moves.textContent = `${history.length} hamle`;
    const wateredMessage = watered ? `${watered} çiçeğe su ulaştı.` : 'Çiçekler henüz kuru.';
    const leakMessage = leakCount ? 'Turuncu uçlardan su sızıyor.' : 'Sızıntı yok.';
    let message = `${wateredMessage} ${leakMessage}`;
    if (completed) message = gardenIndex === gardens.length - 1 ? 'Bahçe sulandı. Gece vardiyası tamam!' : 'Bahçe sulandı!';
    if (status.textContent !== message) status.textContent = message;
    status.classList.toggle('success', completed);
    next.hidden = !completed || gardenIndex === gardens.length - 1;
    undo.disabled = history.length === 0 || completed;
  }

  board.addEventListener('keydown', event => {
    const direction = directions.find(item => item.key === event.key);
    if (!direction || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    for (let steps = 1; steps < size; steps++) {
      const candidate = neighbor(activePipe, direction, steps);
      if (!candidate) break;
      if (candidate.rotatable) {
        focusPipe(candidate, true);
        break;
      }
    }
  });
  undo.addEventListener('click', () => {
    const previous = history.pop();
    previous.cell.mask = previous.mask;
    render();
    if (undo.disabled) reset.focus();
  });
  reset.addEventListener('click', () => loadGarden(gardenIndex));
  next.addEventListener('click', () => loadGarden(gardenIndex + 1, true));
  loadGarden(0);
})();
