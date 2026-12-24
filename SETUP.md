# Setup (once per machine)

Tested on macOS. Linux works too if Chrome is installed (set `CHROME_PATH` if it isn't found).

1. **Tools:** Node 18+, Python 3.9+, ffmpeg, Google Chrome.
   - macOS with Homebrew: `brew install node python ffmpeg`, plus Chrome from google.com/chrome.
2. **Repo:** `git clone <repo url>`, then `cd claude-video-directory && npm i` (installs puppeteer-core, which drives your installed Chrome).
   Python packages for the sound scripts: `pip3 install numpy scipy`.
3. **Voice sync (optional but recommended):** `scripts/setup-voicesync.sh` installs WhisperX into `templates/voiceover-films/vendor/wx` (about 2 GB including speech models, downloaded from PyPI and Hugging Face on first use).
4. **Music:** not included. Bring your own licensed track and pass it as `MUSIC=/path/track.mp3` to `tools/mix.py`.
5. **Check it works:**
   ```
   cd templates/voiceover-films/compare-16x9
   node ../tools/sheet.mjs /tmp/sheet.png 2 7.5 13.5 16.6 21.8 27.6 29 31.8
   V=1 node ../tools/render.mjs /tmp/test.mp4 0 89
   ```
   The first command makes a contact sheet; the second renders 3 seconds without motion blur.
6. **Use it with Claude:** open the repo folder in Claude Code. It reads `CLAUDE.md` (the playbook) automatically. Ask for something like: "Make a 30 s 16:9 explainer for <brand> in the style of compare-16x9. Here's the page with the facts: …"
