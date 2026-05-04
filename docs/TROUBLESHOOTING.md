# !Enhance Troubleshooting Guide

## Quick Diagnosis

```bash
# Run diagnostics
node scripts/validate.js

# Test enhancement
enhance "test prompt"

# Check installation
which enhance
ls -la ~/.claude/skills/prompt-enhancer/
ls -la ~/.claude/hooks/prompt-enhance-hook.sh
```

---

## Common Issues

### Installation Issues

#### "Permission Denied"

**Symptom:** Cannot run install scripts

**Solutions:**

```bash
# Make scripts executable
chmod +x scripts/*.sh
chmod +x hooks/*.sh

# Or run with bash
bash scripts/install.sh
```

---

#### "Command Not Found: enhance"

**Symptom:** `enhance` command unavailable after install

**Solutions:**

```bash
# Check if installed
ls -la ~/.local/bin/enhance

# Add to PATH
export PATH="$PATH:$HOME/.local/bin"

# Make permanent
echo 'export PATH="$PATH:$HOME/.local/bin"' >> ~/.bashrc
source ~/.bashrc
```

---

#### "Module Not Found"

**Symptom:** `Error: Cannot find module`

**Solutions:**

```bash
# Check Node version (requires >=16)
node --version

# Reinstall dependencies
cd enhance-package/interfaces/library
npm install

# Reinstall globally
npm install -g enhance
```

---

### Execution Issues

#### "Hook Not Triggering"

**Symptom:** `!enhance` doesn't activate in Claude Code

**Solutions:**

1. **Check hook exists:**

```bash
ls -la ~/.claude/hooks/prompt-enhance-hook.sh
```

2. **Verify hook is executable:**

```bash
chmod +x ~/.claude/hooks/prompt-enhance-hook.sh
```

3. **Check settings.json:**

```bash
cat ~/.claude/settings.json | grep -A5 enhance
```

Should contain:

```json
{
  "matcher": ".*!enhance.*|.*!improve.*",
  "hooks": [{
    "type": "command",
    "command": "$HOME/.claude/hooks/prompt-enhance-hook.sh"
  }]
}
```

4. **Restart Claude Code**

---

#### "Enhancement Has No Effect"

**Symptom:** Prompt unchanged after enhancement

**Solutions:**

1. **Check enabled stages:**

```bash
cat config/default.json | grep enabledStages
```

2. **Test with all stages:**

```bash
enhance --config config/default.json "test prompt"
```

3. **Check for conflicts:**

```bash
# Disable other hooks temporarily
mv ~/.claude/hooks/prompt-enhance-hook.sh ~/.claude/hooks/prompt-enhance-hook.sh.bak
# Test
mv ~/.claude/hooks/prompt-enhance-hook.sh.bak ~/.claude/hooks/prompt-enhance-hook.sh
```

---

#### "Stage Execution Failed"

**Symptom:** Error during enhancement, stage skipped

**Solutions:**

1. **Disable strict mode** (continues on errors):

```json
{
  "strictMode": false
}
```

2. **Check stage logs:**

```bash
enhance --format json "test prompt" | jq '.stages'
```

3. **Disable problematic stage:**

```json
{
  "enabledStages": ["context", "intent", "application"]
}
```

---

### Configuration Issues

#### "Invalid Configuration"

**Symptom:** Configuration validation fails

**Solutions:**

1. **Validate config:**

```bash
node scripts/validate.js
```

2. **Check JSON syntax:**

```bash
# Pretty-print to find syntax errors
cat config/my-config.json | jq .
```

3. **Compare with schema:**

```bash
cat config/schema.json | jq .
```

---

#### "Preset Not Found"

**Symptom:** Cannot load preset configuration

**Solutions:**

1. **Check preset exists:**

```bash
ls -la config/*.json
```

2. **Use absolute path:**

```bash
enhance --config /full/path/to/config.json "prompt"
```

3. **Create missing preset:**

```bash
cp config/default.json config/my-preset.json
# Edit my-preset.json
```

---

### File Saving Issues

#### "Permission Denied" When Saving

**Symptom:** Cannot save enhanced prompts

**Solutions:**

1. **Create directory:**

```bash
mkdir -p .claude/enhanced-prompts
```

2. **Check permissions:**

```bash
ls -la .claude/
```

3. **Use alternative path:**

```json
{
  "output": {
    "savePath": "/tmp/enhanced-prompts/"
  }
}
```

---

#### "No Files Being Saved"

**Symptom:** Enhanced prompts not saved to disk

**Solutions:**

1. **Check config:**

```json
{
  "output": {
    "saveToFile": true
  }
}
```

2. **Check directory:**

```bash
ls -la .claude/enhanced-prompts/
```

3. **Test save manually:**

```bash
echo "test" > .claude/enhanced-prompts/test.txt
```

---

### Performance Issues

#### "Slow Enhancement"

**Symptom:** Enhancement takes >1 second

**Solutions:**

1. **Disable unnecessary stages:**

```json
{
  "enabledStages": ["techniques", "application"]
}
```

2. **Disable file saving:**

```json
{
  "output": {
    "saveToFile": false
  }
}
```

3. **Use faster format:**

```json
{
  "output": {
    "format": "plain"
  }
}
```

---

#### "High Memory Usage"

**Symptom:** Enhancement process uses excessive memory

**Solutions:**

1. **Disable iteration:**

```json
{
  "enableIteration": false
}
```

2. **Reduce stage count:**

```json
{
  "enabledStages": ["context", "application"]
}
```

---

### Environment-Specific Issues

#### Windows/WSL

**Symptom:** Hook doesn't trigger on Windows

**Solutions:**

1. **Use WSL:**

```bash
# In WSL terminal
./scripts/install.sh
```

2. **Use Node.js variant:**

```bash
npm install -g enhance
```

3. **Check line endings:**

```bash
# Ensure Unix line endings
dos2unix hooks/prompt-enhance-hook.sh
```

---

#### Docker/Container

**Symptom:** Enhancement fails in container

**Solutions:**

1. **Install dependencies:**

```dockerfile
RUN apk add --no-cache nodejs npm bash
```

2. **Set permissions:**

```dockerfile
RUN chmod +x /app/scripts/*.sh
```

3. **Mount volume:**

```bash
docker run -v $(pwd):/workspace enhance enhance "test"
```

---

## Debug Mode

Enable detailed logging:

```bash
# Set environment variable
export DEBUG=enhance:*

# Run with debug
enhance "test prompt"
```

Check logs:

```bash
# View recent enhancements
ls -lt .claude/enhanced-prompts/ | head -5

# View latest enhancement
cat .claude/enhanced-prompts/*.txt | tail -20
```

---

## Getting Help

### Information to Provide

When reporting issues, include:

1. **!Enhance version:**

```bash
cat VERSION
```

2. **Installation type:** (skill, npm, standalone)

3. **Configuration:** (sanitize sensitive data)

```bash
cat config/default.json
```

4. **Error message:** (full output)

5. **Environment:**

```bash
uname -a
node --version
npm --version
```

### Support Channels

- **Documentation:** [Full Docs](.)
- **Issues:** [GitHub Issues](https://github.com/enhance/enhance-package/issues)
- **Discussions:** [GitHub Discussions](https://github.com/enhance/enhance-package/discussions)

---

## Recovery Procedures

### Reset Configuration

```bash
# Backup current config
cp ~/.enhance/config.json ~/.enhance/config.json.bak

# Reset to default
cp config/default.json ~/.enhance/config.json
```

### Reinstall

```bash
# Uninstall
./scripts/uninstall.sh

# Reinstall
./scripts/install.sh
```

### Clean Install

```bash
# Remove all traces
rm -rf ~/.claude/skills/prompt-enhancer
rm -f ~/.claude/hooks/prompt-enhance-hook.sh
rm -f ~/.local/bin/enhance
npm unlink -g enhance

# Fresh install
./scripts/install.sh
```
