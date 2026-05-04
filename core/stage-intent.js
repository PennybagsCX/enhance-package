/**
 * Stage 1: Intent Analysis
 * Extracts core objective, identifies implicit requirements, detects task type
 */

export class StageIntent {
  constructor(config) {
    this.name = 'intent';
    this.config = config;
  }

  async execute(prompt, context, previousResults) {
    const analysis = this.analyzeIntent(prompt);

    return {
      prompt,
      intent: analysis,
      improvements: [
        'Identified core objective',
        analysis.implicitRequirements.length > 0 ? 'Detected implicit requirements' : null,
        'Classified task complexity',
      ].filter(Boolean),
      changes: [{
        type: 'intent_analyzed',
        details: analysis,
      }],
    };
  }

  analyzeIntent(prompt) {
    return {
      coreObjective: this.extractObjective(prompt),
      implicitRequirements: this.extractImplicitRequirements(prompt),
      taskCategory: this.classifyTask(prompt),
      complexity: this.assessComplexity(prompt),
    };
  }

  extractObjective(prompt) {
    const sentences = prompt.split(/[.!?]+/).filter(s => s.trim());
    return sentences[0]?.trim() || prompt.substring(0, 100);
  }

  extractImplicitRequirements(prompt) {
    const requirements = [];
    const patterns = [
      { pattern: /\b(test|testing|tests)\b/i, requirement: 'testing' },
      { pattern: /\b(documentation|docs|document)\b/i, requirement: 'documentation' },
      { pattern: /\b(error handling|validation|verify)\b/i, requirement: 'error_handling' },
      { pattern: /\b(performance|optimize|fast|efficient)\b/i, requirement: 'performance' },
      { pattern: /\b(security|secure|auth|authentication)\b/i, requirement: 'security' },
    ];

    for (const { pattern, requirement } of patterns) {
      if (pattern.test(prompt) && !requirements.includes(requirement)) {
        requirements.push(requirement);
      }
    }

    return requirements;
  }

  classifyTask(prompt) {
    const categories = [
      { name: 'code_implementation', patterns: [/write|create|implement|build|develop/i, /function|class|component/i] },
      { name: 'bug_fix', patterns: [/fix|debug|resolve|error|bug/i] },
      { name: 'refactoring', patterns: [/refactor|restructure|clean|organize/i] },
      { name: 'analysis', patterns: [/analyze|review|examine|investigate/i] },
      { name: 'documentation', patterns: [/document|explain|describe/i] },
      { name: 'testing', patterns: [/test|spec|verify|validate/i] },
      { name: 'design', patterns: [/design|architecture|structure|layout/i] },
    ];

    for (const { name, patterns } of categories) {
      if (patterns.some(p => p.test(prompt))) {
        return name;
      }
    }

    return 'general';
  }

  assessComplexity(prompt) {
    const indicators = {
      wordCount: prompt.split(/\s+/).length,
      hasSteps: /\b(step|phase|stage|then|after|before)\b/i.test(prompt),
      hasConstraints: /\b(must|should|require|constraint|limit)\b/i.test(prompt),
      hasMultipleParts: /\b(and|also|additionally|plus|with)\b/i.test(prompt),
    };

    let score = 0;
    if (indicators.wordCount > 50) score += 1;
    if (indicators.hasSteps) score += 1;
    if (indicators.hasConstraints) score += 1;
    if (indicators.hasMultipleParts) score += 1;

    if (score <= 1) return 'simple';
    if (score <= 2) return 'moderate';
    return 'complex';
  }
}
