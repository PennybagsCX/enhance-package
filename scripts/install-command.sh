#!/bin/bash
# Install as standalone command only

INSTALL_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

BIN_DIR="$HOME/.local/bin"

echo "Installing !Enhance as standalone command..."
echo ""

mkdir -p "$BIN_DIR"

# Copy command script
cp "$INSTALL_DIR/interfaces/command/enhance.sh" "$BIN_DIR/enhance"
chmod +x "$BIN_DIR/enhance"

echo "✓ Installed to: $BIN_DIR/enhance"
echo ""

# Check PATH
if [[ ":$PATH:" != *":$BIN_DIR:"* ]]; then
  echo "⚠️  Add to PATH:"
  echo "   export PATH=\"\$PATH:\$HOME/.local/bin\""
  echo ""
  SHELL_RC="$HOME/.$(basename "$SHELL")rc"
  echo "   Add to $SHELL_RC:"
  echo "   echo 'export PATH=\"\$PATH:\$HOME/.local/bin\"' >> $SHELL_RC"
fi

echo ""
echo "Test with: enhance 'write a hello world function'"
