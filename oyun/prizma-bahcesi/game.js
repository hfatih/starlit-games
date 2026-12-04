(() => {
  const { byId, readRecord, saveRecord } = Starlit;
  const columns = 9;
  const levels = [
    {
      grid: ['.........', '...n...O.', '....#....', 'L..n.....', '.....#...', '.........'],
      answer: [[3, 1, 0], [3, 3, 0]],
    },
    {
      grid: ['......#..', '....O.m..', 'L.m......', '...#.....', '..m...n..', '.........'],
      answer: [[6, 1, 1], [2, 2, 1], [2, 4, 1], [6, 4, 0]],
    },
    {
      grid: ['.........', '...n...O.', '.....#...', 'L..q..m..', '..#......', '......O..'],
      answer: [[3, 1, 0], [3, 3, 0], [6, 3, 1]],
    },
    {
      grid: ['..n...O..', '....#..O.', '..q..p.n.', '...#.....', 'L.n......', '.....O...'],
      answer: [[2, 0, 0], [2, 2, 0], [5, 2, 1], [7, 2, 0], [2, 4, 0]],
    },
    {
      grid: ['..#......', '...O..mO.', 'L.m..#...', '....n.q.O', 'O.q......', '..b.q..n.'],
      answer: [[6, 1, 1], [2, 2, 1], [4, 3, 0], [6, 3, 0], [2, 4, 0], [4, 5, 0], [7, 5, 0]],
    },
  ];
  const directions = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  const colors = ['#ffdb86', '#80f2c5', '#eb9bff', '#8ac9ff'];
  const board = byId('board');
  const ctx = byId('beams').getContext('2d');
  const select = byId('level');
  const next = byId('next');
  const undo = byId('undo');
  const clue = byId('clue');
  const kinds = { L: 'source', O: 'flower', '#': 'wall', '.': 'empty', m: 'mirror', n: 'mirror', a: 'mirror', b: 'mirror', p: 'split', q: 'split' };
  const key = () => 'prizma:' + select.selectedIndex;
  let level, cells, history, complete, highlighted, record;

  function makeCell(symbol, x, y) {
    const rotating = 'mnpq'.includes(symbol);
    const kind = kinds[symbol];
    const piece = { kind, x, y, rotating, orientation: Number('nqb'.includes(symbol)) };
    const node = document.createElement(rotating ? 'button' : 'div');
    node.classList.add('cell', kind);
    if (!rotating && kind === 'mirror') node.classList.add('fixed');
    if (rotating) {
      node.type = 'button';
      node.addEventListener('click', () => {
        if (complete) return;
        history.push(piece);
        piece.orientation ^= 1;
        render();
      });
    }
    piece.node = node;
    if (kind !== 'empty' && kind !== 'wall') {
      piece.icon = document.createElement('span');
      piece.icon.className = 'piece';
      piece.icon.setAttribute('aria-hidden', 'true');
      node.append(piece.icon);
    }
    return piece;
  }

  function setup() {
    level = levels[select.selectedIndex];
    history = [];
    complete = false;
    highlighted = null;
    record = readRecord(key());
    cells = level.grid.flatMap((row, y) => [...row].map((symbol, x) => makeCell(symbol, x, y)));
    board.replaceChildren(...cells.map(cell => cell.node));
    render();
  }

  function trace() {
    const segments = [];
    const seen = new Set();
    const light = new Set();
    const source = cells.find(cell => cell.kind === 'source');
    const rays = [{ x: source.x, y: source.y, direction: 0, color: 0 }];
    for (const ray of rays) {
      const { x, y, direction, color } = ray;
      const [dx, dy] = directions[direction];
      const nx = x + dx;
      const ny = y + dy;
      const inside = nx >= 0 && nx < columns && ny >= 0 && ny < level.grid.length;
      const state = [x, y, direction].join(',');
      if (seen.has(state)) continue;
      seen.add(state);
      segments.push({ ...ray, endX: inside ? nx : x + dx / 2, endY: inside ? ny : y + dy / 2 });
      if (!inside) continue;
      const cell = cells[ny * columns + nx];
      if (cell.kind === 'wall' || cell.kind === 'source') continue;
      if (cell.kind === 'flower') {
        light.add(cell);
        continue;
      }
      const reflected = cell.orientation ? direction ^ 1 : 3 - direction;
      const nextRay = { x: nx, y: ny, direction, color };
      if (cell.kind !== 'mirror') rays.push(nextRay);
      if (cell.kind === 'mirror' || cell.kind === 'split') {
        rays.push({ ...nextRay, direction: reflected, color: cell.kind === 'split' ? (color + 1) % colors.length : color });
      }
    }
    return { segments, light };
  }

  function drawBeams(segments) {
    ctx.clearRect(0, 0, 900, 600);
    ctx.lineCap = 'round';
    for (const { x, y, endX, endY, color } of segments) {
      ctx.beginPath();
      ctx.moveTo(x * 100 + 50, y * 100 + 50);
      ctx.lineTo(endX * 100 + 50, endY * 100 + 50);
      ctx.strokeStyle = colors[color];
      ctx.lineWidth = 14;
      ctx.globalAlpha = .2;
      ctx.stroke();
      ctx.globalAlpha = .9;
      ctx.lineWidth = 4;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function render() {
    const { segments, light } = trace();
    const target = cells.filter(cell => cell.kind === 'flower').length;
    const wasComplete = complete;
    complete = light.size === target;
    if (complete && !wasComplete && (record === null || history.length < record)) {
      record = history.length;
      saveRecord(key(), record);
    }

    for (const cell of cells) {
      const { kind, node, icon, x, y, orientation, rotating } = cell;
      const diagonal = orientation ? '╲' : '╱';
      node.classList.toggle('lit', light.has(cell));
      node.classList.toggle('clue', highlighted === cell && !complete);
      if (icon) icon.textContent = kind === 'flower' ? '✿' : kind === 'source' ? '▰' : diagonal;
      if (rotating) {
        const pieceName = kind === 'split' ? 'Prizma' : 'Ayna';
        node.setAttribute('aria-label', pieceName + ', satır ' + (y + 1) + ', sütun ' + (x + 1) + ', yön ' + diagonal);
        node.disabled = complete;
      }
    }
    drawBeams(segments);
    byId('lit').textContent = light.size + ' / ' + target;
    byId('moves').textContent = history.length;
    byId('best').textContent = record ?? '—';
    byId('solved').hidden = !complete;
    next.textContent = select.selectedIndex === levels.length - 1 ? 'İlk bölüme dön' : 'Sıradaki bölüm';
    undo.disabled = history.length === 0;
    clue.disabled = complete;
    byId('hint').textContent = complete ? 'Bölüm ' + history.length + ' hamlede tamamlandı.' :
      highlighted ? 'Çerçeveli taşı döndürmeyi dene.' : 'Işığın yönünü değiştirmek için bir taş seç.';
    if (complete && !wasComplete) next.focus({ preventScroll: true });
    highlighted = null;
  }

  select.addEventListener('change', setup);
  byId('reset').addEventListener('click', setup);
  undo.addEventListener('click', () => {
    const cell = history.pop();
    if (!cell) return;
    cell.orientation ^= 1;
    render();
    if (undo.disabled) cell.node.focus({ preventScroll: true });
  });
  clue.addEventListener('click', () => {
    const mismatch = level.answer.find(([x, y, orientation]) => cells[y * columns + x].orientation !== orientation);
    if (!mismatch) return;
    const [x, y] = mismatch;
    highlighted = cells[y * columns + x];
    render();
  });
  next.addEventListener('click', () => {
    select.selectedIndex = (select.selectedIndex + 1) % levels.length;
    setup();
    board.querySelector('button').focus({ preventScroll: true });
  });
  setup();
})();
