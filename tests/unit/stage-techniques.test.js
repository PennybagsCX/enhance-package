/**
 * Unit Tests: Stage 3 - Technique Selection
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { StageTechniques } from '../../core/stage-techniques.js';

describe('StageTechniques', () => {
  const stage = new StageTechniques({});

  it('should have name "techniques"', () => {
    assert.equal(stage.name, 'techniques');
  });

  it('should select techniques for complex analysis', async () => {
    const previousResults = [{
      stage: 'intent',
      intent: {
        complexity: 'complex',
        taskCategory: 'analysis',
        implicitRequirements: [],
      },
    }, {
      stage: 'structure',
      structure: {
        hasClearGoal: false,
        hasOutputFormat: false,
      },
    }];

    const result = await stage.execute('analyze this code', {}, previousResults);
    assert.ok(result.techniques.length > 0);
    assert.ok(result.techniques.includes('chainOfThought'));
  });

  it('should select task decomposition for multi-step tasks', async () => {
    const previousResults = [{
      stage: 'intent',
      intent: { complexity: 'moderate', taskCategory: 'code_implementation', implicitRequirements: [] },
    }, {
      stage: 'structure',
      structure: { hasClearGoal: true, hasOutputFormat: true },
    }];

    const result = await stage.execute('build an API', {}, previousResults);
    assert.ok(result.techniques.includes('taskDecomposition'));
  });

  it('should select ReAct for bug fixes', async () => {
    const previousResults = [{
      stage: 'intent',
      intent: { complexity: 'moderate', taskCategory: 'bug_fix', implicitRequirements: ['error_handling'] },
    }, {
      stage: 'structure',
      structure: { hasClearGoal: true, hasOutputFormat: false },
    }];

    const result = await stage.execute('fix the login bug', {}, previousResults);
    assert.ok(result.techniques.includes('reactFramework'));
  });

  it('should return improvements listing selected techniques', async () => {
    const previousResults = [{
      stage: 'intent',
      intent: { complexity: 'moderate', taskCategory: 'code_implementation', implicitRequirements: [] },
    }, {
      stage: 'structure',
      structure: { hasClearGoal: true, hasOutputFormat: false },
    }];

    const result = await stage.execute('write code', {}, previousResults);
    assert.ok(result.improvements.length > 0);
  });
});
