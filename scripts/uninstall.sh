#!/bin/bash
# Uninstall !Enhance completely

echo "!Enhance Uninstaller"
echo "═════════════════════════════════════════════════════════"
echo ""

# Remove skill installation
if [ -d "$HOME/.claude/skills/prompt-enhancer" ]; then
  echo "Removing skill files..."
  rm -rf "$HOME/.claude/skills/prompt-enhancer"
fi

if [ -f "$HOME/.claude/hooks/prompt-enhance-hook.sh" ]; then
  echo "Removing hook script..."
  rm -f "$HOME/.claude/hooks/prompt-enhance-hook.sh"
fi

# Remove standalone command
if [ -f "$HOME/.local/bin/enhance" ]; then
  echo "Removing command..."
  rm -f "$HOME/.local/bin/enhance"
fi

# Remove npm global link (if any)
if command -v npm &> /dev/null; then
  if npm list -g --depth=0 2>/dev/null | grep -q "enhance"; then
    echo "Removing npm global link..."
    npm unlink -g enhance 2>/dev/null || true
  fi
fi

echo ""
echo "✓ Uninstallation complete"
echo ""
echo "Note: You may need to manually remove the hook configuration"
echo "      from ~/.claude/settings.json"
