/**
 * !Enhance Core Engine
 * Main orchestrator for the 8-stage prompt enhancement pipeline
 */

import { loadConfig } from '../config/loader.js';
import { StageContext } from './stage-context.js';
import { StageIntent } from './stage-intent.js';
import { StageStructure } from './stage-structure.js';
import { StageTechniques } from './stage-techniques.js';
import { StageApplication } from './stage-application.js';
import { StageVerification } from './stage-verification.js';
import { StageExplanation } from './stage-explanation.js';
import { StageIteration } from './stage-iteration.js';

const STAGE_REGISTRY = {
  context: StageContext,
  intent: StageIntent,
  structure: StageStructure,
  techniques: StageTechniques,
  application: StageApplication,
  verification: StageVerification,
  explanation: StageExplanation,
  iteration: StageIteration,
};

export class EnhancementEngine {
  constructor(config = {}) {
    this.config = loadConfig(config);
    this.stages = this.loadStages(this.config.enabledStages || Object.keys(STAGE_REGISTRY));
  }

  loadStages(enabledStageNames) {
    return enabledStageNames
      .filter(name => STAGE_REGISTRY[name])
      .map(name => new STAGE_REGISTRY[name](this.config));
  }

  async enhance(prompt, context = {}) {
    const results = [];
    let currentPrompt = prompt;
    const startTime = Date.now();

    for (const stage of this.stages) {
      try {
        const result = await stage.execute(currentPrompt, context, results);
        results.push({
          stage: stage.name,
          ...result,
        });
        currentPrompt = result.prompt || currentPrompt;
      } catch (error) {
        if (this.config.strictMode) {
          throw new Error(`Stage ${stage.name} failed: ${error.message}`);
        }
        results.push({
          stage: stage.name,
          error: error.message,
          skipped: true,
        });
      }
    }

    const duration = Date.now() - startTime;

    return this.formatOutput(currentPrompt, results, { duration, context });
  }

  formatOutput(prompt, results, metadata) {
    const output = {
      original: this.config.includeOriginal ? this.config.originalPrompt : undefined,
      enhanced: prompt,
      improvements: this.extractImprovements(results),
      stages: results.map(r => ({
        name: r.stage,
        success: !r.skipped,
        changes: r.changes || [],
      })),
      metadata: {
        duration: metadata.duration,
        timestamp: new Date().toISOString(),
        config: this.config.presetName || 'default',
      },
    };

    if (this.config.output.format === 'boxed') {
      return this.formatBoxed(output);
    }

    return output;
  }

  extractImprovements(results) {
    return results
      .filter(r => !r.skipped && r.improvements)
      .flatMap(r => r.improvements);
  }

  formatBoxed(output) {
    const width = 65;
    const line = '═'.repeat(width);
    const improvements = output.improvements.map(i => `- ${i}`).join('\n');

    return `
${line}
ENHANCED PROMPT:
${line}

${output.enhanced}

${line}
IMPROVEMENTS:
${line}
${improvements}

Expected Impact: ${this.calculateImpact(output.stages)}% better implementation
${line}
`;
  }

  calculateImpact(stages) {
    const successfulStages = stages.filter(s => s.success).length;
    const baseImpact = 30;
    const perStageImpact = 8;
    return Math.min(95, baseImpact + (successfulStages * perStageImpact));
  }
}

export async function enhance(prompt, options = {}) {
  const engine = new EnhancementEngine(options.config);
  return await engine.enhance(prompt, options.context);
}
