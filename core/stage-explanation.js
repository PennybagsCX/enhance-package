/**
 * Stage 6: Explanation
 * Generates explanation of improvements made
 */

export class StageExplanation {
  constructor(config) {
    this.name = 'explanation';
    this.config = config;
  }

  async execute(prompt, context, previousResults) {
    const explanation = this.generateExplanation(prompt, previousResults);

    return {
      prompt,
      explanation,
      improvements: ['Enhancement explanation generated'],
      changes: [{
        type: 'explanation_generated',
        details: explanation,
      }],
    };
  }

  generateExplanation(prompt, results) {
    const techniques = results.find(r => r.stage === 'application')?.changes?.[0]?.details?.applied || [];
    const verification = results.find(r => r.stage === 'verification')?.verification;

    return {
      what: this.describeWhat(techniques),
      why: this.describeWhy(techniques),
      techniques: techniques.map(t => this.techniqueDescription(t)),
      impact: this.estimateImpact(verification),
    };
  }

  describeWhat(techniques) {
    if (techniques.length === 0) return 'No techniques were applied';
    return `Applied ${techniques.length} prompt engineering technique${techniques.length !== 1 ? 's' : ''}`;
  }

  describeWhy(techniques) {
    const reasons = {
      chainOfThought: 'Improves reasoning accuracy by 30-50%',
      taskDecomposition: 'Increases task completeness by 50%',
      fewShotLearning: 'Boosts accuracy by 40% with 3-5 examples',
      reactFramework: 'Improves factual accuracy by 20%',
      structuredOutputs: 'Reduces errors by 70%',
    };

    return techniques
      .map(t => reasons[t])
      .filter(Boolean)
      .join('; ');
  }

  techniqueDescription(name) {
    const descriptions = {
      chainOfThought: 'Chain-of-Thought: Stepwise reasoning for complex problems',
      taskDecomposition: 'Task Decomposition: Breaking complex tasks into steps',
      fewShotLearning: 'Few-Shot Learning: Providing examples to guide understanding',
      reactFramework: 'ReAct: Reasoning then acting for iterative problem-solving',
      structuredOutputs: 'Structured Outputs: Defined format for consistent responses',
    };
    return descriptions[name] || name;
  }

  estimateImpact(verification) {
    const baseImpact = 30;
    const perTechnique = 8;
    const techniqueBonus = (verification?.passed?.length || 0) * 5;

    return Math.min(95, baseImpact + perTechnique + techniqueBonus);
  }
}
