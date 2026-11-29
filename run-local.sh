#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then
  echo "Use Node.js 20.19+, 22.13+, or 24+. Install a supported Node.js LTS, then run this script again." >&2
  exit 1
fi
node scripts/dev-runner.mjs
