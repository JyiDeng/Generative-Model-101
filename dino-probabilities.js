(() => {
  const demo = document.querySelector('#probability-demo');
  const teacher = demo.querySelector('#teacher-prob');
  const student = demo.querySelector('#student-prob');
  function render() {
    const p = teacher.valueAsNumber / 100;
    const q = student.valueAsNumber / 100;
    const entropy = -p * Math.log(p) - (1 - p) * Math.log(1 - p);
    const kl = p * Math.log(p / q) + (1 - p) * Math.log((1 - p) / (1 - q));
    for (const input of [teacher, student]) {
      const pair = input.value + '%，' + (100 - input.valueAsNumber) + '%';
      input.setAttribute('aria-valuetext', pair);
      demo.querySelector('#' + input.id + '-pair').textContent = pair;
    }
    demo.querySelector('#entropy').textContent = entropy.toFixed(3);
    demo.querySelector('#divergence').textContent = kl.toFixed(3);
    demo.querySelector('#cross-entropy').textContent = (entropy + kl).toFixed(3);
  }
  demo.addEventListener('input', render);
  for (const button of demo.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      teacher.value = button.dataset.teacher;
      student.value = button.dataset.student;
      render();
    });
  }
  render();
})();
