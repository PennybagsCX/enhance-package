/**
 * Unit Tests: Stage 1 - Intent Analysis
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { StageIntent } from '../../core/stage-intent.js';

describe('StageIntent', () => {
  const stage = new StageIntent({});

  it('should have name "intent"', () => {
    assert.equal(stage.name, 'intent');
  });

  it('should analyze intent of a code task', async () => {
    const result = await stage.execute('write a function to sort arrays', {}, []);
    assert.equal(result.intent.taskCategory, 'code_implementation');
  });

  it('should analyze intent of a bug fix', async () => {
    const result = await stage.execute('fix the login bug', {}, []);
    assert.equal(result.intent.taskCategory, 'bug_fix');
  });

  it('should analyze intent of refactoring', async () => {
    const result = await stage.execute('refactor the auth module', {}, []);
    assert.equal(result.intent.taskCategory, 'refactoring');
  });

  it('should analyze intent of analysis', async () => {
    const result = await stage.execute('analyze the performance issues', {}, []);
    assert.equal(result.intent.taskCategory, 'analysis');
  });

  it('should detect implicit requirements', async () => {
    const result = await stage.execute('write tests for the API and add documentation', {}, []);
    assert.ok(result.intent.implicitRequirements.includes('testing'));
    assert.ok(result.intent.implicitRequirements.includes('documentation'));
  });

  it('should assess complexity', async () => {
    const simple = await stage.execute('say hello', {}, []);
    assert.equal(simple.intent.complexity, 'simple');

    const complex = await stage.execute(
      'build a full authentication system with OAuth2, JWT tokens, session management, and role-based access control, then deploy to AWS',
      {}, []
    );
    assert.ok(['moderate', 'complex'].includes(complex.intent.complexity));
  });

  it('should extract core objective', async () => {
    const result = await stage.execute('write a function to sort an array of numbers', {}, []);
    assert.ok(result.intent.coreObjective);
    assert.ok(result.intent.coreObjective.length > 0);
  });

  it('should return improvements array', async () => {
    const result = await stage.execute('test prompt', {}, []);
    assert.ok(Array.isArray(result.improvements));
  });
});
