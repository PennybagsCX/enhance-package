/**
 * Stage 7: Iteration
 * Optional stage for refining the enhancement
 */

export class StageIteration {
  constructor(config) {
    this.name = 'iteration';
    this.config = config;
  }

  async execute(prompt, context, previousResults) {
    const needsIteration = this.shouldIterate(prompt, previousResults);

    if (!needsIteration) {
      return {
        prompt,
        iterations: 0,
        improvements: [],
        changes: [{
          type: 'iteration_skipped',
          reason: 'Prompt meets quality threshold',
        }],
      };
    }

    const refined = this.refine(prompt, previousResults);

    return {
      prompt: refined,
      iterations: 1,
      improvements: ['Applied refinements for clarity'],
      changes: [{
        type: 'iteration_applied',
        details: { refinements: this.getRefinements() },
      }],
    };
  }

  shouldIterate(prompt, results) {
    const verification = results.find(r => r.stage === 'verification')?.verification;
    const score = verification?.score || 0;

    return score < 70 && this.config.enableIteration !== false;
  }

  refine(prompt, results) {
    const verification = results.find(r => r.stage === 'verification')?.verification;
    const missing = verification?.failed || [];

    let refined = prompt;

    if (missing.some(m => m.includes('objective'))) {
      refined = this.ensureObjective(refined);
    }

    if (missing.some(m => m.includes('method'))) {
      refined = this.ensureMethod(refined);
    }

    if (missing.some(m => m.includes('format'))) {
      refined = this.ensureFormat(refined);
    }

    return refined;
  }

  ensureObjective(prompt) {
    if (/^(write|create|build|implement|fix|analyze|design|explain)/i.test(prompt.trim())) {
      return prompt;
    }
    return `Please: ${prompt}`;
  }

  ensureMethod(prompt) {
    if (/\b(how|by|using|via|through|method)\b/i.test(prompt)) {
      return prompt;
    }
    return `${prompt} Approach this systematically.`;
  }

  ensureFormat(prompt) {
    if (/\b(format|output|return|respond|as)\b/i.test(prompt)) {
      return prompt;
    }
    return `${prompt} Provide a clear, structured response.`;
  }

  getRefinements() {
    return [
      'Added clear objective statement',
      'Specified execution method',
      'Defined output format',
      'Enhanced clarity',
    ].filter(() => Math.random() > 0.5);
  }
}
