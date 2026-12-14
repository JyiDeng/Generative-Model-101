'use strict';

const startQuiz = document.querySelector('#start-quiz');
const quiz = document.querySelector('#quiz');
const score = document.querySelector('#quiz-score');
const fields = [...quiz.querySelectorAll('fieldset')];
const model = document.body.dataset.model;
const answers = studyProgress.read(model);

function renderAnswer(field, option) {
  const correct = Number(field.dataset.answer);
  field.querySelectorAll('.option').forEach(label => {
    const value = Number(label.querySelector('input').value);
    label.classList.toggle('is-correct', value === correct);
    label.classList.toggle('is-wrong', value === option && option !== correct);
  });
  const feedback = field.querySelector('.feedback');
  feedback.textContent = `${option === correct ? '答对了。' : '答错了。'}${field.dataset.explanation}`;
  feedback.classList.toggle('incorrect', option !== correct);
}

function renderScore() {
  const answered = fields.filter(field => Number.isInteger(answers[field.dataset.number]));
  const correct = answered.filter(field => answers[field.dataset.number] === Number(field.dataset.answer));
  score.textContent = `已答 ${answered.length} / ${fields.length} · 答对 ${correct.length} 道`;
}

for (const field of fields) {
  const option = answers[field.dataset.number];
  if (!Number.isInteger(option)) continue;
  const input = field.querySelector(`input[value="${option}"]`);
  if (input) {
    input.checked = true;
    renderAnswer(field, option);
  }
}
renderScore();

startQuiz.addEventListener('click', () => {
  quiz.hidden = false;
  startQuiz.setAttribute('aria-expanded', 'true');
  quiz.querySelector('h2').focus();
  quiz.scrollIntoView({ block: 'start' });
});

quiz.addEventListener('change', event => {
  const input = event.target;
  if (!input.matches('input[type="radio"]')) return;
  const field = input.closest('fieldset');
  const option = Number(input.value);
  answers[field.dataset.number] = option;
  renderAnswer(field, option);
  renderScore();
  studyProgress.save(model, answers);
});
