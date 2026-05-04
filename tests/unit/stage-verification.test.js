/**
 * Unit Tests: Stage 5 - Quality Verification
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { StageVerification } from '../../core/stage-verification.js';

describe('StageVerification', () => {
  const stage = new StageVerification({});

  it('should have name "verification"', () => {
    assert.equal(stage.name, 'verification');
  });

  it('should pass a well-structured prompt', async () => {
    const result = await stage.execute(
      'write a function that must handle errors and return results as JSON',
      {}, []
    );
    assert.ok(result.verification.passed.length > 0);
    assert.ok(result.verification.score > 0);
  });

  it('should fail a poorly-structured prompt', async () => {
    const result = await stage.execute('thing', {}, []);
    assert.ok(result.verification.failed.length > 0);
  });

  it('should calculate a score between 0 and 100', async () => {
    const result = await stage.execute('write code', {}, []);
    assert.ok(result.verification.score >= 0);
    assert.ok(result.verification.score <= 100);
  });

  it('should list passed and failed checks', async () => {
    const result = await stage.execute('write a function', {}, []);
    assert.ok(Array.isArray(result.verification.passed));
    assert.ok(Array.isArray(result.verification.failed));
    assert.ok(Array.isArray(result.improvements));
  });
});
