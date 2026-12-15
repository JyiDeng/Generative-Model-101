'use strict';

const grid = document.querySelector('#figures');
const filter = document.querySelector('#filter');
const columnButtons = document.querySelectorAll('[data-columns]');
const preference = 'generative-model-101:gallery-columns';
const viewer = document.querySelector('#viewer');
let figures = [];
let current = 0;

function setColumns(columns) {
  grid.style.setProperty('--columns', columns);
  for (const button of columnButtons) {
    button.setAttribute('aria-pressed', button.dataset.columns === columns);
  }
}

let columns = '5';
try {
  const saved = localStorage.getItem(preference);
  if (['4', '5', '6'].includes(saved)) columns = saved;
} catch { /* 浏览器可能禁用了本地存储。 */ }
setColumns(columns);

for (const button of columnButtons) {
  button.addEventListener('click', () => {
    const top = document.querySelector('.gallery-tools').getBoundingClientRect().bottom;
    const anchor = Array.from(grid.children).find(card => card.getBoundingClientRect().bottom > top);
    const before = anchor?.getBoundingClientRect().top;
    setColumns(button.dataset.columns);
    if (anchor) window.scrollBy(0, anchor.getBoundingClientRect().top - before);
    try {
      localStorage.setItem(preference, button.dataset.columns);
    } catch { /* 当前页面仍可切换列数。 */ }
  });
}

function renderGallery() {
  const query = searchable(filter.value);
  const lessons = query === 'dino' ? dinoTrack : available;
  figures = lessons.flatMap(lesson => {
    const { page } = lesson;
    const images = mainFigures[page] || [];
    return images.map(([src, caption, name, source, anchor], index) => ({
      name, src, caption, source,
      href: (query === 'dino' ? dinoHref({ page }) : page + '.html') + '#' + anchor,
      number: images.length > 1 && images.every(image => image[2] === name)
        ? `${index + 1}/${images.length}` : '',
    })).filter(({ name }) => query === 'dino' || matchesLesson({ ...lesson, name }, query));
  });

  const count = new Set(figures.map(f => f.name)).size;
  document.querySelector('#summary').textContent = count
    ? `${count} 个模型 · ${figures.length} 张图　点图放大，点模型名查看课程。`
    : '图集中没有匹配的模型。';
  grid.innerHTML = figures.map(({ name, href, src, caption, number }, index) => `
    <div class="model-card">
      <button type="button" class="thumbnail" data-index="${index}" aria-label="放大 ${name} ${caption}">
        <img src="${src}" alt="${caption}" loading="lazy" decoding="async">
      </button>
      <a href="${href}">${name}${number ? `<small>${number}</small>` : ''}</a>
    </div>`).join('');
}

function showFigure(index) {
  current = (index + figures.length) % figures.length;
  const { name, href, src, caption, source } = figures[current];
  const credit = viewer.querySelector('#source');
  credit.hidden = !source;
  if (source) credit.href = source;
  else credit.removeAttribute('href');
  const link = viewer.querySelector('#viewer-name');
  link.textContent = name + ' · 查看课程 ↗';
  link.href = href;
  viewer.querySelector('#original').href = src;
  const image = viewer.querySelector('img');
  image.src = src;
  image.alt = caption;
  viewer.querySelector('#caption').textContent = caption;
  viewer.querySelector('#position').textContent = `${current + 1} / ${figures.length}`;
  viewer.querySelector('#prev').disabled = viewer.querySelector('#next').disabled = figures.length === 1;
  if (!viewer.open) viewer.showModal();
}

grid.addEventListener('click', event => {
  const button = event.target.closest('.thumbnail');
  if (button) showFigure(Number(button.dataset.index));
});
viewer.querySelector('#prev').addEventListener('click', () => showFigure(current - 1));
viewer.querySelector('#next').addEventListener('click', () => showFigure(current + 1));
viewer.querySelector('#close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showFigure(current - 1);
  if (event.key === 'ArrowRight') showFigure(current + 1);
});
filter.addEventListener('input', () => {
  history.replaceState({ query: filter.value }, '');
  renderGallery();
  window.scrollTo(0, 0);
});
filter.value = history.state?.query ?? new URLSearchParams(location.search).get('q') ?? '';
renderGallery();
