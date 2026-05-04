/**
 * Unit Tests: Stage 6 - Explanation
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { StageExplanation } from '../../core/stage-explanation.js';

describe('StageExplanation', () => {
  const stage = new StageExplanation({});

  it('should have name "explanation"', () => {
    assert.equal(stage.name, 'explanation');
  });

  it('should generate explanation with techniques applied', async () => {
    const previousResults = [{
      stage: 'application',
      changes: [{ type: 'techniques_applied', details: { applied: ['chainOfThought', 'taskDecomposition'] } }],
    }, {
      stage: 'verification',
      verification: { passed: ['Clear objective'], failed: [], score: 80 },
    }];

    const result = await stage.execute('write code', {}, previousResults);
    assert.ok(result.explanation);
    assert.ok(result.explanation.what);
    assert.ok(result.explanation.techniques.length > 0);
  });

  it('should estimate impact', async () => {
    const previousResults = [{
      stage: 'application',
      changes: [{ type: 'techniques_applied', details: { applied: ['chainOfThought'] } }],
    }, {
      stage: 'verification',
      verification: { passed: ['Clear objective', 'Has constraints'], failed: [], score: 90 },
    }];

    const result = await stage.execute('test', {}, previousResults);
    assert.ok(typeof result.explanation.impact === 'number');
    assert.ok(result.explanation.impact > 0);
    assert.ok(result.explanation.impact <= 95);
  });

  it('should handle no techniques applied', async () => {
    const previousResults = [{
      stage: 'application',
      changes: [{ type: 'techniques_applied', details: { applied: [] } }],
    }, {
      stage: 'verification',
      verification: { passed: [], failed: [], score: 50 },
    }];

    const result = await stage.execute('test', {}, previousResults);
    assert.ok(result.explanation.what.includes('No techniques'));
  });
});
