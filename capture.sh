#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"

[[ -n "${CAPTURE_URL:-}" ]] || { echo "CAPTURE_URL is required" >&2; exit 75; }
[[ -n "${CAPTURE_DIR:-}" ]] || { echo "CAPTURE_DIR is required" >&2; exit 75; }
mkdir -p "$CAPTURE_DIR"

run_timed() {
  echo "[timing] $*" >&2
  /usr/bin/time -p "$@"
}

export CAPTURE_URL CAPTURE_DIR
export CAPTURE_AUTO_START="${CAPTURE_AUTO_START:-false}"
export CAPTURE_STRICT="${CAPTURE_STRICT:-1}"

run_timed node "${RUNTIME_DIR:?}/scripts/default-capture.mjs"
