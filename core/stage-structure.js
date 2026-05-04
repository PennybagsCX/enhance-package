/**
 * Stage 2: Structure Assessment
 * Evaluates prompt for clarity, completeness, and quality
 */

export class StageStructure {
  constructor(config) {
    this.name = 'structure';
    this.config = config;
  }

  async execute(prompt, context, previousResults) {
    const assessment = this.assessStructure(prompt);

    return {
      prompt,
      structure: assessment,
      improvements: this.getImprovements(assessment),
      changes: [{
        type: 'structure_assessed',
        details: assessment,
      }],
    };
  }

  assessStructure(prompt) {
    const hasClearGoal = this.hasClearGoal(prompt);
    const hasConstraints = this.hasConstraints(prompt);
    const hasOutputFormat = this.hasOutputFormat(prompt);
    const hasContext = this.hasContext(prompt);
    const hasRoleClarity = this.hasRoleClarity(prompt);

    const boolChecks = [hasClearGoal, hasConstraints, hasOutputFormat, hasContext, hasRoleClarity];
    const trueCount = boolChecks.filter(Boolean).length;
    const overallScore = Math.round((trueCount / boolChecks.length) * 100);

    return {
      hasClearGoal,
      hasConstraints,
      hasOutputFormat,
      hasContext,
      hasRoleClarity,
      overallScore,
    };
  }

  hasClearGoal(prompt) {
    const goalPatterns = [
      /^(write|create|build|implement|fix|analyze|design)/i,
      /\b(goal|objective|purpose|aim|target)\b.*:/i,
    ];
    return goalPatterns.some(p => p.test(prompt));
  }

  hasConstraints(prompt) {
    const constraintPatterns = [
      /\b(must|should|shall|require|constraint|limit)\b/i,
      /\b(only|without|except|but not)\b/i,
      /\b\d+\s*(words?|lines?|chars?)\b/i,
    ];
    return constraintPatterns.some(p => p.test(prompt));
  }

  hasOutputFormat(prompt) {
    const formatPatterns = [
      /\b(format|output|return|respond|as)\s*(json|markdown|html|xml|csv)/i,
      /\b(table|list|bullet|numbered)\b/i,
    ];
    return formatPatterns.some(p => p.test(prompt));
  }

  hasContext(prompt) {
    return prompt.includes('because') ||
           prompt.includes('context') ||
           prompt.includes('background') ||
           prompt.length > 200;
  }

  hasRoleClarity(prompt) {
    const rolePatterns = [
      /\b(act as|you are|role|persona|expert|specialist)\b/i,
      /\b(as a|in the role of)\b/i,
    ];
    return rolePatterns.some(p => p.test(prompt));
  }

  getImprovements(assessment) {
    const improvements = [];
    if (!assessment.hasClearGoal) improvements.push('Add clear goal statement');
    if (!assessment.hasConstraints) improvements.push('Define constraints');
    if (!assessment.hasOutputFormat) improvements.push('Specify output format');
    if (!assessment.hasContext) improvements.push('Provide context');
    if (!assessment.hasRoleClarity) improvements.push('Clarify role');
    return improvements;
  }
}
