#!/bin/bash
# Install as Claude Code Skill only

INSTALL_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

SKILL_DIR="$HOME/.claude/skills/prompt-enhancer"
HOOK_FILE="$HOME/.claude/hooks/prompt-enhance-hook.sh"

echo "Installing !Enhance as Claude Code Skill..."
echo ""

# Create directories
mkdir -p "$SKILL_DIR"
mkdir -p "$HOME/.claude/hooks"
mkdir -p "$HOME/.claude/enhanced-prompts"

# Copy files
cp "$INSTALL_DIR/interfaces/skill/skill.md" "$SKILL_DIR/"
cp "$INSTALL_DIR/interfaces/skill/manifest.json" "$SKILL_DIR/"
cp "$INSTALL_DIR/hooks/prompt-enhance-hook.sh" "$HOOK_FILE"

# Make hook executable
chmod +x "$HOOK_FILE"

echo "✓ Installed to: $SKILL_DIR"
echo "✓ Hook at: $HOOK_FILE"
echo ""
echo "Configure hook in ~/.claude/settings.json:"
echo ""
cat <<'EOF'
{
  "matcher": ".*!enhance.*|.*!improve.*|.*enhance!\\s*$|.*improve!\\s*$",
  "hooks": [{
    "type": "command",
    "command": "$HOME/.claude/hooks/prompt-enhance-hook.sh",
    "statusMessage": "Checking for enhancement triggers..."
  }]
}
EOF
