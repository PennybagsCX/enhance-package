/**
 * Stage 4: Enhancement Application
 * Applies selected techniques to the prompt
 */

export class StageApplication {
  constructor(config) {
    this.name = 'application';
    this.config = config;
  }

  async execute(prompt, context, previousResults) {
    const techniquesResult = previousResults.find(r => r.stage === 'techniques');
    const selectedTechniques = techniquesResult?.techniques || [];

    let enhancedPrompt = prompt;
    const applied = [];

    for (const technique of selectedTechniques) {
      const before = enhancedPrompt;
      enhancedPrompt = this.applyTechnique(technique, enhancedPrompt, context);
      if (enhancedPrompt !== before) {
        applied.push(technique);
      }
    }

    return {
      prompt: enhancedPrompt,
      improvements: [
        `Applied ${applied.length} technique${applied.length !== 1 ? 's' : ''}`,
        ...applied.map(t => `• ${this.techniqueLabel(t)}`),
      ],
      changes: [{
        type: 'techniques_applied',
        details: { applied, selected: selectedTechniques },
      }],
    };
  }

  applyTechnique(name, prompt, context) {
    const techniques = {
      chainOfThought: this.applyCoT,
      taskDecomposition: this.applyDecomposition,
      fewShotLearning: this.applyFewShot,
      reactFramework: this.applyReAct,
      structuredOutputs: this.applyStructured,
    };

    return techniques[name]?.call(this, prompt, context) || prompt;
  }

  applyCoT(prompt) {
    if (/think step|let's think|reasoning:/i.test(prompt)) return prompt;
    return `${prompt}\n\nThink step-by-step to reach your answer.`;
  }

  applyDecomposition(prompt) {
    if (/step 1|phase 1|break down/i.test(prompt)) return prompt;
    return `${prompt}\n\nBreak this into clear, actionable steps.`;
  }

  applyFewShot(prompt) {
    if (/example|for instance|e\.g\.|such as/i.test(prompt)) return prompt;
    return `${prompt}\n\nInclude examples where applicable to clarify your response.`;
  }

  applyReAct(prompt) {
    if (/thought:|action:|observation:/i.test(prompt)) return prompt;
    return `${prompt}\n\nReason about the problem, take action, then observe the result.`;
  }

  applyStructured(prompt) {
    if (/format:|output:|return as/i.test(prompt)) return prompt;
    return `${prompt}\n\nProvide your response in a clear, structured format.`;
  }

  techniqueLabel(name) {
    const labels = {
      chainOfThought: 'Stepwise reasoning',
      taskDecomposition: 'Task breakdown',
      fewShotLearning: 'Examples',
      reactFramework: 'Reasoning + Acting',
      structuredOutputs: 'Structured format',
    };
    return labels[name] || name;
  }
}
