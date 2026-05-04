/**
 * !Enhance Library
 * Embeddable prompt enhancement library
 */

export { EnhancementEngine, enhance } from '../core/enhancement-engine.js';
export { loadConfig, validateConfig } from '../config/loader.js';

// Convenience exports
export const techniques = {
  chainOfThought: (prompt) => {
    if (/think step|reasoning:/i.test(prompt)) return prompt;
    return `${prompt}\n\nThink step-by-step to reach your answer.`;
  },
  taskDecomposition: (prompt) => {
    if (/step 1|break down/i.test(prompt)) return prompt;
    return `${prompt}\n\nBreak this into clear, actionable steps.`;
  },
  fewShotLearning: (prompt) => {
    if (/example|for instance|e\.g\./i.test(prompt)) return prompt;
    return `${prompt}\n\nInclude examples where applicable to clarify your response.`;
  },
};

export const presets = {
  default: () => import('../config/default.json', { with: { type: 'json' } }),
  aggressive: () => import('../config/aggressive.json', { with: { type: 'json' } }),
  passive: () => import('../config/passive.json', { with: { type: 'json' } }),
};

// Quick enhance function with default config
export async function quickEnhance(prompt, options = {}) {
  return await enhance(prompt, { ...options, config: 'default' });
}
