# How we make videos here (playbook for Claude)

Every video in this repo is motion graphics written in code: a canvas page with a pure `renderAt(t)` function, rendered frame by frame in headless Chrome and piped into ffmpeg. No editing app, no stock templates, no AI video. Read this file before starting any video, then `templates/voiceover-films/MOTION_SYSTEM.md` for the house style in detail.

Setup for a new machine: `SETUP.md`.

## Which starting point
- **Voiceover film or reel, premium look (the current standard):** `templates/voiceover-films/`. Five working examples share one engine in `lib/`. The best one to copy is `compare-16x9` (16:9 website film). For 9:16 reels, copy `ny-reel02-9x16`.
- **Quick branded video from a form:** the `brand.json` templates (see `skills/make-brand-video/SKILL.md`).
- Make a new film by copying an example folder **inside `templates/voiceover-films/`** (so `../lib` and `../tools` still resolve), e.g. `cp -R compare-16x9 acme-launch-16x9`, then rewrite it.

## The workflow (in this order)
1. **Brief and facts.** Get the goal, the audience, where it will be shown (website 16:9, Reels 9:16), length, and the real facts: prices, numbers and claims the client can stand behind. If there's a page or doc, take facts only from it. Write `SCRIPT.md`: a table of time, voiceover line, and what's on screen, plus a fact-check section listing where every number came from. Mark anything you invented or calculated yourself, and tell the client.
2. **Script for the voiceover.** Short lines, one idea each, about 2.3 words a second. The client records it; you build the film to the recording, not the other way round.
3. **Assets.** Ask before downloading anything; say the source and what licence it has. Real photos: Unsplash or Pexels free licence only, list each URL in `assets/SOURCES.md`. Never use another company's logo or product screenshots. A competitor may be named in plain text only. Fonts: Geist (bundled, OFL).
4. **Build the film** in `film.js` (scenes as `[start, end, fn]`). Pull real photos, live UI drawn in code, 3D devices and big numbers together in one frame instead of putting each on its own flat card.
5. **Check before every render.** Contact sheets at the key beats of each scene, plus a full-resolution grab of any frame with small text: `node ../tools/sheet.mjs /tmp/s.png 1 2.5 4 …` and `node ../tools/grab.mjs /tmp/f.png 21.8`. Look at them yourself (Read the PNG). Fix clipped text, overlaps, empty frames, low-contrast labels and anything that looks cheap. Then look again.
6. **Voiceover sync.** `../tools/vo_prep.sh ~/Downloads/vo.m4a` cleans the recording and writes `vo/words.json` (WhisperX word times). Land every visual beat on a word: a number appears as the word is said, a scene cuts on the first word of the next line. To stretch an existing film to a recording, map new times onto old ones with knot arrays (`KO`/`KN`, see `ny-reel03-9x16/film.js`) instead of editing every timing.
7. **Sound.** `python3 audio.py` writes `soundtrack.wav` (an original synth score plus SFX placed on the same cue times as the visuals). Then `MUSIC=track.mp3 python3 ../tools/mix.py vo/vo_proc.wav` writes `mix.wav`: music ducked 8.5 dB under the voice. Use only music the client owns or has licensed; none is in this repo.
8. **Render.** `node ../tools/render.mjs out/Name_16x9.mp4 0 -1 mix.wav` (master: x264 CRF 15, 30 fps, 16-sample motion blur). Draft fast with `V=1`. Re-render one scene only by passing a frame range, then splice.
9. **Deliver.** Make a share copy: `ffmpeg -i master.mp4 -c:v libx264 -b:v 5000k -maxrate 6500k -bufsize 10000k -c:a aac -b:a 192k web.mp4` (use 2600k for Reels). Check loudness (aim for −14 to −13 LUFS) and that the length matches the voice. Hand over the file path and a Finder link (`open -R "<path>"`). Say what was invented or assumed.

## Style rules (what the client approved and rejected)
- **Palette:** white `#FFFFFF`, ink `#0B0B0B`, one brand accent (GoOrderly orange `#FF4401`). No background gradients, no extra colours. The accent marks one idea per frame.
- **Depth, always.** Scenes that worked: photo mosaics with parallax and a focus pull, 3D devices (`lib/device3d.js`) carrying real-looking UI, a live chart whose numbers count up, bold oversized numbers, a bookend that returns to the opening image. Scene that was rejected: `ny-reel03-9x16`'s flat white cards. Don't make slides.
- **Premium UI inside devices:** dark or white app screens with a real food or product photo as the hero, a real brand name, real prices, a single accent button. Never grey placeholder boxes or random stock.
- **Motion:** expo-out (`eox`) arrivals of 0.6–0.8 s, quick blur-out exits of 0.25–0.35 s, slow camera drift of 2–4 % in every scene, word-by-word masked headline reveals. Never static, and never slow: if a beat waits for nothing, cut it.
- **Type:** Geist 600 for display, tight tracking, at most two lines. Labels at 500 with letter spacing. Fine print stays readable at 1080p.
- **Sound:** whooshes and impacts land exactly on visual hits; nothing louder than the voice.

## Engine cheat sheet (`templates/voiceover-films/lib/`)
- `system.js`: canvas size comes from `window.FW/FH` (set before loading, defaults to 1080×1920). Easing `eox eio ein sp`, `seg(t,a,b)`, `rr` rounded rect, `txt/tw` text, `rise(...)` word reveal, `blurOut`, `persp`, `installMotionBlur(n)`, `fq(t)` to snap counters so they don't smear under blur.
- `device3d.js`: `makeDevice({W,H,w,h,r,d,b,screen}).draw(uiCanvas, {x,y,s,rx,ry,rz,z,glow})`. Raw WebGL2 phone, tablet, kiosk or laptop with studio light and a floor shadow. Draw the UI on a 2D canvas, then pass it in.
- `plaster.js`: `makePlaster(W,H).draw(t,{scale,off,rot})`, a white sculpted-plaster background shader.
- `sfx.py`: `whoosh2 swish click2 pop impact2 riser2 tick2 place2 smp room_ir`. `score_flagship.py`: synth instruments (pads, bass, kick, plucks) that `audio.py` loads.
- `wordsync.py`: WhisperX word times (via `tools/vo_prep.sh`).

## Hard rules
- Never publish or upload anything. Deliver files locally.
- Ask before downloads, paid tools or AI generation.
- No other companies' logos or IP. No made-up statistics, testimonials or reviews presented as real. Flag every number you calculated.
- Keep client voice recordings, music and renders out of git (`.gitignore` covers `out/`, `*.wav`, `*.m4a`, `*.mp3`).
- Show the client contact sheets or a draft before a long final render if the direction is new.
