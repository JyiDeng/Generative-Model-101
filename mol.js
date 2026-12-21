'use strict';
const beta = document.querySelector('#beta');
const gamma = document.querySelector('#gamma');
const count = document.querySelector('#count');
function renderMixture() {
  const b = beta.valueAsNumber / 100;
  const g = gamma.valueAsNumber / 100;
  const first = .2 ** (1 - b) * .9 ** b;
  const second = .8 ** (1 - b) * .1 ** b;
  const q = first / (first + second);
  const selected = count.value === '2' ? q : Number(q >= .5);
  const weights = [(1 - g) * selected, (1 - g) * (1 - selected), g];
  const percent = x => (100 * x).toFixed(1) + '%';
  document.querySelector('#bv').textContent = b.toFixed(2);
  document.querySelector('#gv').textContent = g.toFixed(2);
  document.querySelector('#prob').textContent = '筛选前，第 6 层的概率为 ' + percent(q) + '，第 20 层为 ' + percent(1 - q) + '。';
  document.querySelectorAll('#mix span').forEach((bar, i) => bar.style.width = percent(weights[i]));
  document.querySelector('#weights').textContent = ['第 6 层', '第 20 层', '保留层'].map((label, i) => label + ' ' + percent(weights[i])).join('　');
}
document.querySelector('#demo').addEventListener('input', renderMixture);
renderMixture();
