'use strict';

const studyProgress = {
  read(model) {
    try {
      const answers = JSON.parse(localStorage.getItem(`generative-model-101:answers:${model}`)) ?? {};
      return typeof answers === 'object' ? answers : {};
    } catch {
      return {};
    }
  },

  save(model, answers) {
    try {
      localStorage.setItem(`generative-model-101:answers:${model}`, JSON.stringify(answers));
    } catch {
      // Feedback stays available when the browser blocks local storage.
    }
  },

  completed(model) {
    const answers = this.read(model);
    return [1, 2, 3, 4, 5].every(number => Number.isInteger(answers[number]));
  }
};
