(() => {
  const { byId, readRecord, saveRecord } = Starlit;
  const crops = {
    leaf: { name: 'Ay Marulu', growth: 2, points: 5 },
    berry: { name: 'Yıldız Çileği', growth: 3, points: 8 },
    root: { name: 'Güneş Turpu', growth: 4, points: 11 },
  };
  const climate = {
    S: { title: 'Güneşli', water: 4 },
    C: { title: 'Gölgeli', water: 3 },
    F: { title: 'Don', water: 2 },
  };
  const scenarios = [
    { days: 'SSCSFCSCSS', goal: 32, tiles: 'SPWPPSWPSPPWWPSP' },
    { days: 'SFCFCSFCFSC', goal: 42, tiles: 'PWSPWPWSPPSWWSPP' },
    { days: 'CSCCFCSFCFCS', goal: 50, tiles: 'PSPWWPPSSWPPWPWS' },
  ];
  const terrain = {
    S: { kind: 'sun', name: 'Güneşli', icon: '☀' },
    W: { kind: 'warm', name: 'Korunaklı', icon: '⌂' },
    P: { kind: 'plain', name: 'Normal', icon: '◦' },
  };
  const board = byId('plot-grid');
  const selection = byId('scenario');
  const advance = byId('advance');
  const tools = [...document.querySelectorAll('[data-tool]')];
  const hud = Object.fromEntries(['day', 'weather', 'energy', 'water', 'score', 'record', 'hint'].map(id => [id, byId(id)]));
  const tileNodes = [];
  const recordKey = () => 'sera:' + selection.selectedIndex;
  let scenario, plots, day, energy, water, score, record, tool, finished;
  const weather = () => scenario.days[day];
  const ready = plant => plant.growth >= crops[plant.kind].growth;

  for (let index = 0; index < 16; index++) {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = 'plot';
    node.innerHTML = '<span class="tile-icon" aria-hidden="true"></span><span class="sprout" aria-hidden="true"><b></b></span><span class="growth" aria-hidden="true"></span>';
    node.addEventListener('click', () => act(index));
    tileNodes.push({ node, icon: node.firstElementChild, growth: node.lastElementChild });
    board.append(node);
  }

  function begin() {
    scenario = scenarios[selection.selectedIndex];
    plots = [...scenario.tiles].map(tile => ({ tile, plant: null }));
    day = 0;
    score = 0;
    energy = 5;
    water = climate[weather()].water;
    tool = 'leaf';
    finished = false;
    record = readRecord(recordKey());
    render('Bir tohum seç ve boş bir yastığa dik.');
  }

  function describe(plot) {
    if (!plot.plant) return 'Boş yastık';
    const { plant } = plot;
    const progress = ready(plant) ? 'Hasada hazır' : plant.growth + ' / ' + crops[plant.kind].growth + ' büyüme';
    return crops[plant.kind].name + ', ' + progress + (plant.wet ? ', sulandı' : '');
  }

  function render(message) {
    const values = {
      day: (day + 1) + ' / ' + scenario.days.length,
      weather: climate[weather()].title,
      energy,
      water,
      score: score + ' / ' + scenario.goal,
      record: record ?? '—',
      hint: message,
    };
    for (const [name, value] of Object.entries(values)) hud[name].textContent = value;
    for (const [index, { node, icon, growth }] of tileNodes.entries()) {
      const { tile, plant } = plots[index];
      const land = terrain[tile];
      node.dataset.tile = land.kind;
      node.dataset.wet = String(Boolean(plant?.wet));
      node.dataset.ready = String(Boolean(plant && ready(plant)));
      node.disabled = finished;
      icon.textContent = land.icon;
      node.setAttribute('aria-label', land.name + ' yastık ' + (index + 1) + ', ' + describe(plots[index]));
      if (plant) {
        node.dataset.crop = plant.kind;
        growth.textContent = ready(plant) ? 'Hasat' : plant.growth + ' / ' + crops[plant.kind].growth;
        node.style.setProperty('--size', String(.48 + .52 * plant.growth / crops[plant.kind].growth));
      } else {
        delete node.dataset.crop;
        growth.textContent = 'Boş';
      }
    }
    for (const button of tools) {
      button.setAttribute('aria-pressed', String(button.dataset.tool === tool));
      button.disabled = finished;
    }
    advance.textContent = finished ? 'Tekrar oyna' : day + 1 === scenario.days.length ? 'Sezonu bitir' : 'Günü bitir';
  }

  function bonus(index) {
    const row = Math.floor(index / 4);
    const col = index % 4;
    const neighbors = [[row - 1, col], [row + 1, col], [row, col - 1], [row, col + 1]];
    const different = new Set();
    for (const [r, c] of neighbors) {
      if (r < 0 || r > 3 || c < 0 || c > 3) continue;
      const other = plots[r * 4 + c].plant;
      if (other && other.kind !== plots[index].plant.kind) different.add(other.kind);
    }
    return different.size * 2;
  }

  function act(index) {
    if (finished) return;
    const plot = plots[index];
    const plant = plot.plant;
    if (energy <= 0) {
      render('Enerji bitti. Kaynaklarını yenilemek için günü bitir.');
      return;
    }
    let message;
    if (tool === 'water') {
      if (!plant || plant.wet || ready(plant) || water <= 0) {
        message = !plant ? 'Önce bu yastığa tohum dik.' : ready(plant) ? 'Bu bitkiyi hasat edebilirsin.' :
          plant.wet ? 'Bu yastığı bugün suladın.' : 'Su bitti. Sonraki günü bekle.';
        render(message);
        return;
      }
      plant.wet = true;
      water--;
      message = crops[plant.kind].name + ' sulandı.';
    } else if (tool === 'harvest') {
      if (!plant || !ready(plant)) {
        render(plant ? 'Bu bitki henüz hasada hazır değil.' : 'Bu yastık boş.');
        return;
      }
      const extra = bonus(index);
      const points = crops[plant.kind].points + extra;
      score += points;
      plot.plant = null;
      message = crops[plant.kind].name + ' hasadı +' + points + ' puan.' + (extra ? ' Komşu bitki bonusu +' + extra + '.' : '');
      if (score >= scenario.goal && score - points < scenario.goal) message += ' Hasat hedefine ulaştın!';
    } else {
      if (plant) {
        render('Burada ' + crops[plant.kind].name + ' yetişiyor. Boş bir yastık seç.');
        return;
      }
      plot.plant = { kind: tool, growth: 0, wet: false };
      message = crops[tool].name + ' dikildi. Büyümesi için sula.';
    }
    energy--;
    render(message);
  }

  function endDay() {
    if (finished) {
      begin();
      return;
    }
    if (day + 1 === scenario.days.length) {
      finished = true;
      const improved = record === null || score > record;
      if (improved) {
        record = score;
        saveRecord(recordKey(), score);
      }
      const result = score >= scenario.goal ? 'Hasat hedefini tutturdun!' : 'Sezon bitti. Hedefe ' + (scenario.goal - score) + ' puan kaldı.';
      render(result + ' Toplam ' + score + ' puan.' + (improved && score > 0 ? ' Yeni rekor!' : ''));
      return;
    }
    let stalled = 0;
    for (const { tile, plant } of plots) {
      if (!plant?.wet) continue;
      const frost = weather() === 'F' && tile !== 'W' && plant.kind !== 'leaf';
      if (frost) stalled++;
      else {
        const fast = plant.kind === 'berry' && tile === 'S' && weather() === 'S';
        plant.growth = Math.min(crops[plant.kind].growth, plant.growth + (fast ? 2 : 1));
      }
      plant.wet = false;
    }
    day++;
    energy = 5;
    water = climate[weather()].water;
    const forecast = day + 1 === scenario.days.length ? 'Bugün hasat için son gün.' :
      'Yarın ' + climate[scenario.days[day + 1]].title.toLocaleLowerCase('tr') + ' olacak.';
    render((stalled ? 'Don, ' + stalled + ' bitkinin büyümesini durdurdu. ' : '') + 'Yeni gün başladı. ' + forecast);
  }

  for (const button of tools) {
    button.addEventListener('click', () => {
      tool = button.dataset.tool;
      const message = tool === 'water' ? 'Sulamak için bir bitki seç.' :
        tool === 'harvest' ? 'Hasada hazır bir bitki seç.' : crops[tool].name + ' için boş bir yastık seç.';
      render(message);
    });
  }
  selection.addEventListener('change', begin);
  byId('reset').addEventListener('click', begin);
  advance.addEventListener('click', endDay);
  begin();
})();
