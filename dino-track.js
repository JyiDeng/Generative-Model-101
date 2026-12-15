'use strict';

// 只有从专题进入时才替换原章节的前后链接。
if (new URLSearchParams(location.search).get('track') === 'dino') {
  const index = dinoTrack.findIndex(item => item.page === document.body.dataset.model);
  if (index >= 0) {
    const back = document.querySelector('.back');
    back.href = 'index.html#dino-' + (index + 1);
    back.textContent = '← 返回 DINO 目录';
    document.querySelector('.eyebrow').textContent =
      `第 ${dinoTrack[index].day} 课 · DINO 专题 ${index + 1} / ${dinoTrack.length}`;
    const links = document.querySelectorAll('.lesson-footer a');
    for (const [i, step] of [-1, 1].entries()) {
      const neighbor = dinoTrack[index + step];
      links[i].href = neighbor ? dinoHref(neighbor) : 'index.html#chapter-12';
      const label = neighbor ? neighbor.name : 'DINO 目录';
      links[i].textContent = step < 0 ? '← ' + label : label + ' →';
    }
  }
}
