# !Enhance API Reference

## Core API

### EnhancementEngine

Main orchestrator class for prompt enhancement.

```javascript
import { EnhancementEngine } from 'enhance';

const engine = new EnhancementEngine(config);
const result = await engine.enhance(prompt, context);
```

#### Constructor

```javascript
constructor(config?: EnhancementConfig)
```

**Parameters:**
- `config` (optional): Configuration object or preset name

**Example:**

```javascript
// Default configuration
const engine = new EnhancementEngine();

// Custom configuration
const engine = new EnhancementEngine({
  enabledStages: ['context', 'intent', 'techniques', 'application'],
  output: { format: 'json' }
});

// Preset configuration
const engine = new EnhancementEngine('aggressive');
```

#### Methods

##### enhance()

```javascript
async enhance(prompt: string, context?: EnhancementContext): Promise<EnhancementResult>
```

**Parameters:**
- `prompt`: The user's prompt to enhance
- `context` (optional): Additional context (tech stack, project rules, etc.)

**Returns:** `EnhancementResult`

**Example:**

```javascript
const result = await engine.enhance(
  "write a function to sort an array",
  {
    techStack: ['javascript'],
    rules: { source: 'CLAUDE.md', exists: true }
  }
);
console.log(result.enhanced);
```

---

### enhance()

Convenience function for quick enhancement.

```javascript
import { enhance } from 'enhance';

const result = await enhance(prompt, options);
```

#### Parameters

```javascript
interface EnhanceOptions {
  config?: EnhancementConfig | string;
  context?: EnhancementContext;
}
```

**Example:**

```javascript
// With default config
const result = await enhance("write a rest api");

// With preset
const result = await enhance("analyze this code", {
  config: 'aggressive'
});

// With custom context
const result = await enhance("create a component", {
  context: { techStack: ['react', 'typescript'] }
});
```

---

## Configuration API

### EnhancementConfig

Main configuration interface.

```typescript
interface EnhancementConfig {
  triggers?: string[];
  enabledStages?: StageName[];
  output?: {
    format?: 'boxed' | 'json' | 'markdown' | 'plain';
    saveToFile?: boolean;
    savePath?: string;
    includeOriginal?: boolean;
  };
  execution?: {
    autoExecute?: boolean;
    requireConfirmation?: boolean;
  };
  strictMode?: boolean;
  enableIteration?: boolean;
  includeOriginal?: boolean;
  presetName?: string;
}
```

### loadConfig()

Loads and merges configuration from files and options.

```javascript
import { loadConfig } from 'enhance';

const config = loadConfig({
  preset: 'aggressive',
  output: { format: 'json' }
});
```

#### Parameters

```javascript
interface LoadConfigOptions {
  configFile?: string;
  preset?: 'default' | 'aggressive' | 'passive';
}
```

### validateConfig()

Validates configuration against schema.

```javascript
import { validateConfig } from 'enhance';

const result = validateConfig(myConfig);
if (!result.valid) {
  console.error(result.errors);
}
```

#### Returns

```javascript
interface ValidationResult {
  valid: boolean;
  errors: string[];
}
```

---

## Enhancement Result API

### EnhancementResult

```typescript
interface EnhancementResult {
  original?: string;
  enhanced: string;
  improvements: string[];
  stages: StageResult[];
  metadata: {
    duration: number;
    timestamp: string;
    config: string;
  };
}
```

**Properties:**
- `original`: Original prompt (if `includeOriginal` is true)
- `enhanced`: The enhanced prompt text
- `improvements`: Array of improvement descriptions
- `stages`: Results from each stage
- `metadata`: Execution metadata

### StageResult

```typescript
interface StageResult {
  name: string;
  success: boolean;
  changes?: any;
}
```

---

## Context API

### EnhancementContext

Additional context for enhancement.

```typescript
interface EnhancementContext {
  project?: {
    type?: string;
    path?: string;
  };
  techStack?: string[];
  rules?: {
    source?: string;
    exists?: boolean;
  };
}
```

**Example:**

```javascript
const context = {
  project: { type: 'web-app', path: '/Users/me/myproject' },
  techStack: ['react', 'typescript', 'vite'],
  rules: { source: 'CLAUDE.md', exists: true }
};
```

---

## Techniques API

### Available Techniques

```javascript
import { techniques } from 'enhance';

// Apply individual techniques
const withCoT = techniques.chainOfThought("explain recursion");
const withSteps = techniques.taskDecomposition("build a REST API");
const withExamples = techniques.fewShotLearning("write a test suite");
```

#### chainOfThought()

Adds stepwise reasoning guidance.

```javascript
techniques.chainOfThought(prompt: string): string
```

#### taskDecomposition()

Breaks tasks into steps.

```javascript
techniques.taskDecomposition(prompt: string): string
```

#### fewShotLearning()

Adds example format guidance.

```javascript
techniques.fewShotLearning(prompt: string): string
```

---

## Presets API

### Available Presets

```javascript
import { presets } from 'enhance';

const defaultConfig = await presets.default();
const aggressiveConfig = await presets.aggressive();
const passiveConfig = await presets.passive();
```

---

## CLI API

### enhance Command

```bash
enhance [OPTIONS] <prompt>
```

#### Options

| Option | Short | Description |
|--------|-------|-------------|
| `--config` | `-c` | Use custom configuration file |
| `--format` | `-f` | Output format (boxed, json, markdown, plain) |
| `--no-save` | | Don't save to file |
| `--execute` | `-e` | Auto-execute (for pipe chaining) |
| `--help` | `-h` | Show help |
| `--version` | `-v` | Show version |

#### Examples

```bash
# Basic usage
enhance "write a hello world function"

# Custom format
enhance --format json "explain async/await"

# Pipe from file
cat prompt.txt | enhance --format markdown

# Use preset
enhance --config ../config/aggressive.json "debug this code"
```

#### Exit Codes

| Code | Meaning |
|------|---------|
| 0 | Success |
| 1 | Error (invalid input, configuration error, etc.) |

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `ENHANCE_CONFIG` | Default configuration file path |
| `ENHANCE_SAVE_PATH` | Custom save path for enhanced prompts |

---

## Error Handling

### Common Errors

| Error | Cause | Solution |
|-------|-------|----------|
| `ConfigurationError` | Invalid config JSON | Check syntax, run `validate.js` |
| `StageError` | Stage execution failed | Check stage logs, use `strictMode: false` |
| `FileNotFoundError` | Config file not found | Check file path, use absolute path |

### Error Handling Pattern

```javascript
import { enhance, EnhancementError } from 'enhance';

try {
  const result = await enhance(prompt);
  console.log(result.enhanced);
} catch (error) {
  if (error instanceof EnhancementError) {
    console.error(`Enhancement failed: ${error.message}`);
    console.error(`Stage: ${error.stage}`);
  } else {
    console.error(`Unexpected error: ${error.message}`);
  }
}
```

---

## Advanced Usage

### Custom Stage

```javascript
import { EnhancementEngine } from 'enhance';

class CustomStage {
  constructor(config) {
    this.name = 'custom';
    this.config = config;
  }

  async execute(prompt, context, previousResults) {
    // Your logic
    return {
      prompt: modifiedPrompt,
      improvements: ['Custom improvement'],
      changes: []
    };
  }
}

const engine = new EnhancementEngine();
engine.stages.push(new CustomStage(engine.config));
```

### Custom Technique

```javascript
import { StageTechniques } from 'enhance';

class CustomTechniques extends StageTechniques {
  selectTechniques(prompt, analysis) {
    const base = super.selectTechniques(prompt, analysis);
    // Add custom technique
    if (/* your condition */) {
      base.push('customTechnique');
    }
    return base;
  }

  applyTechnique(name, prompt, context) {
    if (name === 'customTechnique') {
      return this.applyCustom(prompt);
    }
    return super.applyTechnique(name, prompt, context);
  }

  applyCustom(prompt) {
    // Your technique logic
    return modifiedPrompt;
  }
}
```

---

## TypeScript Support

Full TypeScript definitions included:

```typescript
import {
  EnhancementEngine,
  EnhancementConfig,
  EnhancementResult,
  EnhancementContext,
  enhance
} from 'enhance';

const config: EnhancementConfig = {
  enabledStages: ['context', 'intent', 'application'],
  output: { format: 'json' }
};

const engine: EnhancementEngine = new EnhancementEngine(config);
const result: EnhancementResult = await engine.enhance(prompt);
```
