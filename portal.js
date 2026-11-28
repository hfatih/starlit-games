(() => {
  const filters = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('.game')];
  const collections = [...document.querySelectorAll('[data-collection]')];
  const query = document.getElementById('query');
  const empty = document.getElementById('empty');
  const count = document.getElementById('result-count');
  let selectedGenre = 'hepsi';

  function normalize(text) {
    return text.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').trim();
  }
  function update() {
    const term = normalize(query.value);
    let matches = 0;
    for (const card of cards) {
      const genreMatches = selectedGenre === 'hepsi' || card.dataset.genre === selectedGenre;
      const nameMatches = normalize(card.querySelector('h3').textContent).includes(term);
      card.hidden = !(genreMatches && nameMatches);
      if (!card.hidden) matches++;
    }
    for (const collection of collections) collection.hidden = !collection.querySelector('.game:not([hidden])');
    for (const button of filters) button.setAttribute('aria-pressed', String(button.dataset.filter === selectedGenre));
    empty.hidden = matches !== 0;
    count.textContent = matches + ' oyun bulundu.';
  }
  for (const button of filters) {
    button.addEventListener('click', () => {
      selectedGenre = button.dataset.filter;
      update();
    });
  }
  query.addEventListener('input', update);
  document.getElementById('reset').addEventListener('click', () => {
    selectedGenre = 'hepsi';
    query.value = '';
    update();
    query.focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !event.altKey && !event.metaKey && !event.ctrlKey && document.activeElement !== query) {
      event.preventDefault();
      query.focus();
    }
  });
  const downloadLink = document.getElementById('download-link');
  if (location.protocol === 'file:' && downloadLink) downloadLink.hidden = true;
  update();
})();
