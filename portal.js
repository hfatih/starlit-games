(() => {
  'use strict';
  const filters = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('a.game')];
  const collections = [...document.querySelectorAll('[data-collection]')];
  const search = document.getElementById('query');
  const reset = document.getElementById('reset');
  const shuffle = document.getElementById('random');
  const empty = document.getElementById('empty');
  const status = document.getElementById('result-count');
  let genre = 'hepsi';
  let visible = cards;

  function simplify(text) {
    return text.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').trim();
  }

  const names = new Map(cards.map(card => [card, simplify(card.querySelector('h3').textContent)]));
  function update() {
    const term = simplify(search.value);
    visible = cards.filter(card => {
      const matches = (genre === 'hepsi' || genre === card.dataset.genre) && names.get(card).includes(term);
      card.hidden = !matches;
      return matches;
    });
    for (const collection of collections) collection.hidden = !collection.querySelector('.game:not([hidden])');
    filters.forEach(button => button.setAttribute('aria-pressed', String(genre === button.dataset.filter)));
    empty.hidden = visible.length !== 0;
    shuffle.disabled = visible.length === 0;
    status.textContent = visible.length + ' oyun gösteriliyor.';
  }

  filters.forEach(button => button.addEventListener('click', () => {
    genre = button.dataset.filter;
    update();
  }));
  search.addEventListener('input', update);
  reset.addEventListener('click', () => {
    genre = 'hepsi';
    search.value = '';
    update();
    search.focus();
  });
  shuffle.addEventListener('click', () => {
    if (visible.length) window.location.assign(visible[Math.floor(Math.random() * visible.length)].href);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== '/' || event.altKey || event.ctrlKey || event.metaKey || document.activeElement === search) return;
    event.preventDefault();
    search.focus();
  });
  update();
})();
