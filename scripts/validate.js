#!/usr/bin/env node
/**
 * Configuration Validator
 * Validates !Enhance configuration files against schema
 */

import { readFileSync, existsSync, readdirSync } from 'fs';
import { resolve, join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { validateConfig } from '../config/loader.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const CONFIG_DIR = resolve(join(__dirname, '..', 'config'));

function validateFile(filePath) {
  try {
    const content = readFileSync(filePath, 'utf-8');
    const config = JSON.parse(content);
    const result = validateConfig(config);

    return {
      file: filePath,
      valid: result.valid,
      errors: result.errors,
    };
  } catch (error) {
    return {
      file: filePath,
      valid: false,
      errors: [error.message],
    };
  }
}

function main() {
  console.log('!Enhance Configuration Validator');
  console.log('════════════════════════════════════════════════════\n');

  const configFiles = readdirSync(CONFIG_DIR)
    .filter(f => f.endsWith('.json') && f !== 'schema.json')
    .map(f => join(CONFIG_DIR, f));

  let allValid = true;

  for (const file of configFiles) {
    const result = validateFile(file);
    const status = result.valid ? '✓' : '✗';
    const name = result.file.split('/').pop();

    console.log(`${status} ${name}`);

    if (!result.valid) {
      allValid = false;
      for (const error of result.errors) {
        console.log(`    • ${error}`);
      }
    }
    console.log('');
  }

  if (allValid) {
    console.log('All configurations valid! ✓');
    process.exit(0);
  } else {
    console.log('Some configurations have errors. Please fix them.');
    process.exit(1);
  }
}

main();
