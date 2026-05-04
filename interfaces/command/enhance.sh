#!/bin/bash
# !Enhance Command-Line Interface
# Standalone enhancement script that works without Claude Code hooks

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"

# Default values
CONFIG_FILE=""
OUTPUT_FORMAT="boxed"
SAVE_TO_FILE=true
AUTO_EXECUTE=false

# Parse arguments
while [[ $# -gt 0 ]]; do
  case $1 in
    --config|-c)
      CONFIG_FILE="$2"
      shift 2
      ;;
    --format|-f)
      OUTPUT_FORMAT="$2"
      shift 2
      ;;
    --no-save)
      SAVE_TO_FILE=false
      shift
      ;;
    --execute|-e)
      AUTO_EXECUTE=true
      shift
      ;;
    --help|-h)
      echo "Usage: enhance.sh [OPTIONS] PROMPT"
      echo ""
      echo "Options:"
      echo "  -c, --config FILE    Use custom configuration file"
      echo "  -f, --format FORMAT  Output format (boxed, json, markdown, plain)"
      echo "  --no-save            Don't save to file"
      echo "  -e, --execute        Auto-execute (for pipe chaining)"
      echo "  -h, --help           Show this help"
      echo ""
      echo "Examples:"
      echo "  enhance.sh 'write a function to sort an array'"
      echo "  cat prompt.txt | enhance.sh --format json"
      echo "  enhance.sh --config aggressive.json 'explain async/await'"
      exit 0
      ;;
    *)
      PROMPT="$*"
      shift
      ;;
  esac
done

# Read prompt from stdin if not provided
if [ -z "$PROMPT" ]; then
  PROMPT=$(cat)
fi

# Validate prompt
if [ -z "$PROMPT" ]; then
  echo "Error: No prompt provided" >&2
  exit 1
fi

# Run enhancement using Node.js engine
node "$PROJECT_CORE/enhance-engine.js" \
  --prompt "$PROMPT" \
  --config "$CONFIG_FILE" \
  --format "$OUTPUT_FORMAT" \
  --save $SAVE_TO_FILE
