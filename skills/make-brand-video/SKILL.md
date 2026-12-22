---
name: make-brand-video
description: Make a branded motion-graphics video (launch film, 9:16 reel, hook-and-numbers reel, intro, result reel) for a company by picking a template from this library, swapping in the brand's copy, colours and logo, rendering with Chrome and ffmpeg, and checking frames. Use when the user wants a promo, launch video, reel or intro for their business.
---

# Make a brand video from a template

Templates live in `templates/<id>/` (or `templates/<id>/<brand>/`). Each has a `template.json` (entry, size, fps, duration, what to swap) and runs by itself.

## 1. Choose
Read each `templates/**/template.json`. Show the user the list (name, format, length) and ask which one fits. Then ask: company name, niche, one-line offer, domain, logo file, brand colours, real numbers or claims they can stand behind, language/tone, and whether they have music they are licensed to use.

## 2. Set up (once)
Needs Node 18+, Google Chrome (or set `CHROME_PATH`), and ffmpeg. Run `npm i` at the repo root.

## 3. Create the brand
Copy the template folder to a working folder outside the repo. `template.json → mode` says how:
- **`brand.json`** (intro, launch reel, hook reel): copy `brand.example.json` to `brand.json` and fill every field (`required` and `fixed` in template.json list the rules: word counts, "must contain a 0", icon names). Replace `assets/logo.png`. Do not edit the JS. `make-video.sh` validates the file and generates `brand.js`.
- **`script`** (phone-chat films, story reels, one-take, result reel): the story is written in the JS. Copy the closest brand folder, rewrite the text/script named in `swap`, keep timings and structure.

Always:
- Never use another company's logo. Never invent statistics, testimonials or prices; mark illustrative text and ask.
- Check the `note` field in template.json and follow it.
- Replace placeholder imagery with the user's own or licensed assets.

## 4. Preview
Use `node templates/<id>/still.mjs` where present, or `scripts/render.mjs` with a single frame, at key beats (start, mid, end, scene transitions). Fix overlaps, clipped text and black frames before a full render.

## 5. Render
`scripts/make-video.sh <working-folder> out.mp4 [audio-file]`
(`ENTRY=reel2.html DUR=18 scripts/make-video.sh ...` renders a variant listed in `template.json`.)

## 5b. Render with HyperFrames (alternative)
Every template also runs as a [HyperFrames](https://github.com/heygen-com/hyperframes) composition (Apache-2.0; needs Node 22.19+ and ffmpeg):
```
node scripts/apply-brand.mjs templates/<id>          # brand.json -> brand.js (brand.json templates only)
node scripts/make-hf.mjs templates/<id> [--audio mix.wav]   # writes templates/<id>/index.html
cd templates/<id> && npx hyperframes lint && npx hyperframes render --output out.mp4
```
The adapter registers a paused GSAP timeline at `window.__timelines.main` whose only tween drives `window.renderAt(t)`, so templates need no code changes. The composition loads GSAP from jsdelivr, so rendering needs network unless you vendor GSAP. Use `lint` and `render`; ignore `check` overlap warnings on kinetic-type scenes (intentional). HyperFrames refuses to render with under 1 GB of free disk.

## 6. Audio
Only use music the user owns or has licensed. The `make_sfx*.py`/`make_mix*.py` files in a template rebuild its sound-effect cues; run them with the user's music file.

## 7. Deliver
Hand the MP4 to the user and summarise what was invented or assumed. Do not upload or publish anywhere unless asked.
