const filterBar = document.querySelector('.filters');
if (filterBar) {
  const groups = document.querySelectorAll('.service-group');
  const buttons = [...filterBar.querySelectorAll('button')];

  function showCategory(category) {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === category));
    }
    for (const group of groups) {
      group.hidden = category !== '0' && group.dataset.group !== category;
    }
  }

  function showCurrentCategory() {
    const category = new URLSearchParams(location.search).get('category');
    showCategory(buttons.some(button => button.dataset.filter === category) ? category : '0');
  }

  filterBar.hidden = false;
  showCurrentCategory();
  window.addEventListener('popstate', showCurrentCategory);
  filterBar.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const url = new URL(location.href);
    if (button.dataset.filter === '0') url.searchParams.delete('category');
    else url.searchParams.set('category', button.dataset.filter);
    if (url.href !== location.href) history.pushState(null, '', url);
    showCategory(button.dataset.filter);
  });
}

const viewer = document.querySelector('.viewer');
if (viewer && typeof viewer.showModal === 'function') {
  const photos = [...document.querySelectorAll('.gallery a')];
  const image = viewer.querySelector('img');
  const caption = viewer.querySelector('p');
  let current = 0;

  function showPhoto(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    image.src = photo.href;
    image.alt = photo.querySelector('img').alt;
    caption.textContent = image.alt;
  }

  photos.forEach((photo, index) => {
    photo.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showPhoto(index);
      viewer.showModal();
    });
  });
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  for (const button of viewer.querySelectorAll('[data-step]')) {
    button.addEventListener('click', () => showPhoto(current + Number(button.dataset.step)));
  }
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
}
