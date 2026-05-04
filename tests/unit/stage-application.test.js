/**
 * Unit Tests: Stage 4 - Enhancement Application
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { StageApplication } from '../../core/stage-application.js';

describe('StageApplication', () => {
  const stage = new StageApplication({});

  it('should have name "application"', () => {
    assert.equal(stage.name, 'application');
  });

  it('should apply chain of thought technique', async () => {
    const previousResults = [{
      stage: 'techniques',
      techniques: ['chainOfThought'],
    }];

    const result = await stage.execute('explain recursion', {}, previousResults);
    assert.ok(result.prompt.includes('step'));
    assert.ok(result.improvements.length > 0);
  });

  it('should apply task decomposition technique', async () => {
    const previousResults = [{
      stage: 'techniques',
      techniques: ['taskDecomposition'],
    }];

    const result = await stage.execute('build a REST API', {}, previousResults);
    assert.ok(result.prompt.includes('step') || result.prompt.includes('Break'));
  });

  it('should apply structured outputs technique', async () => {
    const previousResults = [{
      stage: 'techniques',
      techniques: ['structuredOutputs'],
    }];

    const result = await stage.execute('compare frameworks', {}, previousResults);
    assert.ok(result.prompt.includes('structured') || result.prompt.includes('format'));
  });

  it('should apply multiple techniques', async () => {
    const previousResults = [{
      stage: 'techniques',
      techniques: ['chainOfThought', 'taskDecomposition', 'structuredOutputs'],
    }];

    const result = await stage.execute('analyze the codebase', {}, previousResults);
    assert.ok(result.prompt.length > 'analyze the codebase'.length);
  });

  it('should handle empty techniques list', async () => {
    const previousResults = [{
      stage: 'techniques',
      techniques: [],
    }];

    const result = await stage.execute('simple prompt', {}, previousResults);
    assert.equal(result.prompt, 'simple prompt');
  });

  it('should not duplicate already-applied techniques', async () => {
    const previousResults = [{
      stage: 'techniques',
      techniques: ['chainOfThought'],
    }];

    const result = await stage.execute('explain recursion think step-by-step', {}, previousResults);
    // Should not add duplicate "step" guidance
    const stepCount = (result.prompt.match(/step/gi) || []).length;
    assert.ok(stepCount < 5, 'Should not excessively duplicate step guidance');
  });
});
