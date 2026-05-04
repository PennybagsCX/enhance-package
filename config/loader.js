/**
 * Configuration Loader
 * Loads and merges configuration from files and options
 */

import { readFileSync, existsSync } from 'fs';
import { resolve, join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const DEFAULT_CONFIG = {
  triggers: ['!enhance', '!improve', 'enhance!', 'improve!'],
  enabledStages: ['context', 'intent', 'structure', 'techniques', 'application', 'verification', 'explanation', 'iteration'],
  output: {
    format: 'boxed',
    saveToFile: true,
    savePath: '.claude/enhanced-prompts/',
  },
  execution: {
    autoExecute: true,
    requireConfirmation: false,
  },
  strictMode: false,
  enableIteration: true,
  includeOriginal: false,
};

export function loadConfig(options = {}) {
  const config = { ...DEFAULT_CONFIG };

  if (options.configFile && existsSync(options.configFile)) {
    const fileConfig = loadConfigFile(options.configFile);
    mergeConfig(config, fileConfig);
  }

  if (options.preset) {
    const presetConfig = loadPreset(options.preset);
    mergeConfig(config, presetConfig);
  }

  mergeConfig(config, options);

  return config;
}

function loadConfigFile(path) {
  try {
    const content = readFileSync(path, 'utf-8');
    return JSON.parse(content);
  } catch (error) {
    throw new Error(`Failed to load config from ${path}: ${error.message}`);
  }
}

function loadPreset(name) {
  const presetPath = resolve(join(__dirname, '..', 'config', `${name}.json`));

  if (existsSync(presetPath)) {
    return loadConfigFile(presetPath);
  }

  throw new Error(`Preset '${name}' not found. Available: default, aggressive, passive`);
}

function mergeConfig(target, source) {
  if (!source) return;

  for (const key of Object.keys(source)) {
    if (typeof source[key] === 'object' && !Array.isArray(source[key])) {
      target[key] = { ...target[key], ...source[key] };
    } else {
      target[key] = source[key];
    }
  }
}

export function validateConfig(config) {
  const errors = [];

  if (!Array.isArray(config.triggers)) {
    errors.push('triggers must be an array');
  }

  if (!Array.isArray(config.enabledStages)) {
    errors.push('enabledStages must be an array');
  }

  if (typeof config.output?.format !== 'string') {
    errors.push('output.format must be a string');
  }

  if (typeof config.execution?.autoExecute !== 'boolean') {
    errors.push('execution.autoExecute must be a boolean');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
