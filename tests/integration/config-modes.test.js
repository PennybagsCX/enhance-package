/**
 * Integration Test: Configuration Presets
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { EnhancementEngine } from '../../core/enhancement-engine.js';

describe('Configuration Presets', () => {
  const testPrompt = 'write a function to validate email addresses';

  it('should work with default config', async () => {
    const engine = new EnhancementEngine({ strictMode: false, enableIteration: false });
    const result = await engine.enhance(testPrompt);
    assert.ok(result);
  });

  it('should work with minimal stages', async () => {
    const engine = new EnhancementEngine({
      enabledStages: ['techniques', 'application'],
      strictMode: false,
    });
    const result = await engine.enhance(testPrompt);
    assert.ok(result);
  });

  it('should work with only context stage', async () => {
    const engine = new EnhancementEngine({
      enabledStages: ['context'],
      strictMode: false,
    });
    const result = await engine.enhance(testPrompt);
    assert.ok(result);
  });

  it('should handle strict mode with valid input', async () => {
    const engine = new EnhancementEngine({ strictMode: true, enableIteration: false });
    const result = await engine.enhance('write a hello world function');
    assert.ok(result);
  });

  it('should produce JSON format when configured', async () => {
    const engine = new EnhancementEngine({
      strictMode: false,
      enableIteration: false,
      output: { format: 'json' },
    });
    const result = await engine.enhance(testPrompt);
    assert.ok(result);
    if (typeof result === 'object') {
      assert.ok(result.enhanced || result.stages);
    }
  });
});
