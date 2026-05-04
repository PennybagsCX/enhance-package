# !Enhance Deployment Guide

## Prerequisites

Before installing !Enhance, ensure you have:

- **Node.js** ≥16.0.0 (for command/library interfaces)
- **Bash** 4.0+ (for hook/skill interfaces)
- **Write permissions** to your home directory
- **Git** (for cloning from source)

## Quick Install

### One-Line Install (Recommended)

```bash
curl -sSL https://install.enhance.sh | bash
```

This automatically detects your environment and installs the appropriate variant.

---

## Installation by Environment

### Local Claude Code Installation

**Best for:** Daily Claude Code usage

#### Automatic

```bash
cd enhance-package
./scripts/install.sh
```

The installer will detect Claude Code and install the skill variant.

#### Manual

1. **Create directories:**

```bash
mkdir -p ~/.claude/skills/prompt-enhancer
mkdir -p ~/.claude/hooks
mkdir -p ~/.claude/enhanced-prompts
```

2. **Copy files:**

```bash
cp interfaces/skill/skill.md ~/.claude/skills/prompt-enhancer/
cp interfaces/skill/manifest.json ~/.claude/skills/prompt-enhancer/
cp hooks/prompt-enhance-hook.sh ~/.claude/hooks/
chmod +x ~/.claude/hooks/prompt-enhance-hook.sh
```

3. **Configure hook in `~/.claude/settings.json`:**

```json
{
  "matcher": ".*!enhance.*|.*!improve.*|.*enhance!\\s*$|.*improve!\\s*$",
  "hooks": [{
    "type": "command",
    "command": "$HOME/.claude/hooks/prompt-enhance-hook.sh",
    "statusMessage": "Checking for enhancement triggers..."
  }]
}
```

4. **Verify:**

```bash
echo "CLAUDE: !enhance say hello"
```

---

### Docker/Container Installation

**Best for:** Isolated environments, CI/CD

#### Dockerfile

```dockerfile
FROM node:18-alpine

# Install !Enhance
WORKDIR /app
COPY enhance-package/ .
RUN ./scripts/install-command.sh

# Set up environment
ENV PATH="$PATH:/root/.local/bin"

CMD ["/bin/sh"]
```

#### docker-compose.yml

```yaml
version: '3.8'
services:
  enhance:
    build: .
    volumes:
      - ./:/workspace
    working_dir: /workspace
```

#### Usage

```bash
docker-compose run enhance enhance "write a function"
```

---

### Cloud IDE Installation

**Best for:** GitHub Codespaces, Gitpod, CodeSandbox

#### GitHub Codespaces

```bash
# In Codespaces terminal
cd /tmp
git clone https://github.com/enhance/enhance-package.git
cd enhance-package
./scripts/install.sh
```

#### Gitpod

Add to `.gitpod.yml`:

```yaml
tasks:
  - name: Install !Enhance
    init: |
      cd /tmp &&
      git clone https://github.com/enhance/enhance-package.git &&
      cd enhance-package &&
      ./scripts/install.sh
```

---

### Headless/CLI Installation

**Best for:** Servers, CI/CD, automation

1. **Download:**

```bash
wget https://github.com/enhance/enhance-package/archive/refs/tags/v1.0.0.tar.gz
tar -xzf v1.0.0.tar.gz
cd enhance-package-1.0.0
```

2. **Install command variant:**

```bash
./scripts/install-command.sh
```

3. **Add to PATH:**

```bash
echo 'export PATH="$PATH:$HOME/.local/bin"' >> ~/.bashrc
source ~/.bashrc
```

---

## NPM Package Installation

**Best for:** Node.js projects, programmatic use

### Global Install

```bash
npm install -g enhance
```

### Local Install

```bash
npm install enhance
```

### Use in Code

```javascript
import { enhance } from 'enhance';

const result = await enhance("write a REST API");
console.log(result.enhanced);
```

---

## Verification

After installation, verify with:

```bash
# Test the command
enhance "test prompt"

# Or in Claude Code
# Type: !enhance test prompt
```

Expected output: Enhanced prompt with improvements listed.

---

## Uninstallation

### Automatic

```bash
cd enhance-package
./scripts/uninstall.sh
```

### Manual

```bash
# Remove skill files
rm -rf ~/.claude/skills/prompt-enhancer
rm -f ~/.claude/hooks/prompt-enhance-hook.sh

# Remove command
rm -f ~/.local/bin/enhance

# Remove npm package
npm unlink -g enhance

# Remove saved prompts
rm -rf ~/.claude/enhanced-prompts
```

---

## Upgrading

### From Previous Version

```bash
cd enhance-package
git pull origin main
./scripts/install.sh
```

Your configuration will be preserved.

---

## Environment-Specific Notes

### macOS

- No special requirements
- Works with both Intel and Apple Silicon

### Linux

- Requires Bash 4.0+
- Some distributions may need `coreutils` installed

### Windows

#### WSL (Recommended)

```bash
# In WSL terminal
./scripts/install.sh
```

#### Native Node.js

```bash
npm install -g enhance
```

PowerShell alternative not yet available.

---

## Configuration After Installation

### Default Config

Located at: `config/default.json`

### Custom Config

Create `~/.enhance/config.json`:

```json
{
  "triggers": ["!enhance"],
  "output": {
    "format": "json",
    "saveToFile": false
  }
}
```

Use with:

```bash
enhance --config ~/.enhance/config.json "prompt"
```

---

## Troubleshooting Installation

### "Permission Denied"

```bash
chmod +x scripts/*.sh
chmod +x hooks/*.sh
```

### "Command Not Found"

Add to PATH:

```bash
export PATH="$PATH:$HOME/.local/bin"
```

Add to `~/.bashrc` or `~/.zshrc` for persistence.

### "Hook Not Triggering"

Check `~/.claude/settings.json` has the hook configuration. See Claude Code installation above.

### "Module Not Found"

For NPM installation, ensure Node.js ≥16:

```bash
node --version
```

---

## Advanced: Custom Install Location

Set `ENHANCE_HOME` environment variable:

```bash
export ENHANCE_HOME=/opt/enhance
./scripts/install.sh
```

---

## Verification Checklist

- [ ] Installation completed without errors
- [ ] Command works: `enhance "test"`
- [ ] Hook triggers in Claude Code: `!enhance test`
- [ ] Configuration loads: `node scripts/validate.js`
- [ ] Files save to correct location
- [ ] All stages execute successfully

---

## Support

- **Documentation:** [Full Docs](.)
- **Issues:** [GitHub Issues](https://github.com/enhance/enhance-package/issues)
- **Discussions:** [GitHub Discussions](https://github.com/enhance/enhance-package/discussions)
