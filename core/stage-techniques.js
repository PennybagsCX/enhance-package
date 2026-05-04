/**
 * Stage 3: Technique Selection
 * Selects appropriate prompt engineering techniques based on analysis
 */

import { chainOfThought } from './techniques/chain-of-thought.js';
import { taskDecomposition } from './techniques/task-decomposition.js';
import { fewShotLearning } from './techniques/few-shot-learning.js';
import { reactFramework } from './techniques/react-framework.js';
import { structuredOutputs } from './techniques/structured-outputs.js';

const TECHNIQUES = {
  chainOfThought,
  taskDecomposition,
  fewShotLearning,
  reactFramework,
  structuredOutputs,
};

export class StageTechniques {
  constructor(config) {
    this.name = 'techniques';
    this.config = config;
  }

  async execute(prompt, context, previousResults) {
    const intent = previousResults.find(r => r.stage === 'intent')?.intent;
    const structure = previousResults.find(r => r.stage === 'structure')?.structure;

    const selected = this.selectTechniques(prompt, { intent, structure });

    return {
      prompt,
      techniques: selected,
      improvements: [
        `Selected ${selected.length} applicable techniques`,
        ...selected.map(t => `• ${this.techniqueLabel(t)}`),
      ],
      changes: [{
        type: 'techniques_selected',
        details: selected,
      }],
    };
  }

  selectTechniques(prompt, analysis) {
    const techniques = [];
    const { intent, structure } = analysis;

    if (this.shouldUseCoT(intent, structure)) {
      techniques.push('chainOfThought');
    }

    if (this.shouldUseDecomposition(intent, structure)) {
      techniques.push('taskDecomposition');
    }

    if (this.shouldUseFewShot(intent, structure)) {
      techniques.push('fewShotLearning');
    }

    if (this.shouldUseReAct(intent, structure)) {
      techniques.push('reactFramework');
    }

    if (this.shouldUseStructured(intent, structure)) {
      techniques.push('structuredOutputs');
    }

    return techniques;
  }

  shouldUseCoT(intent, structure) {
    return intent?.complexity === 'complex' ||
           intent?.taskCategory === 'analysis' ||
           !structure?.hasClearGoal;
  }

  shouldUseDecomposition(intent, structure) {
    return intent?.complexity !== 'simple' ||
           /\b(step|phase|stage|then|after)\b/i.test(intent?.rawPrompt || '');
  }

  shouldUseFewShot(intent, structure) {
    return intent?.taskCategory === 'code_implementation' ||
           intent?.taskCategory === 'refactoring' ||
           !structure?.hasOutputFormat;
  }

  shouldUseReAct(intent, structure) {
    return intent?.taskCategory === 'bug_fix' ||
           intent?.taskCategory === 'analysis' ||
           intent?.implicitRequirements?.includes('error_handling');
  }

  shouldUseStructured(intent, structure) {
    return !structure?.hasOutputFormat ||
           intent?.taskCategory === 'analysis';
  }

  techniqueLabel(name) {
    const labels = {
      chainOfThought: 'Chain-of-Thought reasoning',
      taskDecomposition: 'Task decomposition',
      fewShotLearning: 'Few-shot examples',
      reactFramework: 'ReAct framework',
      structuredOutputs: 'Structured outputs',
    };
    return labels[name] || name;
  }

  applyTechniques(prompt, techniques) {
    let enhanced = prompt;
    for (const technique of techniques) {
      if (TECHNIQUES[technique]) {
        enhanced = TECHNIQUES[technique].apply(enhanced);
      }
    }
    return enhanced;
  }
}

export { TECHNIQUES };
