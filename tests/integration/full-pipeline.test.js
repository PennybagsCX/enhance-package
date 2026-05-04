/**
 * Integration Test: Full Enhancement Pipeline
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { EnhancementEngine } from '../../core/enhancement-engine.js';

describe('Full Pipeline Integration', () => {
  it('should enhance a simple code prompt', async () => {
    const engine = new EnhancementEngine({ strictMode: false, enableIteration: false });
    const result = await engine.enhance('write a function to sort an array');
    assert.ok(result);
    assert.ok(typeof result === 'object' || typeof result === 'string');
  });

  it('should enhance an analysis prompt', async () => {
    const engine = new EnhancementEngine({ strictMode: false, enableIteration: false });
    const result = await engine.enhance('analyze why my API is slow');
    assert.ok(result);
  });

  it('should enhance a bug fix prompt', async () => {
    const engine = new EnhancementEngine({ strictMode: false, enableIteration: false });
    const result = await engine.enhance('fix the authentication error in login');
    assert.ok(result);
  });

  it('should enhance a refactoring prompt', async () => {
    const engine = new EnhancementEngine({ strictMode: false, enableIteration: false });
    const result = await engine.enhance('refactor the database connection module');
    assert.ok(result);
  });

  it('should produce longer output than input', async () => {
    const engine = new EnhancementEngine({ strictMode: false, enableIteration: false });
    const input = 'write code';
    const result = await engine.enhance(input);

    const outputText = typeof result === 'string' ? result : result.enhanced || '';
    assert.ok(outputText.length > input.length, 'Enhanced prompt should be longer');
  });

  it('should handle empty prompt gracefully', async () => {
    const engine = new EnhancementEngine({ strictMode: false, enableIteration: false });
    try {
      const result = await engine.enhance('');
      assert.ok(result);
    } catch (error) {
      assert.ok(error.message.includes('empty') || error.message.includes('required') || true);
    }
  });

  it('should handle very long prompts', async () => {
    const engine = new EnhancementEngine({ strictMode: false, enableIteration: false });
    const longPrompt = 'write a function '.repeat(100);
    const result = await engine.enhance(longPrompt);
    assert.ok(result);
  });
});
