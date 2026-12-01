const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.card')];

filters.forEach((button) => button.addEventListener('click', () => {
  const selected = button.dataset.filter;
  filters.forEach((filter) => {
    const active = filter === button;
    filter.classList.toggle('active', active);
    filter.setAttribute('aria-pressed', String(active));
  });
  cards.forEach((card) => {
    const kinds = card.dataset.kind.split(' ');
    card.hidden = selected !== 'all' && !kinds.includes(selected);
  });
}));

document.querySelectorAll('.ask').forEach((button) => button.addEventListener('click', () => {
  const item = button.dataset.item;
  const text = `Oi! Vi a vitrine do Armazém das Cortinas e queria saber mais sobre ${item}. Vocês podem me orientar sobre opções disponíveis?`;
  window.open(`https://wa.me/5541991815170?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
}));

const reveal = document.querySelector('.reveal');
reveal.addEventListener('click', () => {
  const open = reveal.getAttribute('aria-pressed') !== 'true';
  reveal.setAttribute('aria-pressed', String(open));
  reveal.classList.toggle('open', open);
  reveal.querySelector('.reveal-label').innerHTML = open
    ? 'Ambiente revelado <b>↗</b>'
    : 'Abrir o ambiente <b>↗</b>';
});
