/**
 * Unit Tests: Stage 2 - Structure Assessment
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { StageStructure } from '../../core/stage-structure.js';

describe('StageStructure', () => {
  const stage = new StageStructure({});

  it('should have name "structure"', () => {
    assert.equal(stage.name, 'structure');
  });

  it('should detect clear goal', async () => {
    const result = await stage.execute('write a function that sorts an array', {}, []);
    assert.ok(result.structure.hasClearGoal);
  });

  it('should detect missing goal', async () => {
    const result = await stage.execute('i like turtles', {}, []);
    assert.ok(!result.structure.hasClearGoal);
  });

  it('should detect constraints', async () => {
    const result = await stage.execute('write a function that must be under 50 lines', {}, []);
    assert.ok(result.structure.hasConstraints);
  });

  it('should detect output format', async () => {
    const result = await stage.execute('create a table comparing React and Vue', {}, []);
    assert.ok(result.structure.hasOutputFormat);
  });

  it('should calculate overall score', async () => {
    const result = await stage.execute(
      'act as an expert developer and write a function that must handle errors, returning results as JSON',
      {}, []
    );
    assert.ok(typeof result.structure.overallScore === 'number');
    assert.ok(result.structure.overallScore >= 0);
    assert.ok(result.structure.overallScore <= 100);
  });

  it('should suggest improvements for weak prompts', async () => {
    const result = await stage.execute('do something', {}, []);
    assert.ok(result.improvements.length > 0);
  });

  it('should return changes array', async () => {
    const result = await stage.execute('test', {}, []);
    assert.ok(Array.isArray(result.changes));
    assert.equal(result.changes[0].type, 'structure_assessed');
  });
});
