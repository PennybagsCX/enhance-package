/**
 * Stage 0: Context Gathering
 * Collects project-specific context, tech stack, and configuration
 */

import { existsSync } from 'fs';

export class StageContext {
  constructor(config) {
    this.name = 'context';
    this.config = config;
  }

  async execute(prompt, context, previousResults) {
    const gatheredContext = {
      project: this.detectProjectContext(),
      techStack: this.detectTechStack(),
      rules: this.loadProjectRules(),
    };

    const improvements = [];
    if (gatheredContext.project) improvements.push('Detected project type');
    if (gatheredContext.techStack.length) improvements.push('Identified tech stack');

    return {
      prompt,
      context: { ...context, ...gatheredContext },
      improvements,
      changes: [{
        type: 'context_gathered',
        details: gatheredContext,
      }],
    };
  }

  detectProjectContext() {
    const contextPaths = [
      '.claude/context.md',
      'CLAUDE.md',
      'README.md',
    ];

    for (const path of contextPaths) {
      try {
        if (existsSync(path)) {
          return { source: path, exists: true };
        }
      } catch {}
    }

    return null;
  }

  detectTechStack() {
    const detectors = [
      { file: 'package.json', stack: 'node' },
      { file: 'Cargo.toml', stack: 'rust' },
      { file: 'requirements.txt', stack: 'python' },
      { file: 'go.mod', stack: 'go' },
      { file: 'pom.xml', stack: 'java' },
      { file: 'Gemfile', stack: 'ruby' },
      { file: 'composer.json', stack: 'php' },
    ];

    const detected = [];
    for (const { file, stack } of detectors) {
      try {
        if (existsSync(file)) {
          detected.push(stack);
        }
      } catch {}
    }

    return detected;
  }

  loadProjectRules() {
    const rulePaths = [
      '.claude/CLAUDE.md',
      'CLAUDE.md',
      '.claude/rules.md',
    ];

    for (const path of rulePaths) {
      try {
        if (existsSync(path)) {
          return { source: path, exists: true };
        }
      } catch {}
    }

    return null;
  }
}
