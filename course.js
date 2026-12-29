'use strict';

const unfinished = document.querySelector('#unfinished');
const filterKey = 'generative-model-101:unfinished-only';
const modelSearch = document.querySelector('#model-search');
const modelResults = document.querySelector('#model-results');
const modelStatus = document.querySelector('#model-search-status');
const completed = new Set();

const sections = curriculum.map((section, i) => {
  const dino = section.label === 'DINO';
  const items = dino ? dinoTrack : section.lessons;
  let unit = '';
  const rows = items.map((lesson, index) => {
    if (lesson.unit) unit = lesson.unit;
    return {
      ...lesson, unit,
      id: dino ? 'dino-' + (index + 1) : 'day-' + lesson.day,
      number: dino ? '专题 ' + (index + 1) : '第 ' + lesson.day + ' 课',
      href: dino ? dinoHref(lesson) : lesson.page + '.html',
    };
  });
  return { ...section, rows, id: 'chapter-' + (i + 1) };
});

const researchLessons = [{
  page: 'mol',
  name: '同一张照片，换个问题该读哪一层？ · Mixture of Layers (MoL)',
  focus: '用黑杯子上的小字理解视觉模型怎样根据问题和图块选择特征层。',
  year: '2026',
  sources: [['论文', 'https://arxiv.org/abs/2610.09440'], ['项目页', 'https://wjdghks950.github.io/mol.github.io/']],
}, {
  page: 'jepa-research',
  name: 'JEPA 怎样选择保留的信息？ · 逐图读 13 篇论文',
  focus: '比较预测目标、防坍缩约束、特征选择和控制任务，逐步读原图，再核对论文实验。',
  year: '2022 至 2026',
  sources: [['研究脉络', 'jepa-research.html#map'], ['争议与局限', 'jepa-questions.html'], ['跨论文对照', 'jepa-matrix.html'], ['作者提出的后续问题', 'jepa-matrix.html#future']],
}].map((lesson, index) => ({
  ...lesson, id: 'research-' + lesson.page, number: '问题 ' + (index + 1), href: lesson.page + '.html',
}));

sections.push({
  id: 'research', label: '研究问题', title: '从具体问题读论文',
  description: '每课从一个待解释的现象出发，结合论文原图和实验数据，判断作者的方法能回答哪些问题。',
  rows: researchLessons,
});

function visible(item) {
  return !unfinished.checked || !completed.has(item.page);
}

function renderSection(section) {
  const rows = section.rows.filter(visible);
  if (!rows.length) return '';
  // 若一个单元的首课已完成，链接指向该单元第一节可见课。
  const starts = rows.filter((row, i) => row.unit && row.unit !== rows[i - 1]?.unit);
  return `
    <section class="plan-group" id="${section.id}">
      <h2>${section.label}</h2>
      <details class="guide"><summary>${section.title}</summary><p>${section.description}</p></details>
      ${starts.length ? `<nav class="track-units" aria-label="${section.label} 单元">
        ${starts.map(row => `<a class="text-link" href="#${row.id}">${row.unit}</a>`).join('')}
      </nav>` : ''}
      ${section.label === 'JEPA' ? '<p><a class="text-link" href="jepa-research.html">研究问题 · JEPA 怎样选择保留的信息？逐图读 13 篇论文 →</a></p><p><a class="text-link" href="jepa-matrix.html">JEPA 论文总表 · 6 个问题、77 篇论文、58 条后续问题 →</a></p>' : ''}
      <ol class="plan-list">
        ${rows.map(row => {
          const done = completed.has(row.page);
          return `<li id="${row.id}" data-page="${row.page}">
            <span class="plan-day">${row.number}</span>
            <div class="plan-detail">
              ${starts.includes(row) ? `<div class="unit">${row.unit}</div>` : ''}
              <a class="lesson-name" href="${row.href}">${row.name}</a>
              ${row.lecun === undefined ? '' : `<span class="credit">${row.lecun ? 'LeCun 署名研究' : '其他团队'}</span>`}
              ${row.year ? `<span>${row.year}</span>` : ''}
              <details class="plan-topics">
                <summary>简介与资料</summary>
                <p>${row.focus}</p>
                <div>${row.sources.map(([label, url]) => `<a class="text-link" href="${url}">${label} ↗</a>`).join('')}</div>
                ${row.topics ? `<div>${row.topics.map(([name, fragment]) => `<a class="text-link" href="${row.href}#${fragment}">${name}</a>`).join('')}</div>` : ''}
              </details>
            </div>
            <a class="row-link" href="${row.href}" aria-label="${done ? '复习' : '学习'} ${row.name}">${done ? '已学 ✓' : '开始 →'}</a>
          </li>`;
        }).join('')}
      </ol>
    </section>`;
}

const modelIndex = available.flatMap(({ name, page, day, topics = [], lecun, dino }) => [
  { name, page, href: `${page}.html`, day, lecun, dino },
  ...topics.map(([topic, fragment]) => ({ name: topic, page, href: `${page}.html#${fragment}`, day })),
]);
modelIndex.push({ name: '潜空间扩散 Latent Diffusion LDM', page: 'stable-diffusion', href: 'stable-diffusion.html', day: lessons.find(lesson => lesson.page === 'stable-diffusion').day });

modelIndex.push({ name: 'DINOv2、I-JEPA 与 MAE 的 Mask Token 和预测目标', page: 'masked-models', href: 'masked-models.html', number: '对照专题' });

modelIndex.push(...researchLessons);
modelIndex.push({ name: 'JEPA 跨论文对照 · 完全坍缩、维度坍缩、信息保留、状态识别、控制与后续问题', page: 'jepa-matrix', href: 'jepa-matrix.html', number: '论文总表' });

function renderModelSearch() {
  const query = searchable(modelSearch.value);
  const found = query === 'dino' ? sections.find(section => section.label === 'DINO').rows.filter(visible)
    : query ? modelIndex.filter(model => visible(model) && matchesLesson(model, query)) : [];
  modelResults.innerHTML = found.map(({ name, href, number, day }) =>
    `<li><a class="text-link" href="${href}">${name}</a> <span>${number || '第 ' + day + ' 课'}</span></li>`
  ).join('');
  modelResults.hidden = !found.length;
  modelStatus.textContent = query ? (found.length ? `找到 ${found.length} 项` :
    unfinished.checked ? '没有匹配的未学课程。' : '没有找到相关模型或课程。') : '';
}

function renderCourse() {
  completed.clear();
  for (const lesson of [...available, ...researchLessons]) {
    if (studyProgress.completed(lesson.page)) completed.add(lesson.page);
  }
  const groups = sections.filter(section => section.rows.some(visible));
  document.querySelector('#chapters').innerHTML = groups.map(section =>
    `<a href="#${section.id}">${section.label}</a>`
  ).join('');
  document.querySelector('#study-plan').innerHTML = groups.map(renderSection).join('') ||
    '<p role="status">全部课程都已学完。取消勾选“只看未学”即可复习。</p>';
  renderModelSearch();
}

function restoreLessonLink() {
  const id = location.hash.slice(1);
  let target = document.getElementById(id);
  if (!target && unfinished.checked) {
    const rows = sections.flatMap(section => section.rows);
    const index = rows.findIndex(row => row.id === id);
    const next = index < 0 ? null : rows.slice(index + 1).find(visible);
    if (next) target = document.getElementById(next.id);
  }
  target?.scrollIntoView();
}

function refresh() {
  try { unfinished.checked = localStorage.getItem(filterKey) === '1'; } catch {}
  renderCourse();
}

unfinished.addEventListener('change', () => {
  const anchor = window.scrollY > 120 && [...document.querySelectorAll('.plan-list li')].find(row => {
    const rect = row.getBoundingClientRect();
    return rect.bottom > 60 && rect.top < window.innerHeight &&
      (!unfinished.checked || !completed.has(row.dataset.page));
  });
  const before = anchor && anchor.getBoundingClientRect().top;
  try { localStorage.setItem(filterKey, unfinished.checked ? '1' : '0'); } catch {}
  renderCourse();
  const after = anchor && document.getElementById(anchor.id);
  if (after) window.scrollBy(0, after.getBoundingClientRect().top - before);
});
modelSearch.addEventListener('input', () => {
  renderModelSearch();
  if (modelSearch.value && window.scrollY > 44) window.scrollTo(0, 0);
});
window.addEventListener('storage', event => {
  if (!event.key || event.key.startsWith('generative-model-101:')) refresh();
});
window.addEventListener('pageshow', event => {
  if (event.persisted) refresh();
});
refresh();
restoreLessonLink();
