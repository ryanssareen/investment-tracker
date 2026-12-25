#!/usr/bin/env bash
# Deterministic DS build for Claude Design sync.
# Emits a mini-package (ds-lib/) from the app's UI barrel: compiled JS + .d.ts
# for component discovery, plus the Tailwind-compiled stylesheet (ds-lib/ds.css).
set -euo pipefail
cd "$(dirname "$0")/.."   # repo root
export PATH="$HOME/.local/node/bin:$PATH"

ENTRY="src/components/ui/index.ts"
OUT="ds-lib"

rm -rf "$OUT"
npx tsc "$ENTRY" \
  --jsx react-jsx --declaration --module esnext --moduleResolution bundler \
  --target es2020 --outDir "$OUT" --esModuleInterop --skipLibCheck --strict false

cat > "$OUT/package.json" <<'JSON'
{
  "name": "investment-tracker",
  "version": "0.1.0",
  "main": "index.js",
  "types": "index.d.ts"
}
JSON

# Tailwind: compiled stylesheet (dark theme base + used utilities), scoped to
# the UI components and the authored previews so preview classes are present.
npx tailwindcss -c .design-sync/tailwind.ds.cjs -i .design-sync/ds-input.css -o "$OUT/ds.css" --minify

echo "built $OUT ($(ls "$OUT"/*.d.ts | wc -l | tr -d ' ') .d.ts files) + ds.css ($(wc -c < "$OUT/ds.css" | tr -d ' ') bytes)"
