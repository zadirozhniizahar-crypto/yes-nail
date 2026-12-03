const filterBar = document.querySelector('.filters');
const cards = [...document.querySelectorAll('.card')];
filterBar.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  for (const option of filterBar.children) option.setAttribute('aria-pressed', String(option === button));
  for (const card of cards) card.hidden = Boolean(button.dataset.category && button.dataset.category !== card.dataset.category);
});
