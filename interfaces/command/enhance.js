#!/usr/bin/env node
/**
 * !Enhance Command-Line Interface
 * Node.js CLI for prompt enhancement
 */

import { EnhancementEngine } from '../../core/enhancement-engine.js';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { resolve, join } from 'path';
import { parseArgs } from 'util';

const args = parseArgs({
  options: {
    config: { type: 'string', short: 'c' },
    format: { type: 'string', short: 'f', default: 'boxed' },
    'no-save': { type: 'boolean', default: false },
    execute: { type: 'boolean', short: 'e', default: false },
    help: { type: 'boolean', short: 'h', default: false },
    version: { type: 'boolean', short: 'v', default: false },
  },
});

if (args.values.help) {
  console.log(`
!Enhance CLI v1.0.0

USAGE:
  enhance [OPTIONS] <prompt>

OPTIONS:
  -c, --config <file>    Use custom configuration file
  -f, --format <format>  Output format: boxed, json, markdown, plain
  --no-save              Don't save to file
  -e, --execute          Auto-execute (for pipe chaining)
  -h, --help             Show this help
  -v, --version          Show version

EXAMPLES:
  enhance "write a function to sort an array"
  cat prompt.txt | enhance --format json
  enhance --config aggressive.json "explain async/await"

ENVIRONMENT:
  ENHANCE_CONFIG    Path to default configuration file
`);
  process.exit(0);
}

if (args.values.version) {
  console.log('!Enhance CLI v1.0.0');
  process.exit(0);
}

async function getPrompt() {
  // Read from positional args or stdin
  if (args.positional && args.positional.length > 0) {
    return args.positional.join(' ');
  }

  // Read from stdin if piped
  if (process.stdin.isTTY) {
    console.error('Error: No prompt provided');
    process.exit(1);
  }

  return new Promise((resolve) => {
    let data = '';
    process.stdin.on('data', (chunk) => data += chunk);
    process.stdin.on('end', () => resolve(data.trim()));
  });
}

async function main() {
  const prompt = await getPrompt();
  if (!prompt) {
    console.error('Error: Empty prompt');
    process.exit(1);
  }

  const configPath = args.values.config || process.env.ENHANCE_CONFIG;
  const config = configPath ? { configFile: resolve(configPath) } : {};
  config.output = { ...config.output, format: args.values.format };

  const engine = new EnhancementEngine(config);
  const result = await engine.enhance(prompt);

  // Output result
  if (args.values.format === 'json') {
    console.log(JSON.stringify(result, null, 2));
  } else if (typeof result === 'string') {
    console.log(result);
  } else {
    console.log(result.enhanced || result);
  }

  // Save to file if enabled
  if (!args.values['no-save']) {
    const savePath = process.env.ENHANCE_SAVE_PATH || '.claude/enhanced-prompts/';
    if (!existsSync(savePath)) {
      // Would create directory, but skip for CLI
    }
  }
}

main().catch((error) => {
  console.error(`Error: ${error.message}`);
  process.exit(1);
});
