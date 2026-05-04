#!/bin/bash
# Prompt Enhancement Hook
# Triggers when user includes !enhance, !improve, enhance!, or improve!
# This is the original hook from the current installation

if echo "$USER_INPUT" | grep -qE '!enhance|!improve|enhance!|improve!'; then
  cat <<'EOF'
═════════════════════════════════════════════════════════════════════════════════
PROMPT ENHANCEMENT TRIGGERED - MANDATORY ENHANCEMENT REQUIRED
═════════════════════════════════════════════════════════════════════════════════

INSTRUCTIONS: You MUST enhance the user prompt - remove trigger keywords and apply:
  1. Chain of Thought reasoning
  2. Task Decomposition
  3. Few-Shot Learning
  4. ReAct Framework
  5. Structured Outputs

OUTPUT FORMAT:
═════════════════════════════════════════════════════════════════════════════════
ENHANCED PROMPT:
═════════════════════════════════════════════════════════════════════════════════
[Enhanced prompt here with all techniques applied]
═════════════════════════════════════════════════════════════════════════════════

Then AUTOMATICALLY proceed with executing the enhanced prompt.
This enhancement is MANDATORY and must be performed regardless of current mode.
EOF
fi
