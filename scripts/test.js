#!/usr/bin/env node
/**
 * Test Runner
 * Runs all unit and integration tests
 */

import { execSync } from 'child_process';
import { readdirSync, statSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

console.log('═══════════════════════════════════════════════════════');
console.log('!Enhance Test Suite');
console.log('═══════════════════════════════════════════════════════\n');

function findTests(dir) {
  const tests = [];
  try {
    const entries = readdirSync(dir);
    for (const entry of entries) {
      const fullPath = join(dir, entry);
      if (statSync(fullPath).isDirectory()) {
        tests.push(...findTests(fullPath));
      } else if (entry.endsWith('.test.js')) {
        tests.push(fullPath);
      }
    }
  } catch (e) {
    // Directory doesn't exist
  }
  return tests;
}

const unitTests = findTests(join(root, 'tests', 'unit'));
const integrationTests = findTests(join(root, 'tests', 'integration'));
const allTests = [...unitTests, ...integrationTests];

console.log(`Found ${unitTests.length} unit tests`);
console.log(`Found ${integrationTests.length} integration tests`);
console.log(`Total: ${allTests.length} tests\n`);

let passed = 0;
let failed = 0;

for (const test of allTests) {
  const name = test.replace(root + '/', '');
  process.stdout.write(`  ${name} ... `);
  try {
    execSync(`node --test ${test}`, {
      stdio: 'pipe',
      timeout: 30000,
      cwd: root,
    });
    console.log('✓');
    passed++;
  } catch (error) {
    console.log('✗');
    if (error.stderr) {
      const lines = error.stderr.toString().split('\n').filter(l => l.trim());
      for (const line of lines.slice(-3)) {
        console.log(`    ${line}`);
      }
    }
    failed++;
  }
}

console.log('\n═══════════════════════════════════════════════════════');
console.log(`Results: ${passed} passed, ${failed} failed, ${allTests.length} total`);
console.log('═══════════════════════════════════════════════════════');

process.exit(failed > 0 ? 1 : 0);
