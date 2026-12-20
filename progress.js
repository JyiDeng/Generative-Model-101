'use strict';

const mergedTopics = {"h-jepa": ["h-jepa-antmaze"], "dino": ["dino-backbones"], "dinov2": ["dinov2-data", "dinov2-registers", "dinotxt"], "dinov3": ["dinov3-distill", "dinov3-sizes", "dinov3-dense", "dinov3-sat"], "i-jepa": ["jepa", "jepa-ema"], "v-jepa-2": ["v-jepa-2-ac"]};

const studyProgress = {
  read(model) {
    const answers = this.readStored(model);
    (mergedTopics[model] || []).forEach((topic, i) => {
      const saved = this.readStored(topic);
      for (let n = 1; n <= 5; n++) {
        if (Number.isInteger(saved[n])) answers[5 * (i + 1) + n] ??= saved[n];
      }
    });
    return answers;
  },

  readStored(model) {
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
    const count = 5 * (1 + (mergedTopics[model]?.length || 0));
    return Array.from({ length: count }, (_, i) => i + 1).every(n => Number.isInteger(answers[n]));
  }
};
