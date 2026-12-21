# Skill: make a video from a saved template

1. Ask: company, niche, format (16:9 / 9:16 / 1:1), length, real numbers/claims allowed, logo, colours, music (user-supplied only).
2. Pick the closest template from README.md; watch its file in `videos/` and the matching `references/`.
3. Copy the template folder to a new working folder; `npm i puppeteer-core`; symlink or install `node_modules`.
4. Replace brand content in `film.js` / `shots.js` / `chat.js` (names, copy, colours, logo, icons, numbers). Never reuse another company's logo or invent stats: flag illustrative copy.
5. Preview with `still.mjs` at key beats; fix overlaps/black frames at scene transitions.
6. Render in 4 parallel `render.mjs` workers, encode with ffmpeg, delete frames after.
7. Audio: build SFX with `make_sfx*.py`, mix with `make_mix*.py` using music the user owns/licensed.
8. Deliver the MP4 only; never upload/publish without the user's say-so.
Lessons: use a global alpha multiplier for group fades; keep light/dark scene overlap to avoid gaps; keep palette neutral unless the brand says otherwise (no unrequested blue).
