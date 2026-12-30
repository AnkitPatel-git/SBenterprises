#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "$0")/../../../.." && pwd)"
cd "$root"

if [[ ! -f package.json ]]; then
  echo "package.json not found in $root" >&2
  exit 1
fi

if [[ ! -f next.config.ts && ! -f next.config.js && ! -f next.config.mjs ]]; then
  echo "Next.js config not found" >&2
  exit 1
fi

if ! grep -Eq 'output:[[:space:]]*["'\'']export["'\'']' next.config.ts next.config.js next.config.mjs 2>/dev/null; then
  echo "next.config must set output: \"export\" for this static site" >&2
  exit 1
fi

npm run lint
npm run typecheck
npm run build

if [[ ! -f out/index.html ]]; then
  echo "Static export failed: out/index.html is missing" >&2
  exit 1
fi

echo "Static export verified: out/index.html"
