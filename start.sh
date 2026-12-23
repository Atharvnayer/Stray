#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"

PORT="${PORT:-3000}"
export PORT

run_timed() {
  echo "[timing] $*" >&2
  /usr/bin/time -p "$@"
}

run_timed npm install --no-audit --no-fund
run_timed npm run build

DIST_DIR="$PROJECT_DIR/dist"
[[ -f "$DIST_DIR/index.html" ]] || { echo "Build output missing: $DIST_DIR/index.html" >&2; exit 1; }

WEB_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
mkdir -p "$WEB_DIR"
RUNNER_TEMP="${RUNNER_TEMP:-/home/runner/work/_temp}"
mkdir -p "$RUNNER_TEMP"
printf '{"project":"%s","directory":"%s"}' "$PROJECT_DIR" "$DIST_DIR" > "$WEB_DIR/deployment-output.json"

exec /usr/bin/time -p npx --yes serve -s "$DIST_DIR" -l "tcp://0.0.0.0:$PORT"
