#!/usr/bin/env bash
# cd <film folder>; ../tools/vo_prep.sh ~/Downloads/my_vo.m4a
# Cleans a voiceover (rumble cut, gentle compression, -16 LUFS) -> vo/vo_proc.wav, then word timings -> vo/words.json
set -euo pipefail
[ $# -ge 1 ] || { echo "usage: ../tools/vo_prep.sh voiceover.(m4a|wav|mp3)"; exit 1; }
mkdir -p vo
ffmpeg -y -v error -i "$1" -af "highpass=f=80,lowpass=f=15000,acompressor=threshold=-22dB:ratio=3:attack=8:release=120:makeup=2,loudnorm=I=-16:TP=-1.5:LRA=9" -ar 44100 -ac 1 vo/vo_proc.wav
PY="$(dirname "$0")/../vendor/wx/bin/python"
if [ -x "$PY" ]; then "$PY" "$(dirname "$0")/../lib/wordsync.py" vo/vo_proc.wav vo/words.json
else echo "WhisperX not installed (see SETUP.md, step 3). vo/vo_proc.wav is ready; word timings skipped."; fi
