#!/usr/bin/env bash
# Usage: scripts/make-video.sh <template-or-brand-dir> <out.mp4> [audio-file]
# Reads <dir>/template.json (entry, width, height, fps, duration) and renders in 4 parallel workers.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; DIR="$(cd "$1" && pwd)"; OUT="$(cd "$(dirname "$2")" && pwd)/$(basename "$2")"; AUDIO="${3:-}"
J="$DIR/template.json"; [ -f "$J" ] || { echo "no template.json in $DIR"; exit 1; }
SKIP_BRAND=$(node -e "console.log(require('$J').brand?0:1)")
get(){ node -e "console.log(require('$J').$1)"; }
ENTRY=${ENTRY:-$(get entry)}; W=$(get width); H=$(get height); FPS=$(get fps); DUR=${DUR:-$(get duration)}
N=$(node -e "console.log(Math.ceil($DUR*$FPS)-1)"); FR="$DIR/.frames"; rm -rf "$FR"; mkdir -p "$FR"
[ -d "$ROOT/node_modules/puppeteer-core" ] || (cd "$ROOT" && npm i --silent)
STEP=$(( (N+4)/4 )); pids=()
cd "$DIR"
[ "$SKIP_BRAND" = 0 ] && node "$ROOT/scripts/apply-brand.mjs" "$DIR"
for i in 0 1 2 3; do a=$((i*STEP)); b=$((a+STEP-1)); [ $b -gt $N ] && b=$N; [ $a -le $N ] || continue
  NODE_PATH="$ROOT/node_modules" node "$ROOT/scripts/render.mjs" "$ENTRY" $W $H $FPS $a $b "$FR" & pids+=($!); done
for p in "${pids[@]}"; do wait $p; done
if [ -n "$AUDIO" ]; then ffmpeg -y -loglevel error -framerate $FPS -i "$FR/f%04d.jpg" -i "$AUDIO" -t $DUR -c:v libx264 -crf 16 -preset slow -pix_fmt yuv420p -c:a aac -b:a 256k -shortest -movflags +faststart "$OUT"
else ffmpeg -y -loglevel error -framerate $FPS -i "$FR/f%04d.jpg" -c:v libx264 -crf 16 -preset slow -pix_fmt yuv420p -movflags +faststart "$OUT"; fi
rm -rf "$FR"; echo "wrote $OUT"
