#!/usr/bin/env bash
# One-time: installs WhisperX (word-level voiceover timings) into templates/voiceover-films/vendor/wx.
# Downloads Python packages from PyPI and, on first run, speech models from Hugging Face (~2 GB in total).
set -euo pipefail
cd "$(dirname "$0")/../templates/voiceover-films"
PY=${PYTHON:-python3}
"$PY" -m venv vendor/wx
vendor/wx/bin/pip install --upgrade pip
vendor/wx/bin/pip install "whisperx==3.7.5"
echo "WhisperX ready: templates/voiceover-films/vendor/wx/bin/python"
