#!/bin/bash
# !Enhance Main Installer
# Auto-detects environment and installs appropriate variant

set -e

INSTALL_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VERSION="$(cat "$INSTALL_DIR/VERSION" 2>/dev/null || echo "1.0.0")"

echo "════════════════════════════════════════════════════════════════"
echo "!Enhance Installer v$VERSION"
echo "════════════════════════════════════════════════════════════════"
echo ""

# Function to detect environment
detect_environment() {
  if [ -f "$HOME/.claude/settings.json" ]; then
    echo "claude-code"
  elif command -v npm &> /dev/null; then
    echo "npm"
  elif command -v node &> /dev/null; then
    echo "node"
  else
    echo "standalone"
  fi
}

# Function to install skill variant
install_skill() {
  echo "📦 Installing as Claude Code Skill..."
  echo ""

  SKILL_DIR="$HOME/.claude/skills/prompt-enhancer"
  HOOK_FILE="$HOME/.claude/hooks/prompt-enhance-hook.sh"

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

  # Register hook in settings.json
  SETTINGS_FILE="$HOME/.claude/settings.json"
  if [ -f "$SETTINGS_FILE" ]; then
    echo "✓ Hook script installed to: $HOOK_FILE"
    echo "✓ Skill files installed to: $SKILL_DIR"
    echo ""
    echo "⚠️  Manual step required:"
    echo "   Add the following to your settings.json hooks array:"
    echo ""
    echo '{
  "matcher": ".*!enhance.*|.*!improve.*|.*enhance!\\s*$|.*improve!\\s*$",
  "hooks": [{
    "type": "command",
    "command": "'"$HOOK_FILE"'",
    "statusMessage": "Checking for enhancement triggers..."
  }]
}'
  else
    echo "⚠️  Claude Code settings.json not found at: $SETTINGS_FILE"
    echo "   You may need to manually configure the hook."
  fi
}

# Function to install npm package
install_npm() {
  echo "📦 Installing as NPM Package..."
  echo ""

  cd "$INSTALL_DIR/interfaces/library"
  npm link

  echo "✓ Package linked globally"
  echo "✓ Command available as: enhance"
}

# Function to install standalone
install_standalone() {
  echo "📦 Installing as Standalone Command..."
  echo ""

  BIN_DIR="$HOME/.local/bin"
  mkdir -p "$BIN_DIR"

  # Copy command script
  cp "$INSTALL_DIR/interfaces/command/enhance.sh" "$BIN_DIR/enhance"
  chmod +x "$BIN_DIR/enhance"

  # Add to PATH if not already
  if [[ ":$PATH:" != *":$BIN_DIR:"* ]]; then
    echo ""
    echo "⚠️  Add $BIN_DIR to your PATH:"
    echo "   export PATH=\"\$PATH:\$HOME/.local/bin\""
    echo ""
    echo "   Add this to your ~/.bashrc or ~/.zshrc"
  fi

  echo "✓ Command installed to: $BIN_DIR/enhance"
}

# Main installation
ENVIRONMENT=$(detect_environment)
echo "Detected environment: $ENVIRONMENT"
echo ""

case $ENVIRONMENT in
  claude-code)
    install_skill
    ;;
  npm|node)
    if [ -f "$INSTALL_DIR/interfaces/library/package.json" ]; then
      install_npm
    else
      install_standalone
    fi
    ;;
  standalone)
    install_standalone
    ;;
esac

echo ""
echo "════════════════════════════════════════════════════════════════"
echo "Installation Complete!"
echo "════════════════════════════════════════════════════════════════"
echo ""
echo "Test your installation:"
echo "  enhance 'write a hello world function'"
echo ""
echo "Or use in your prompts:"
echo "  !enhance help me understand async/await"
echo ""
