# !Enhance Architecture

## Overview

!Enhance is a **modular prompt enhancement framework** designed for deployment across multiple environments. The system uses an 8-stage pipeline to analyze, enhance, and verify prompts.

## High-Level Design

```
┌─────────────────────────────────────────────────────────────┐
│                    !Enhance System                           │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │           Core Enhancement Engine                      │  │
│  │  • Loads stages and techniques                         │  │
│  │  • Orchestrates execution pipeline                     │  │
│  │  • Handles errors and iteration                        │  │
│  └───────────────────────────────────────────────────────┘  │
│                          │                                   │
│          ┌───────────────┼───────────────┐                  │
│          ▼               ▼               ▼                  │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐        │
│  │   Skill      │ │   Command    │ │   Library    │        │
│  │  Interface   │ │  Interface   │ │  Interface   │        │
│  └──────────────┘ └──────────────┘ └──────────────┘        │
│                                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              Configuration Layer                       │  │
│  │  • Default, aggressive, passive presets               │  │
│  │  • JSON schema validation                            │  │
│  │  • Environment-specific settings                      │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              Documentation Set                         │  │
│  │  • ARCHITECTURE.md, API.md, DEPLOYMENT.md             │  │
│  │  • CUSTOMIZATION.md, TROUBLESHOOTING.md               │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## 8-Stage Pipeline

### Stage 0: Context Gathering

Collects environment and project information:

```
Input: User prompt
Output: { project, techStack, rules }

Detects:
  • Project type (from context.md, CLAUDE.md)
  • Tech stack (package.json, Cargo.toml, requirements.txt, go.mod)
  • Project rules (CLAUDE.md, rules.md)
```

### Stage 1: Intent Analysis

Extracts the core meaning of the request:

```
Input: User prompt
Output: { coreObjective, implicitRequirements, taskCategory, complexity }

Classifies:
  • Task type (code, analysis, design, bug_fix, etc.)
  • Complexity (simple, moderate, complex)
  • Implicit requirements (testing, docs, security, etc.)
```

### Stage 2: Structure Assessment

Evaluates prompt quality:

```
Input: User prompt
Output: { hasClearGoal, hasConstraints, hasOutputFormat, score }

Checks for:
  • Clear goal statement
  • Defined constraints
  • Output format specification
  • Context inclusion
  • Role clarity
```

### Stage 3: Technique Selection

Selects appropriate enhancement techniques:

```
Input: Intent + Structure assessment
Output: [chainOfThought, taskDecomposition, ...]

Rules:
  • Complex tasks → Chain-of-Thought
  • Multi-step → Task Decomposition
  • Code tasks → Few-Shot Learning
  • Bug fixing → ReAct Framework
  • Analysis → Structured Outputs
```

### Stage 4: Enhancement Application

Applies selected techniques:

```
Input: Prompt + Selected techniques
Output: Enhanced prompt

Applies:
  • Adds reasoning guidance
  • Breaks down tasks
  • Includes example formats
  • Defines response structure
```

### Stage 5: Quality Verification

Validates the enhanced prompt:

```
Input: Enhanced prompt
Output: { passed: [], failed: [], score }

Verifies:
  • Has clear objective
  • Specifies execution method
  • Defines output format
  • Includes constraints
  • Has context
```

### Stage 6: Explanation

Documents what was improved:

```
Input: All previous stage results
Output: { what, why, techniques, impact }

Explains:
  • What techniques were applied
  • Why each technique was chosen
  • Expected impact on quality
```

### Stage 7: Iteration

Refines if quality threshold not met:

```
Input: Verification results
Output: Refined prompt (if score < 70)

Adds:
  • Clear objective statement
  • Execution method
  • Output format
```

## Data Flow

```
User Input (with trigger)
    │
    ▼
┌─────────────────┐
│  Hook Trigger   │ (bash grep for !enhance)
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Skill Activation│ (skill.md description match)
└────────┬────────┘
         │
         ▼
┌─────────────────────────────────────┐
│     Enhancement Engine               │
│  ┌───────────────────────────────┐  │
│  │ Stage 0: Context Gathering    │  │
│  └───────────────┬───────────────┘  │
│                  │                  │
│  ┌───────────────▼───────────────┐  │
│  │ Stage 1: Intent Analysis      │  │
│  └───────────────┬───────────────┘  │
│                  │                  │
│  ┌───────────────▼───────────────┐  │
│  │ Stage 2: Structure Assessment  │  │
│  └───────────────┬───────────────┘  │
│                  │                  │
│  ┌───────────────▼───────────────┐  │
│  │ Stage 3: Technique Selection  │  │
│  └───────────────┬───────────────┘  │
│                  │                  │
│  ┌───────────────▼───────────────┐  │
│  │ Stage 4: Application          │  │
│  └───────────────┬───────────────┘  │
│                  │                  │
│  ┌───────────────▼───────────────┐  │
│  │ Stage 5: Verification         │  │
│  └───────────────┬───────────────┘  │
│                  │                  │
│  ┌───────────────▼───────────────┐  │
│  │ Stage 6: Explanation          │  │
│  └───────────────┬───────────────┘  │
│                  │                  │
│  ┌───────────────▼───────────────┐  │
│  │ Stage 7: Iteration (optional) │  │
│  └───────────────┬───────────────┘  │
└──────────────────┼──────────────────┘
                   │
                   ▼
           ┌───────────────┐
           │ Formatted Output│
           └───────────────┘
                   │
                   ▼
           ┌───────────────┐
           │ Save to File  │ (.claude/enhanced-prompts/)
           └───────────────┘
                   │
                   ▼
           ┌───────────────┐
           │ Auto-Execute  │ (unless manual request)
           └───────────────┘
```

## Component Interaction

### Hook → Skill

```
Hook Script (prompt-enhance-hook.sh)
    │ Detects: !enhance, !improve, etc.
    │ Outputs: Enhancement instructions
    ▼
Skill Definition (skill.md)
    │ Description matches: "MANDATORY: Always activate when you see !enhance..."
    │ Activates: 8-stage pipeline
    ▼
Enhancement Engine
    │ Executes: All enabled stages
    │ Returns: Enhanced prompt
```

### Command Interface

```
User Input: enhance "prompt"
    │
    ▼
CLI Parser (enhance.js)
    │ Parses: Arguments, config
    ▼
Enhancement Engine
    │ Executes: All enabled stages
    │ Returns: Enhanced prompt
    ▼
Output Formatter
    │ Formats: boxed, json, markdown, plain
    ▼
Console Output
```

### Library Interface

```
Application Code
    │ Imports: { enhance } from 'enhance'
    ▼
Enhancement Function
    │ Accepts: prompt, options
    ▼
Enhancement Engine
    │ Executes: All enabled stages
    │ Returns: EnhancementResult object
    ▼
Application
    │ Uses: result.enhanced, result.improvements, etc.
```

## Extension Points

### Adding a New Stage

```javascript
// core/stage-mystage.js
export class StageMyStage {
  constructor(config) {
    this.name = 'mystage';
    this.config = config;
  }

  async execute(prompt, context, previousResults) {
    // Your stage logic here
    return {
      prompt: modifiedPrompt,
      improvements: ['What improved'],
      changes: [{ type: 'what_changed', details: {} }],
    };
  }
}
```

### Adding a New Technique

```javascript
// core/techniques/my-technique.js
export function myTechnique(prompt) {
  // Your technique logic here
  return modifiedPrompt;
}

export default { apply: myTechnique };
```

Register in `core/stage-techniques.js`:

```javascript
import { myTechnique } from './techniques/my-technique.js';

const TECHNIQUES = {
  // ... existing techniques
  myTechnique,
};
```

### Adding a New Configuration Preset

```json
// config/my-preset.json
{
  "$schema": "./schema.json",
  "triggers": ["!enhance"],
  "enabledStages": ["context", "intent", "application"],
  "output": {
    "format": "json"
  },
  "presetName": "my-preset"
}
```

## Performance Characteristics

| Metric | Value | Notes |
|--------|-------|-------|
| Latency | <100ms | Per enhancement (local) |
| Throughput | ~10/sec | Concurrent enhancements |
| Memory | ~50MB | Base memory footprint |
| Disk | ~5MB | Installation size |
| Network | None | Fully offline after install |

## Security Considerations

- **No external calls**: All processing is local
- **No data transmission**: Prompts never leave your system
- **File permissions**: Hooks/scripts installed with appropriate permissions
- **Config validation**: JSON schema prevents invalid configurations

## Compatibility

| Platform | Support | Notes |
|----------|---------|-------|
| macOS | Full | Native support |
| Linux | Full | Native support |
| Windows | Partial | Use WSL or Node.js variant |
| Docker | Full | Container-friendly |
| Cloud IDEs | Full | GitHub Codespaces, Gitpod, etc. |

## Dependencies

### Required

- **Node.js** ≥16.0.0 (for command/library interfaces)
- **Bash** 4.0+ (for hook/skill interfaces)

### Optional

- **npm** (for package installation)
- **Claude Code** (for skill integration)

## Future Architecture

Planned enhancements:

1. **Plugin System**: Third-party technique/stage contributions
2. **Metrics Collection**: Track enhancement effectiveness
3. **ML-Based Selection**: Learn optimal techniques per user
4. **Remote API**: Optional cloud enhancement service
5. **GUI**: Web-based configuration dashboard
