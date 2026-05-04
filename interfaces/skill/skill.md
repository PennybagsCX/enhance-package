---
name: prompt-enhancer
description: MANDATORY: Always activate when you see !enhance, !improve, enhance!, or improve! in user's prompt - THIS WORKS IN ALL MODES (normal, plan, delegate, etc.). Enhancement is mandatory regardless of mode. Remove trigger keywords, apply CoT + task decomposition + few-shot learning + ReAct + structured outputs, show enhanced prompt in boxed format, then auto-execute. Also activates for manual requests like "enhance this prompt" (ask confirmation first). NO MODE CAN SKIP ENHANCEMENT when triggers are present.
model: claude-sonnet-4-20250514
---

# Prompt Enhancer

## Activation

**Auto-trigger** (`!enhance`, `!improve`, `enhance!`, `improve!`): Apply enhancement pipeline, show result, save to `.claude/enhanced-prompts/`, then AUTO-EXECUTE. Do NOT wait for confirmation.

**Manual** ("enhance this prompt", "improve my prompt"): Apply pipeline, show result, ASK for confirmation before executing.

## Enhancement Pipeline (8 Stages)

**Stage 0 - Context Gathering**: Check `.claude/context.md` (project-specific), `CLAUDE.md` (project rules), detect tech stack from `package.json`/`Cargo.toml`/`requirements.txt`/`go.mod`. Use context to make enhancement project-specific. If context files missing, proceed with generic enhancement.

**Stage 1 - Intent Analysis**: Extract core objective, identify implicit requirements, detect task category and complexity.

**Stage 2 - Structure Assessment**: Evaluate for clear goal, constraints, output format, context completeness, role clarity.

**Stage 3 - Technique Selection**:
- Complex reasoning: Chain-of-Thought, Tree-of-Thought, ReAct, self-consistency
- Learning tasks: Few-shot examples (3-5), in-context learning, analogical reasoning
- Clarity: Task decomposition, step-by-step breakdown, structured frameworks
- Quality: Role assignment, output format, constraints, quality criteria

**Stage 4 - Enhancement Application**: Apply techniques while preserving original intent, maintaining natural style, avoiding over-engineering simple prompts.

**Stage 5 - Quality Verification**: Confirms prompt states what to do, how, expected output, includes context, sets constraints, preserves user voice.

**Stage 6 - Explanation**: What improved, why, techniques applied, expected impact.

**Stage 7 - Iteration** (optional): Offer alternatives, adjust specificity.

## Output Format

```
═════════════════════════════════════════════════════════════════════════════════
ENHANCED PROMPT:
═════════════════════════════════════════════════════════════════════════════════
[Enhanced prompt here with all techniques applied]
═════════════════════════════════════════════════════════════════════════════════
```

## Execution Rules

- Auto-triggers (`!enhance`/`!improve`): AUTO-EXECUTE after showing enhancement
- Manual requests: ASK for confirmation first
- Only pause if enhancement dramatically changes user intent or is ambiguous
