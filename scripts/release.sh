#!/usr/bin/env bash
# Builds dist/ — the sellable bundle: plugin manifest, skill, scripts and templates marked sellable:true.
# Templates marked "review" are included only with INCLUDE_REVIEW=1 after you've checked their note.
set -euo pipefail
cd "$(dirname "$0")/.."; rm -rf dist; mkdir -p dist/templates
cp -R .claude-plugin skills scripts package.json LICENSE-PRODUCT.md README.md dist/ 2>/dev/null || true
rm -f dist/scripts/release.sh
for j in $(find templates -name template.json); do d=$(dirname $j)
  s=$(node -e "console.log(String(require('./$j').sellable))")
  if [ "$s" = true ] || { [ "$s" = review ] && [ "${INCLUDE_REVIEW:-}" = 1 ]; }; then mkdir -p "dist/$d"; cp -R "$d/." "dist/$d/"; echo "+ $d"; else echo "- $d ($s)"; fi
done
# HyperFrames compositions (index.html) for every shipped template
for j in $(find dist/templates -name template.json); do d=$(dirname $j)
  node scripts/make-hf.mjs "$d" >/dev/null && echo "  hyperframes: $d" || echo "  hyperframes FAILED: $d"
done
find dist -name '*.mp4' -o -name '*.mp3' -o -name '*.wav' -o -name node_modules | xargs rm -rf
echo "dist/ ready"
