# !Enhance Customization Guide

## Overview

!Enhance is designed to be highly customizable. You can modify:

- Which stages are enabled
- Which techniques are available
- Trigger patterns
- Output formats
- Configuration presets

---

## Configuration Options

### Base Configuration

All options in `config/default.json`:

```json
{
  "triggers": ["!enhance", "!improve", "enhance!", "improve!"],
  "enabledStages": ["context", "intent", "structure", "techniques", "application", "verification", "explanation", "iteration"],
  "output": {
    "format": "boxed",
    "saveToFile": true,
    "savePath": ".claude/enhanced-prompts/"
  },
  "execution": {
    "autoExecute": true,
    "requireConfirmation": false
  },
  "strictMode": false,
  "enableIteration": true
}
```

### Changing Triggers

Add custom trigger patterns:

```json
{
  "triggers": [
    "!enhance",
    "!improve",
    "boost:",
    "upgrade:"
  ]
}
```

### Disabling Stages

Enable only specific stages:

```json
{
  "enabledStages": ["context", "techniques", "application"]
}
```

### Output Formats

Available formats: `boxed`, `json`, `markdown`, `plain`

```json
{
  "output": {
    "format": "json",
    "saveToFile": true,
    "savePath": "./enhancements/",
    "includeOriginal": true
  }
}
```

---

## Creating Custom Presets

### Minimal Enhancement

```json
{
  "$schema": "./schema.json",
  "triggers": ["!enhance"],
  "enabledStages": ["techniques", "application"],
  "output": {
    "format": "plain",
    "saveToFile": false
  },
  "execution": {
    "autoExecute": false,
    "requireConfirmation": true
  },
  "presetName": "minimal"
}
```

### Code-Focused

```json
{
  "enabledStages": ["context", "intent", "techniques", "application"],
  "output": {
    "format": "markdown"
  },
  "strictMode": true,
  "presetName": "code-focused"
}
```

### Analysis-Focused

```json
{
  "enabledStages": ["intent", "structure", "techniques", "verification", "explanation"],
  "output": {
    "format": "boxed"
  },
  "enableIteration": true,
  "presetName": "analysis"
}
```

Save as `config/my-preset.json` and use:

```bash
enhance --config config/my-preset.json "prompt"
```

---

## Modifying Stages

### Creating a Custom Stage

1. **Create the stage file:**

```javascript
// core/stage-custom.js
export class StageCustom {
  constructor(config) {
    this.name = 'custom';
    this.config = config;
  }

  async execute(prompt, context, previousResults) {
    // Your logic here
    const modifiedPrompt = this.customLogic(prompt);

    return {
      prompt: modifiedPrompt,
      improvements: ['Applied custom enhancement'],
      changes: [{
        type: 'custom_change',
        details: {}
      }]
    };
  }

  customLogic(prompt) {
    // Modify prompt based on your needs
    return `${prompt}\n\nAdditional context from custom stage.`;
  }
}
```

2. **Register in enhancement engine:**

```javascript
// core/enhancement-engine.js
import { StageCustom } from './stage-custom.js';

const STAGE_REGISTRY = {
  // ... existing stages
  custom: StageCustom,
};
```

3. **Enable in config:**

```json
{
  "enabledStages": ["context", "custom", "application"]
}
```

---

## Adding Techniques

### Creating a Custom Technique

1. **Create the technique:**

```javascript
// core/techniques/my-technique.js
export function myTechnique(prompt) {
  // Check if already applied
  if (/my technique marker/i.test(prompt)) {
    return prompt;
  }

  // Apply technique
  return `${prompt}\n\n[My Technique: Apply specific enhancement]`;
}

export default { apply: myTechnique };
```

2. **Register in techniques:**

```javascript
// core/stage-techniques.js
import { myTechnique } from './techniques/my-technique.js';

const TECHNIQUES = {
  // ... existing techniques
  myTechnique,
};
```

3. **Add selection logic:**

```javascript
// In StageTechniques.selectTechniques()
shouldUseMyTechnique(intent, structure) {
  return intent?.taskCategory === 'my_category';
}
```

---

## Custom Output Formats

### Creating a Formatter

```javascript
// core/formatters/custom.js
export function customFormat(output) {
  return `
╔════════════════════════════════════════╗
║         ENHANCED PROMPT                 ║
╠════════════════════════════════════════╣
║ ${output.enhanced}
╠════════════════════════════════════════╣
║ Improvements:                          ║
║ ${output.improvements.join('\n║ ')}
╚════════════════════════════════════════╝
`;
}
```

### Register Formatter

```javascript
// core/enhancement-engine.js
import { customFormat } from './formatters/custom.js';

formatOutput(prompt, results, metadata) {
  const output = { /* ... */ };

  if (this.config.output.format === 'custom') {
    return customFormat(output);
  }

  // ... existing formats
}
```

---

## Environment-Specific Customization

### Per-Project Configuration

Create `.enhance.json` in your project root:

```json
{
  "triggers": ["!e"],
  "output": {
    "savePath": ".enhance/"
  }
}
```

The loader will automatically detect and use project-specific config.

### Per-Directory Configuration

```bash
# Global config
~/.enhance/config.json

# Project config (overrides global)
./.enhance.json

# Command-line (overrides all)
enhance --config custom.json "prompt"
```

---

## Hook Customization

### Custom Hook Script

Create a custom hook:

```bash
#!/bin/bash
# my-custom-hook.sh

if echo "$USER_INPUT" | grep -qE '!boost|!upgrade'; then
  cat <<'EOF'
════════════════════════════════════════════════════════════════
BOOST MODE ACTIVATED
════════════════════════════════════════════════════════════════

Apply maximum enhancement with all available techniques.
EOF
fi
```

Register in `settings.json`:

```json
{
  "matcher": ".*!boost.*|.*!upgrade.*",
  "hooks": [{
    "type": "command",
    "command": "/path/to/my-custom-hook.sh"
  }]
}
```

---

## Skill Customization

### Custom Skill Description

Edit `interfaces/skill/skill.md`:

```markdown
---
name: my-enhancer
description: My custom prompt enhancement rules
model: claude-sonnet-4-20250514
---

# My Custom Enhancer

## Activation

**Triggers:** `!boost`, `!upgrade`, `!super`

## My Enhancement Rules

1. Always include code examples
2. Use ReAct framework for analysis
3. Add performance considerations
```

---

## Advanced: Plugin System (Future)

The plugin system will allow:

```javascript
// enhance-plugin-my-technique.js
export default {
  name: 'my-technique',
  version: '1.0.0',

  register(engine) {
    engine.addTechnique('myTechnique', myTechniqueFn);
    engine.addStage('myStage', MyStageClass);
  }
};
```

Load plugins:

```javascript
import { EnhancementEngine } from 'enhance';
import myPlugin from 'enhance-plugin-my-technique';

const engine = new EnhancementEngine();
engine.use(myPlugin);
```

---

## Testing Customizations

### Validate Configuration

```bash
node scripts/validate.js
```

### Test Enhancement

```bash
# Test with specific config
enhance --config config/my-preset.json "test prompt"

# Test specific stages
enhance --stages context,techniques "test prompt"
```

### Compare Outputs

```bash
# Original
enhance --config config/default.json "prompt" > default.txt

# Custom
enhance --config config/my-preset.json "prompt" > custom.txt

# Compare
diff default.txt custom.txt
```

---

## Best Practices

1. **Start Small** - Modify one thing at a time
2. **Test Thoroughly** - Verify each customization
3. **Document Changes** - Note why you made changes
4. **Version Control** - Track your custom configurations
5. **Share Back** - Consider contributing useful customizations

---

## Common Customizations

### Fewer Triggers

```json
{
  "triggers": ["!enhance"]
}
```

### No File Saving

```json
{
  "output": {
    "saveToFile": false
  }
}
```

### Always Confirm

```json
{
  "execution": {
    "requireConfirmation": true
  }
}
```

### Faster Enhancement (Fewer Stages)

```json
{
  "enabledStages": ["techniques", "application"]
}
```

---

## Examples

See `examples/` directory for real-world customization examples.

- `examples/custom-configs/` - Configuration examples
- `examples/custom-stages/` - Stage examples
- `examples/custom-techniques/` - Technique examples

---

## Support

- **API Reference:** [API.md](API.md)
- **Architecture:** [ARCHITECTURE.md](ARCHITECTURE.md)
- **Issues:** [GitHub Issues](https://github.com/enhance/enhance-package/issues)
