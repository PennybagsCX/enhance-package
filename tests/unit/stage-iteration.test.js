/**
 * Unit Tests: Stage 7 - Iteration
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { StageIteration } from '../../core/stage-iteration.js';

describe('StageIteration', () => {
  it('should have name "iteration"', () => {
    const stage = new StageIteration({});
    assert.equal(stage.name, 'iteration');
  });

  it('should skip iteration when score is high', async () => {
    const stage = new StageIteration({});
    const previousResults = [{
      stage: 'verification',
      verification: { passed: ['Clear objective'], failed: [], score: 90 },
    }];

    const result = await stage.execute('write code', {}, previousResults);
    assert.equal(result.iterations, 0);
    assert.ok(result.changes[0].type === 'iteration_skipped');
  });

  it('should iterate when score is low', async () => {
    const stage = new StageIteration({});
    const previousResults = [{
      stage: 'verification',
      verification: { passed: [], failed: ['Missing clear objective', 'No constraints'], score: 20 },
    }];

    const result = await stage.execute('thing', {}, previousResults);
    assert.equal(result.iterations, 1);
    assert.ok(result.prompt !== 'thing' || result.changes[0].type === 'iteration_applied');
  });

  it('should skip iteration when disabled', async () => {
    const stage = new StageIteration({ enableIteration: false });
    const previousResults = [{
      stage: 'verification',
      verification: { passed: [], failed: ['Missing clear objective'], score: 10 },
    }];

    const result = await stage.execute('bad prompt', {}, previousResults);
    assert.equal(result.iterations, 0);
  });
});
