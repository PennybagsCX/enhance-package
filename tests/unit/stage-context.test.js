/**
 * Unit Tests: Stage 0 - Context Gathering
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { StageContext } from '../../core/stage-context.js';

describe('StageContext', () => {
  const stage = new StageContext({});

  it('should have name "context"', () => {
    assert.equal(stage.name, 'context');
  });

  it('should return prompt unchanged', async () => {
    const prompt = 'write a function';
    const result = await stage.execute(prompt, {}, []);
    assert.equal(result.prompt, prompt);
  });

  it('should return improvements array', async () => {
    const result = await stage.execute('test', {}, []);
    assert.ok(Array.isArray(result.improvements));
  });

  it('should return changes array', async () => {
    const result = await stage.execute('test', {}, []);
    assert.ok(Array.isArray(result.changes));
    assert.equal(result.changes[0].type, 'context_gathered');
  });

  it('should include context in result', async () => {
    const result = await stage.execute('test', {}, []);
    assert.ok(result.context);
    assert.ok(Array.isArray(result.context.techStack));
  });
});
