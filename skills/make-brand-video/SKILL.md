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

## 3. Create the brand copy
Copy the template folder to a working folder outside the repo. Edit the file(s) named in `template.json → swap` (copy, colours, domain, logo, images). Rules:
- Never use another company's logo. Never invent statistics, testimonials or prices; mark illustrative text and ask.
- Keep the same timing and structure unless the user asks; shorten or lengthen text to fit the existing animation.
- Replace any placeholder imagery with the user's own or licensed assets.

## 4. Preview
Use `node templates/<id>/still.mjs` where present, or `scripts/render.mjs` with a single frame, at key beats (start, mid, end, scene transitions). Fix overlaps, clipped text and black frames before a full render.

## 5. Render
`scripts/make-video.sh <working-folder> out.mp4 [audio-file]`
(`ENTRY=reel2.html DUR=18 scripts/make-video.sh ...` renders a variant listed in `template.json`.)

## 6. Audio
Only use music the user owns or has licensed. The `make_sfx*.py`/`make_mix*.py` files in a template rebuild its sound-effect cues; run them with the user's music file.

## 7. Deliver
Hand the MP4 to the user and summarise what was invented or assumed. Do not upload or publish anywhere unless asked.
