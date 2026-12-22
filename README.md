# claude-video-directory

A library of motion-graphics video templates that Claude can turn into a branded video for any company.
Install it as a Claude plugin/skill, say "make a launch video for my company", pick a template, answer a few questions, get an MP4.

## Layout
```
.claude-plugin/plugin.json      plugin manifest
skills/make-brand-video/        the skill Claude follows (SKILL.md)
templates/<id>[/<brand>]/       one runnable project per template + template.json
scripts/make-video.sh           render any template (4 parallel workers -> ffmpeg -> mp4)
scripts/render.mjs              frame renderer (puppeteer-core + Chrome)
scripts/release.sh              builds dist/ = the sellable bundle (see below)
internal/                       OWNER ONLY: reference videos, demo renders with licensed music. Never shipped.
```

## Templates
| id | Format | Length | Brand input | Status |
|---|---|---|---|---|
| personal-intro-silhouette-16x9 | 16:9 | 11 s | `brand.json` | review: replace silhouette in `assets/guy` |
| launch-reel-9x16 | 9:16 | 16.6 s | `brand.json` | sellable |
| hook-numbers-reel-9x16 | 9:16 | 31 s | `brand.json` | sellable (food art is MIT, keep its LICENSE) |
| phone-chat-launch-16x9 (4 example brands) | 16:9 | 33.7 s | script (chat.js, shots.js) | sellable |
| story-reels-9x16 (3 variants) | 9:16 | 16-18 s | script | review: check `assets/` |
| one-take-square-1x1 | 1:1, 60 fps | 30 s | script | review |
| result-reel-9x16 | 9:16 | 30 s | script | NOT sellable: real student's photos |

`brand.json` templates: edit one file, nothing else. Each `brand.json` was checked by re-rendering the original brand and comparing it to the original video (differences were video-compression noise only), and by rendering a different brand.
`script` templates: Claude copies the closest example brand and rewrites its story.

`template.json → sellable` is `true`, `"review"` or `false`. `scripts/release.sh` ships only `true` (add `INCLUDE_REVIEW=1` once the notes are resolved).

## Use
Needs Node 18+, Chrome, ffmpeg. `npm i`, then `scripts/make-video.sh templates/<id> out.mp4 [music.mp3]`. Normally Claude does this via the skill.

## HyperFrames compatibility
Each template's `renderAt(t)` page can be wrapped as a HyperFrames composition with `node scripts/make-hf.mjs templates/<id>`, then rendered with `npx hyperframes render`. Status: the wrapper was checked against the original pages with a stubbed GSAP (pixel-identical frames for the intro, launch reel and hook reel). It has **not** yet been run through HyperFrames' own `lint`/`render`; do that before advertising compatibility.

## Before selling
1. Never sell this repo directly. Run `scripts/release.sh` and publish `dist/` (it excludes `internal/`, all mp4/audio).
2. Resolve each "review" note, replace the result-reel photos, and replace `LICENSE-PRODUCT.md` with real terms.
3. The git history of this repo still contains third-party videos and audio. Publish `dist/` as a fresh repo or archive, never this history.
4. Make new demo videos with royalty-free music for the sales page. The ones in `internal/demos` use commercial tracks.
5. Bundled: Inter font (SIL OFL), Fluent 3D emoji avatars (MIT, Microsoft; add their notice to the product).
6. Still to convert to `brand.json`: phone-chat (4 bespoke stories), story reels, one-take, result reel.
