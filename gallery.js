'use strict';

const grid = document.querySelector('#figures');
const filter = document.querySelector('#filter');
const reading = document.querySelector('#reading');
const readingLink = document.querySelector('#reading-link');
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
  const matches = query === 'dino' ? dinoTrack : available.filter(lesson =>
    matchesLesson(lesson, query) || (query !== 'jepa' && (lesson.topics || []).some(([topic]) => searchable(topic).includes(query)))
  );
  const illustrated = matches.filter(lesson => mainFigures[lesson.page]);
  const textLessons = matches.filter(lesson => !mainFigures[lesson.page]);
  figures = illustrated.flatMap(({ name, page }) => mainFigures[page].map(([src, caption], index, images) => ({
    name: page === 'perceiver' ? ['Perceiver', 'Perceiver IO'][index] : name,
    href: (query === 'dino' ? dinoHref({ page }) : page + '.html') + '#figures', src, caption,
    number: images.length > 1 ? `${index + 1}/${images.length}` : '',
  })));

  document.querySelector('#summary').textContent = !matches.length ? '没有找到相关模型或课程。'
    : figures.length ? `${illustrated.length} 节课 · ${figures.length} 张主图　点图放大，点模型名查看课程。`
    : '匹配的课程暂无主图。';
  grid.innerHTML = figures.map(({ name, href, src, caption, number }, index) => `
    <div class="model-card">
      <button type="button" class="thumbnail" data-index="${index}" aria-label="放大 ${name} ${caption}">
        <img src="${src}" alt="${caption}" loading="lazy" decoding="async">
      </button>
      <a href="${href}">${name}${number ? `<small>${number}</small>` : ''}</a>
    </div>`).join('');

  reading.hidden = !textLessons.length;
  readingLink.hidden = !textLessons.length || !figures.length;
  readingLink.textContent = `另有 ${textLessons.length} 节课暂无主图 ↓`;
  reading.querySelector('.reading-list').innerHTML = textLessons.map(({ name, page, topics = [] }) => `
    <div>
      <a class="text-link" href="${page}.html">${name}</a>
      ${topics.length ? `<details ${query ? 'open' : ''}>
        <summary>本课模型与方法</summary>
        ${topics.map(([topic, fragment]) => `<a href="${page}.html#${fragment}">${topic}</a>`).join('')}
      </details>` : ''}
    </div>`).join('');
}

function showFigure(index) {
  current = (index + figures.length) % figures.length;
  const { name, href, src, caption } = figures[current];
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
