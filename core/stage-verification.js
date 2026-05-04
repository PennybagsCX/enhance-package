/**
 * Stage 5: Quality Verification
 * Verifies the enhanced prompt meets quality criteria
 */

export class StageVerification {
  constructor(config) {
    this.name = 'verification';
    this.config = config;
  }

  async execute(prompt, context, previousResults) {
    const checks = this.runChecks(prompt, context);

    return {
      prompt,
      verification: checks,
      improvements: checks.failed.length > 0
        ? [`Found ${checks.failed.length} issue${checks.failed.length !== 1 ? 's' : ''} to address`]
        : ['Prompt passes all quality checks'],
      changes: [{
        type: 'verification_complete',
        details: checks,
      }],
    };
  }

  runChecks(prompt, context) {
    return {
      passed: this.getPassedChecks(prompt),
      failed: this.getFailedChecks(prompt),
      score: this.calculateScore(prompt),
    };
  }

  getPassedChecks(prompt) {
    const checks = [];
    if (this.hasObjective(prompt)) checks.push('Clear objective');
    if (this.hasMethod(prompt)) checks.push('Execution method specified');
    if (this.hasOutputFormat(prompt)) checks.push('Output format defined');
    if (this.hasConstraints(prompt)) checks.push('Constraints identified');
    if (this.hasContext(prompt)) checks.push('Context provided');
    return checks;
  }

  getFailedChecks(prompt) {
    const checks = [];
    if (!this.hasObjective(prompt)) checks.push('Missing clear objective');
    if (!this.hasMethod(prompt)) checks.push('No execution method');
    if (!this.hasOutputFormat(prompt)) checks.push('Output format undefined');
    if (!this.hasConstraints(prompt)) checks.push('No constraints specified');
    if (!this.hasContext(prompt)) checks.push('Insufficient context');
    return checks;
  }

  hasObjective(prompt) {
    return /^(write|create|build|implement|fix|analyze|design|explain)/i.test(prompt.trim());
  }

  hasMethod(prompt) {
    return /\b(how|by|using|via|through|method)\b/i.test(prompt);
  }

  hasOutputFormat(prompt) {
    return /\b(format|output|return|respond|as)\b/i.test(prompt);
  }

  hasConstraints(prompt) {
    return /\b(must|should|limit|only|without|except)\b/i.test(prompt);
  }

  hasContext(prompt) {
    return prompt.length > 150 || /\b(because|context|background|given)\b/i.test(prompt);
  }

  calculateScore(prompt) {
    const total = 5;
    const passed = this.getPassedChecks(prompt).length;
    return Math.round((passed / total) * 100);
  }
}
