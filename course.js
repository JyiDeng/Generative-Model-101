'use strict';

function renderCourse() {
  const completed = new Set(available.filter(lesson => studyProgress.completed(lesson.page)).map(item => item.page));
  const nextLesson = available.find(lesson => !completed.has(lesson.page));
  document.querySelector('#total-lessons').textContent = lessons.length;
  document.querySelector('#core-lessons').textContent = curriculum.slice(0, 5).flatMap(group => group.lessons).length;
  document.querySelector('#chapters').innerHTML = curriculum.map((section, i) =>
    `<a href="#chapter-${i+1}"><span>${String(i+1).padStart(2, '0')}</span>${section.label}</a>`
  ).join('');
  document.querySelector('#finished-lessons').textContent = completed.size;
  const jepa = curriculum.find(section => section.label === 'JEPA').lessons;
  for (const [id, track, title] of [
    ['jepa', jepa, '从特征预测到机器人规划'],
    ['dino', dinoTrack, '从自监督读图到世界模型'],
  ]) {
    const pending = track.filter(lesson => !completed.has(lesson.page));
    const link = document.querySelector('#' + id + '-next');
    const next = pending[0] || track[0];
    link.href = id === 'dino' ? dinoHref(next) : next.page + '.html';
    const finished = track.length - pending.length;
    document.querySelector('#' + id + '-count').textContent = `${title} · 已测完 ${finished} / ${track.length} 课`;
    link.textContent = `${!finished ? '开始' : pending.length ? '继续' : '复习'} · ${next.name} →`;
  }
  const resume = document.querySelector('#next-lesson');
  resume.hidden = !nextLesson;
  if (nextLesson) {
    resume.href = `${nextLesson.page}.html`;
    resume.textContent = `${completed.size ? '继续学习' : '开始学习'} · 第 ${nextLesson.day} 课 · ${nextLesson.name} →`;
  }

  document.querySelector('#study-plan').innerHTML = curriculum.map((section, i) => {
    const inDino = section.label === 'DINO';
    const items = inDino ? dinoTrack : section.lessons;
    const href = item => inDino ? dinoHref(item) : item.page + '.html';
    const rowId = item => inDino ? 'dino-' + (items.indexOf(item) + 1) : 'day-' + item.day;
    return `
    <section class="plan-group" id="chapter-${i+1}">
      <h3>${i<5 ? '主线' : '选读'} · ${section.label}　${section.title}</h3>
      <p class="guide">${section.description}</p>
      ${items.some(item => item.unit) ? `<nav class="track-units" aria-label="${section.label} 单元">
        ${items.filter(item => item.unit).map(item => `<a class="text-link" href="#${rowId(item)}">${item.unit}</a>`).join('')}
      </nav>` : ''}
      <ol class="plan-list" start="${inDino ? 1 : items[0].day}">
        ${items.map((lesson, position) => {
          const done = completed.has(lesson.page);
          return `<li id="${rowId(lesson)}">
            <span class="plan-day">${inDino ? '专题 ' + (position + 1) : '第 ' + lesson.day + ' 课'}</span>
            <div class="plan-detail">
              ${lesson.unit ? `<div class="unit">${lesson.unit}</div>` : ''}
              <strong>${lesson.name}</strong>${lesson.lecun === undefined ? '' : ` <span class="credit">${lesson.lecun ? 'LeCun 署名研究' : '其他团队'}</span>`}${lesson.year ? ` <span>${lesson.year}</span>` : ''}
              <p>${lesson.focus}</p>
              <div class="plan-papers">
                ${lesson.sources.map(([label, url]) => `<a class="text-link" href="${url}" aria-label="${label} · ${lesson.name}">${label} ↗</a>`).join('')}
              </div>
              ${lesson.topics ? `<details class="plan-topics">
                <summary>查看本课模型与方法</summary>
                <div>${lesson.topics.map(([name, fragment]) => `<a class="text-link" href="${lesson.page}.html#${fragment}">${name}</a>`).join('')}</div>
              </details>` : ''}
            </div>
            <div class="plan-actions">
              ${lesson.page ? `<a class="row-link" href="${href(lesson)}" aria-label="${done ? '复习' : '学习'} ${lesson.name}">${done ? '复习 →' : '开始 →'}</a>` : '<span class="row-status">仅有安排</span>'}
              ${done ? '<span class="row-status completed-status">已测完</span>' : ''}
            </div>
          </li>`;
        }).join('')}
      </ol>
    </section>`;
  }).join('');
}

const modelIndex = available.flatMap(({ name, page, day, topics = [], lecun, dino }) => [
  { name, href: `${page}.html`, day, lecun, dino },
  ...topics.map(([topic, fragment]) => ({ name: topic, href: `${page}.html#${fragment}`, day })),
]);
modelIndex.push({ name: '潜空间扩散 Latent Diffusion LDM', href: 'stable-diffusion.html', day: lessons.find(lesson => lesson.page === 'stable-diffusion').day });

const modelSearch = document.querySelector('#model-search');
const modelResults = document.querySelector('#model-results');
const modelStatus = document.querySelector('#model-search-status');

function renderModelSearch() {
  const query = searchable(modelSearch.value);
  const found = query === 'dino' ? dinoTrack.map((item, i) => ({ ...item, day: i + 1, href: dinoHref(item) }))
    : query ? modelIndex.filter(model => matchesLesson(model, query)) : [];
  modelResults.innerHTML = found.map(({ name, href, day }) =>
    `<li><a class="text-link" href="${href}">${name}</a> <span>${query === 'dino' ? '专题 ' + day : '第 ' + day + ' 课'}</span></li>`
  ).join('');
  modelResults.hidden = !found.length;
  modelStatus.textContent = query ? (found.length ? `找到 ${found.length} 项` : '没有找到相关模型或课程。') : '';
}

function restoreLessonLink() {
  const target = document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView();
}

renderCourse();
restoreLessonLink();
renderModelSearch();
modelSearch.addEventListener('input', renderModelSearch);
window.addEventListener('pageshow', event => {
  if (event.persisted) renderCourse();
});
